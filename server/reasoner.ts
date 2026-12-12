import { analyze, fmt, graph } from "../src/quadratic.js";
import type { ProblemSubmission, QuadraticReasoningData, StageIssue, StageResult } from "../src/contracts.js";

export interface ReasoningProvider {
  reason(submission: ProblemSubmission): Promise<StageResult<QuadraticReasoningData>>;
}

const NUMBER = "(?:\\d+(?:\\.\\d*)?|\\.\\d+)";
const VARIABLE_TERM = "(?:" + NUMBER + ")?\\*?x(?:\\^2|²)?";
const TERM = "(?:" + VARIABLE_TERM + "|" + NUMBER + ")";
const POLYNOMIAL = "[+\\-−–]?" + TERM + "(?:\\s*[+\\-−–]\\s*" + TERM + ")*";
const FUNCTION_EXPRESSION = new RegExp("(?:y|f\\s*\\(\\s*x\\s*\\))\\s*=\\s*(" + POLYNOMIAL + ")", "gi");

function issue(code: string, message: string, severity: StageIssue["severity"] = "warning"): StageIssue {
  return { code, message, severity };
}
function result<T>(
  status: StageResult<T>["status"],
  submissionId: string,
  data: T | null,
  issues: StageIssue[] = [],
  uncertainty: string[] = [],
  provenance: StageResult<T>["provenance"] = [],
): StageResult<T> {
  return { status, submission_id: submissionId, problem_version: 1, data, uncertainty, issues, provenance };
}
function inferTarget(text: string): string {
  const targets: string[] = [];
  if (/顶点/.test(text)) targets.push("vertex");
  if (/对称轴/.test(text)) targets.push("axis");
  if (/最小值|最大值|最值/.test(text)) targets.push("extremum");
  if (/值域/.test(text)) targets.push("range");
  if (/零点|根|x轴|x 轴/.test(text)) targets.push("roots");
  if (/开口方向|开口/.test(text)) targets.push("opening");
  return targets.length ? targets.join("+") : "overview";
}
function vertexForm(a: number, h: number, k: number): string {
  const factor = Math.abs(h) < 1e-10 ? "x" : "(x " + (h < 0 ? "+ " : "− ") + fmt(Math.abs(h)) + ")";
  const constant = Math.abs(k) < 1e-10 ? "" : (k < 0 ? " − " : " + ") + fmt(Math.abs(k));
  return fmt(a) + factor + "²" + constant;
}

export class DeterministicQuadraticProvider implements ReasoningProvider {
  async reason(submission: ProblemSubmission): Promise<StageResult<QuadraticReasoningData>> {
    const text = submission.text;
    const submissionId = submission.submission_id;

    if (submission.locale !== "zh-CN") {
      return result<QuadraticReasoningData>("unsupported", submissionId, null, [
        issue("LOCALE_NOT_SUPPORTED", "当前原型暂时只支持简体中文题目。", "error"),
      ]);
    }
    if (/不等式|方程组|两个函数|导数|三角函数|立体几何/.test(text)) {
      return result<QuadraticReasoningData>("unsupported", submissionId, null, [
        issue("PROBLEM_TYPE_NOT_SUPPORTED", "当前原型只处理单个二次函数的顶点、对称轴、开口、最值、值域和零点等性质，不处理不等式、方程组或多函数交点。", "error"),
      ]);
    }

    const matches = Array.from(text.matchAll(FUNCTION_EXPRESSION));
    if (matches.length === 0) {
      return result<QuadraticReasoningData>("needs_clarification", submissionId, null, [
        issue("FUNCTION_EXPRESSION_REQUIRED", "请在题目中明确写出一个二次函数表达式，例如：y = x² - 4x + 3。"),
      ], ["未能从题目中定位到带 y = 或 f(x) = 的二次函数表达式。"]);
    }
    if (matches.length > 1) {
      return result<QuadraticReasoningData>("needs_clarification", submissionId, null, [
        issue("MULTIPLE_FUNCTIONS_FOUND", "当前原型一次只处理一个二次函数。请明确本题需要分析的函数。"),
      ], ["题目中识别到多个函数表达式，无法确定唯一分析对象。"]);
    }

    const match = matches[0];
    const expression = match[1].trim();
    const matchStart = match.index ?? 0;
    const expressionStart = matchStart + match[0].lastIndexOf(match[1]);
    const expressionEnd = expressionStart + expression.length;
    let analysis;
    try {
      analysis = analyze(expression);
    } catch (error) {
      const message = error instanceof Error ? error.message : "表达式无法识别。";
      const unsupported = message.includes("二次项系数不能为 0") ||
        message.includes("超出当前原型") || message.includes("不支持范围");
      return result<QuadraticReasoningData>(unsupported ? "unsupported" : "needs_clarification", submissionId, null, [
        issue("QUADRATIC_PARSE_FAILED", message, unsupported ? "error" : "warning"),
      ], unsupported ? [] : ["表达式可能存在缺项、符号或格式歧义。"], [
        { kind: "text_span", start: expressionStart, end: expressionEnd, text: expression },
      ]);
    }

    const target = inferTarget(text);
    const a = analysis.a, b = analysis.b, c = analysis.c;
    const h = analysis.h, k = analysis.k, delta = analysis.delta, roots = analysis.roots;
    const form = vertexForm(a, h, k);
    const rootSummary = roots === null
      ? "判别式小于 0，图像不与 x 轴相交，没有实数零点。"
      : roots.length === 1
        ? "判别式为 0，图像与 x 轴相切，重根为 x = " + fmt(roots[0]) + "。"
        : "图像与 x 轴交于 x = " + fmt(roots[0]) + " 和 x = " + fmt(roots[1]) + "。";

    const data: QuadraticReasoningData = {
      original_problem: text,
      normalized_expression: expression,
      target,
      interpretation: {
        givens: ["二次函数：y = " + expression, "系数：a = " + fmt(a) + "，b = " + fmt(b) + "，c = " + fmt(c)],
        requested: target === "overview" ? "分析函数的主要性质" : "分析目标：" + target,
        conditions: ["a ≠ 0"],
        assumptions: ["题目中的 y = 或 f(x) = 表达式代表本题唯一需要分析的二次函数。"],
      },
      structure: [
        "一般式 y = ax² + bx + c 中，a 决定抛物线开口方向。",
        "通过配方转为顶点式，可以直接识别顶点、对称轴和最值。",
        "判别式 Δ = b² − 4ac 决定函数图像与 x 轴的交点情况。",
      ],
      strategy: {
        name: "配方法 + 判别式",
        cue: "题目给出二次函数的一般式，目标涉及函数图像或性质。",
        rationale: "配方将一般式转换为顶点式，直接呈现顶点和最值；判别式用于判断实数零点的数量，避免只凭图像估读。",
        conditions: ["a ≠ 0；本原型只处理一个显式给出的二次函数。"],
      },
      reasoning_steps: [
        { id: "step-1", statement: "识别系数：a = " + fmt(a) + "，b = " + fmt(b) + "，c = " + fmt(c) + "。", justification: "先把函数写成 y = ax² + bx + c 的一般式，明确三个系数，后续配方和判别式都以它们为依据。" },
        { id: "step-2", statement: "顶点横坐标 h = −b/(2a) = " + fmt(h) + "；纵坐标 k = c − b²/(4a) = " + fmt(k) + "。", justification: "配方的目标是把关于 x 的二次三项式改写成完全平方。平方项在 x = h 时取 0，因此顶点横坐标为 h，函数值为 k。" },
        { id: "step-3", statement: "顶点式：y = " + form + "。", justification: "顶点式 y = a(x − h)² + k 与原一般式等价，且直接显示顶点为 (h, k)、对称轴为 x = h。" },
        { id: "step-4", statement: a > 0 ? "a > 0，抛物线开口向上，顶点是最低点，最小值为 " + fmt(k) + "。" : "a < 0，抛物线开口向下，顶点是最高点，最大值为 " + fmt(k) + "。", justification: "平方项 (x − h)² 恒不小于 0。a 的正负决定平方项对函数值的影响方向，从而决定顶点是最小点还是最大点。" },
        { id: "step-5", statement: "判别式 Δ = b² − 4ac = " + fmt(delta) + "。 " + rootSummary, justification: "令 y = 0 就得到对应的一元二次方程。判别式的正、零、负分别对应两个、一个、没有实数根。" },
      ],
      conclusion: {
        vertex: { x: h, y: k },
        axis: "x = " + fmt(h),
        opening: a > 0 ? "up" : "down",
        extremum: { kind: a > 0 ? "minimum" : "maximum", value: k },
        range: "y " + (a > 0 ? "≥ " : "≤ ") + fmt(k),
        discriminant: delta,
        roots,
        root_summary: rootSummary,
      },
      analysis,
      graph: graph(analysis),
      review_status: "draft",
      engine: "deterministic-quadratic-rules-v0.1",
      limitations: [
        "当前仅支持简体中文、单个显式二次函数表达式及函数性质类问题。",
        "不支持自然语言应用题建模、图片识别、二次不等式、多函数交点或多轮辅导。",
        "这是确定性规则引擎，不是通用大语言模型推理；生成结果仍标记为 draft，未经过逐题教师审核。",
      ],
    };

    return result("success", submissionId, data, [
      issue("DRAFT_REVIEW_STATUS", "计算由确定性规则引擎完成；该解释尚未经过逐题教师审核。", "info"),
    ], [], [{ kind: "text_span", start: expressionStart, end: expressionEnd, text: expression }]);
  }
}
