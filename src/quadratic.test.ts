import { describe, expect, it } from "vitest";
import { analyze, fmt, graph } from "./quadratic";

describe("quadratic analyzer", () => {
  it("formats small and large values without rounding them to zero", () => {
    expect(fmt(0.00001)).toBe("0.00001");
    expect(fmt(1_000_000)).toBe("1000000");
  });

  it("calculates an upward parabola", () => {
    const result = analyze("y = x² - 4x + 3");
    expect(result.h).toBe(2);
    expect(result.k).toBe(-1);
    expect(result.roots).toEqual([1, 3]);
  });

  it("calculates a downward parabola without real roots", () => {
    const result = analyze("y=-2x^2+4x-5");
    expect(result.h).toBe(1);
    expect(result.k).toBe(-3);
    expect(result.roots).toBeNull();
  });

  it("handles a repeated root", () => {
    expect(analyze("x^2-2x+1").roots).toEqual([1]);
  });

  it("accepts decimal and omitted unit coefficients", () => {
    const result = analyze("f(x)=0.5x²+x-1");
    expect(result.a).toBe(0.5);
    expect(result.b).toBe(1);
    expect(result.c).toBe(-1);
  });

  it("accepts explicit multiplication symbols", () => {
    const result = analyze("y=2*x²+3*x+1");
    expect(result.a).toBe(2);
    expect(result.b).toBe(3);
    expect(result.c).toBe(1);
  });

  it("combines repeated like terms", () => {
    const result = analyze("x²+x²-4x+3");
    expect(result.a).toBe(2);
    expect(result.h).toBe(1);
  });

  it.each([
    "x^3+2",
    "2x+1",
    "x²+",
    "x²+-4x",
    "x²--4x",
    "x²x+1",
    "x²+foo",
    "0x²+2x+1",
    "x²+1/2",
  ])("rejects unsupported or malformed input: %s", (input) => {
    expect(() => analyze(input)).toThrow();
  });

  it("rejects coefficients outside the supported range", () => {
    expect(() => analyze("1000001x²+1")).toThrow();
  });

  it("uses a numerically stable formula for roots with very different magnitudes", () => {
    const result = analyze("x²+1000000x+1");
    expect(result.roots).not.toBeNull();
    expect(result.roots![0]).toBeCloseTo(-999999.999999, 5);
    expect(result.roots![1]).toBeCloseTo(-0.000001, 10);
  });

  it("shows the y-axis only when x=0 is inside the plotted range", () => {
    const nearOrigin = graph(analyze("x²-4x+3"));
    const farFromOrigin = graph(analyze("x²-200x+9999"));
    expect(nearOrigin.showYAxis).toBe(true);
    expect(farFromOrigin.showYAxis).toBe(false);
  });
});
