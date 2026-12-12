import type { QuadraticTarget } from "../src/contracts.js";

const NUMBER = "(?:\\d+(?:\\.\\d*)?|\\.\\d+)";
const VARIABLE_TERM = "(?:" + NUMBER + ")?\\*?x(?:\\^2|²)?";
const TERM = "(?:" + VARIABLE_TERM + "|" + NUMBER + ")";
const POLYNOMIAL = "[+\\-−–]?" + TERM + "(?:\\s*[+\\-−–]\\s*" + TERM + ")*";
const FUNCTION_EXPRESSION = new RegExp(
  "(?:y|f\\s*\\(\\s*x\\s*\\))\\s*=\\s*(" + POLYNOMIAL + ")",
  "gi",
);

export interface ExpressionSpan {
  expression: string;
  start: number;
  end: number;
}

export interface ProblemClassification {
  status: "supported" | "unsupported";
  code?: string;
  message?: string;
}

export interface TargetRecognition {
  targets: QuadraticTarget[];
  primary: QuadraticTarget | null;
  labels: string[];
}

const UNSUPPORTED_PATTERNS: Array<{ pattern: RegExp; code: string; message: string }> = [
  {
    pattern: /不等式|解集|[<>≤≥≦≧]/,
    code: "INEQUALITY_NOT_SUPPORTED",
    message: "当前原型只处理求函数性质的问题，不处理不等式或解集。请改成求顶点、对称轴、最值、值域、零点或开口方向。",
  },
  {
    pattern: /导数|微分|积分|三角函数|立体几何|方程组|向量|复数|概率|统计|数列/,
    code: "PROBLEM_TYPE_NOT_SUPPORTED",
    message: "当前原型只处理单个二次函数的顶点、对称轴、开口方向、最值、值域和零点，不处理导数或其他数学主题。",
  },
];

const TARGET_LABELS: Record<QuadraticTarget, string> = {
  vertex: "顶点",
  axis: "对称轴",
  extremum: "最值",
  range: "值域",
  roots: "零点",
  opening: "开口方向",
};

const TARGET_PATTERNS: Array<{ target: QuadraticTarget; patterns: RegExp[] }> = [
  { target: "vertex", patterns: [/顶点坐标/, /最小值点/, /最大值点/, /顶点/] },
  { target: "axis", patterns: [/对称轴/] },
  { target: "extremum", patterns: [/最大值/, /最小值/, /最值/] },
  { target: "range", patterns: [/值域/] },
  { target: "roots", patterns: [/零点/, /根(?!据|号)/, /x\s*轴[^，。；？]{0,8}交点/, /(?:与|和)\s*x\s*轴/] },
  { target: "opening", patterns: [/开口方向/, /开口/] },
];

export function targetLabel(target: QuadraticTarget): string {
  return TARGET_LABELS[target];
}

/** Reject problem types outside the bounded quadratic-property slice before parsing. */
export function classifyProblem(text: string): ProblemClassification {
  for (const entry of UNSUPPORTED_PATTERNS) {
    if (entry.pattern.test(text)) {
      return { status: "unsupported", code: entry.code, message: entry.message };
    }
  }
  return { status: "supported" };
}

/** Extract every explicitly written y = ... / f(x) = ... expression with its source span. */
export function extractExpressions(text: string): ExpressionSpan[] {
  return Array.from(text.matchAll(FUNCTION_EXPRESSION)).map((match) => {
    const captured = match[1];
    const trimmed = captured.trim();
    const leadingInMatch = match[0].indexOf(captured) + (captured.length - captured.trimStart().length);
    const start = (match.index ?? 0) + leadingInMatch;
    return { expression: trimmed, start, end: start + trimmed.length };
  });
}

/** Recognize bounded targets and keep their order of first appearance in the problem. */
export function recognizeTargets(text: string): TargetRecognition {
  const found: Array<{ target: QuadraticTarget; index: number }> = [];
  for (const entry of TARGET_PATTERNS) {
    const indexes = entry.patterns
      .map((pattern) => text.search(pattern))
      .filter((index) => index >= 0);
    if (indexes.length) found.push({ target: entry.target, index: Math.min(...indexes) });
  }
  found.sort((left, right) => left.index - right.index);
  const targets = found.map((item) => item.target);
  return {
    targets,
    primary: targets[0] ?? null,
    labels: targets.map(targetLabel),
  };
}
