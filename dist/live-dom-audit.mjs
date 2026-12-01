// Generated from src/live-dom-audit.ts — do not edit directly.
import { spawn, spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";
                                                                                           

export function findLocalBrowser()                {
  const envPath = process.env.CHROME_PATH || process.env.BROWSER_PATH;
  if (envPath && fs.existsSync(envPath)) return envPath;

  const platform = process.platform;
  if (platform === "win32") {
    const localApp = process.env.LOCALAPPDATA || "";
    const pf = process.env.PROGRAMFILES || "C:\\Program Files";
    const pfx86 = process.env["PROGRAMFILES(X86)"] || "C:\\Program Files (x86)";
    const winCandidates = [
      path.join(pf, "Google\\Chrome\\Application\\chrome.exe"),
      path.join(pfx86, "Google\\Chrome\\Application\\chrome.exe"),
      path.join(localApp, "Google\\Chrome\\Application\\chrome.exe"),
      path.join(pf, "Microsoft\\Edge\\Application\\msedge.exe"),
      path.join(pfx86, "Microsoft\\Edge\\Application\\msedge.exe"),
      path.join(pf, "BraveSoftware\\Brave-Browser\\Application\\brave.exe"),
      path.join(localApp, "BraveSoftware\\Brave-Browser\\Application\\brave.exe")
    ];
    for (const c of winCandidates) {
      if (fs.existsSync(c)) return c;
    }
  } else if (platform === "darwin") {
    const macCandidates = [
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
      "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
      "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser",
      "/Applications/Chromium.app/Contents/MacOS/Chromium"
    ];
    for (const c of macCandidates) {
      if (fs.existsSync(c)) return c;
    }
  } else {
    const linuxBins = [
      "google-chrome",
      "google-chrome-stable",
      "chromium",
      "chromium-browser",
      "microsoft-edge",
      "brave-browser"
    ];
    for (const bin of linuxBins) {
      const res = spawnSync("which", [bin], { encoding: "utf8" });
      if (res.status === 0 && res.stdout.trim()) return res.stdout.trim();
    }
  }
  return null;
}

class MiniCdpClient {
          socket                              ;
          buffer         = Buffer.alloc(0);
          fragments           = [];
          nextId = 1;
          pending = new Map 
           
                                                                     
   ();
          eventWaiters = new Map                           ();

          constructor(socket                              , initialHead        ) {
    this.socket = socket;
    if (initialHead.length > 0) {
      this.onData(initialHead);
    }
    socket.on("data", (chunk        ) => this.onData(chunk));
    socket.on("error", (err) => {
      for (const p of this.pending.values()) p.reject(err);
      this.pending.clear();
    });
  }

  static connect(wsUrl        )                         {
    return new Promise((resolve, reject) => {
      const u = new URL(wsUrl);
      const key = crypto.randomBytes(16).toString("base64");
      const req = http.request({
        hostname: u.hostname,
        port: Number(u.port),
        path: u.pathname + u.search,
        headers: {
          Connection: "Upgrade",
          Upgrade: "websocket",
          "Sec-WebSocket-Version": "13",
          "Sec-WebSocket-Key": key
        }
      });
      req.on("error", reject);
      req.on("upgrade", (_res, socket, head) => {
        resolve(new MiniCdpClient(socket, head));
      });
      req.end();
    });
  }

          onData(chunk        )       {
    this.buffer = Buffer.concat([this.buffer, chunk]);
    while (this.buffer.length >= 2) {
      const firstByte = this.buffer[0];
      const secondByte = this.buffer[1];
      const fin = (firstByte & 0x80) !== 0;
      const opcode = firstByte & 0x0f;
      const masked = (secondByte & 0x80) !== 0;
      let payloadLen = secondByte & 0x7f;
      let offset = 2;

      if (payloadLen === 126) {
        if (this.buffer.length < 4) return;
        payloadLen = this.buffer.readUInt16BE(2);
        offset = 4;
      } else if (payloadLen === 127) {
        if (this.buffer.length < 10) return;
        payloadLen = Number(this.buffer.readBigUInt64BE(2));
        offset = 10;
      }

      const maskLen = masked ? 4 : 0;
      if (this.buffer.length < offset + maskLen + payloadLen) return;

      let payload = this.buffer.subarray(offset + maskLen, offset + maskLen + payloadLen);
      if (masked) {
        const mask = this.buffer.subarray(offset, offset + 4);
        const unmasked = Buffer.allocUnsafe(payload.length);
        for (let i = 0; i < payload.length; i++) {
          unmasked[i] = payload[i] ^ mask[i % 4];
        }
        payload = unmasked;
      }
      this.buffer = this.buffer.subarray(offset + maskLen + payloadLen);

      if (opcode === 0x09) {
        // Reply Pong to Ping
        const pongMask = crypto.randomBytes(4);
        const pong = Buffer.alloc(2 + 4 + payload.length);
        pong[0] = 0x8a;
        pong[1] = 0x80 | payload.length;
        pongMask.copy(pong, 2);
        for (let i = 0; i < payload.length; i++) {
          pong[6 + i] = payload[i] ^ pongMask[i % 4];
        }
        this.socket.write(pong);
        continue;
      }

      if (opcode === 0x01 || opcode === 0x00) {
        this.fragments.push(Buffer.from(payload));
        if (!fin) continue;
        const fullPayload =
          this.fragments.length === 1 ? this.fragments[0] : Buffer.concat(this.fragments);
        this.fragments = [];
        const msg = JSON.parse(fullPayload.toString("utf8"))     
                      
                          
                           
                                      
         ;
        if (typeof msg.id === "number") {
          const handler = this.pending.get(msg.id);
          if (handler) {
            this.pending.delete(msg.id);
            if (msg.error) handler.reject(new Error(msg.error.message));
            else handler.resolve(msg.result);
          }
        } else if (msg.method) {
          const waiters = this.eventWaiters.get(msg.method);
          if (waiters) {
            this.eventWaiters.delete(msg.method);
            for (const w of waiters) w();
          }
        }
      }
    }
  }

  send(method        , params                          = {})                   {
    const id = this.nextId++;
    const payload = Buffer.from(JSON.stringify({ id, method, params }), "utf8");
    const mask = crypto.randomBytes(4);

    let header        ;
    if (payload.length < 126) {
      header = Buffer.alloc(2);
      header[0] = 0x81;
      header[1] = 0x80 | payload.length;
    } else if (payload.length < 65536) {
      header = Buffer.alloc(4);
      header[0] = 0x81;
      header[1] = 0x80 | 126;
      header.writeUInt16BE(payload.length, 2);
    } else {
      header = Buffer.alloc(10);
      header[0] = 0x81;
      header[1] = 0x80 | 127;
      header.writeBigUInt64BE(BigInt(payload.length), 2);
    }

    const maskedPayload = Buffer.allocUnsafe(payload.length);
    for (let i = 0; i < payload.length; i++) {
      maskedPayload[i] = payload[i] ^ mask[i % 4];
    }

    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.socket.write(Buffer.concat([header, mask, maskedPayload]));
    });
  }

  waitForEvent(method        , timeoutMs = 8000)                {
    return new Promise((resolve) => {
      const timer = setTimeout(resolve, timeoutMs);
      const list = this.eventWaiters.get(method) || [];
      list.push(() => {
        clearTimeout(timer);
        resolve();
      });
      this.eventWaiters.set(method, list);
    });
  }

  close()       {
    this.socket.destroy();
  }
}

function fetchJson(url        )                   {
  return new Promise((resolve, reject) => {
    http
      .get(url, (res) => {
        let data = "";
        res.on("data", (c) => (data += c));
        res.on("end", () => {
          try {
            resolve(JSON.parse(data));
          } catch (err) {
            reject(err);
          }
        });
      })
      .on("error", reject);
  });
}

function buildInPageScript(isMobileMode         )         {
  return `(() => {
  const findings = [];
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const isMobile = ${isMobileMode ? "true" : "false"} || vw <= 480;

  if (isMobile && !document.querySelector('meta[name="viewport"]')) {
    findings.push({
      id: "MISSING_VIEWPORT_META",
      severity: "WARN",
      selector: "head",
      measured: "window.innerWidth=" + vw + "px",
      message: "Missing <meta name=\\"viewport\\"> causes mobile browsers to render at ~980px desktop scale.",
      fix: "Add <meta name=\\"viewport\\" content=\\"width=device-width, initial-scale=1\\" /> inside <head>."
    });
  }

  function selectorOf(el) {
    if (!el || el.nodeType !== 1) return "document";
    const tag = el.tagName.toLowerCase();
    if (el.id) return tag + "#" + el.id;
    const cls = typeof el.className === "string"
      ? el.className.trim().split(/\\s+/).filter(Boolean).slice(0, 2).join(".")
      : "";
    return cls ? tag + "." + cls : tag;
  }

  function isVisible(el) {
    const st = getComputedStyle(el);
    if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) < 0.05) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  }

  function boxOf(el) {
    const r = el.getBoundingClientRect();
    return {
      x: Math.round(r.left),
      y: Math.round(r.top),
      width: Math.round(r.width),
      height: Math.round(r.height)
    };
  }

  function parseRgba(str) {
    const m = str && str.match(/rgba?\\(\\s*([\\d.]+)[,\\s]+([\\d.]+)[,\\s]+([\\d.]+)(?:[,/\\s]+([\\d.]+))?\\s*\\)/);
    if (!m) return [255, 255, 255, 0];
    return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] === undefined ? 1 : Number(m[4])];
  }

  function blend(fg, bg) {
    const a = fg[3] + bg[3] * (1 - fg[3]);
    if (a === 0) return [255, 255, 255, 0];
    return [
      (fg[0] * fg[3] + bg[0] * bg[3] * (1 - fg[3])) / a,
      (fg[1] * fg[3] + bg[1] * bg[3] * (1 - fg[3])) / a,
      (fg[2] * fg[3] + bg[2] * bg[3] * (1 - fg[3])) / a,
      a
    ];
  }

  function resolveBgRgb(el) {
    const layers = [];
    let cur = el;
    let hasBgImage = false;
    while (cur && cur.nodeType === 1) {
      const st = getComputedStyle(cur);
      if (st.backgroundImage && st.backgroundImage !== "none") hasBgImage = true;
      const c = parseRgba(st.backgroundColor);
      if (c[3] > 0) layers.push(c);
      if (c[3] >= 0.99) break;
      cur = cur.parentElement;
    }
    let acc = [255, 255, 255, 1];
    for (let i = layers.length - 1; i >= 0; i--) {
      acc = blend(layers[i], acc);
    }
    return { rgb: acc, hasBgImage };
  }

  function relLuminance(rgb) {
    const ch = [rgb[0], rgb[1], rgb[2]].map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
  }

  function contrastRatio(c1, c2) {
    const l1 = relLuminance(c1);
    const l2 = relLuminance(c2);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  // 1. Horizontal viewport overflow
  if (document.documentElement.scrollWidth > vw + 2) {
    findings.push({
      id: "HORIZONTAL_OVERFLOW",
      severity: "ERROR",
      selector: "html",
      measured: document.documentElement.scrollWidth + "px > " + vw + "px viewport",
      message: "Page overflows horizontally beyond viewport width.",
      fix: "Constrain wide children with max-width: 100% or overflow-x: clip on decorative containers."
    });
  }

  const allElements = Array.from(document.querySelectorAll("body *"));

  // 2. Interactive touch targets & competing primary CTAs
  const controls = Array.from(
    document.querySelectorAll('button, [role="button"], input:not([type="hidden"]), select, textarea, a[href]')
  ).filter(isVisible);

  let prominentFoldButtons = 0;
  for (const el of controls) {
    const r = el.getBoundingClientRect();
    const st = getComputedStyle(el);
    const isInlineLink = el.tagName === "A" && st.display === "inline";

    if (!isInlineLink && isMobile && (r.width < 44 || r.height < 44)) {
      findings.push({
        id: "TOUCH_TARGET_TOO_SMALL",
        severity: "WARN",
        selector: selectorOf(el),
        measured: Math.round(r.width) + "x" + Math.round(r.height) + "px (< 44x44px)",
        snippet: (el.textContent || el.getAttribute("aria-label") || "").trim().slice(0, 48),
        rect: boxOf(el),
        message: "Interactive control is smaller than the 44x44pt ergonomic thumb target.",
        fix: "Increase min-height / min-width to >= 44px or add hit-area padding."
      });
    }

    if (el.tagName === "BUTTON" || el.getAttribute("role") === "button") {
      const bg = parseRgba(st.backgroundColor);
      if (r.top >= 0 && r.top < vh && bg[3] > 0.85 && r.width >= 90 && r.height >= 32) {
        const lum = relLuminance(bg);
        if (lum < 0.25 || (Math.max(bg[0], bg[1], bg[2]) - Math.min(bg[0], bg[1], bg[2])) > 70) {
          prominentFoldButtons++;
        }
      }
    }

    if (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT") {
      const fs = parseFloat(st.fontSize);
      if (isMobile && fs < 16) {
        findings.push({
          id: "IOS_INPUT_ZOOM_RISK",
          severity: "WARN",
          selector: selectorOf(el),
          measured: fs + "px (< 16px)",
          rect: boxOf(el),
          message: "Mobile form control font-size below 16px forces Safari iOS to zoom the viewport.",
          fix: "Set input font-size to at least 16px (1rem)."
        });
      }
      const id = el.getAttribute("id");
      const hasLabel =
        el.closest("label") ||
        (id && document.querySelector('label[for="' + CSS.escape(id) + '"]')) ||
        el.getAttribute("aria-label") ||
        el.getAttribute("aria-labelledby");
      if (!hasLabel && el.getAttribute("type") !== "submit") {
        findings.push({
          id: "INPUT_MISSING_LABEL",
          severity: "WARN",
          selector: selectorOf(el),
          measured: el.getAttribute("placeholder") ? 'placeholder="' + el.getAttribute("placeholder") + '"' : "unlabeled",
          rect: boxOf(el),
          message: "Form field has no persistent <label> or accessible name.",
          fix: "Add a visible <label> above the input; placeholders vanish as soon as the user types."
        });
      }
    }
  }

  if (prominentFoldButtons >= 3) {
    findings.push({
      id: "COMPETING_PRIMARY_CTAS",
      severity: "WARN",
      selector: "body",
      measured: prominentFoldButtons + " filled high-emphasis buttons above the fold",
      message: "Multiple filled primary buttons compete for visual hierarchy in the initial viewport.",
      fix: "Keep 1 filled primary CTA per viewport and demote secondary actions to subtle/outline/ghost."
    });
  }

  // 3. Real WCAG text contrast + Vietnamese/diacritic cramping + text overflow
  const diacriticRe = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;
  let checkedText = 0;

  for (const el of allElements) {
    if (checkedText > 400) break;
    const directText = Array.from(el.childNodes)
      .filter((n) => n.nodeType === 3)
      .map((n) => n.textContent.trim())
      .join(" ");
    if (!directText || !isVisible(el)) continue;
    checkedText++;

    const st = getComputedStyle(el);
    const fs = parseFloat(st.fontSize);
    const fw = parseInt(st.fontWeight, 10) || 400;
    const lh = parseFloat(st.lineHeight);

    const { rgb: bgRgb, hasBgImage } = resolveBgRgb(el);
    if (!hasBgImage) {
      const fgRgba = parseRgba(st.color);
      const fgRgb = blend(fgRgba, bgRgb);
      const ratio = contrastRatio(fgRgb, bgRgb);
      const isLarge = fs >= 24 || (fs >= 18.66 && fw >= 700);
      const minRatio = isLarge ? 3.0 : 4.5;

      if (ratio < minRatio) {
        findings.push({
          id: "WCAG_LOW_CONTRAST",
          severity: ratio < 3.0 ? "ERROR" : "WARN",
          selector: selectorOf(el),
          measured: ratio.toFixed(2) + ":1 (min " + minRatio.toFixed(1) + ":1)",
          snippet: directText.slice(0, 48),
          rect: boxOf(el),
          message: "Rendered text fails WCAG AA contrast against its resolved background.",
          fix: "Darken/lighten text ink to Three-Ink tokens or increase surface contrast."
        });
      }
    }

    if (!Number.isNaN(lh) && fs > 0 && diacriticRe.test(directText) && lh / fs < 1.18) {
      findings.push({
        id: "DIACRITIC_LINE_HEIGHT_CLIP",
        severity: "WARN",
        selector: selectorOf(el),
        measured: "line-height ratio " + (lh / fs).toFixed(2) + " (< 1.20)",
        snippet: directText.slice(0, 48),
        rect: boxOf(el),
        message: "Tight line-height risks clipping stacked Vietnamese/diacritic marks.",
        fix: "Use line-height >= 1.25 on headings and 1.45-1.6 on body copy for multilingual text."
      });
    }

    if (
      el.scrollWidth > el.clientWidth + 3 &&
      (st.overflowX === "hidden" || st.overflowX === "clip") &&
      st.textOverflow !== "ellipsis"
    ) {
      findings.push({
        id: "TEXT_CLIPPED_OVERFLOW",
        severity: "WARN",
        selector: selectorOf(el),
        measured: el.scrollWidth + "px text in " + el.clientWidth + "px box",
        snippet: directText.slice(0, 48),
        rect: boxOf(el),
        message: "Text overflows its container and is clipped abruptly without ellipsis or wrapping.",
        fix: "Allow text wrapping, widen the container for +35% i18n expansion, or add text-overflow: ellipsis."
      });
    }
  }

  // 4. Concentric nested border-radius check (R_outer = R_inner + padding)
  for (const parent of allElements) {
    if (!isVisible(parent)) continue;
    const pst = getComputedStyle(parent);
    const rOuter = parseFloat(pst.borderTopLeftRadius);
    const pad = Math.max(parseFloat(pst.paddingTop), parseFloat(pst.paddingLeft));
    if (!(rOuter >= 14 && rOuter < 200 && pad >= 6 && pad <= 36)) continue;

    for (const child of Array.from(parent.children)) {
      if (!isVisible(child)) continue;
      const pr = parent.getBoundingClientRect();
      const cr = child.getBoundingClientRect();
      const nearCorner = Math.abs(cr.left - pr.left) <= pad + 4 && (Math.abs(cr.top - pr.top) <= pad + 4 || Math.abs(pr.bottom - cr.bottom) <= pad + 4);
      if (!nearCorner) continue;

      const cst = getComputedStyle(child);
      const rInner = parseFloat(cst.borderTopLeftRadius);
      if (rInner >= 14 && rInner < 200 && rInner >= rOuter) {
        const expected = Math.max(4, Math.round(rOuter - pad));
        findings.push({
          id: "NON_CONCENTRIC_RADIUS",
          severity: "INFO",
          selector: selectorOf(parent) + " > " + selectorOf(child),
          measured: "R_outer=" + Math.round(rOuter) + "px, pad=" + Math.round(pad) + "px, R_inner=" + Math.round(rInner) + "px",
          rect: boxOf(child),
          message: "Nested element radius is >= outer container radius, causing pinched corners.",
          fix: "Set inner border-radius close to R_outer - padding (~" + expected + "px)."
        });
      }
    }
  }

  return {
    elementCount: allElements.length,
    findings: findings.slice(0, 120)
  };
})()`;
}

function buildRedlineOverlayScript(
  findings                ,
  viewport                                                 ,
  elementCount        
)         {
  const payload = JSON.stringify({
    findings,
    targetWidth: viewport.width,
    viewportName: viewport.name,
    elementCount
  });

  return `(() => {
  const data = ${payload};
  const old = document.getElementById("__uxui_redline_overlay__");
  if (old) old.remove();

  const vw = window.innerWidth || data.targetWidth;
  const vh = window.innerHeight || 812;
  const s = Math.max(1, vw / data.targetWidth);

  const root = document.createElement("div");
  root.id = "__uxui_redline_overlay__";
  root.style.cssText = [
    "position:fixed",
    "inset:0",
    "pointer-events:none",
    "z-index:2147483647",
    "font-family:ui-sans-serif,-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif",
    "box-sizing:border-box"
  ].join(";");

  const rank = { ERROR: 0, WARN: 1, INFO: 2 };

  const groups = [];
  for (const f of data.findings) {
    if (!f.rect || f.rect.width <= 0 || f.rect.height <= 0) continue;
    if (f.rect.y > vh * 0.72 || f.rect.y + f.rect.height < 0) continue;
    let g = groups.find((x) =>
      Math.abs(x.rect.x - f.rect.x) <= 6 * s &&
      Math.abs(x.rect.y - f.rect.y) <= 6 * s &&
      Math.abs(x.rect.width - f.rect.width) <= 14 * s
    );
    if (!g) {
      g = { rect: f.rect, items: [], severity: f.severity };
      groups.push(g);
    }
    g.items.push(f);
    if (rank[f.severity] < rank[g.severity]) g.severity = f.severity;
  }

  groups.sort((a, b) => rank[a.severity] - rank[b.severity] || a.rect.y - b.rect.y);
  const callouts = groups.slice(0, 6);
  const placedPins = [];

  callouts.forEach((g, idx) => {
    const num = idx + 1;
    const isErr = g.severity === "ERROR";
    const isWarn = g.severity === "WARN";
    const stroke = isErr ? "#EF4444" : isWarn ? "#F59E0B" : "#3B82F6";
    const tint = isErr ? "rgba(239,68,68,0.08)" : isWarn ? "rgba(245,158,11,0.07)" : "rgba(59,130,246,0.07)";
    const badgeBg = isErr ? "#DC2626" : isWarn ? "#D97706" : "#2563EB";

    const pad = 2 * s;
    const bx = Math.max(2 * s, g.rect.x - pad);
    const by = Math.max(2 * s, g.rect.y - pad);
    const bw = Math.min(vw - 4 * s, g.rect.width + pad * 2);
    const bh = g.rect.height + pad * 2;

    const box = document.createElement("div");
    box.style.cssText = [
      "position:fixed",
      "left:" + bx + "px",
      "top:" + by + "px",
      "width:" + bw + "px",
      "height:" + bh + "px",
      "border:" + (1.75 * s) + "px solid " + stroke,
      "background:" + tint,
      "border-radius:" + (5 * s) + "px",
      "box-shadow:0 0 0 " + (1 * s) + "px rgba(255,255,255,0.85)",
      "box-sizing:border-box"
    ].join(";");
    root.appendChild(box);

    const pinSize = 18 * s;
    let pinX = Math.max(4 * s, bx - 7 * s);
    let pinY = Math.max(4 * s, by - 7 * s);
    for (let tries = 0; tries < 6; tries++) {
      const hit = placedPins.find(
        (p) => Math.hypot(p.x - pinX, p.y - pinY) < pinSize + 3 * s
      );
      if (!hit) break;
      pinX = Math.min(vw - pinSize - 4 * s, pinX + pinSize + 4 * s);
    }
    placedPins.push({ x: pinX, y: pinY });

    const pin = document.createElement("div");
    pin.style.cssText = [
      "position:fixed",
      "left:" + pinX + "px",
      "top:" + pinY + "px",
      "width:" + pinSize + "px",
      "height:" + pinSize + "px",
      "display:flex",
      "align-items:center",
      "justify-content:center",
      "background:" + badgeBg,
      "color:#FFFFFF",
      "font-size:" + (10 * s) + "px",
      "font-weight:800",
      "line-height:1",
      "border-radius:50%",
      "box-shadow:0 " + (3 * s) + "px " + (8 * s) + "px rgba(0,0,0,0.32), 0 0 0 " + (1.5 * s) + "px #FFFFFF"
    ].join(";");
    pin.textContent = String(num);
    root.appendChild(pin);
  });

  const errCount = data.findings.filter((f) => f.severity === "ERROR").length;
  const warnCount = data.findings.filter((f) => f.severity === "WARN").length;
  const clean = data.findings.length === 0;

  const hudOuter = document.createElement("div");
  hudOuter.style.cssText = [
    "position:fixed",
    "left:" + (10 * s) + "px",
    "right:" + (10 * s) + "px",
    "bottom:" + (10 * s) + "px",
    "border-radius:" + (14 * s) + "px",
    "box-shadow:0 " + (14 * s) + "px " + (34 * s) + "px rgba(0,0,0,0.38)"
  ].join(";");

  const hud = document.createElement("div");
  hud.style.cssText = [
    "background:rgba(9,9,11,0.95)",
    "backdrop-filter:blur(" + (12 * s) + "px)",
    "-webkit-backdrop-filter:blur(" + (12 * s) + "px)",
    "clip-path:inset(0 round " + (14 * s) + "px)",
    "border:" + (1 * s) + "px solid " + (clean ? "rgba(16,185,129,0.45)" : "rgba(255,255,255,0.14)"),
    "border-radius:" + (14 * s) + "px",
    "padding:" + (10 * s) + "px " + (12 * s) + "px",
    "color:#F8FAFC"
  ].join(";");

  const topRow = document.createElement("div");
  topRow.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:" + (8 * s) + "px;";

  const brand = document.createElement("div");
  brand.style.cssText = "display:flex;align-items:center;gap:" + (6 * s) + "px;font-size:" + (11 * s) + "px;font-weight:700;letter-spacing:-0.01em;white-space:nowrap;";
  const dot = document.createElement("span");
  dot.style.cssText = "width:" + (8 * s) + "px;height:" + (8 * s) + "px;border-radius:50%;background:" + (clean ? "#10B981" : "#EF4444") + ";display:inline-block;flex-shrink:0;";
  brand.appendChild(dot);
  const titleSpan = document.createElement("span");
  titleSpan.textContent = "UX/UI Redline · " + data.viewportName.replace("mobile-", "").replace("desktop-", "");
  brand.appendChild(titleSpan);

  const countPill = document.createElement("span");
  countPill.style.cssText = [
    "padding:" + (3 * s) + "px " + (8 * s) + "px",
    "border-radius:" + (999 * s) + "px",
    "font-size:" + (10 * s) + "px",
    "font-weight:700",
    "white-space:nowrap",
    "background:" + (clean ? "rgba(16,185,129,0.20)" : "rgba(239,68,68,0.22)"),
    "color:" + (clean ? "#34D399" : "#FCA5A5")
  ].join(";");
  countPill.textContent = clean
    ? "0 issues · WCAG AA & 44pt Pass"
    : data.findings.length + " issues · " + errCount + " err · " + warnCount + " warn";

  topRow.appendChild(brand);
  topRow.appendChild(countPill);
  hud.appendChild(topRow);

  if (!clean) {
    const list = document.createElement("div");
    list.style.cssText = "margin-top:" + (8 * s) + "px;padding-top:" + (8 * s) + "px;border-top:" + (1 * s) + "px solid rgba(255,255,255,0.10);display:flex;flex-direction:column;gap:" + (4.5 * s) + "px;";

    const docIssues = data.findings.filter((f) => !f.rect);
    const rows = [];
    for (const d of docIssues.slice(0, 1)) {
      rows.push({ badge: "!", sev: d.severity, text: d.id + " · " + (d.measured || d.message) });
    }
    callouts.forEach((g, idx) => {
      const f = g.items[0];
      const extra = g.items.length > 1 ? " +" + (g.items.length - 1) : "";
      rows.push({
        badge: String(idx + 1),
        sev: g.severity,
        text: f.id + extra + " · " + (f.measured || f.selector || "")
      });
    });

    for (const r of rows.slice(0, 7)) {
      const line = document.createElement("div");
      line.style.cssText = "display:flex;align-items:center;gap:" + (7 * s) + "px;font-size:" + (9.8 * s) + "px;line-height:1.3;color:#E2E8F0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;";
      const tag = document.createElement("span");
      const bg = r.sev === "ERROR" ? "#DC2626" : r.sev === "WARN" ? "#D97706" : "#2563EB";
      tag.style.cssText = "background:" + bg + ";color:#FFFFFF;font-weight:800;width:" + (15 * s) + "px;height:" + (15 * s) + "px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:" + (9 * s) + "px;flex-shrink:0;";
      tag.textContent = r.badge;
      const txt = document.createElement("span");
      txt.style.cssText = "overflow:hidden;text-overflow:ellipsis;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;";
      txt.textContent = r.text;
      line.appendChild(tag);
      line.appendChild(txt);
      list.appendChild(line);
    }
    hud.appendChild(list);
  }

  hudOuter.appendChild(hud);
  root.appendChild(hudOuter);
  document.body.appendChild(root);
  return true;
})()`;
}

export function isLiveTarget(target        )          {
  if (/^https?:\/\//i.test(target) || /^file:\/\//i.test(target)) return true;
  return false;
}

export async function runLiveDomAudit(
  rawTarget        ,
  optionsOrViewport                                          = "mobile",
  cwdArg = process.cwd()
)                       {
  const opts                   =
    typeof optionsOrViewport === "string"
      ? { viewport: optionsOrViewport, cwd: cwdArg }
      : optionsOrViewport;

  const viewportMode = opts.viewport ?? "mobile";
  const cwd = opts.cwd ?? cwdArg;

  const started = Date.now();
  const browserPath = findLocalBrowser();
  if (!browserPath) {
    throw new Error(
      "No local Chromium browser (Chrome, Edge, Brave, Chromium) found. Set CHROME_PATH to run live DOM audits."
    );
  }

  const targetUrl = /^https?:\/\/|^file:\/\//i.test(rawTarget)
    ? rawTarget
    : pathToFileURL(path.resolve(cwd, rawTarget)).href;

  const viewport =
    viewportMode === "mobile"
      ? { width: 375, height: 812, name: "mobile-375x812" }
      : { width: 1440, height: 900, name: "desktop-1440x900" };

  const userDataDir = fs.mkdtempSync(path.join(os.tmpdir(), "uxui-cdp-"));
  const proc = spawn(
    browserPath,
    [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      "--no-default-browser-check",
      "--disable-extensions",
      "--disable-background-networking",
      "--disable-sync",
      "--metrics-recording-only",
      "--allow-file-access-from-files",
      ...(process.platform === "linux"
        ? ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"]
        : []),
      `--user-data-dir=${userDataDir}`,
      "--remote-debugging-port=0",
      "about:blank"
    ],
    { stdio: ["ignore", "ignore", "pipe"] }
  );

  let client                       = null;
  try {
    const wsBrowserUrl = await new Promise        ((resolve, reject) => {
      const timer = setTimeout(
        () => reject(new Error("Timed out waiting for headless browser DevTools port.")),
        30000
      );
      let stderrBuf = "";
      proc.stderr.on("data", (chunk        ) => {
        stderrBuf += chunk.toString("utf8");
        const m = stderrBuf.match(/DevTools listening on (ws:\/\/[^\s\r\n]+)/);
        if (m) {
          clearTimeout(timer);
          resolve(m[1]);
        }
      });
      proc.on("exit", (code) => {
        clearTimeout(timer);
        reject(new Error(`Browser exited prematurely with code ${code}`));
      });
    });

    const port = new URL(wsBrowserUrl).port;
    const targets = (await fetchJson(`http://127.0.0.1:${port}/json/list`))           
                   
                                    
      ;
    const pageTarget = targets.find((t) => t.type === "page" && t.webSocketDebuggerUrl);
    if (!pageTarget || !pageTarget.webSocketDebuggerUrl) {
      throw new Error("Could not attach to headless browser page target.");
    }

    client = await MiniCdpClient.connect(pageTarget.webSocketDebuggerUrl);
    await client.send("Page.enable");
    await client.send("Runtime.enable");
    await client.send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 2,
      mobile: viewportMode === "mobile"
    });

    const loadDone = client.waitForEvent("Page.loadEventFired", 10000);
    await client.send("Page.navigate", { url: targetUrl });
    await loadDone;
    await new Promise((r) => setTimeout(r, 450));

    const evalRes = (await client.send("Runtime.evaluate", {
      expression: buildInPageScript(viewportMode === "mobile"),
      returnByValue: true,
      awaitPromise: true
    }))     
                
                 
                               
                                                                     
          
        
     ;

    const val = evalRes.result?.value ?? { elementCount: 0, findings: [] };
    const findings                 = val.findings.map((f) => ({
      ...f,
      source: "live-dom",
      location: rawTarget
    }));

    let savedScreenshot                    ;
    if (opts.screenshotPath) {
      const absShot = path.resolve(cwd, opts.screenshotPath);
      fs.mkdirSync(path.dirname(absShot), { recursive: true });
      const shotRes = (await client.send("Page.captureScreenshot", {
        format: "png"
      }))                     ;
      if (shotRes?.data) {
        fs.writeFileSync(absShot, Buffer.from(shotRes.data, "base64"));
        savedScreenshot = absShot;
      }
    }

    let savedAnnotated                    ;
    if (opts.annotatePath) {
      const absAnn = path.resolve(cwd, opts.annotatePath);
      fs.mkdirSync(path.dirname(absAnn), { recursive: true });
      await client.send("Runtime.evaluate", {
        expression: buildRedlineOverlayScript(findings, viewport, val.elementCount),
        returnByValue: true
      });
      await new Promise((r) => setTimeout(r, 90));
      const annRes = (await client.send("Page.captureScreenshot", {
        format: "png"
      }))                     ;
      if (annRes?.data) {
        fs.writeFileSync(absAnn, Buffer.from(annRes.data, "base64"));
        savedAnnotated = absAnn;
      }
    }

    return {
      target: rawTarget,
      mode: "live-dom",
      viewport,
      scannedCount: val.elementCount,
      durationMs: Date.now() - started,
      ...(savedScreenshot ? { screenshotPath: savedScreenshot } : {}),
      ...(savedAnnotated ? { annotatedPath: savedAnnotated } : {}),
      findings
    };
  } finally {
    if (client) client.close();
    proc.kill();
    await new Promise((r) => setTimeout(r, 150));
    try {
      fs.rmSync(userDataDir, { recursive: true, force: true });
    } catch {
      // ignore Windows transient lock cleanup
    }
  }
}
