import {useState} from "react";
import {analyze,fmt,graph} from "./quadratic";
const initial="y = x² - 4x + 3";
function generalForm(a:number,b:number,c:number):string {
 const terms=[{value:a,variable:"x²"},{value:b,variable:"x"},{value:c,variable:""}].filter(term=>term.value!==0);
 return terms.map((term,index)=>{
  const magnitude=Math.abs(term.value);
  const coefficient=term.variable && magnitude===1?"":fmt(magnitude);
  const sign=index===0?(term.value<0?"−":""):(term.value<0?" − ":" + ");
  return sign+coefficient+term.variable;
 }).join("");
}
export default function App(){
 const [input,setInput]=useState(initial),[current,setCurrent]=useState(initial),[error,setError]=useState("");
 let result=null;try{result=analyze(current);}catch{}
 function submit(){try{analyze(input);setCurrent(input);setError("");}catch(e){setError(e instanceof Error?e.message:"输入无法识别。");}}
 if(!result)return <main className="wrap"><h1>Northstar</h1><p>数学推理讲解原型</p><div className="card"><input value={input} onChange={e=>setInput(e.target.value)}/><button onClick={submit}>分析</button>{error&&<p className="error">{error}</p>}</div></main>;
 const plot=graph(result),up=result.a>0;
 const vertexFactor=Math.abs(result.h)<1e-10?"x":"(x "+(result.h<0?"+ ":"− ")+fmt(Math.abs(result.h))+")";
 const vertexConstant=Math.abs(result.k)<1e-10?"":(result.k<0?" − ":" + ")+fmt(Math.abs(result.k));
 const vertexForm=fmt(result.a)+vertexFactor+"²"+vertexConstant;
 const innerCoefficient=result.b/result.a;
 const innerTerm=Math.abs(innerCoefficient)<1e-10?"":(innerCoefficient<0?" − ":" + ")+fmt(Math.abs(innerCoefficient))+"x";
 const constantTerm=Math.abs(result.c)<1e-10?"":(result.c<0?" − ":" + ")+fmt(Math.abs(result.c));
 return <main className="wrap">
  <header><b className="mark">N</b><b>northstar</b><span>交互原型 · 0.1</span></header>
  <section className="hero"><small>MATHEMATICAL REASONING, MADE VISIBLE</small><h1>不只得到答案，<em>更要看懂为什么。</em></h1><p>输入二次函数，沿着数学结构理解解法、推理与图像之间的联系。</p></section>
  <section className="card"><label htmlFor="problem">输入二次函数解析式</label><div className="inputrow"><input id="problem" value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter")submit();}}/><button onClick={submit}>开始分析 →</button></div><small>当前支持 y = ax² + bx + c 格式。</small>{error&&<p className="error">{error}</p>}</section>
  <div className="columns"><section className="card"><small>01 / 数学结构</small><h2>先看二次项系数</h2><p>函数的一般式为 y = {generalForm(result.a,result.b,result.c)}。二次项系数 a = {fmt(result.a)}，决定开口方向和顶点的极值性质。</p><div className="callout"><b>关键策略：配方</b><p>先把二次项系数提出来，再将括号内的二次三项式配成完全平方。这样就能把一般式转换成顶点式。</p></div><h3>02 / 逐步完成平方</h3><div className="derivation"><div>y = {fmt(result.a)}(x²{innerTerm}){constantTerm}</div><div>y = {fmt(result.a)}(x {result.h<0?"+":"−"} {fmt(Math.abs(result.h))})² {result.k<0?"−":"+"} {fmt(Math.abs(result.k))}</div></div><h3>03 / 顶点式</h3><div className="formula">{vertexForm}</div><p>顶点为 ({fmt(result.h)}, {fmt(result.k)})，对称轴为 x = {fmt(result.h)}。</p><h3>04 / 结论</h3><ul><li>{up?"开口向上，顶点是最低点。":"开口向下，顶点是最高点。"}</li><li>{up?"最小值":"最大值"}为 {fmt(result.k)}；值域为 {up?"y ≥ ":"y ≤ "}{fmt(result.k)}。</li><li>{result.roots?result.roots.length===1?"与 x 轴相切，重根为 x = "+fmt(result.roots[0])+"。":"与 x 轴交于 x = "+fmt(result.roots[0])+" 和 x = "+fmt(result.roots[1])+"。":"判别式小于 0，图像不与 x 轴相交。"}</li></ul><div className="callout"><b>可以带走的思路</b><p>看到二次函数一般式，先考虑配方。顶点式把代数表达式与图像的顶点、对称轴和最值连接起来。</p></div></section>
  <section className="card"><small>05 / 数形对应</small><h2>函数图像</h2><svg viewBox="0 0 560 300" className="graph" role="img" aria-label="二次函数抛物线"><defs><pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse"><path d="M 28 0 L 0 0 0 28" fill="none" stroke="#e9edf2"/></pattern></defs><rect width="560" height="300" fill="url(#grid)" rx="12"/><line x1="36" y1={plot.axisY} x2="548" y2={plot.axisY} stroke="#9aa4b2"/>{plot.showYAxis && <line x1={plot.axisX} y1="12" x2={plot.axisX} y2="282" stroke="#9aa4b2"/>}<polyline points={plot.points} fill="none" stroke="#315fce" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/><circle cx={plot.vertexX} cy={plot.vertexY} r="5" fill="#315fce" stroke="white" strokeWidth="2"/></svg><div className="stats"><div><small>顶点</small><b>({fmt(result.h)}, {fmt(result.k)})</b></div><div><small>开口</small><b>{up?"向上":"向下"}</b></div><div><small>判别式 Δ</small><b>{fmt(result.delta)}</b></div></div><p className="muted">数值结论来自解析式计算，图像用于呈现结构，不从图像估读。</p></section></div>
  <footer>Northstar · 数学推理讲解原型 <small>受限表达式分析演示，尚非完整 AI 题目理解系统。</small></footer>
 </main>;
}