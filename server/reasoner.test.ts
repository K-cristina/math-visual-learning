import { describe, expect, it } from "vitest";
import { DeterministicQuadraticProvider } from "./reasoner.js";
import { graph } from "../src/quadratic.js";
import type { ProblemSubmission } from "../src/contracts.js";

function submission(text: string): ProblemSubmission {
  return {
    submission_id: "test-submission", input_kind: "text", text, locale: "zh-CN",
    declared_topic: "quadratic-functions", submitted_at: "2026-12-12T00:00:00.000Z",
  };
}

describe("deterministic quadratic reasoning provider", () => {
  const provider = new DeterministicQuadraticProvider();

  it("interprets a natural-language request containing one explicit quadratic function", async () => {
    const output = await provider.reason(submission("已知二次函数 y = x² - 4x + 3，求顶点坐标、对称轴和最小值。"));
    expect(output.status).toBe("success");
    expect(output.data?.analysis.h).toBe(2);
    expect(output.data?.analysis.k).toBe(-1);
    expect(output.data?.analysis.roots).toEqual([1, 3]);
    expect(output.data?.conclusion.discriminant).toBe(4);
    expect(output.data?.conclusion.extremum).toEqual({ kind: "minimum", value: -1 });
    expect(output.data?.conclusion.range).toBe("y ≥ -1");
    expect(output.data?.review_status).toBe("draft");
    expect(output.data?.targets).toEqual(["vertex", "axis", "extremum"]);
    expect(output.provenance[0].text).toBe("x² - 4x + 3");
  });

  it("derives the maximum and range for a downward parabola", async () => {
    const output = await provider.reason(submission("已知 y=-2x²+4x-5，求最大值和值域。"));
    expect(output.status).toBe("success");
    expect(output.data?.conclusion.vertex).toEqual({ x: 1, y: -3 });
    expect(output.data?.conclusion.extremum).toEqual({ kind: "maximum", value: -3 });
    expect(output.data?.conclusion.range).toBe("y ≤ -3");
    expect(output.data?.conclusion.roots).toBeNull();
    expect(output.data?.answers.map((item) => item.target)).toEqual(["extremum", "range"]);
  });

  it("returns needs_clarification when no explicit function is present", async () => {
    const output = await provider.reason(submission("求一个开口向上的二次函数的顶点。"));
    expect(output.status).toBe("needs_clarification");
    expect(output.data).toBeNull();
  });

  it("does not silently choose between multiple functions", async () => {
    const output = await provider.reason(submission("已知 y=x²-4x+3 和 f(x)=x²+2，求它们的性质。"));
    expect(output.status).toBe("needs_clarification");
    expect(output.uncertainty.length).toBeGreaterThan(0);
  });

  it("supports requests for x-axis intersections", async () => {
    const output = await provider.reason(submission("求函数 y=x²-4x+3 与 x 轴的交点。"));
    expect(output.status).toBe("success");
    expect(output.data?.target).toContain("roots");
    expect(output.data?.targets).toEqual(["roots"]);
    expect(output.data?.conclusion.roots).toEqual([1, 3]);
    expect(output.data?.answers[0].answer).toContain("x = 1");
    expect(output.data?.reasoning_steps.map((step) => step.id)).toContain("step-roots-discriminant");
    expect(output.data?.reasoning_steps.map((step) => step.id)).not.toContain("step-range");
  });

  it("returns unsupported for quadratic inequalities in this first text slice", async () => {
    const output = await provider.reason(submission("解不等式 y = x² - 4x + 3 > 0。"));
    expect(output.status).toBe("unsupported");
    expect(output.issues[0].code).toBe("INEQUALITY_NOT_SUPPORTED");
  });

  it("preserves the original problem text", async () => {
    const text = "已知函数 f(x)=0.5x²+x-1，求值域。";
    const output = await provider.reason(submission(text));
    expect(output.data?.original_problem).toBe(text);
    expect(output.data?.analysis.a).toBe(0.5);
  });
});

describe("required mathematical fixtures", () => {
  const provider = new DeterministicQuadraticProvider();

  it("upward parabola with positive discriminant prioritizes the requested vertex", async () => {
    const output = await provider.reason(submission("已知二次函数 y=x²-4x+3，求顶点坐标。"));
    expect(output.status).toBe("success");
    expect(output.data?.targets).toEqual(["vertex"]);
    expect(output.data?.primary_target).toBe("vertex");
    expect(output.data?.answers[0]).toMatchObject({ target: "vertex", label: "顶点" });
    expect(output.data?.answers[0].answer).toContain("(2, -1)");
    expect(output.data?.reasoning_steps.map((step) => step.id)).toContain("step-vertex-form");
    expect(output.data?.reasoning_steps.map((step) => step.id)).not.toContain("step-roots-discriminant");
  });

  it("downward parabola axis request explains h = -b/(2a)", async () => {
    const output = await provider.reason(submission("函数 y=-2x²+4x-5 的对称轴是什么？"));
    expect(output.status).toBe("success");
    expect(output.data?.targets).toEqual(["axis"]);
    expect(output.data?.answers[0].answer).toBe("对称轴为直线 x = 1。");
    expect(output.data?.answers[0].reasoning).toContain("−b/(2a)");
    expect(output.data?.reasoning_steps.map((step) => step.id)).toEqual(["step-coefficients", "step-axis"]);
  });

  it("keeps multiple requested targets in priority order", async () => {
    const output = await provider.reason(submission("求 y=x²-4x+3 的最小值和最小值点。"));
    expect(output.status).toBe("success");
    expect(output.data?.targets).toEqual(["extremum", "vertex"]);
    expect(output.data?.target_labels).toEqual(["最值", "顶点"]);
    expect(output.data?.answers.map((item) => item.target)).toEqual(["extremum", "vertex"]);
    expect(output.data?.answers[0].answer).toContain("最小值为 -1");
    expect(output.data?.answers[1].answer).toContain("(2, -1)");
  });

  it("returns the correct range interval", async () => {
    const output = await provider.reason(submission("已知 y=x²-4x+3，写出值域。"));
    expect(output.status).toBe("success");
    expect(output.data?.targets).toEqual(["range"]);
    expect(output.data?.answers[0].answer).toBe("值域为 y ≥ -1。");
  });

  it("reports no real roots when the discriminant is negative", async () => {
    const output = await provider.reason(submission("求 y=x²+x+1 的零点。"));
    expect(output.status).toBe("success");
    expect(output.data?.conclusion.discriminant).toBe(-3);
    expect(output.data?.conclusion.roots).toBeNull();
    expect(output.data?.answers[0].answer).toContain("没有实数零点");
  });

  it("reports a repeated root when the discriminant is zero", async () => {
    const output = await provider.reason(submission("求 y=x²-2x+1 的零点。"));
    expect(output.status).toBe("success");
    expect(output.data?.conclusion.discriminant).toBe(0);
    expect(output.data?.conclusion.roots).toEqual([1]);
    expect(output.data?.answers[0].answer).toContain("重根");
  });

  it("handles decimal coefficients", async () => {
    const output = await provider.reason(submission("已知 f(x)=0.5x²+x-1，求值域。"));
    expect(output.status).toBe("success");
    expect(output.data?.analysis.a).toBe(0.5);
    expect(output.data?.conclusion.vertex).toEqual({ x: -1, y: -1.5 });
    expect(output.data?.answers[0].answer).toBe("值域为 y ≥ -1.5。");
  });

  it("handles a missing linear term", async () => {
    const output = await provider.reason(submission("已知 y=x²-4，求顶点。"));
    expect(output.status).toBe("success");
    expect(output.data?.analysis.b).toBe(0);
    expect(output.data?.answers[0].answer).toContain("(0, -4)");
  });

  it("handles a missing constant term", async () => {
    const output = await provider.reason(submission("已知 y=x²-4x，求对称轴。"));
    expect(output.status).toBe("success");
    expect(output.data?.analysis.c).toBe(0);
    expect(output.data?.answers[0].answer).toBe("对称轴为直线 x = 2。");
    expect(output.data?.conclusion.roots).toEqual([0, 4]);
  });

  it("asks for clarification when the function expression is missing", async () => {
    const output = await provider.reason(submission("已知二次函数，求它的顶点。"));
    expect(output.status).toBe("needs_clarification");
    expect(output.issues[0].code).toBe("FUNCTION_EXPRESSION_REQUIRED");
  });

  it("asks for clarification when multiple candidate expressions exist", async () => {
    const output = await provider.reason(submission("已知 y=x²-4x+3 和 y=x+1，求交点。"));
    expect(output.status).toBe("needs_clarification");
    expect(output.issues[0].code).toBe("MULTIPLE_FUNCTIONS_FOUND");
  });

  it("rejects an inequality written without the word 不等式", async () => {
    const output = await provider.reason(submission("解 x²-4x+3<0。"));
    expect(output.status).toBe("unsupported");
  });

  it("rejects a non-quadratic task", async () => {
    const output = await provider.reason(submission("求函数的导数。"));
    expect(output.status).toBe("unsupported");
    expect(output.issues[0].code).toBe("PROBLEM_TYPE_NOT_SUPPORTED");
  });

  it("labels general analysis clearly when no target is requested", async () => {
    const output = await provider.reason(submission("已知函数 y=x²-4x+3，分析它的性质。"));
    expect(output.status).toBe("success");
    expect(output.data?.target).toBe("overview");
    expect(output.data?.targets).toEqual([]);
    expect(output.data?.primary_target).toBe("overview");
    expect(output.data?.interpretation.requested).toContain("未指定具体目标");
    expect(output.data?.reasoning_steps.map((step) => step.id)).toContain("step-roots-discriminant");
  });

  it("uses one coefficient set for the explanation and the graph", async () => {
    const output = await provider.reason(submission("已知 y=x²-4x+3，求顶点。"));
    const data = output.data!;
    expect(data.graph).toEqual(graph(data.analysis));
    expect(data.graph.vertexX).toBeGreaterThan(0);
    expect(data.normalized_expression).toBe("x²-4x+3");
    const span = output.provenance[0];
    expect(output.data?.original_problem.slice(span.start, span.end)).toBe(span.text);
  });
});
