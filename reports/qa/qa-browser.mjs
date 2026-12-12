import { spawn } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { setTimeout as sleep } from "node:timers/promises";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PROFILE = "C:\\Users\\K_tin\\AppData\\Local\\Temp\\northstar-chrome-qa";
const OUT = "E:\\Github\\math-visual-learning\\reports\\qa";
const PORT = 9223;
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
  throw new Error("Timed out waiting for Chrome DevTools / page state");
}

class CDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    ws.addEventListener("message", (event) => {
      const message = JSON.parse(event.data);
      if (message.id && this.pending.has(message.id)) {
        const { resolve, reject } = this.pending.get(message.id);
        this.pending.delete(message.id);
        message.error ? reject(new Error(JSON.stringify(message.error))) : resolve(message.result);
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
}

async function scenario(cdp, { name, text, viewport, expect, delayFetch = false }) {
  await cdp.send("Emulation.setDeviceMetricsOverride", {
    width: viewport.width, height: viewport.height, deviceScaleFactor: viewport.scale,
    mobile: viewport.mobile,
  });
  await cdp.send("Page.navigate", { url: "http://127.0.0.1:5173/" });
  await waitFor(() => cdp.evaluate("!!document.querySelector('#problem')"));

  if (delayFetch) {
    await cdp.evaluate(`window.__nativeFetch = window.fetch.bind(window); window.fetch = (...args) => new Promise(resolve => setTimeout(() => resolve(window.__nativeFetch(...args)), 900));`);
  }
  await cdp.evaluate(`(() => {
    const el = document.querySelector('#problem');
    const setter = Object.getOwnPropertyDescriptor(window.HTMLTextAreaElement.prototype, 'value').set;
    setter.call(el, ${JSON.stringify(text)});
    el.dispatchEvent(new Event('input', { bubbles: true }));
  })()`);
  await cdp.evaluate("document.querySelector('button[type=submit]').click()");

  let loading = null;
  if (delayFetch) {
    loading = await cdp.evaluate(`(() => { const b = document.querySelector('button[type=submit]'); return { disabled: b.disabled, text: b.textContent.trim(), busy: document.querySelector('form').getAttribute('aria-busy') }; })()`);
  }
  await waitFor(() => cdp.evaluate(`(() => {
    const expected = ${JSON.stringify(expect)};
    if (expected === 'success') return !!document.querySelector('.answer-panel');
    return !!document.querySelector('.notice');
  })()`), 15000);
  if (delayFetch) await cdp.evaluate("window.fetch = window.__nativeFetch; delete window.__nativeFetch;");

  const evidence = await cdp.evaluate(`(() => ({
    original: document.querySelector('.original-problem p')?.textContent ?? null,
    targets: Array.from(document.querySelectorAll('.target-chip')).map(el => el.textContent.trim()),
    answers: Array.from(document.querySelectorAll('.answer-item')).map(el => ({
      label: el.querySelector('b')?.textContent.trim(),
      answer: el.querySelector('.answer-text')?.textContent.trim(),
    })),
    notice: document.querySelector('.notice h2')?.textContent.trim() ?? null,
    noticeClass: document.querySelector('.notice')?.className ?? null,
    issue: document.querySelector('.notice p')?.textContent.trim() ?? null,
    graphPoints: document.querySelector('svg polyline')?.getAttribute('points')?.length
      ?? document.querySelector('svg path')?.getAttribute('d')?.length
      ?? document.querySelectorAll('svg').length,
    viewport: window.innerWidth + 'x' + window.innerHeight,
    bodyScrollWidth: document.body.scrollWidth,
    requestAnswerVisible: !!document.querySelector('.answer-panel'),
  }))()`);
  const shot = await cdp.send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true });
  writeFileSync(`${OUT}/${name}.png`, Buffer.from(shot.data, "base64"));
  const record = { name, text, viewport, loading, ...evidence, screenshot: `${OUT}/${name}.png` };
  writeFileSync(`${OUT}/${name}.json`, JSON.stringify(record, null, 2));
  console.log(JSON.stringify(record));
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

  await scenario(cdp, {
    name: "desktop-success",
    text: "已知二次函数 y=x²-4x+3，求顶点坐标和最小值。",
    viewport: { width: 1280, height: 900, scale: 1, mobile: false },
    expect: "success", delayFetch: true,
  });
  await scenario(cdp, {
    name: "desktop-clarification",
    text: "已知二次函数，求它的顶点。",
    viewport: { width: 1280, height: 900, scale: 1, mobile: false },
    expect: "notice",
  });
  await scenario(cdp, {
    name: "desktop-unsupported",
    text: "解 x²-4x+3<0。",
    viewport: { width: 1280, height: 900, scale: 1, mobile: false },
    expect: "notice",
  });
  await scenario(cdp, {
    name: "mobile-success-roots",
    text: "求函数 y=x²-4x+3 与 x 轴的交点。",
    viewport: { width: 390, height: 844, scale: 2, mobile: true },
    expect: "success",
  });
  await scenario(cdp, {
    name: "mobile-clarification",
    text: "已知 y=x²-4x+3 和 y=x+1，求交点。",
    viewport: { width: 390, height: 844, scale: 2, mobile: true },
    expect: "notice",
  });
  ws.close();
} finally {
  chrome.kill();
}
