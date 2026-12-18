// Run without other tests against a production server.
// node tests/rain-capture.mjs stills | live | metrics | film | seam
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import { once } from "node:events";
import { spawn } from "node:child_process";
const mode = process.argv[2] || "stills";
const output = process.env.RAIN_OUTPUT || "test-results/rain";
await mkdir(output, { recursive: true });
const server = process.env.TEST_URL || "http://127.0.0.1:3000";
const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
async function open(width, height, light = false) {
  const viewport = { width, height };
  const context = await browser.newContext({
    viewport,
    deviceScaleFactor: mode === "film" ? 2 : 1,
    isMobile: width < 700,
    hasTouch: true,
    ...(mode === "live"
      ? { recordVideo: { dir: output, size: viewport } }
      : {}),
  });
  const page = await context.newPage();
  const cdp = await context.newCDPSession(page);
  if (mode === "stills" || mode === "film" || mode === "seam") {
    // Drive the real callback queue with an explicit clock only for frame-locked art checks.
    await page.addInitScript((light) => {
      let now = 1000,
        count = 0;
      const pending = new Map();
      window.requestAnimationFrame = (cb) => {
        pending.set(++count, cb);
        return count;
      };
      window.cancelAnimationFrame = (id) => pending.delete(id);
      window.nextSample = (ms) => {
        now += ms;
        const copy = Array.from(pending.values());
        pending.clear();
        copy.forEach((f) => f(now));
      };
      if (light) {
        const native = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function (t, ...args) {
          return t === "webgl" ? null : native.call(this, t, ...args);
        };
      }
    }, light);
  }
  await page.goto(server + "/v3-lab");
  await page.waitForFunction(
    () => document.querySelector(".rain-touch")?.hidden === false,
    null,
    { polling: 60 },
  );
  await page.evaluate(() => document.fonts.ready);
  const touch = (type, x = width / 2, y = height * 0.46) =>
    cdp.send("Input.dispatchTouchEvent", {
      type: "touch" + type,
      touchPoints: type === "End" ? [] : [{ x, y }],
    });
  return { page, context, cdp, touch };
}

async function locked(width, height, light = false) {
  const { page, context, touch } = await open(width, height, light);
  const movie = mode === "film";
  const encoder = movie
    ? spawn(
        "ffmpeg",
        [
          "-hide_banner",
          "-loglevel",
          "error",
          "-y",
          "-f",
          "image2pipe",
          "-vcodec",
          "mjpeg",
          "-framerate",
          "30",
          "-i",
          "-",
          "-c:v",
          "libx264",
          "-threads",
          "2",
          "-preset",
          "veryfast",
          "-crf",
          "17",
          "-pix_fmt",
          "yuv420p",
          "-movflags",
          "+faststart",
          output + "/phoenix-v31.mp4",
        ],
        { stdio: ["pipe", "inherit", "inherit"] },
      )
    : null;
  const encoded = encoder ? once(encoder, "close") : null;
  const frames = [27, 65, 108, 181, 261, 356, 431, 459, 514, 568, 606, 741];
  const fps = 30;
  for (let i = 0; i <= 25.4 * fps; i++) {
    const frame = (i * 30) / fps;
    if (frame === 30) await touch("Start");
    if (frame >= 54 && frame < 87)
      await touch(
        "Move",
        width * (0.5 + 0.055 * Math.sin(((frame - 54) / 33) * Math.PI)),
        height * (0.46 + (0.149 * (frame - 54)) / 33),
      );
    if (frame === 87) await touch("End");
    await page.evaluate((ms) => window.nextSample(ms), 1000 / fps);
    if (movie) {
      const bytes = await page.screenshot({ type: "jpeg", quality: 95 });
      if (!encoder.stdin.write(bytes)) await once(encoder.stdin, "drain");
    } else {
      const key = frames.findIndex((f) => f === frame);
      if (key >= 0)
        await page.screenshot({
          path:
            output +
            "/" +
            width +
            (light ? "-light" : "") +
            "-" +
            (key + 1) +
            ".jpg",
          quality: 94,
        });
    }
  }
  console.log(
    width,
    await page
      .locator("main")
      .evaluate((n) => [n.dataset.scene, n.dataset.tier]),
  );
  await context.close();
  if (movie) {
    encoder.stdin.end();
    const [code] = await encoded;
    if (code) throw new Error("Encoding failed");
  }
}
async function live() {
  const { page, context, touch } = await open(390, 844);
  const video = page.video();
  await page.waitForTimeout(1100);
  await touch("Start");
  await page.waitForTimeout(920);
  for (let i = 0; i < 13; i++) {
    await touch("Move", 195 + i, 388 + i * 8);
    await page.waitForTimeout(32);
  }
  await touch("End");
  await page.locator(".again").waitFor({ state: "visible", timeout: 45000 });
  await page.waitForTimeout(1350);
  console.log(await page.locator("main").getAttribute("data-tier"));
  await context.close();
  await video.saveAs(output + "/live.webm");
  await video.delete();
}

async function metrics() {
  const { page, touch, cdp, context } = await open(390, 844);
  await cdp.send("Performance.enable");
  const snapshot = async () =>
    Object.fromEntries(
      (await cdp.send("Performance.getMetrics")).metrics.map((m) => [
        m.name,
        m.value,
      ]),
    );
  const trace = [];
  cdp.on("Tracing.dataCollected", (event) => trace.push(...event.value));
  await cdp.send("Tracing.start", {
    categories: "devtools.timeline,blink.user_timing,loading,cc,benchmark",
    transferMode: "ReportEvents",
  });
  await page.evaluate(() => {
    window.results = {
      frames: [],
      shifts: 0,
      tasks: [],
      events: [],
      paints: [],
      tiers: [],
    };
    for (const type of [
      "layout-shift",
      "longtask",
      "event",
      "largest-contentful-paint",
    ]) {
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) {
          if (type === "layout-shift" && !e.hadRecentInput)
            results.shifts += e.value;
          if (type === "event") results.events.push([e.name, e.duration]);
          if (type === "longtask") results.tasks.push(Math.round(e.duration));
          if (type === "largest-contentful-paint")
            results.paints.push(e.startTime);
        }
      }).observe({ type, buffered: true, durationThreshold: 16 });
    }
    const main = document.querySelector("main");
    function sample(t) {
      if (results.tiers.at(-1) !== main.dataset.tier)
        results.tiers.push(main.dataset.tier);
      if (main.dataset.scene !== "waiting") results.frames.push(t);
      if (main.dataset.scene !== "end") requestAnimationFrame(sample);
    }
    requestAnimationFrame(sample);
  });
  await page.waitForTimeout(500);
  const start = await snapshot();
  await touch("Start");
  await page.waitForTimeout(850);
  await touch("End");
  await page.locator(".again").waitFor({ state: "visible", timeout: 45000 });
  const end = await snapshot();
  const flushed = new Promise((resolve) =>
    cdp.once("Tracing.tracingComplete", resolve),
  );
  await cdp.send("Tracing.end");
  await flushed;
  const measured = await page.evaluate(() => {
    const { frames, ...counts } = results;
    const times = frames
      .slice(1)
      .map((t, i) => t - frames[i])
      .sort((a, b) => a - b);
    const quantile = (q) => times[Math.floor(q * times.length)];
    const resources = performance.getEntriesByType("resource");
    const bytes = (kind) =>
      resources
        .filter((e) => e.name.includes(kind))
        .reduce((s, e) => s + e.encodedBodySize, 0);
    return {
      ...counts,
      frames: frames.length,
      seconds: (frames.at(-1) - frames[0]) / 1000,
      medianMs: quantile(0.5),
      p95Ms: quantile(0.95),
      over50: times.filter((n) => n > 50).length,
      jsBytes: bytes(".js"),
      imageBytes: bytes(".webp"),
      fontBytes: bytes(".woff2"),
    };
  });
  const names = [
    "RunTask",
    "DrawFrame",
    "Paint",
    "RasterTask",
    "FireAnimationFrame",
    "CompositeLayers",
  ];
  const report = {
    ...measured,
    version: browser.version(),
    scriptSeconds: end.ScriptDuration - start.ScriptDuration,
    mainTaskSeconds: end.TaskDuration - start.TaskDuration,
    heapStart: start.JSHeapUsedSize,
    heapEnd: end.JSHeapUsedSize,
    trace: Object.fromEntries(
      names.map((n) => {
        const entries = trace.filter((e) => e.name === n);
        return [
          n,
          {
            count: entries.length,
            summedMs: Math.round(
              entries.reduce((sum, e) => sum + (e.dur || 0), 0) / 1000,
            ),
          },
        ];
      }),
    ),
  };
  console.log(report);
  await writeFile(
    output + "/performance.json",
    JSON.stringify(report, null, 2) + "\n",
  );
  await writeFile(
    output + "/trace.json",
    JSON.stringify({ traceEvents: trace }),
  );
  await context.close();
}

// Verify that the near textile fully hides the change of set. Travel by tap
// so time since press is exactly the director's narrative time. The loose
// limits tolerate different Canvas samplers while detecting a gap in the veil.
async function seam(width, height) {
  const { page, context } = await open(width, height, true);
  try {
    const result = await page.evaluate(() => {
      window.nextSample(0);
      document.querySelector(".rain-touch").click();
      for (let i = 0; i < 73; i++) window.nextSample(200);
      window.nextSample(59);
      const canvas = document.querySelector(".rain-layers canvas:last-child");
      const ctx = canvas.getContext("2d");
      const read = () =>
        ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      const a = read();
      window.nextSample(2);
      const b = read();
      let red = 0,
        delta = 0,
        changed = 0;
      for (let i = 0; i < a.length; i += 4) {
        if (b[i] > b[i + 1] && b[i] > b[i + 2] && b[i + 3] === 255) red++;
        const d =
          Math.abs(a[i] - b[i]) +
          Math.abs(a[i + 1] - b[i + 1]) +
          Math.abs(a[i + 2] - b[i + 2]);
        delta += d;
        if (d > 96) changed++;
      }
      const pixels = a.length / 4;
      return {
        redFraction: red / pixels,
        meanChannelChange: delta / (3 * pixels),
        largeChanges: changed / pixels,
      };
    });
    const report = { width, height, ...result };
    console.log(report);
    if (
      result.redFraction < 0.95 ||
      result.meanChannelChange > 4 ||
      result.largeChanges > 0.02
    )
      throw new Error("Inspect the cloth at 14.66 seconds");
    return report;
  } finally {
    await context.close();
  }
}

try {
  if (mode === "seam") {
    const results = [];
    for (const size of [
      [320, 568],
      [390, 844],
      [844, 390],
      [1440, 900],
    ])
      results.push(await seam(...size));
    await writeFile(
      output + "/seam.json",
      JSON.stringify(results, null, 2) + "\n",
    );
  } else if (mode === "stills")
    for (const args of [
      [320, 568],
      [390, 844],
      [844, 390],
      [1440, 900],
      [1280, 768, true],
    ])
      await locked(...args);
  else if (mode === "film") await locked(390, 844);
  else if (mode === "live") await live();
  else await metrics();
} finally {
  await browser.close();
}
