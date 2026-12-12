import { describe, expect, it } from "vitest";
import { classifyProblem, extractExpressions, recognizeTargets } from "./intake.js";

describe("natural-language intake", () => {
  it("rejects inequality tasks without guessing an expression", () => {
    const classification = classifyProblem("解 x²-4x+3<0。");
    expect(classification.status).toBe("unsupported");
    expect(classification.code).toBe("INEQUALITY_NOT_SUPPORTED");
  });

  it("rejects non-quadratic topics", () => {
    expect(classifyProblem("求函数的导数。").status).toBe("unsupported");
    expect(classifyProblem("求 y=x²-4x+3 的积分。").status).toBe("unsupported");
  });

  it("does not reject an x-axis intersection request", () => {
    expect(classifyProblem("求 y=x²-4x+3 与 x 轴的交点。").status).toBe("supported");
  });

  it("extracts one expression and its exact source span", () => {
    const text = "已知二次函数 y=x²-4x+3，求顶点。";
    const matches = extractExpressions(text);
    expect(matches).toHaveLength(1);
    expect(matches[0].expression).toBe("x²-4x+3");
    expect(text.slice(matches[0].start, matches[0].end)).toBe(matches[0].expression);
  });

  it("finds multiple candidate expressions instead of choosing one", () => {
    expect(extractExpressions("已知 y=x²-4x+3 和 y=x+1，求交点。")).toHaveLength(2);
  });

  it("recognizes all bounded targets without dropping any", () => {
    expect(recognizeTargets("求顶点坐标和对称轴。").targets).toEqual(["vertex", "axis"]);
    expect(recognizeTargets("求最小值和最小值点。").targets).toEqual(["extremum", "vertex"]);
    expect(recognizeTargets("求值域和开口方向。").targets).toEqual(["range", "opening"]);
    expect(recognizeTargets("求与 x 轴的交点。").targets).toEqual(["roots"]);
    expect(recognizeTargets("求函数的根。").targets).toEqual(["roots"]);
  });

  it("does not treat unrelated words as targets", () => {
    expect(recognizeTargets("根据图像说明函数的性质。").targets).toEqual([]);
    expect(recognizeTargets("求两条直线的交点。").targets).toEqual([]);
    expect(recognizeTargets("已知函数，分析主要性质。").primary).toBeNull();
  });
});
