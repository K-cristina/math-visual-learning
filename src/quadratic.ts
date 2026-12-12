export type Analysis = {
  a: number; b: number; c: number;
  h: number; k: number; delta: number;
  roots: number[] | null;
};

const NUMBER = "(?:\\d+(?:\\.\\d*)?|\\.\\d+)";
const MAX_COEFFICIENT = 1_000_000;

export function analyze(input: string): Analysis {
  let source = input
    .toLowerCase()
    .replace(/²/g, "^2")
    .replace(/[−–]/g, "-")
    .replace(/\s+/g, "")
    .replace(/\*/g, "");

  source = source.replace(/^(?:y|f\(x\))=/, "");
  if (!source) throw new Error("请输入二次函数表达式。");

  let index = 0;
  let a = 0, b = 0, c = 0;
  let termCount = 0;

  while (index < source.length) {
    let sign = 1;
    if (source[index] === "+" || source[index] === "-") {
      sign = source[index] === "-" ? -1 : 1;
      index += 1;
    } else if (termCount > 0) {
      throw new Error("各项之间必须使用 + 或 − 连接。");
    }

    const rest = source.slice(index);
    const quadratic = new RegExp("^(" + NUMBER + ")?x\\^2").exec(rest);
    const linear = new RegExp("^(" + NUMBER + ")?x").exec(rest);
    const constant = new RegExp("^(" + NUMBER + ")").exec(rest);

    if (quadratic) {
      a += sign * (quadratic[1] === undefined ? 1 : Number(quadratic[1]));
      index += quadratic[0].length;
    } else if (linear) {
      b += sign * (linear[1] === undefined ? 1 : Number(linear[1]));
      index += linear[0].length;
    } else if (constant) {
      c += sign * Number(constant[1]);
      index += constant[0].length;
    } else {
      throw new Error("表达式格式不完整或包含不支持的符号。请使用例如 x² - 4x + 3。");
    }

    termCount += 1;
    if (index < source.length && source[index] !== "+" && source[index] !== "-") {
      throw new Error("每一项之间都必须有明确的 + 或 − 运算符。");
    }
  }

  if (a === 0) throw new Error("二次项系数不能为 0，请输入真正的二次函数。");
  if (Math.abs(a) < 1e-12) throw new Error("二次项系数绝对值过小，超出当前原型的稳定计算范围。");
  if (![a, b, c].every(Number.isFinite) ||
      Math.max(Math.abs(a), Math.abs(b), Math.abs(c)) > MAX_COEFFICIENT) {
    throw new Error("当前原型支持的系数范围为绝对值不超过 1,000,000。");
  }

  const h = -b / (2 * a);
  const k = c - (b * b) / (4 * a);
  const delta = b * b - 4 * a * c;
  if (![h, k, delta].every(Number.isFinite)) {
    throw new Error("系数数值范围导致计算溢出，请使用较小的系数。");
  }

  const tolerance = Number.EPSILON * 32 *
    Math.max(b * b, Math.abs(4 * a * c), Number.MIN_VALUE);

  let roots: number[] | null = null;
  if (delta >= -tolerance) {
    if (Math.abs(delta) <= tolerance) {
      roots = [h];
    } else {
      const sqrtDelta = Math.sqrt(delta);
      const q = -0.5 * (b + (b >= 0 ? sqrtDelta : -sqrtDelta));
      const first = q / a;
      const second = c / q;
      roots = [first, second].sort((x, y) => x - y);
      if (!roots.every(Number.isFinite)) {
        throw new Error("根的数值计算超出当前原型支持范围。");
      }
    }
  }

  return { a, b, c, h, k, delta, roots };
}

export function fmt(value: number): string {
  return Number(value.toPrecision(6)).toString();
}

export type GraphGeometry = {
  points: string;
  axisX: number;
  axisY: number;
  vertexX: number;
  vertexY: number;
  showYAxis: boolean;
};

export function graph(analysis: Analysis): GraphGeometry {
  const { a, b, c, h, k } = analysis;
  const width = 560, height = 300;
  const radius = Math.max(3, (Math.sqrt(Math.abs(k)) / Math.sqrt(Math.abs(a))) * 1.8, Math.abs(h) * 0.55 + 2);
  const xMin = h - radius, xMax = h + radius;
  const yValues = Array.from({ length: 121 }, (_, i) => {
    const x = xMin + (xMax - xMin) * i / 120;
    return a * x * x + b * x + c;
  });
  const yMin = Math.min(0, ...yValues);
  const yMax = Math.max(0, ...yValues);
  const padding = Math.max(1, (yMax - yMin) * 0.12);
  const mapX = (x: number) => 36 + (x - xMin) / (xMax - xMin) * (width - 56);
  const mapY = (y: number) => height - 28 -
    (y - (yMin - padding)) / ((yMax + padding) - (yMin - padding)) * (height - 48);

  const points = yValues.map((_, i) => {
    const x = xMin + (xMax - xMin) * i / 120;
    const y = a * x * x + b * x + c;
    return mapX(x).toFixed(1) + "," + mapY(y).toFixed(1);
  }).join(" ");

  return {
    points,
    axisX: mapX(0),
    axisY: mapY(0),
    vertexX: mapX(h),
    vertexY: mapY(k),
    showYAxis: xMin <= 0 && xMax >= 0,
  };
}
