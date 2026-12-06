// Generated from src/live-interactive-checks.ts — do not edit directly.
                                                                        

                               
                                                                           
                                                                     
 

                                                               

/**
 * 1. Live DOM AI-Slop Tells Checker (--check-ai-tells)
 * Detects rendered AI clichés: buzzword copy, purple gradient headlines,
 * eyebrow badge spam, 3-equal-card monotony, and mixed UI font families.
 */
export async function runAiTellsDomPass(client              )                           {
  const script = `(() => {
    const out = [];
    function isVis(el) {
      const st = getComputedStyle(el);
      if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) < 0.05) return false;
      const r = el.getBoundingClientRect();
      return r.width > 1 && r.height > 1;
    }
    function sel(el) {
      const tag = el.tagName.toLowerCase();
      if (el.id) return tag + "#" + el.id;
      const cls = typeof el.className === "string"
        ? el.className.trim().split(/\\s+/).filter(Boolean).slice(0, 2).join(".")
        : "";
      return cls ? tag + "." + cls : tag;
    }
    function box(el) {
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.left), y: Math.round(r.top), width: Math.round(r.width), height: Math.round(r.height) };
    }

    // 1a. Cliché AI copy in visible headings / lead paragraphs
    const slopRe = /\\b(?:elevate your (?:workflow|modern|experience|business)|revolutionize (?:your|the way)|seamless (?:ai )?collaboration|supercharge your productivity|unlock the (?:full )?power of|next-generation (?:ai )?platform|transform the way you)\\b/i;
    const textEls = Array.from(document.querySelectorAll("h1,h2,h3,p,span")).filter(isVis).slice(0, 220);
    for (const el of textEls) {
      const txt = (el.textContent || "").trim();
      if (txt.length > 0 && txt.length < 320 && slopRe.test(txt)) {
        const direct = Array.from(el.childNodes).filter((n) => n.nodeType === 3).map((n) => n.textContent || "").join(" ");
        if (slopRe.test(direct)) {
          out.push({
            id: "AI_SLOP_COPY_DOM",
            severity: "WARN",
            category: "ai-slop",
            selector: sel(el),
            snippet: direct.trim().slice(0, 64),
            rect: box(el),
            message: "Rendered heading or copy contains clichéd AI filler phrasing.",
            fix: "Rewrite with specific product outcomes, concrete numbers, or real user actions."
          });
        }
      }
    }

    // 1b. Purple/indigo background-clip: text gradient headlines
    for (const h of Array.from(document.querySelectorAll("h1,h2,h3,h1 span,h2 span")).filter(isVis)) {
      const st = getComputedStyle(h);
      const clip = (st.webkitBackgroundClip || st.backgroundClip || "").toLowerCase();
      const bg = st.backgroundImage || "";
      if (clip.includes("text") && /gradient/i.test(bg) && /(?:124|139|147|168|99|79|236|217|purple|indigo|violet|fuchsia)/i.test(bg)) {
        out.push({
          id: "AI_GRADIENT_TEXT_DOM",
          severity: "WARN",
          category: "ai-slop",
          selector: sel(h),
          snippet: (h.textContent || "").trim().slice(0, 48),
          rect: box(h),
          message: "Gradient text-clipped purple/indigo headline detected.",
          fix: "Use solid calibrated monochrome ink with strong scale and optical tracking."
        });
      }
    }

    // 1c. Eyebrow uppercase micro-label spam above headings
    const headings = Array.from(document.querySelectorAll("h1,h2")).filter(isVis);
    let eyebrowCount = 0;
    for (const h of headings) {
      const prev = h.previousElementSibling;
      if (prev && isVis(prev)) {
        const pst = getComputedStyle(prev);
        const fs = parseFloat(pst.fontSize) || 16;
        const ls = parseFloat(pst.letterSpacing) || 0;
        if (pst.textTransform === "uppercase" && fs <= 13 && ls >= 0.5) {
          eyebrowCount++;
        }
      }
    }
    const maxEyebrows = Math.max(2, Math.ceil(headings.length / 2));
    if (headings.length >= 3 && eyebrowCount > maxEyebrows) {
      out.push({
        id: "AI_EYEBROW_SPAM_DOM",
        severity: "WARN",
        category: "ai-slop",
        selector: "body",
        measured: eyebrowCount + " uppercase eyebrow labels across " + headings.length + " headings",
        message: "Repeating uppercase eyebrow pills above every section heading creates AI template fatigue.",
        fix: "Remove decorative eyebrows on secondary sections; keep <= ceil(sections / 3)."
      });
    }

    // 1d. 3-equal-column identical icon-title-body feature card monotony
    for (const grid of Array.from(document.querySelectorAll("div,section,ul")).filter(isVis).slice(0, 120)) {
      const st = getComputedStyle(grid);
      if (st.display !== "grid") continue;
      const cols = st.gridTemplateColumns.trim().split(/\\s+/).filter(Boolean);
      const kids = Array.from(grid.children).filter(isVis);
      if (cols.length === 3 && kids.length === 3) {
        const widths = kids.map((k) => Math.round(k.getBoundingClientRect().width));
        const heights = kids.map((k) => Math.round(k.getBoundingClientRect().height));
        const sameW = Math.max(...widths) - Math.min(...widths) <= 6;
        const sameH = Math.max(...heights) - Math.min(...heights) <= 12;
        const allCards = kids.every((k) => {
          const cst = getComputedStyle(k);
          const hasBorderOrBg = parseFloat(cst.borderTopWidth) >= 1 || parseFloat(cst.borderRadius) >= 8;
          const hasHeadAndCopy = k.querySelector("h3,h4") && k.querySelector("p");
          const hasOnlySimpleMedia = !k.querySelector("img,canvas,input,table,pre");
          return hasBorderOrBg && hasHeadAndCopy && hasOnlySimpleMedia;
        });
        if (sameW && sameH && allCards) {
          out.push({
            id: "AI_CARD_GRID_MONOTONY",
            severity: "INFO",
            category: "ai-slop",
            selector: sel(grid),
            measured: "3 identical text-only cards (" + widths[0] + "x" + heights[0] + "px)",
            rect: box(grid),
            message: "Cookie-cutter 3-equal-column icon/title/paragraph feature grid detected.",
            fix: "Vary section macrostructure: use asymmetric bento spans, flush 1px hairlines, real interactive previews, or editorial lists."
          });
          break;
        }
      }
    }

    // 1e. Mixed UI font families (non-monospace) on one page
    const uiFamilies = new Set();
    const skipMono = new Set(["CODE", "PRE", "KBD", "SAMP"]);
    for (const el of Array.from(document.querySelectorAll("h1,h2,h3,p,a,button,li,label")).filter(isVis).slice(0, 180)) {
      if (skipMono.has(el.tagName) || el.closest("pre,code")) continue;
      const ff = (getComputedStyle(el).fontFamily || "").split(",")[0].replace(/["']/g, "").trim().toLowerCase();
      if (!ff || /mono|consolas|courier|menlo/i.test(ff)) continue;
      uiFamilies.add(ff);
    }
    if (uiFamilies.size >= 3) {
      out.push({
        id: "AI_FONT_CHAOS_DOM",
        severity: "WARN",
        category: "ai-slop",
        selector: "body",
        measured: uiFamilies.size + " UI font families (" + Array.from(uiFamilies).slice(0, 4).join(", ") + ")",
        message: "Too many mixed UI font families fragment typographic identity.",
        fix: "Consolidate UI typography to 1 primary family (at most 2: 1 display + 1 body) and reserve monospace strictly for code blocks."
      });
    }

    return out;
  })()`;

  const res = (await client.send("Runtime.evaluate", {
    expression: script,
    returnByValue: true
  }))                                            ;
  return res.result?.value ?? [];
}

/**
 * 2. Live Dark-Mode Leaks Checker (--check-dark-leaks)
 * Detects missing color-scheme: dark, bright white un-themed surfaces leaking inside dark pages,
 * and dark invisible SVGs over dark backgrounds.
 */
export async function runDarkLeaksDomPass(
  client              ,
  theme           
)                           {
  if (theme !== "dark") return [];
  const script = `(() => {
    const out = [];
    function parseRgba(str) {
      if (!str || str === "transparent") return [0, 0, 0, 0];
      const m = str.match(/rgba?\\(\\s*([\\d.]+)[,\\s]+([\\d.]+)[,\\s]+([\\d.]+)(?:[,\\/\\s]+([\\d.]+))?\\s*\\)/i);
      if (!m) return [0, 0, 0, 0];
      return [Number(m[1]), Number(m[2]), Number(m[3]), m[4] === undefined ? 1 : Number(m[4])];
    }
    function relLum(rgb) {
      const ch = [rgb[0], rgb[1], rgb[2]].map((v) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * ch[0] + 0.7152 * ch[1] + 0.0722 * ch[2];
    }
    function isVis(el) {
      const st = getComputedStyle(el);
      if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) < 0.05) return false;
      const r = el.getBoundingClientRect();
      return r.width > 2 && r.height > 2;
    }
    function sel(el) {
      const tag = el.tagName.toLowerCase();
      if (el.id) return tag + "#" + el.id;
      const cls = typeof el.className === "string"
        ? el.className.trim().split(/\\s+/).filter(Boolean).slice(0, 2).join(".")
        : "";
      return cls ? tag + "." + cls : tag;
    }
    function box(el) {
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.left), y: Math.round(r.top), width: Math.round(r.width), height: Math.round(r.height) };
    }

    const htmlBg = parseRgba(getComputedStyle(document.documentElement).backgroundColor);
    const bodyBg = parseRgba(getComputedStyle(document.body).backgroundColor);
    const pageBg = bodyBg[3] > 0.5 ? bodyBg : htmlBg[3] > 0.5 ? htmlBg : [255, 255, 255, 1];
    const pageLum = relLum(pageBg);

    // Only audit dark-leaks when the page actually rendered in dark mode
    if (pageLum > 0.22) return out;

    // 2a. Missing color-scheme: dark when native inputs/selects/scrollbars exist
    const rootScheme = (getComputedStyle(document.documentElement).colorScheme || "").toLowerCase();
    const bodyScheme = (getComputedStyle(document.body).colorScheme || "").toLowerCase();
    if (!rootScheme.includes("dark") && !bodyScheme.includes("dark")) {
      out.push({
        id: "DARK_LEAK_COLOR_SCHEME",
        severity: "WARN",
        category: "dark-leaks",
        selector: "html",
        measured: "color-scheme: " + (rootScheme || "normal"),
        message: "Dark mode page lacks 'color-scheme: dark', causing native scrollbars, date pickers, and selects to render bright white.",
        fix: "Add 'color-scheme: dark;' to ':root' / '.dark' in dark mode."
      });
    }

    // 2b. Un-themed bright white panels/popovers/inputs leaking inside dark canvas
    const skipTags = new Set(["IMG", "VIDEO", "CANVAS", "SVG", "BUTTON", "A", "HR"]);
    const containers = Array.from(document.querySelectorAll("div,section,aside,article,dialog,form,select,input,textarea,table"))
      .filter(isVis)
      .slice(0, 300);
    let brightCount = 0;
    for (const el of containers) {
      if (brightCount >= 8) break;
      if (skipTags.has(el.tagName) || el.hasAttribute("data-light-preview") || el.closest("[aria-hidden='true']")) continue;
      const r = el.getBoundingClientRect();
      if (r.width < 90 || r.height < 32) continue;
      const bg = parseRgba(getComputedStyle(el).backgroundColor);
      if (bg[3] >= 0.85 && relLum(bg) >= 0.72) {
        brightCount++;
        out.push({
          id: "DARK_LEAK_BRIGHT_SURFACE",
          severity: "WARN",
          category: "dark-leaks",
          selector: sel(el),
          measured: "luminance " + relLum(bg).toFixed(2) + " (" + r.width.toFixed(0) + "x" + r.height.toFixed(0) + "px) inside dark page",
          rect: box(el),
          message: "Bright light-mode surface leaked inside dark mode (un-themed card, popover, or native control).",
          fix: "Replace hardcoded light fill with dark semantic surface tokens ('#141822' / 'var(--bg-surface-1)')."
        });
      }
    }

    // 2c. Invisible dark SVG icons over dark backgrounds
    const svgs = Array.from(document.querySelectorAll("svg")).filter(isVis).slice(0, 60);
    for (const svg of svgs) {
      if (svg.closest("[aria-hidden='true']")) continue;
      const r = svg.getBoundingClientRect();
      if (r.width < 12 || r.width > 64 || r.height < 12 || r.height > 64) continue;
      const shape = svg.querySelector("path,circle,rect,line,polygon");
      if (!shape) continue;
      const sst = getComputedStyle(shape);
      const inkStr = sst.fill && sst.fill !== "none" ? sst.fill : sst.stroke;
      const ink = parseRgba(inkStr);
      if (ink[3] >= 0.8 && relLum(ink) < 0.04) {
        // Resolve parent bg
        let cur = svg.parentElement;
        let bgRgb = [pageBg[0], pageBg[1], pageBg[2]];
        while (cur && cur.nodeType === 1) {
          const cbg = parseRgba(getComputedStyle(cur).backgroundColor);
          if (cbg[3] >= 0.75) { bgRgb = [cbg[0], cbg[1], cbg[2]]; break; }
          cur = cur.parentElement;
        }
        if (relLum(bgRgb) < 0.12) {
          out.push({
            id: "DARK_LEAK_INVISIBLE_SVG",
            severity: "WARN",
            category: "dark-leaks",
            selector: sel(svg),
            measured: "dark SVG ink lum=" + relLum(ink).toFixed(3) + " on dark bg lum=" + relLum(bgRgb).toFixed(3),
            rect: box(svg),
            message: "Hardcoded dark SVG icon becomes nearly invisible in dark mode.",
            fix: "Set stroke='currentColor' or fill='currentColor' so icons inherit calibrated Three-Ink tokens."
          });
        }
      }
    }

    return out;
  })()`;

  const res = (await client.send("Runtime.evaluate", {
    expression: script,
    returnByValue: true
  }))                                            ;
  return res.result?.value ?? [];
}

/**
 * 3. Live Interactive Button Click Shift Checker (--check-buttons)
 * Clicks visible non-navigation buttons via real CDP mouse events and measures
 * width/height change on the clicked button and horizontal drift on row siblings.
 */
export async function runButtonShiftPass(client              )                           {
  const findings                  = [];
  const collectRes = (await client.send("Runtime.evaluate", {
    expression: `(() => {
      const btns = Array.from(document.querySelectorAll("button:not([disabled])"))
        .filter((el) => {
          const st = getComputedStyle(el);
          if (st.display === "none" || st.visibility === "hidden" || parseFloat(st.opacity) < 0.1) return false;
          const r = el.getBoundingClientRect();
          if (r.width < 12 || r.height < 12) return false;
          if (r.top < 0 || r.bottom > window.innerHeight) return false;
          // Skip destructive/external submit forms that navigate away
          const t = (el.getAttribute("type") || "").toLowerCase();
          if (t === "submit" && el.closest("form[action]")) return false;
          return true;
        })
        .slice(0, 8);

      return btns.map((el, idx) => {
        el.setAttribute("data-uxui-btn-probe", String(idx));
        const r = el.getBoundingClientRect();
        const sibs = [];
        if (el.parentElement) {
          Array.from(el.parentElement.children).forEach((s, si) => {
            if (s === el) return;
            const sr = s.getBoundingClientRect();
            if (sr.width > 1 && sr.height > 1 && Math.abs(sr.top - r.top) <= 22) {
              s.setAttribute("data-uxui-sib-probe-" + idx, String(si));
              sibs.push({ si, left: sr.left, top: sr.top, width: sr.width });
            }
          });
        }
        return {
          idx,
          cx: r.left + r.width / 2,
          cy: r.top + r.height / 2,
          width: r.width,
          height: r.height,
          left: r.left,
          top: r.top,
          text: (el.textContent || "").trim().slice(0, 36),
          selector: "button" + (el.id ? "#" + el.id : el.className ? "." + String(el.className).trim().split(/\\s+/)[0] : ""),
          sibs
        };
      });
    })()`,
    returnByValue: true
  }))     
              
                     
                    
                   
                   
                      
                       
                     
                    
                     
                         
                                                                              
         
      
   ;

  const probes = collectRes.result?.value ?? [];
  for (const p of probes) {
    await client.send("Input.dispatchMouseEvent", {
      type: "mousePressed",
      x: Math.round(p.cx),
      y: Math.round(p.cy),
      button: "left",
      clickCount: 1
    });
    await client.send("Input.dispatchMouseEvent", {
      type: "mouseReleased",
      x: Math.round(p.cx),
      y: Math.round(p.cy),
      button: "left",
      clickCount: 1
    });
    await new Promise((r) => setTimeout(r, 65));

    const afterRes = (await client.send("Runtime.evaluate", {
      expression: `(() => {
        const el = document.querySelector('[data-uxui-btn-probe="${p.idx}"]');
        if (!el) return null;
        const r = el.getBoundingClientRect();
        const sibAfter = [];
        for (const s of Array.from(document.querySelectorAll('[data-uxui-sib-probe-${p.idx}]'))) {
          const sr = s.getBoundingClientRect();
          sibAfter.push({
            si: Number(s.getAttribute('data-uxui-sib-probe-${p.idx}')),
            left: sr.left,
            top: sr.top,
            text: (s.textContent || "").trim().slice(0, 28)
          });
        }
        return {
          width: r.width,
          height: r.height,
          left: r.left,
          top: r.top,
          afterText: (el.textContent || "").trim().slice(0, 36),
          sibAfter
        };
      })()`,
      returnByValue: true
    }))     
                
                 
                        
                         
                       
                      
                            
                                                                                   
                 
        
     ;

    const after = afterRes.result?.value;
    if (!after) continue;

    const dw = Math.abs(after.width - p.width);
    const dh = Math.abs(after.height - p.height);
    if (dw >= 4 || dh >= 4) {
      findings.push({
        id: "BUTTON_CLICK_LAYOUT_SHIFT",
        severity: "WARN",
        category: "buttons",
        selector: p.selector,
        measured: `width ${Math.round(p.width)}px -> ${Math.round(after.width)}px (Δ${Math.round(dw)}px)`,
        snippet: `${p.text} -> ${after.afterText}`,
        rect: {
          x: Math.round(after.left),
          y: Math.round(after.top),
          width: Math.round(after.width),
          height: Math.round(after.height)
        },
        message: "Button changes dimensions on click, causing visual jitter.",
        fix: "Lock button width across Idle/Loading/Done states with `display: inline-grid` (`grid-area: 1/1`) or fixed `min-width`."
      });
    }

    for (const beforeSib of p.sibs) {
      const match = after.sibAfter.find((x) => x.si === beforeSib.si);
      if (!match) continue;
      const dx = Math.abs(match.left - beforeSib.left);
      if (dx >= 3) {
        findings.push({
          id: "BUTTON_SIBLING_SHIFT",
          severity: "WARN",
          category: "buttons",
          selector: p.selector,
          measured: `adjacent control '${match.text}' shifted ${Math.round(dx)}px horizontally on click`,
          rect: {
            x: Math.round(after.left),
            y: Math.round(after.top),
            width: Math.round(after.width),
            height: Math.round(after.height)
          },
          message: "Clicking this button pushed adjacent sibling controls horizontally.",
          fix: "Reserve fixed inline box dimensions for stateful buttons so sibling layout coordinates never shift."
        });
        break;
      }
    }
  }

  return findings;
}

/**
 * 4. Narrow 320px Mobile Drift & Overflow Checker (--check-mobile)
 * Shrinks viewport to 320x667 to catch sideways overflow, clipped right edges,
 * and uncontained horizontal scrollbars.
 */
export async function runMobileDriftPass(client              )                           {
  await client.send("Emulation.setDeviceMetricsOverride", {
    width: 320,
    height: 667,
    deviceScaleFactor: 2,
    mobile: true
  });
  await new Promise((r) => setTimeout(r, 140));

  const res = (await client.send("Runtime.evaluate", {
    expression: `(() => {
      const out = [];
      const targetW = 320;
      let offender = "html";
      let worstRight = targetW;
      function isContainedHoriz(el) {
        let p = el.parentElement;
        while (p && p !== document.body && p !== document.documentElement) {
          const ox = getComputedStyle(p).overflowX;
          if (ox === "auto" || ox === "scroll" || ox === "hidden" || ox === "clip") return true;
          p = p.parentElement;
        }
        return false;
      }
      for (const el of Array.from(document.querySelectorAll("*")).slice(0, 400)) {
        const st = getComputedStyle(el);
        if (st.display === "none" || st.visibility === "hidden") continue;
        if (isContainedHoriz(el)) continue;
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && r.right > worstRight + 1) {
          worstRight = r.right;
          offender = el.tagName.toLowerCase() + (el.id ? "#" + el.id : el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\\s+/)[0] : "");
        }
      }
      const docOverflow = Math.round(
        Math.max(
          window.innerWidth,
          document.documentElement.scrollWidth,
          document.body ? document.body.scrollWidth : 0,
          worstRight
        ) - targetW
      );
      if (docOverflow > 2) {
        out.push({
          id: "MOBILE_320_OVERFLOW",
          severity: "ERROR",
          category: "mobile",
          selector: offender,
          measured: "+" + docOverflow + "px horizontal overflow at 320px width",
          message: "Layout overflows sideways on narrow 320px mobile screens.",
          fix: "Add 'min-width: 0' on flex/grid children, 'max-width: 100%' on media, and replace fixed pixel widths with fluid grids."
        });
      }
      return out;
    })()`,
    returnByValue: true
  }))                                            ;

  return res.result?.value ?? [];
}

/**
 * 5. 4x CPU Throttled UI Lag & Animation Performance Checker (--check-lag)
 * Enables real Chrome CDP 4x CPU throttling and profiles interaction/scroll frames
 * plus layout-thrashing CSS animations.
 */
export async function runCpuLagPass(client              )                           {
  const findings                  = [];
  await client.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  try {
    const res = (await client.send("Runtime.evaluate", {
      expression: `(async () => {
        const out = [];

        // 5a. Detect layout-thrashing CSS animations or html overflow:hidden lock
        const htmlSt = getComputedStyle(document.documentElement);
        if (htmlSt.overflowY === "hidden" && document.body.scrollHeight > window.innerHeight + 10) {
          out.push({
            id: "UI_LAG_ROOT_OVERFLOW_LOCK",
            severity: "WARN",
            category: "performance",
            selector: "html",
            measured: "overflow-y: hidden on scrollable document",
            message: "'html { overflow: hidden }' causes scrollbar layout shifts and modal scroll-lock freezes.",
            fix: "Use 'overflow-x: clip' and 'scrollbar-gutter: stable' instead of locking 'html' overflow."
          });
        }

        const layoutProps = new Set(["width", "height", "top", "left", "right", "bottom", "margin", "padding", "font-size"]);
        for (const anim of document.getAnimations ? document.getAnimations().slice(0, 30) : []) {
          const eff = anim.effect;
          if (!eff || typeof eff.getKeyframes !== "function") continue;
          const frames = eff.getKeyframes();
          const badProp = Object.keys(frames[0] || {}).find((k) => layoutProps.has(k));
          if (badProp) {
            const target = eff.target;
            const sel = target && target.tagName ? target.tagName.toLowerCase() + (target.id ? "#" + target.id : "") : "element";
            out.push({
              id: "UI_LAG_LAYOUT_ANIMATION",
              severity: "WARN",
              category: "performance",
              selector: sel,
              measured: "animating layout property '" + badProp + "' under 4x CPU throttle",
              message: "CSS/Web animation mutates layout geometry instead of GPU-composited transform/opacity.",
              fix: "Rewrite animation to use 'transform: translate3d/scale' and 'opacity' only."
            });
            break;
          }
        }

        // 5b. Probe 10 rAF frames while scrolling under 4x CPU throttling
        const deltas = [];
        let prev = performance.now();
        for (let i = 0; i < 10; i++) {
          window.scrollBy(0, i % 2 === 0 ? 40 : -40);
          await new Promise((r) => requestAnimationFrame(r));
          const now = performance.now();
          deltas.push(now - prev);
          prev = now;
        }
        window.scrollTo(0, 0);

        const maxFrame = Math.max(...deltas);
        const avgFrame = deltas.reduce((s, d) => s + d, 0) / deltas.length;
        if (maxFrame > 110 && avgFrame > 55) {
          out.push({
            id: "UI_LAG_4X_CPU_JANK",
            severity: "WARN",
            category: "performance",
            selector: "body",
            measured: "avg " + avgFrame.toFixed(1) + "ms / max " + maxFrame.toFixed(1) + "ms frame under 4x CPU throttle",
            message: "Scroll/interaction dropped below 20fps under 4x CPU throttling.",
            fix: "Remove synchronous layout reads inside scroll/pointermove handlers, isolate large backdrop-filter layers, and animate transform/opacity only."
          });
        }

        return out;
      })()`,
      returnByValue: true,
      awaitPromise: true
    }))                                            ;
    findings.push(...(res.result?.value ?? []));
  } finally {
    await client.send("Emulation.setCPUThrottlingRate", { rate: 1 }).catch(() => {});
  }
  return findings;
}

/**
 * 6. Slow-3G Hydration Flash & Cumulative Layout Shift Checker (--check-3g)
 * Emulates Slow 3G via Chrome CDP Network.emulateNetworkConditions and reloads
 * to catch dark-mode white FOUC flashes and hydration CLS jumps.
 */
export async function runSlow3gFlashPass(
  client              ,
  targetUrl        ,
  theme           
)                           {
  const findings                  = [];
  await client.send("Network.enable");
  await client.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 400,
    downloadThroughput: 50 * 1024,
    uploadThroughput: 25 * 1024
  });

  try {
    const injectScript = `(() => {
      window.__uxui_cls__ = 0;
      window.__uxui_early_lum__ = null;
      try {
        const po = new PerformanceObserver((list) => {
          for (const e of list.getEntries()) {
            if (!e.hadRecentInput) window.__uxui_cls__ += e.value;
          }
        });
        po.observe({ type: "layout-shift", buffered: true });
      } catch {}
      document.addEventListener("DOMContentLoaded", () => {
        const bg = getComputedStyle(document.documentElement).backgroundColor || "";
        const m = bg.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?\\)/);
        if (!m || (m[4] !== undefined && Number(m[4]) < 0.2)) {
          window.__uxui_early_lum__ = 1.0; // Unpainted browser default white
        } else {
          const rgb = [Number(m[1]), Number(m[2]), Number(m[3])].map((v) => {
            const s = v / 255;
            return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
          });
          window.__uxui_early_lum__ = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
        }
      });
    })();`;

    const idRes = (await client.send("Page.addScriptToEvaluateOnNewDocument", {
      source: injectScript
    }))                           ;

    const loadDone = client.waitForEvent("Page.loadEventFired", 18000);
    await client.send("Page.navigate", { url: targetUrl });
    await loadDone;
    await new Promise((r) => setTimeout(r, 320));

    if (idRes?.identifier) {
      await client
        .send("Page.removeScriptToEvaluateOnNewDocument", { identifier: idRes.identifier })
        .catch(() => {});
    }

    const measureRes = (await client.send("Runtime.evaluate", {
      expression: `(() => {
        const bg = getComputedStyle(document.body).backgroundColor || "";
        const m = bg.match(/rgba?\\((\\d+),\\s*(\\d+),\\s*(\\d+)(?:,\\s*([\\d.]+))?\\)/);
        let settledLum = 1.0;
        if (m && (m[4] === undefined || Number(m[4]) >= 0.5)) {
          const rgb = [Number(m[1]), Number(m[2]), Number(m[3])].map((v) => {
            const s = v / 255;
            return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
          });
          settledLum = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
        }
        return {
          cls: Number((window.__uxui_cls__ || 0).toFixed(3)),
          earlyLum: window.__uxui_early_lum__,
          settledLum
        };
      })()`,
      returnByValue: true
    }))     
                                                                                        
     ;

    const m = measureRes.result?.value;
    if (m) {
      if (m.cls >= 0.1) {
        findings.push({
          id: "SLOW_3G_CLS_SHIFT",
          severity: "WARN",
          category: "network-3g",
          selector: "body",
          measured: `CLS ${m.cls} under Slow 3G (max 0.10)`,
          message: "Cumulative Layout Shift exceeded 0.10 during Slow-3G loading/hydration.",
          fix: "Reserve explicit aspect-ratio/width/height on images, skeletons, and async slots, and use `font-display: swap`."
        });
      }
      if (theme === "dark" && m.earlyLum !== null && m.earlyLum > 0.75 && m.settledLum < 0.15) {
        findings.push({
          id: "SLOW_3G_FOUC_WHITE_FLASH",
          severity: "WARN",
          category: "network-3g",
          selector: "html",
          measured: `initial paint lum=${m.earlyLum.toFixed(2)} -> settled dark lum=${m.settledLum.toFixed(2)}`,
          message: "Dark-mode page flashes bright white before CSS/hydration finishes under Slow 3G.",
          fix: "Inline a tiny `<style>html{background:#09090B;color-scheme:dark}</style>` or blocking theme script in `<head>`."
        });
      }
    }
  } finally {
    await client
      .send("Network.emulateNetworkConditions", {
        offline: false,
        latency: 0,
        downloadThroughput: -1,
        uploadThroughput: -1
      })
      .catch(() => {});
  }

  return findings;
}

/**
 * Summarizes all findings into a structured Before -> After verification receipt.
 */
export function buildAuditReceipt(findings                )               {
  let aiTells = 0;
  let darkLeaks = 0;
  let buttonShifts = 0;
  let mobileDriftPx = 0;
  let lagIssues = 0;
  let slow3gIssues = 0;
  let wcagAndGeometry = 0;

  for (const f of findings) {
    if (f.category === "ai-slop" || f.id.startsWith("AI_")) {
      aiTells++;
    } else if (f.category === "dark-leaks" || f.id.startsWith("DARK_LEAK")) {
      darkLeaks++;
    } else if (f.category === "buttons" || f.id.startsWith("BUTTON_")) {
      buttonShifts++;
    } else if (f.id === "MOBILE_320_OVERFLOW" || f.id === "HORIZONTAL_OVERFLOW") {
      const m = (f.measured || "").match(/(\d+)\s*px/);
      mobileDriftPx = Math.max(mobileDriftPx, m ? Number(m[1]) : 1);
    } else if (f.category === "performance" || f.id.startsWith("UI_LAG")) {
      lagIssues++;
    } else if (f.category === "network-3g" || f.id.startsWith("SLOW_3G")) {
      slow3gIssues++;
    } else {
      wcagAndGeometry++;
    }
  }

  return {
    aiTells,
    darkLeaks,
    buttonShifts,
    mobileDriftPx,
    lagIssues,
    slow3gIssues,
    wcagAndGeometry,
    total: findings.length
  };
}
