import { fmt, type Analysis } from "../src/quadratic.js";
import type { QuadraticTarget, TargetAnswer } from "../src/contracts.js";
import { targetLabel } from "./intake.js";

type Step = { id: string; statement: string; justification: string };
type Strategy = { name: string; cue: string; rationale: string; conditions: string[] };

export interface ExplanationPlan {
  requested: string;
  structure: string[];
  strategy: Strategy;
  reasoning_steps: Step[];
  answers: TargetAnswer[];
}

export function vertexForm(a: number, h: number, k: number): string {
  const factor = Math.abs(h) < 1e-10 ? "x" : "(x " + (h < 0 ? "+ " : "− ") + fmt(Math.abs(h)) + ")";
  const constant = Math.abs(k) < 1e-10 ? "" : (k < 0 ? " − " : " + ") + fmt(Math.abs(k));
  return fmt(a) + factor + "²" + constant;
}

const STRUCTURE_BY_TARGET: Record<QuadraticTarget, string> = {
  vertex: "配方得到顶点式 y = a(x − h)² + k，可以直接读出顶点坐标 (h, k)。",
  axis: "对称轴是过顶点且垂直于 x 轴的直线 x = h，其中 h = −b/(2a)。",
  extremum: "平方项恒不小于 0，二次项系数 a 的正负决定顶点是最小点还是最大点。",
  range: "值域由开口方向与顶点纵坐标共同决定，端点就是顶点的函数值。",
  roots: "令 y = 0 后，判别式 Δ = b² − 4ac 决定实数零点的数量。",
  opening: "二次项系数 a 的正负直接决定抛物线的开口方向。",
};

const STRATEGY_BY_TARGET: Record<QuadraticTarget, Pick<Strategy, "name" | "rationale">> = {
  vertex: {
    name: "配方法 → 顶点式",
    rationale: "题目问顶点，就把一般式化成顶点式。顶点式中的 h 和 k 直接给出顶点坐标，避免只凭图像估读。",
  },
  axis: {
    name: "对称轴公式 h = −b/(2a)",
    rationale: "题目问对称轴，直接用系数计算 h。配方也能验证：x = h ± t 时函数值相同，所以图像关于 x = h 左右对称。",
  },
  extremum: {
    name: "顶点式 + 开口方向",
    rationale: "题目问最值，先由顶点确定可能取得极值的点，再用 a 的正负判断它是最小值还是最大值。",
  },
  range: {
    name: "顶点纵坐标 + 开口方向",
    rationale: "题目问值域，需要同时知道端点和方向：顶点给出边界 k，a 的正负决定取 y ≥ k 还是 y ≤ k。",
  },
  roots: {
    name: "令 y = 0 + 判别式",
    rationale: "题目问零点或与 x 轴的交点，先令 y = 0 得到一元二次方程，再用判别式准确区分两个、一个或没有实数根。",
  },
  opening: {
    name: "读取二次项系数",
    rationale: "题目只问开口方向，因此只需判断 a 的正负；这一步也是后续最值与值域判断的基础。",
  },
};

export function buildExplanation(analysis: Analysis, targets: QuadraticTarget[]): ExplanationPlan {
  const { a, b, c, h, k, delta, roots } = analysis;
  const form = vertexForm(a, h, k);
  const upward = a > 0;
  const labels = targets.map(targetLabel);
  const rootCase = roots === null ? "none" : roots.length === 1 ? "repeated" : "two";
  const rootSign = rootCase === "two" ? "> 0" : rootCase === "repeated" ? "= 0（在数值容差内）" : "< 0";
  const rootSummary = roots === null
    ? "判别式小于 0，图像不与 x 轴相交，没有实数零点。"
    : roots.length === 1
      ? "判别式为 0，图像与 x 轴相切，重根为 x = " + fmt(roots[0]) + "。"
      : "图像与 x 轴交于 x = " + fmt(roots[0]) + " 和 x = " + fmt(roots[1]) + "。";

  const stepBuilders: Record<QuadraticTarget | "common", () => Step[]> = {
    common: () => [{
      id: "step-coefficients",
      statement: "识别系数：a = " + fmt(a) + "，b = " + fmt(b) + "，c = " + fmt(c) + "。",
      justification: "先把函数写成 y = ax² + bx + c 的一般式，明确三个系数；后续配方和判别式都以它们为依据。",
    }],
    vertex: () => [
      {
        id: "step-vertex",
        statement: "顶点横坐标 h = −b/(2a) = " + fmt(h) + "；纵坐标 k = c − b²/(4a) = " + fmt(k) + "。",
        justification: "配方是把二次三项式改写成完全平方。平方项在 x = h 时取 0，此时函数值为 k。",
      },
      {
        id: "step-vertex-form",
        statement: "顶点式：y = " + form + "。",
        justification: "顶点式与原一般式等价，并把顶点 (h, k) 直接写在式子里。",
      },
      {
        id: "step-vertex-graph",
        statement: "图像上顶点为 (" + fmt(h) + ", " + fmt(k) + ")。",
        justification: "平方项 (x − h)² 恒不小于 0，所以图像在 x = h 处达到边界位置；这一点就是抛物线的顶点。",
      },
    ],
    axis: () => [{
      id: "step-axis",
      statement: "对称轴由 h = −b/(2a) = " + fmt(h) + " 得到，即直线 x = " + fmt(h) + "。",
      justification: "写成 y = a(x − h)² + k 后，x = h + t 与 x = h − t 的函数值相等，因此图像关于这条竖直直线左右对称。",
    }],
    extremum: () => [{
      id: "step-extremum",
      statement: a > 0
        ? "a = " + fmt(a) + " > 0，开口向上，顶点是最低点，最小值为 " + fmt(k) + "。"
        : "a = " + fmt(a) + " < 0，开口向下，顶点是最高点，最大值为 " + fmt(k) + "。",
      justification: "顶点式中 (x − h)² 恒不小于 0；a 为正时函数值不小于 k，a 为负时函数值不大于 k，等号都在 x = h 时取得。",
    }],
    range: () => [{
      id: "step-range",
      statement: "顶点纵坐标为 " + fmt(k) + "，开口" + (upward ? "向上，因此值域为 y ≥ " : "向下，因此值域为 y ≤ ") + fmt(k) + "。",
      justification: "平方项恒不小于 0，且等号可以取到；所以边界值 k 包含在值域内，方向由 a 的正负决定。",
    }],
    roots: () => [
      {
        id: "step-roots-set",
        statement: "令 y = 0，得到一元二次方程 " + fmt(a) + "x² + " + fmt(b) + "x + " + fmt(c) + " = 0。",
        justification: "零点就是图像与 x 轴交点的横坐标，此时函数值等于 0。",
      },
      {
        id: "step-roots-discriminant",
        statement: "判别式 Δ = b² − 4ac = " + fmt(delta) + "。" + rootSummary,
        justification: "Δ > 0 时有两个不相等的实数根，Δ = 0 时有一个重根，Δ < 0 时没有实数根；这比只看图像更准确。",
      },
    ],
    opening: () => [{
      id: "step-opening",
      statement: "二次项系数 a = " + fmt(a) + (upward ? " > 0，抛物线开口向上。" : " < 0，抛物线开口向下。"),
      justification: "当 |x| 增大时，ax² 主导函数值变化；a 的正负决定图像两端向上还是向下延伸。",
    }],
  };

  const overviewTargets: QuadraticTarget[] = ["vertex", "axis", "extremum", "range", "roots", "opening"];
  const answerTargets = targets.length ? targets : overviewTargets;
  const steps: Step[] = [];
  const seen = new Set<string>();
  for (const key of ["common", ...answerTargets] as Array<QuadraticTarget | "common">) {
    for (const step of stepBuilders[key]()) {
      if (!seen.has(step.id)) {
        seen.add(step.id);
        steps.push(step);
      }
    }
  }

  const answerBuilders: Record<QuadraticTarget, () => TargetAnswer> = {
    vertex: () => ({
      target: "vertex",
      label: targetLabel("vertex"),
      answer: "顶点坐标为 (" + fmt(h) + ", " + fmt(k) + ")。",
      reasoning: "顶点式为 y = " + form + "。平方项在 x = " + fmt(h) + " 时为 0，此时 y = " + fmt(k) + "，所以顶点是 (" + fmt(h) + ", " + fmt(k) + ")。",
    }),
    axis: () => ({
      target: "axis",
      label: targetLabel("axis"),
      answer: "对称轴为直线 x = " + fmt(h) + "。",
      reasoning: "由 h = −b/(2a) = " + fmt(h) + " 得到对称轴。写成顶点式后，x = h ± t 的函数值相同，图像关于 x = h 左右对称。",
    }),
    extremum: () => ({
      target: "extremum",
      label: targetLabel("extremum"),
      answer: (upward ? "最小值为 " : "最大值为 ") + fmt(k) + "，在 x = " + fmt(h) + " 时取得。",
      reasoning: "a = " + fmt(a) + (upward ? " > 0，顶点式中的平方项非负，所以 y ≥ k；" : " < 0，顶点式中的平方项非负，所以 y ≤ k；") + "等号在 x = h 时成立。",
    }),
    range: () => ({
      target: "range",
      label: targetLabel("range"),
      answer: "值域为 y " + (upward ? "≥ " : "≤ ") + fmt(k) + "。",
      reasoning: "顶点纵坐标给出边界 " + fmt(k) + "，开口" + (upward ? "向上时函数值不小于该边界" : "向下时函数值不大于该边界") + "，且边界可以取到。",
    }),
    roots: () => ({
      target: "roots",
      label: targetLabel("roots"),
      answer: roots === null
        ? "没有实数零点，图像与 x 轴不相交。"
        : roots.length === 1
          ? "有一个重根 x = " + fmt(roots[0]) + "，图像与 x 轴相切于 (" + fmt(roots[0]) + ", 0)。"
          : "有两个实数零点 x = " + fmt(roots[0]) + " 和 x = " + fmt(roots[1]) + "，与 x 轴交于 (" + fmt(roots[0]) + ", 0)、(" + fmt(roots[1]) + ", 0)。",
      reasoning: "令 y = 0 得到一元二次方程。判别式 Δ = b² − 4ac = " + fmt(delta) + " " + rootSign + "，所以" + (rootCase === "two" ? "有两个不相等的实数根。" : rootCase === "repeated" ? "有一个重根。" : "没有实数根。"),
    }),
    opening: () => ({
      target: "opening",
      label: targetLabel("opening"),
      answer: upward ? "抛物线开口向上。" : "抛物线开口向下。",
      reasoning: "二次项系数 a = " + fmt(a) + (upward ? " > 0，所以抛物线两端向上延伸。" : " < 0，所以抛物线两端向下延伸。"),
    }),
  };
  const answers = answerTargets.map((target) => answerBuilders[target]());

  const structure = targets.length
    ? [...new Set(targets.map((target) => STRUCTURE_BY_TARGET[target]))]
    : [
        "一般式 y = ax² + bx + c 中的系数是计算所有性质的共同依据。",
        "配方得到顶点式，可以直接识别顶点、对称轴和最值。",
        "判别式 Δ = b² − 4ac 决定函数图像与 x 轴的交点情况。",
      ];

  const strategies = targets.map((target) => STRATEGY_BY_TARGET[target]);
  const strategy: Strategy = {
    name: [...new Set(strategies.map((item) => item.name))].join(" + "),
    cue: targets.length ? "题目明确要求：" + labels.join("、") + "。" : "题目未指定具体目标，需要分析函数的主要性质。",
    rationale: targets.length
      ? [...new Set(strategies.map((item) => item.rationale))].join(" ")
      : "配方给出顶点与最值，判别式给出与 x 轴的交点；两者使用同一组系数，结论保持一致。",
    conditions: ["a ≠ 0；本原型只处理一个显式给出的二次函数。"],
  };

  return {
    requested: targets.length ? "请求目标：" + labels.join("、") : "未指定具体目标，进行一般二次函数性质分析",
    structure,
    strategy,
    reasoning_steps: steps,
    answers,
  };
}
