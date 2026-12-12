import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { Server } from "node:http";
import { createApiServer } from "./app.js";

describe("Northstar reasoning HTTP API", () => {
  let server: Server;
  let baseUrl: string;

  beforeEach(async () => {
    server = createApiServer();
    await new Promise<void>((resolve, reject) => {
      server.once("error", reject);
      server.listen(0, "127.0.0.1", () => resolve());
    });
    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Test server did not bind to a TCP port.");
    baseUrl = "http://127.0.0.1:" + address.port;
  });

  afterEach(async () => {
    await new Promise<void>((resolve, reject) => {
      server.close((error) => error ? reject(error) : resolve());
    });
  });

  it("exposes a health endpoint", async () => {
    const response = await fetch(baseUrl + "/api/health");
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ status: "ok", service: "northstar-reasoning-api" });
  });

  it("accepts a natural-language quadratic problem and returns a structured explanation", async () => {
    const response = await fetch(baseUrl + "/api/reason", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text: "已知二次函数 y=x²-4x+3，求顶点和最小值。", locale: "zh-CN" }),
    });
    const payload = await response.json() as {
      status: string;
      submission_id: string;
      data: { conclusion: { vertex: { x: number; y: number } }; review_status: string } | null;
    };
    expect(response.status).toBe(200);
    expect(payload.status).toBe("success");
    expect(payload.submission_id).toBeTruthy();
    expect(payload.data?.conclusion.vertex).toEqual({ x: 2, y: -1 });
    expect(payload.data?.review_status).toBe("draft");
  });

  it("returns a typed failure for an empty problem", async () => {
    const response = await fetch(baseUrl + "/api/reason", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text: "   " }),
    });
    const payload = await response.json() as { status: string; issues: Array<{ code: string }> };
    expect(response.status).toBe(400);
    expect(payload.status).toBe("failed");
    expect(payload.issues[0].code).toBe("EMPTY_PROBLEM");
  });

  it("rejects non-JSON requests", async () => {
    const response = await fetch(baseUrl + "/api/reason", {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: "hello",
    });
    expect(response.status).toBe(415);
  });
});
