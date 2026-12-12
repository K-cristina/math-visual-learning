import { describe, expect, it } from "vitest";
import { DeterministicQuadraticProvider } from "./reasoner.js";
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
    expect(output.data?.conclusion.roots).toEqual([1, 3]);
    expect(output.data?.conclusion.discriminant).toBe(4);
    expect(output.data?.conclusion.extremum).toEqual({ kind: "minimum", value: -1 });
    expect(output.data?.conclusion.range).toBe("y ≥ -1");
    expect(output.data?.review_status).toBe("draft");
    expect(output.provenance[0].text).toBe("x² - 4x + 3");
  });

  it("derives the maximum and range for a downward parabola", async () => {
    const output = await provider.reason(submission("已知 y=-2x²+4x-5，求最大值和值域。"));
    expect(output.status).toBe("success");
    expect(output.data?.conclusion.vertex).toEqual({ x: 1, y: -3 });
    expect(output.data?.conclusion.extremum).toEqual({ kind: "maximum", value: -3 });
    expect(output.data?.conclusion.range).toBe("y ≤ -3");
    expect(output.data?.conclusion.roots).toBeNull();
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
    expect(output.data?.conclusion.roots).toEqual([1, 3]);
  });

  it("returns unsupported for quadratic inequalities in this first text slice", async () => {
    const output = await provider.reason(submission("解不等式 y = x² - 4x + 3 > 0。"));
    expect(output.status).toBe("unsupported");
  });

  it("preserves the original problem text", async () => {
    const text = "已知函数 f(x)=0.5x²+x-1，求值域。";
    const output = await provider.reason(submission(text));
    expect(output.data?.original_problem).toBe(text);
    expect(output.data?.analysis.a).toBe(0.5);
  });
});
