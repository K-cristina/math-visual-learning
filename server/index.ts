import { randomUUID } from "node:crypto";
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import type { ProblemSubmission, StageResult } from "../src/contracts.js";
import { DeterministicQuadraticProvider } from "./reasoner.js";

const PORT = Number(process.env.PORT ?? 8787);
const HOST = process.env.HOST ?? "127.0.0.1";
const MAX_BODY_BYTES = 16 * 1024;
const provider = new DeterministicQuadraticProvider();

function sendJson(response: ServerResponse, statusCode: number, body: unknown): void {
  response.writeHead(statusCode, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
    "x-content-type-options": "nosniff",
  });
  response.end(JSON.stringify(body));
}
function failure(submissionId: string, code: string, message: string): StageResult<null> {
  return {
    status: "failed", submission_id: submissionId, problem_version: 1, data: null,
    uncertainty: [], issues: [{ code, message, severity: "error" }], provenance: [],
  };
}
async function readJson(request: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of request) {
    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    size += buffer.length;
    if (size > MAX_BODY_BYTES) throw new Error("REQUEST_TOO_LARGE");
    chunks.push(buffer);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8")) as unknown;
}
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

const server = createServer(async (request, response) => {
  const path = new URL(request.url ?? "/", "http://" + (request.headers.host ?? "localhost")).pathname;
  if (request.method === "GET" && path === "/api/health") {
    sendJson(response, 200, { status: "ok", service: "northstar-reasoning-api", version: "0.1.0" });
    return;
  }
  if (request.method !== "POST" || path !== "/api/reason") {
    sendJson(response, 404, { error: "NOT_FOUND", message: "接口不存在。" });
    return;
  }

  const submissionId = randomUUID();
  if (!request.headers["content-type"]?.includes("application/json")) {
    sendJson(response, 415, failure(submissionId, "UNSUPPORTED_MEDIA_TYPE", "请使用 application/json 请求体。"));
    return;
  }
  try {
    const body = await readJson(request);
    if (!isRecord(body)) {
      sendJson(response, 400, failure(submissionId, "INVALID_REQUEST", "请求体必须是 JSON 对象。"));
      return;
    }
    const text = typeof body.text === "string" ? body.text.trim() : "";
    const locale = typeof body.locale === "string" ? body.locale : "zh-CN";
    if (!text) {
      sendJson(response, 400, failure(submissionId, "EMPTY_PROBLEM", "请输入一道数学题目。"));
      return;
    }
    if (text.length > 3000) {
      sendJson(response, 413, failure(submissionId, "PROBLEM_TOO_LONG", "题目长度不能超过 3000 个字符。"));
      return;
    }
    const submission: ProblemSubmission = {
      submission_id: submissionId, input_kind: "text", text, locale,
      declared_topic: typeof body.declared_topic === "string" ? body.declared_topic : null,
      submitted_at: new Date().toISOString(),
    };
    sendJson(response, 200, await provider.reason(submission));
  } catch (error) {
    const tooLarge = error instanceof Error && error.message === "REQUEST_TOO_LARGE";
    sendJson(response, tooLarge ? 413 : 400, failure(
      submissionId,
      tooLarge ? "REQUEST_TOO_LARGE" : "INVALID_REQUEST_BODY",
      tooLarge ? "请求体超过 16 KB 限制。" : "请求无法解析，请检查 JSON 格式。",
    ));
  }
});

server.listen(PORT, HOST, () => {
  process.stdout.write("Northstar reasoning API listening at http://" + HOST + ":" + PORT + "\n");
});
