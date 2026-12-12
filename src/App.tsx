import { useState, type FormEvent } from "react";
import type { QuadraticReasoningData, StageResult } from "./contracts";
import { fmt } from "./quadratic";

const example = "已知二次函数 y = x² - 4x + 3，求顶点坐标、对称轴和最小值。";

function Graph({ data }: { data: QuadraticReasoningData }) {
  const plot = data.graph;
  return (
    <svg viewBox="0 0 560 300" className="graph" role="img" aria-label="二次函数抛物线图像">
      <defs><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M 28 0 L 0 0 0 28" fill="none" stroke="#e9edf2" /></pattern></defs>
      <rect width="560" height="300" fill="url(#grid)" rx="12" />
      <line x1="36" y1={plot.axisY} x2="548" y2={plot.axisY} stroke="#9aa4b2" />
      {plot.showYAxis && <line x1={plot.axisX} y1="12" x2={plot.axisX} y2="282" stroke="#9aa4b2" />}
      <polyline points={plot.points} fill="none" stroke="#315fce" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={plot.vertexX} cy={plot.vertexY} r="5" fill="#315fce" stroke="white" strokeWidth="2" />
      <text x="544" y="291" fontSize="12" fill="#667085">x</text>
      <text x="20" y="18" fontSize="12" fill="#667085">y</text>
    </svg>
  );
}

function StatusPanel({ result }: { result: StageResult<QuadraticReasoningData> }) {
  const meta = result.status === "needs_clarification"
    ? { tag: "需要澄清", title: "需要补充题目信息", className: "notice-clarification" }
    : result.status === "unsupported"
      ? { tag: "暂不支持", title: "当前原型暂不支持这类题目", className: "notice-unsupported" }
      : { tag: "处理失败", title: "题目处理失败", className: "notice-failed" };
  return (
    <section className={`card notice ${meta.className}`} role="status">
      <small className="status-tag">{meta.tag}</small>
      <h2>{meta.title}</h2>
      {result.issues.map((item) => <p key={item.code}>{item.message}</p>)}
      {result.uncertainty.map((item) => <p className="muted" key={item}>{item}</p>)}
    </section>
  );
}

export default function App() {
  const [problem, setProblem] = useState(example);
  const [result, setResult] = useState<StageResult<QuadraticReasoningData> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    if (!problem.trim()) { setError("请先输入一道二次函数题目。"); return; }
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const response = await fetch("/api/reason", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: problem, locale: "zh-CN", declared_topic: "quadratic-functions" }),
      });
      const payload = await response.json() as StageResult<QuadraticReasoningData>;
      if (!response.ok && payload.status !== "failed") throw new Error("服务暂时无法处理请求，请稍后重试。");
      setResult(payload);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "无法连接数学推理服务。");
    } finally {
      setLoading(false);
    }
  }

  const data = result?.status === "success" ? result.data : null;

  return (
    <main className="wrap">
      <header><b className="mark">N</b><b>northstar</b><span>交互原型 · 0.3</span></header>
      <section className="hero">
        <small>MATHEMATICAL REASONING, MADE VISIBLE</small>
        <h1>把一道题讲清楚，<em>从理解结构开始。</em></h1>
        <p>用自然语言描述题目，Northstar 会识别函数、分析数学结构，并给出可检查的推理过程。</p>
      </section>
      <form className="card input-panel" onSubmit={submit} aria-busy={loading}>
        <label htmlFor="problem">输入一道二次函数题目</label>
        <textarea id="problem" rows={3} value={problem} onChange={(event) => setProblem(event.target.value)}
          placeholder="例如：已知二次函数 y = x² - 4x + 3，求顶点坐标和最小值。" />
        <div className="input-footer">
          <small>当前支持一个明确写出的 y = ... 或 f(x) = ... 二次函数表达式。</small>
          <button type="submit" disabled={loading}>{loading ? "正在分析…" : "开始分析 →"}</button>
        </div>
        {error && <p className="error" role="alert">{error}</p>}
      </form>

      {result && result.status !== "success" && <StatusPanel result={result} />}

      {data && (
        <>
          <section className="result-heading">
            <div>
              <small>题目识别成功 · {data.engine}</small>
              <h2>{data.normalized_expression}</h2>
              <p>{data.interpretation.requested}</p>
            </div>
            <span className="draft-label">草稿 · 未经教师审核</span>
          </section>
          <section className="card original-problem" aria-label="原始题目">
            <small>原始题目（保持不变）</small>
            <p>{data.original_problem}</p>
            <div className="target-chips">
              {data.target_labels.length
                ? data.target_labels.map((label) => <span className="target-chip" key={label}>识别目标：{label}</span>)
                : <span className="target-chip">识别目标：一般二次函数分析</span>}
            </div>
          </section>
          <section className="card answer-panel" aria-label="直接回答">
            <small>{data.targets.length ? "直接回答 · 按题目要求排序" : "一般分析 · 函数主要性质"}</small>
            {data.answers.map((answer) => (
              <div className="answer-item" key={answer.target}>
                <b>{answer.label}</b>
                <p className="answer-text">{answer.answer}</p>
                <p className="muted">{answer.reasoning}</p>
              </div>
            ))}
          </section>
          <div className="columns">
            <section className="card">
              <small>01 / 题目理解</small><h2>我们识别到什么</h2>
              <ul>
                {data.interpretation.givens.map((item) => <li key={item}>{item}</li>)}
                {data.interpretation.conditions.map((item) => <li key={item}>条件：{item}</li>)}
              </ul>
              <p className="muted">{data.interpretation.assumptions.join("；")}</p>
              <h3>02 / 关键数学结构</h3>
              <ul>{data.structure.map((item) => <li key={item}>{item}</li>)}</ul>
              <div className="callout"><b>解题策略：{data.strategy.name}</b><p>{data.strategy.cue}</p><p>{data.strategy.rationale}</p></div>
              <h3>03 / 推理过程</h3>
              <ol className="steps">{data.reasoning_steps.map((step) => (
                <li key={step.id}><strong>{step.statement}</strong><p>{step.justification}</p></li>
              ))}</ol>
            </section>
            <section className="card">
              <small>04 / 数形对应</small><h2>函数图像</h2><Graph data={data} />
              <div className="stats">
                <div><small>顶点</small><b>({fmt(data.conclusion.vertex.x)}, {fmt(data.conclusion.vertex.y)})</b></div>
                <div><small>对称轴</small><b>{data.conclusion.axis}</b></div>
                <div><small>开口</small><b>{data.conclusion.opening === "up" ? "向上" : "向下"}</b></div>
              </div>
              <div className="conclusion"><h3>完整计算结果（供核对）</h3>
                <p>{data.conclusion.extremum.kind === "minimum" ? "最小值" : "最大值"}：<strong>{fmt(data.conclusion.extremum.value)}</strong></p>
                <p>值域：<strong>{data.conclusion.range}</strong></p>
                <p>判别式：<strong>Δ = {fmt(data.conclusion.discriminant)}</strong></p>
                <p>{data.conclusion.root_summary}</p>
              </div>
              <p className="muted">图像和数值来自同一组解析式系数。解释状态为 draft，不代表教师审核或学习效果验证。</p>
            </section>
          </div>
          <div className="quality-note"><strong>当前能力边界</strong><p>{data.limitations.join(" ")}</p></div>
        </>
      )}
      <footer>Northstar · 数学推理讲解原型<small>当前使用服务端确定性规则引擎，不是通用 AI 数学题求解器。</small></footer>
    </main>
  );
}
