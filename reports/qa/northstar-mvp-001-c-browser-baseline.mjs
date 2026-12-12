import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PROFILE = "C:\\Users\\K_tin\\AppData\\Local\\Temp\\northstar-chrome-baseline-c";
const OUT = "E:\\Github\\math-visual-learning\\reports\\qa\\baseline-c";
const PORT = 9224;
mkdirSync(OUT, { recursive: true });

const chrome = spawn(CHROME, [
  "--headless=new", "--disable-gpu", "--no-first-run", "--no-default-browser-check",
  "--hide-scrollbars", `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`,
  "about:blank",
], { stdio: "ignore" });

async function waitFor(fn, timeout = 20000) {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    try { const value = await fn(); if (value) return value; } catch { /* retry */ }
    await sleep(200);
  }
  throw new Error("Timed out waiting for browser or page state");
}

class CDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.events = [];
    ws.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (message.id && this.pending.has(message.id)) {
        const { resolve, reject } = this.pending.get(message.id);
        this.pending.delete(message.id);
        message.error ? reject(new Error(JSON.stringify(message.error))) : resolve(message.result);
        return;
      }
      if (message.method === "Runtime.exceptionThrown" ||
          message.method === "Log.entryAdded" ||
          message.method === "Runtime.consoleAPICalled") {
        this.events.push({ method: message.method, params: message.params });
      }
    });
  }
  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++this.id;
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async evaluate(expression) {
    const result = await this.send("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
    return result.result.value;
  }
  runtimeErrors() {
    return this.events.filter((event) =>
      event.method === "Runtime.exceptionThrown" ||
      (event.method === "Log.entryAdded" && ["error", "warning"].includes(event.params?.entry?.level)) ||
      (event.method === "Runtime.consoleAPICalled" && ["error", "warning"].includes(event.params?.type))
    );
  }
}

function check(evidence, name, passed, detail) {
  evidence.checks.push({ name, passed: Boolean(passed), detail });
}

async function runScenario(cdp, config) {
  cdp.events.length = 0;
  const evidence = {
    name: config.name,
    viewport: config.viewport,
    input: config.text ?? null,
    checks: [],
    consoleErrors: [],
  };

  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: config.viewport.width, height: config.viewport.height,
    deviceScaleFactor: config.viewport.scale, mobile: config.viewport.mobile,
  });
  await cdp.send("Page.navigate", { url: "http://127.0.0.1:5173/" });
  await waitFor(() => cdp.evaluate("!!document.querySelector('#problem')"));
  check(evidence, "application loaded with input visible", true, "#problem rendered");

  if (config.name === "desktop-initial") {
    evidence.page = await cdp.evaluate(`(() => ({
      title: document.title,
      heading: document.querySelector('h1')?.textContent.trim(),
      defaultInput: document.querySelector('#problem')?.value,
      submitLabel: document.querySelector('button[type=submit]')?.textContent.trim(),
    }))()`);
    await cdp.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true })
      .then((shot) => writeFileSync(`${OUT}/${config.name}.png`, Buffer.from(shot.data, "base64")));
    evidence.consoleErrors = cdp.runtimeErrors();
    return evidence;
  }

  if (config.delayFetch) {
    await cdp.evaluate("window.__nativeFetch = window.fetch.bind(window); window.fetch = (...args) => new Promise(resolve => setTimeout(() => resolve(window.__nativeFetch(...args)), 900));");
  }
  await cdp.evaluate(`(() => {
    const el = document.querySelector('#problem');
    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
    setter.call(el, ${JSON.stringify(config.text)});
    el.dispatchEvent(new Event('input', { bubbles: true }));
  })()`);
  check(evidence, "typed input retained in textarea",
    (await cdp.evaluate("document.querySelector('#problem').value")) === config.text, "value matched");

  await cdp.evaluate("document.querySelector('button[type=submit]').click()");
  if (config.delayFetch) {
    evidence.loading = await cdp.evaluate(`(() => {
      const b = document.querySelector('button[type=submit]');
      return { disabled: b.disabled, label: b.textContent.trim(), ariaBusy: document.querySelector('form').getAttribute('aria-busy') };
    })()`);
    check(evidence, "loading state blocks repeat submit", evidence.loading.disabled === true && evidence.loading.ariaBusy === "true", JSON.stringify(evidence.loading));
  }

  await waitFor(() => cdp.evaluate(`(() => {
    if (${JSON.stringify(config.expect)} === 'success') return !!document.querySelector('.answer-panel');
    return !!document.querySelector('.notice');
  })()`), 15000);
  if (config.delayFetch) await cdp.evaluate("window.fetch = window.__nativeFetch; delete window.__nativeFetch;");

  if (config.expect === "success") {
    evidence.result = await cdp.evaluate(`(() => ({
      original: document.querySelector('.original-problem p')?.textContent.trim(),
      targets: Array.from(document.querySelectorAll('.target-chip')).map(el => el.textContent.trim()),
      answers: Array.from(document.querySelectorAll('.answer-item .answer-text')).map(el => el.textContent.trim()),
      steps: Array.from(document.querySelectorAll('.steps li')).map(el => el.querySelector('strong')?.textContent.trim()),
      stats: Array.from(document.querySelectorAll('.stats > div')).map(el => el.textContent.trim()),
      conclusion: document.querySelector('.conclusion')?.textContent.replace(/\\s+/g, ' ').trim(),
      graph: (() => {
        const svg = document.querySelector('svg.graph') || document.querySelector('svg');
        const poly = svg?.querySelector('polyline');
        const points = poly?.getAttribute('points') || '';
        const rect = svg?.getBoundingClientRect();
        const circle = svg?.querySelector('circle');
        return { present: !!svg, pointCount: points.trim().split(/\\s+/).filter(Boolean).length,
          vertexMarker: !!circle, rect: rect ? { x: rect.x, y: rect.y, width: rect.width, height: rect.height } : null };
      })(),
      answerFontPx: getComputedStyle(document.querySelector('.answer-text')).fontSize,
      bodyScrollWidth: document.body.scrollWidth,
      innerWidth: window.innerWidth,
    }))()`);
    check(evidence, "original input displayed", evidence.result.original === config.text, evidence.result.original);
    check(evidence, "explanation steps rendered", evidence.result.steps.length >= 2, `${evidence.result.steps.length} steps`);
    check(evidence, "target-oriented answer rendered", evidence.result.answers.length >= 1, JSON.stringify(evidence.result.answers));
    check(evidence, "expected vertex in results", evidence.result.stats.some((s) => s.includes("(2, -1)")), JSON.stringify(evidence.result.stats));
    check(evidence, "expected extremum and discriminant in results",
      evidence.result.conclusion.includes("最小值：-1") && evidence.result.conclusion.includes("判别式：Δ = 4"),
      evidence.result.conclusion);
    check(evidence, "graph rendered with vertex marker", evidence.result.graph.present && evidence.result.graph.pointCount > 20 && evidence.result.graph.vertexMarker,
      JSON.stringify(evidence.result.graph));
    if (config.viewport.mobile) {
      check(evidence, "no horizontal overflow", evidence.result.bodyScrollWidth <= evidence.result.innerWidth,
        `${evidence.result.bodyScrollWidth} <= ${evidence.result.innerWidth}`);
      check(evidence, "graph not clipped horizontally", evidence.result.graph.rect.x >= 0 && evidence.result.graph.rect.x + evidence.result.graph.rect.width <= evidence.result.innerWidth + 1,
        JSON.stringify(evidence.result.graph.rect));
      check(evidence, "answer text readable", parseFloat(evidence.result.answerFontPx) >= 16, evidence.result.answerFontPx);
    }
  } else {
    evidence.result = await cdp.evaluate(`(() => ({
      notice: document.querySelector('.notice h2')?.textContent.trim(),
      noticeClass: document.querySelector('.notice')?.className,
      message: document.querySelector('.notice p')?.textContent.trim(),
      fontPx: getComputedStyle(document.querySelector('.notice h2')).fontSize,
      bodyScrollWidth: document.body.scrollWidth,
      innerWidth: window.innerWidth,
    }))()`);
    check(evidence, "non-success state visible", evidence.result.notice === config.expectedNotice,
      `${evidence.result.notice} / ${evidence.result.noticeClass}`);
    check(evidence, "no fabricated success result", !(await cdp.evaluate("!!document.querySelector('.answer-panel')")), "answer panel absent");
    if (config.viewport.mobile) {
      check(evidence, "no horizontal overflow in error state", evidence.result.bodyScrollWidth <= evidence.result.innerWidth,
        `${evidence.result.bodyScrollWidth} <= ${evidence.result.innerWidth}`);
      check(evidence, "error state readable", parseFloat(evidence.result.fontPx) >= 18, evidence.result.fontPx);
    }
  }

  const shot = await cdp.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
  writeFileSync(`${OUT}/${config.name}.png`, Buffer.from(shot.data, "base64"));
  evidence.screenshot = `${OUT}/${config.name}.png`;
  evidence.consoleErrors = cdp.runtimeErrors();
  check(evidence, "no browser console/runtime errors", evidence.consoleErrors.length === 0, JSON.stringify(evidence.consoleErrors));
  return evidence;
}

try {
  await waitFor(async () => (await fetch(`http://127.0.0.1:${PORT}/json/version`)).ok);
  const pages = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json();
  const page = pages.find((item) => item.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.addEventListener("open", resolve, { once: true }); ws.addEventListener("error", reject, { once: true }); });
  const cdp = new CDP(ws);
  await cdp.send("Page.enable");
  await cdp.send("Runtime.enable");
  await cdp.send("Log.enable");

  const desktop = { width: 1280, height: 900, scale: 1, mobile: false };
  const mobile = { width: 390, height: 844, scale: 2, mobile: true };
  const validText = "已知二次函数 y=x²-4x+3，求顶点坐标和最小值。";
  const unsupportedText = "解 x²-4x+3<0。";

  const evidence = [
    await runScenario(cdp, { name: "desktop-initial", viewport: desktop }),
    await runScenario(cdp, { name: "desktop-success", viewport: desktop, text: validText, expect: "success", delayFetch: true }),
    await runScenario(cdp, { name: "desktop-unsupported", viewport: desktop, text: unsupportedText, expect: "notice", expectedNotice: "当前原型暂不支持这类题目" }),
    await runScenario(cdp, { name: "mobile-success", viewport: mobile, text: validText, expect: "success" }),
    await runScenario(cdp, { name: "mobile-unsupported", viewport: mobile, text: unsupportedText, expect: "notice", expectedNotice: "当前原型暂不支持这类题目" }),
  ];
  writeFileSync(`${OUT}/evidence.json`, JSON.stringify(evidence, null, 2));
  console.log(JSON.stringify(evidence.map((item) => ({ name: item.name, failed: item.checks.filter((c) => !c.passed), consoleErrors: item.consoleErrors.length })), null, 2));
  ws.close();
} finally {
  chrome.kill();
}
