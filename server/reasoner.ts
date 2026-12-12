import { analyze, fmt, graph } from "../src/quadratic.js";
import type { ProblemSubmission, QuadraticReasoningData, StageIssue, StageResult } from "../src/contracts.js";
import { buildExplanation } from "./explanation.js";
import { classifyProblem, extractExpressions, recognizeTargets } from "./intake.js";

export interface ReasoningProvider {
  reason(submission: ProblemSubmission): Promise<StageResult<QuadraticReasoningData>>;
}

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

export class DeterministicQuadraticProvider implements ReasoningProvider {
  async reason(submission: ProblemSubmission): Promise<StageResult<QuadraticReasoningData>> {
    const text = submission.text;
    const submissionId = submission.submission_id;

    if (submission.locale !== "zh-CN") {
      return result<QuadraticReasoningData>("unsupported", submissionId, null, [
        issue("LOCALE_NOT_SUPPORTED", "当前原型暂时只支持简体中文题目。", "error"),
      ]);
    }

    const classification = classifyProblem(text);
    if (classification.status === "unsupported") {
      return result<QuadraticReasoningData>("unsupported", submissionId, null, [
        issue(classification.code ?? "PROBLEM_TYPE_NOT_SUPPORTED", classification.message ?? "当前原型不支持这类题目。", "error"),
      ]);
    }

    const expressions = extractExpressions(text);
    if (expressions.length === 0) {
      return result<QuadraticReasoningData>("needs_clarification", submissionId, null, [
        issue("FUNCTION_EXPRESSION_REQUIRED", "请在题目中明确写出一个二次函数表达式，例如：y = x² - 4x + 3。"),
      ], ["未能从题目中定位到带 y = 或 f(x) = 的二次函数表达式。"]);
    }
    if (expressions.length > 1) {
      return result<QuadraticReasoningData>("needs_clarification", submissionId, null, [
        issue("MULTIPLE_FUNCTIONS_FOUND", "当前原型一次只处理一个二次函数。请明确本题需要分析的函数。"),
      ], ["题目中识别到多个函数表达式，无法确定唯一分析对象。"]);
    }

    const { expression, start: expressionStart, end: expressionEnd } = expressions[0];
    let analysis;
    try {
      analysis = analyze(expression);
    } catch (error) {
      const message = error instanceof Error ? error.message : "表达式无法识别。";
      const unsupported = message.includes("二次项系数不能为 0") ||
        message.includes("超出当前原型") || message.includes("不支持范围") ||
        message.includes("稳定计算范围");
      return result<QuadraticReasoningData>(unsupported ? "unsupported" : "needs_clarification", submissionId, null, [
        issue("QUADRATIC_PARSE_FAILED", message, unsupported ? "error" : "warning"),
      ], unsupported ? [] : ["表达式可能存在缺项、符号或格式歧义。"], [
        { kind: "text_span", start: expressionStart, end: expressionEnd, text: expression },
      ]);
    }

    const recognition = recognizeTargets(text);
    const targets = recognition.targets;
    const explanation = buildExplanation(analysis, targets);
    const a = analysis.a, h = analysis.h, k = analysis.k, delta = analysis.delta, roots = analysis.roots;
    const rootSummary = roots === null
      ? "判别式小于 0，图像不与 x 轴相交，没有实数零点。"
      : roots.length === 1
        ? "判别式为 0，图像与 x 轴相切，重根为 x = " + fmt(roots[0]) + "。"
        : "图像与 x 轴交于 x = " + fmt(roots[0]) + " 和 x = " + fmt(roots[1]) + "。";

    const data: QuadraticReasoningData = {
      original_problem: text,
      normalized_expression: expression,
      target: targets.length ? targets.join("+") : "overview",
      targets,
      primary_target: recognition.primary ?? "overview",
      target_labels: recognition.labels,
      answers: explanation.answers,
      interpretation: {
        givens: ["二次函数：y = " + expression, "系数：a = " + fmt(a) + "，b = " + fmt(analysis.b) + "，c = " + fmt(analysis.c)],
        requested: explanation.requested,
        conditions: ["a ≠ 0"],
        assumptions: ["题目中的 y = 或 f(x) = 表达式代表本题唯一需要分析的二次函数。"],
      },
      structure: explanation.structure,
      strategy: explanation.strategy,
      reasoning_steps: explanation.reasoning_steps,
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
      engine: "deterministic-quadratic-rules-v0.2",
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
