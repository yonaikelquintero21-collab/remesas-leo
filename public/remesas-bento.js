import React from "https://esm.sh/react@18.3.1";
import { createRoot } from "https://esm.sh/react-dom@18.3.1/client";

const h = React.createElement;

function clamp(v, a, b) {
  return Math.min(b, Math.max(a, v));
}

function chartPaths(values, w, hBox, pad) {
  const n = values.length;
  const lo = Math.min(...values);
  const hi = Math.max(...values);
  const span = hi - lo || 1;
  const pts = values.map((v, i) => [
    pad + (n < 2 ? 0 : (i / (n - 1)) * (w - pad * 2)),
    hBox - pad - ((v - lo) / span) * (hBox - pad * 2)
  ]);
  let line = "";
  pts.forEach(([x, y], i) => {
    if (i === 0) {
      line = "M" + x.toFixed(1) + "," + y.toFixed(1);
      return;
    }
    const [px, py] = pts[i - 1];
    const cx = (px + x) / 2;
    line += " C" + cx.toFixed(1) + "," + py.toFixed(1) + " " + cx.toFixed(1) + "," + y.toFixed(1) + " " + x.toFixed(1) + "," + y.toFixed(1);
  });
  const area = n
    ? line + " L" + pts[n - 1][0].toFixed(1) + "," + (hBox - pad) + " L" + pts[0][0].toFixed(1) + "," + (hBox - pad) + " Z"
    : "";
  return { line, area, points: pts };
}

function nearestIndex(xs, x) {
  let best = 0;
  for (let i = 1; i < xs.length; i++) {
    if (Math.abs(xs[i] - x) < Math.abs(xs[best] - x)) best = i;
  }
  return best;
}

function parseTitle(s) {
  return s.split(/\n|\\n/).map((line) => {
    const out = [];
    line.split("*").forEach((text, i) => {
      if (text) out.push({ text, muted: i % 2 === 1 });
    });
    return out;
  });
}

const REMESA_FEATURES = {
  tag: "Corredor Internacional · Tarifa Única 5%",
  title: "Envíos entre 7 países\n*con entrega garantizada*",
  collaboration: {
    title: "Recepción ágil en canales locales",
    description:
      "Recibimos tus fondos desde Estados Unidos, España, Canadá, México, Colombia y Perú mediante Zelle, Bizum, Interac, SPEI o transferencia, con entregas directas incluso a Venezuela."
  },
  reports: {
    title: "Liquidación directa · Comisión 5%",
    description:
      "Aplicamos una tarifa única y transparente del 5%. Tu destinatario recibe el monto en su banco o billetera local en minutos con soporte oficial."
  },
  integrations: {
    title: "Red de bancos y billeteras",
    description:
      "Conectamos los principales sistemas de pago de América y Europa para que tu dinero llegue sin intermediarios innecesarios.",
    tools: ["Zelle", "Bizum", "Pago Móvil", "Nequi"]
  },
  insights: {
    title: "Rendimiento y entregas semanales",
    description:
      "Desliza el cursor sobre la gráfica para consultar la evolución semanal de operaciones completadas y tiempos de respuesta.",
    values: [24, 29, 27, 35, 34, 42, 40, 48, 46, 55, 61, 68],
    forecastFrom: 8
  }
};

function useInView(threshold = 0.2) {
  const ref = React.useRef(null);
  const [inView, setInView] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    if (typeof IntersectionObserver !== "function") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView, threshold]);
  return [ref, inView];
}

function Brackets() {
  return h(
    React.Fragment,
    null,
    h("span", { className: "ib-c ib-c-tl", "aria-hidden": "true" }),
    h("span", { className: "ib-c ib-c-tr", "aria-hidden": "true" }),
    h("span", { className: "ib-c ib-c-bl", "aria-hidden": "true" }),
    h("span", { className: "ib-c ib-c-br", "aria-hidden": "true" })
  );
}

function Title({ text, className = "ib-h2" }) {
  return h(
    "h2",
    { className },
    parseTitle(text).map((line, i) =>
      h(
        "span",
        { key: i },
        line.map((run, j) =>
          run.muted
            ? h("span", { key: j, className: "ib-muted", style: { display: "inline" } }, run.text)
            : h(React.Fragment, { key: j }, run.text)
        )
      )
    )
  );
}

function Mark({ size = 18 }) {
  return h(
    "svg",
    { width: size, height: size, viewBox: "0 0 24 24", "aria-hidden": "true" },
    h("path", {
      d: "M5 19V5h4.5l4.2 6.8L17.9 5H19v14h-3.4v-7.4L13.7 15h-3.4L8.4 11.6V19z",
      fill: "currentColor"
    })
  );
}

const PORTRAITS = [
  { hair: "short", beard: true, glasses: false, skin: "#b9b4ae", hairC: "#2b2a29", shirt: "#3a3a3a", bg: "#d9d6d2" },
  { hair: "long", beard: false, glasses: false, skin: "#d6d0c9", hairC: "#8d7f6c", shirt: "#7b7b7b", bg: "#e6e3df" },
  { hair: "buzz", beard: false, glasses: true, skin: "#a7a19a", hairC: "#3d3c3a", shirt: "#1f1f1f", bg: "#cfcfcf" },
  { hair: "bun", beard: false, glasses: true, skin: "#9a8f84", hairC: "#1e1d1c", shirt: "#5a5a5a", bg: "#dedbd6" },
  { hair: "curly", beard: false, glasses: false, skin: "#7f746a", hairC: "#1a1918", shirt: "#8a8a8a", bg: "#d3d0cb" }
];

function Portrait({ index, size = 38, uid }) {
  const p = PORTRAITS[((index % PORTRAITS.length) + PORTRAITS.length) % PORTRAITS.length];
  const id = uid + "pt" + index;
  return h(
    "svg",
    { width: size, height: size, viewBox: "0 0 64 64", "aria-hidden": "true" },
    h(
      "defs",
      null,
      h(
        "linearGradient",
        { id, x1: "0", y1: "0", x2: "1", y2: "1" },
        h("stop", { offset: "0", stopColor: p.bg }),
        h("stop", { offset: "1", stopColor: "#9d9a96" })
      )
    ),
    h("rect", { width: "64", height: "64", fill: "url(#" + id + ")" }),
    h("path", { d: "M8 64c2-12 12-18 24-18s22 6 24 18z", fill: p.shirt }),
    h("rect", { x: "27.5", y: "36", width: "9", height: "11", rx: "3", fill: p.skin }),
    h("ellipse", { cx: "32", cy: "28", rx: "11", ry: "13", fill: p.skin }),
    p.hair === "short" && h("path", { d: "M21 25c0-9 5-13 11-13s11 4 11 13c-2-4-6-6-11-6s-9 2-11 6z", fill: p.hairC }),
    p.hair === "long" && h("path", { d: "M21 27c0-10 5-15 11-15s11 5 11 15c-3-6-8-8-14-7-3 .5-6 3-8 7z", fill: p.hairC }),
    p.hair === "buzz" && h("path", { d: "M21.5 24c.5-8 5-11.5 10.5-11.5S42 16 42.5 24c-3-3-6.5-4-10.5-4s-7.5 1-10.5 4z", fill: p.hairC, opacity: ".85" }),
    p.hair === "bun" && h("path", { d: "M21 26c0-10 5-14 11-14s11 4 11 14c-2-5-6-7.5-11-7.5S23 21 21 26z", fill: p.hairC }),
    p.hair === "curly" && h("path", { d: "M20 26c0-9 5-14 12-14s12 5 12 14c-3-4-7-6-12-6s-9 2-12 6z", fill: p.hairC }),
    p.beard && h("path", { d: "M21.5 30c1 9 5 12 10.5 12s9.5-3 10.5-12c-2 4-5 5-10.5 5s-8.5-1-10.5-5z", fill: p.hairC, opacity: ".9" }),
    h("circle", { cx: "27.5", cy: "28", r: "1.2", fill: "#1a1a1a" }),
    h("circle", { cx: "36.5", cy: "28", r: "1.2", fill: "#1a1a1a" }),
    p.glasses &&
      h(
        "g",
        { fill: "none", stroke: "#1a1a1a", strokeWidth: "1.1" },
        h("circle", { cx: "27.5", cy: "28", r: "3.6" }),
        h("circle", { cx: "36.5", cy: "28", r: "3.6" }),
        h("path", { d: "M31.1 28h1.8" })
      ),
    h("path", { d: "M29 34.5c1.8 1.2 4.2 1.2 6 0", fill: "none", stroke: "#1a1a1a", strokeWidth: "1", strokeLinecap: "round", opacity: ".7" })
  );
}

function ToolGlyph({ index }) {
  const k = index % 4;
  return h(
    "g",
    { fill: "none", stroke: "currentColor", strokeWidth: "1.4", strokeLinecap: "round", strokeLinejoin: "round" },
    k === 0 && h("path", { d: "M-5 -5h10l-10 10h10" }),
    k === 1 && h("path", { d: "M0 -6l6 6-6 6-6-6z" }),
    k === 2 && h(React.Fragment, null, h("rect", { x: "-5", y: "-6", width: "10", height: "12", rx: "1.5" }), h("path", { d: "M-2 3h4" })),
    k === 3 && h(React.Fragment, null, h("circle", { cx: "0", cy: "0", r: "5.5" }), h("path", { d: "M-2.5 2.5v-5l5 5v-5" }))
  );
}

function FlowCard({ features, uid, reduced, inView }) {
  const [orders, setOrders] = React.useState(128);
  const [side, setSide] = React.useState("");
  React.useEffect(() => {
    if (reduced || !inView) return;
    const t = setInterval(() => setOrders((n) => n + 1), 2800);
    return () => clearInterval(t);
  }, [reduced, inView]);

  const senders = [
    { x: 58, y: 38, name: "EE. UU. · Zelle $200" },
    { x: 104, y: 22, name: "España · Bizum $150" },
    { x: 150, y: 40, name: "Canadá · Interac $180" },
    { x: 46, y: 92, name: "México · SPEI $250" },
    { x: 146, y: 114, name: "Colombia · Nequi $120" }
  ];

  const L1 = "M117,67 C196,67 210,100 262,100";
  const L2 = "M117,73 C186,73 206,120 262,120";
  const R1 = "M378,100 C412,100 418,86 450,86";
  const R2 = "M378,120 C412,120 418,134 450,134";
  const rays = uid + "rays";
  const glow = uid + "glow";

  return h(
    "div",
    { className: "ib-frame ib-frame-hover ib-wide" },
    h(Brackets),
    h(
      "div",
      { className: "ib-card", style: { padding: 0, overflow: "hidden" } },
      h(
        "svg",
        { className: "ib-diagram", viewBox: "0 0 640 178", role: "img", "aria-label": "Flujo de remesas desde el exterior hacia el destinatario con Remesas Leo" },
        h(
          "defs",
          null,
          h(
            "radialGradient",
            { id: glow, cx: "320", cy: "110", r: "190", gradientUnits: "userSpaceOnUse" },
            h("stop", { offset: "0", stopColor: "var(--ib-raise)", stopOpacity: "1" }),
            h("stop", { offset: "1", stopColor: "var(--ib-raise)", stopOpacity: "0" })
          ),
          h(
            "linearGradient",
            { id: rays, x1: "0", y1: "0", x2: "0", y2: "1" },
            h("stop", { offset: "0", stopColor: "var(--ib-line-strong)", stopOpacity: ".55" }),
            h("stop", { offset: "1", stopColor: "var(--ib-line-strong)", stopOpacity: "0" })
          )
        ),
        h("rect", { x: "0", y: "0", width: "640", height: "178", fill: "url(#" + glow + ")" }),
        [-62, -38, -14, 14, 38, 62].map((a, i) =>
          h("path", {
            key: i,
            d:
              "M320,110 L" +
              (320 + Math.sin((a * Math.PI) / 180) * 260) +
              "," +
              (110 - Math.cos((a * Math.PI) / 180) * 260) +
              " L" +
              (320 + Math.sin(((a + 7) * Math.PI) / 180) * 260) +
              "," +
              (110 - Math.cos(((a + 7) * Math.PI) / 180) * 260) +
              "Z",
            fill: "url(#" + rays + ")",
            opacity: ".5"
          })
        ),
        h(
          "g",
          { onMouseEnter: () => setSide("left"), onMouseLeave: () => setSide("") },
          h("rect", { x: "20", y: "8", width: "170", height: "130", fill: "transparent" }),
          senders.map((m, i) => h("line", { key: "l" + i, x1: m.x, y1: m.y, x2: "104", y2: "70", stroke: "var(--ib-line-strong)", strokeDasharray: "2 3" })),
          h(
            "g",
            { transform: "translate(91,57)" },
            h("rect", { width: "26", height: "26", rx: "5", className: "ib-node" }),
            h("g", { transform: "translate(5,5)", style: { color: "var(--ib-ink)" } }, h(Mark, { size: 16 }))
          ),
          senders.map((m, i) =>
            h(
              "g",
              { key: i, className: "ib-av", tabIndex: 0, role: "img", "aria-label": m.name },
              h(
                "svg",
                { x: m.x - 11, y: m.y - 11, width: "22", height: "22", viewBox: "0 0 22 22", overflow: "visible" },
                h("clipPath", { id: uid + "avc" + i }, h("circle", { cx: "11", cy: "11", r: "11" })),
                h("g", { clipPath: "url(#" + uid + "avc" + i + ")" }, h(Portrait, { index: i, size: 22, uid: uid + "f" })),
                h("circle", { cx: "11", cy: "11", r: "10.5", fill: "none", stroke: "var(--ib-paper)", strokeWidth: "1.5" })
              ),
              h("circle", { cx: m.x + 8, cy: m.y + 8, r: "2.6", fill: "#22c55e", stroke: "var(--ib-paper)", className: "ib-presence" }),
              h(
                "g",
                { className: "ib-av-tip", transform: "translate(" + m.x + "," + (m.y - 18) + ")" },
                h("rect", { x: -m.name.length * 2.45 - 6, y: "-9", width: m.name.length * 4.9 + 12, height: "14", rx: "2", fill: "var(--ib-inv)" }),
                h("text", { x: "0", y: "1", textAnchor: "middle", fontSize: "7.5", fill: "var(--ib-inv-ink)", fontFamily: "var(--ib-sans)" }, m.name)
              )
            )
          )
        ),
        [L1, L2].map((d, i) => h("path", { key: d, d, className: "ib-flow" + (side === "left" ? " ib-flow-on" : "") + (i ? " ib-dash" : "") })),
        [R1, R2].map((d, i) => h("path", { key: d, d, className: "ib-flow" + (side === "right" ? " ib-flow-on" : "") + (i ? " ib-dash" : "") })),
        !reduced &&
          [L1, L2, R1, R2].map((d, i) =>
            h(
              "circle",
              { key: "p" + i, r: "2.2", className: "ib-pkt" },
              h("animateMotion", { dur: 2.2 + (i % 2) * 0.6 + "s", begin: i * 0.35 + "s", repeatCount: "indefinite", path: d })
            )
          ),
        h(
          "g",
          { transform: "translate(262,88)" },
          h("rect", { x: "-4", y: "-4", width: "124", height: "52", rx: "8", fill: "none", stroke: "var(--ib-line)", className: reduced ? undefined : "ib-glow" }),
          h("rect", { width: "116", height: "44", rx: "6", className: "ib-node", style: { filter: "drop-shadow(0 6px 10px rgba(0,0,0,.08))" } }),
          h("g", { transform: "translate(13,14)", style: { color: "var(--ib-ink)" } }, h(Mark, { size: 16 })),
          h("text", { x: "36", y: "26", fontSize: "8.5", letterSpacing: "1.2", fontWeight: "700", fill: "var(--ib-soft)", fontFamily: "var(--ib-sans)" }, "NEXOGLOBAL"),
          h("path", { d: "M102 18l4 4-4 4", fill: "none", stroke: "var(--ib-muted)", strokeWidth: "1.3" })
        ),
        h(
          "g",
          { onMouseEnter: () => setSide("right"), onMouseLeave: () => setSide("") },
          [2, 1, 0].map((k) =>
            h(
              "g",
              { key: orders - k, transform: "translate(" + (450 + k * 12) + "," + (40 - k * 10) + ")", opacity: 1 - k * 0.25 },
              h(
                "g",
                { className: "ib-sheet" + (k === 0 ? " ib-sheet-new" : "") },
                h("rect", { width: "138", height: "102", rx: "3", fill: "var(--ib-raise)", stroke: "var(--ib-line-strong)" }),
                k === 0 &&
                  h(
                    React.Fragment,
                    null,
                    h("text", { x: "10", y: "16", fontSize: "7", fill: "var(--ib-muted)", fontFamily: "var(--ib-mono)" }, "ENVÍO #" + orders + " · 5%"),
                    h("rect", { x: "10", y: "24", width: "68", height: "5", rx: "1", fill: "var(--ib-ink)", opacity: ".75" }),
                    h("rect", { x: "10", y: "33", width: "92", height: "3", rx: "1", fill: "var(--ib-line-strong)" }),
                    h("rect", { x: "10", y: "39", width: "80", height: "3", rx: "1", fill: "var(--ib-line-strong)" }),
                    [18, 26, 14, 30, 22, 34].map((barH, j) => h("rect", { key: j, x: 12 + j * 13, y: 92 - barH, width: "8", height: barH, fill: "var(--ib-ink)", opacity: 0.25 + j * 0.12 })),
                    h("path", { d: "M92 64h34M92 72h28M92 80h32", stroke: "var(--ib-line-strong)", strokeWidth: "2.5" })
                  )
              )
            )
          )
        )
      ),
      h(
        "div",
        { className: "ib-wide-copy", style: { padding: "0 22px 20px" } },
        h("div", null, h("h3", null, features.collaboration.title), h("p", null, features.collaboration.description)),
        h("div", null, h("h3", null, features.reports.title), h("p", null, features.reports.description))
      )
    )
  );
}

function IntegrationsCard({ copy, reduced }) {
  const [hover, setHover] = React.useState(-1);
  const [auto, setAuto] = React.useState(0);
  React.useEffect(() => {
    if (reduced || hover >= 0) return;
    const t = setInterval(() => setAuto((a) => (a + 1) % 4), 1700);
    return () => clearInterval(t);
  }, [reduced, hover]);

  const on = hover >= 0 ? hover : reduced ? -1 : auto;
  const tiles = [
    { x: 66, y: 34 },
    { x: 66, y: 116 },
    { x: 234, y: 34 },
    { x: 234, y: 116 }
  ];
  const path = (i) => {
    const t = tiles[i];
    const dir = t.x < 150 ? -1 : 1;
    return "M" + (150 + dir * 17) + ",75 H" + (150 + dir * 42) + " V" + t.y + " H" + (t.x - dir * 15);
  };

  return h(
    "div",
    { className: "ib-frame ib-frame-hover" },
    h(Brackets),
    h(
      "div",
      { className: "ib-card" },
      h(
        "svg",
        { className: "ib-diagram", viewBox: "0 0 300 150", role: "group", "aria-label": "Canales conectados" },
        tiles.map((_, i) => h("path", { key: i, d: path(i), className: "ib-flow" + (on === i ? " ib-flow-on" : "") })),
        !reduced &&
          on >= 0 &&
          h("circle", { key: on, r: "2.2", className: "ib-pkt" }, h("animateMotion", { dur: "1.1s", repeatCount: "indefinite", path: path(on) })),
        h(
          "g",
          { transform: "translate(133,58)" },
          h("rect", { width: "34", height: "34", rx: "7", className: "ib-node", style: { filter: "drop-shadow(0 4px 8px rgba(0,0,0,.08))" } }),
          h("g", { transform: "translate(8,8)", style: { color: "var(--ib-ink)" } }, h(Mark, { size: 18 }))
        ),
        tiles.map((t, i) =>
          h(
            "g",
            {
              key: i,
              className: "ib-tool" + (on === i ? " ib-tool-on" : ""),
              tabIndex: 0,
              role: "img",
              "aria-label": copy.tools[i] || "Canal",
              onMouseEnter: () => setHover(i),
              onMouseLeave: () => setHover(-1),
              onFocus: () => setHover(i),
              onBlur: () => setHover(-1)
            },
            h("rect", { x: t.x - 15, y: t.y - 15, width: "30", height: "30", rx: "6", className: "ib-node" }),
            h("g", { transform: "translate(" + t.x + "," + t.y + ")", style: { color: "var(--ib-ink)" } }, h(ToolGlyph, { index: i })),
            h(
              "text",
              {
                x: t.x,
                y: t.y + (t.y < 75 ? -21 : 28),
                textAnchor: "middle",
                fontSize: "8",
                fill: "var(--ib-muted)",
                fontFamily: "var(--ib-sans)",
                opacity: on === i ? 1 : 0,
                style: { transition: "opacity .25s" }
              },
              copy.tools[i] || ""
            )
          )
        ),
        h(
          "text",
          { x: "150", y: "112", textAnchor: "middle", fontSize: "7", fill: "var(--ib-faint)", fontFamily: "var(--ib-mono)" },
          on >= 0 ? "activo · " + (copy.tools[on] || "").toLowerCase() : "4 canales activos"
        )
      ),
      h("div", { style: { marginTop: "auto" } }, h("h3", null, copy.title), h("p", null, copy.description))
    )
  );
}

function InsightsCard({ copy, uid, reduced }) {
  const [ref, inView] = useInView(0.3);
  const [hover, setHover] = React.useState(-1);
  const W = 300;
  const H = 130;
  const vals = copy.values.length > 1 ? copy.values : [1, 2];
  const { line, area, points } = chartPaths(vals, W, H, 14);
  const split = clamp(copy.forecastFrom, 1, vals.length - 1);
  const fill = uid + "area";
  const last = points[points.length - 1];
  const i = hover >= 0 ? hover : points.length - 1;
  const p = points[i];
  const pct = Math.round(((vals[i] - vals[0]) / (vals[0] || 1)) * 100);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setHover(nearestIndex(points.map((q) => q[0]), ((e.clientX - r.left) / r.width) * W));
  };

  return h(
    "div",
    { className: "ib-frame ib-frame-hover", ref, "data-in": inView },
    h(Brackets),
    h(
      "div",
      { className: "ib-card" },
      h(
        "svg",
        {
          className: "ib-diagram ib-chart",
          viewBox: "0 0 " + W + " " + (H + 6),
          onPointerMove: onMove,
          onPointerLeave: () => setHover(-1),
          role: "img",
          "aria-label": copy.title
        },
        h(
          "defs",
          null,
          h(
            "linearGradient",
            { id: fill, x1: "0", y1: "0", x2: "0", y2: "1" },
            h("stop", { offset: "0", stopColor: "var(--ib-ink)", stopOpacity: ".12" }),
            h("stop", { offset: "1", stopColor: "var(--ib-ink)", stopOpacity: "0" })
          )
        ),
        [0.25, 0.5, 0.75].map((g) => h("line", { key: g, x1: "14", x2: W - 14, y1: H * g, y2: H * g, stroke: "var(--ib-line)" })),
        h("path", { d: area, fill: "url(#" + fill + ")" }),
        h("path", { d: line, fill: "none", stroke: "var(--ib-ink)", strokeWidth: "1.4", pathLength: 1, className: "ib-line-draw", opacity: ".85" }),
        h("line", { x1: points[split][0], x2: points[split][0], y1: "10", y2: H - 14, stroke: "var(--ib-line-strong)", strokeDasharray: "2 3" }),
        h("text", { x: points[split][0] - 4, y: H - 18, textAnchor: "end", fontSize: "7", fill: "var(--ib-faint)", fontFamily: "var(--ib-mono)" }, "META"),
        hover >= 0 && h("line", { x1: p[0], x2: p[0], y1: "8", y2: H - 14, stroke: "var(--ib-ink)", strokeOpacity: ".35" }),
        !reduced && hover < 0 && h("circle", { cx: last[0], cy: last[1], r: "7", fill: "var(--ib-ink)", opacity: ".15", className: "ib-glow" }),
        h("circle", { cx: p[0], cy: p[1], r: "3.2", fill: "var(--ib-raise)", stroke: "var(--ib-ink)", strokeWidth: "1.5" }),
        h(
          "g",
          { transform: "translate(" + clamp(p[0], 42, W - 42) + "," + (p[1] < 34 ? p[1] + 22 : p[1] - 12) + ")" },
          h("rect", { x: "-32", y: "-11", width: "64", height: "15", rx: "2", fill: "var(--ib-inv)" }),
          h("text", { x: "0", y: "-1", textAnchor: "middle", fontSize: "7.5", fill: "var(--ib-inv-ink)", fontFamily: "var(--ib-mono)" }, (i >= split ? "est " : "sem " + (i + 1) + " ") + (pct >= 0 ? "+" : "") + pct + "%")
        )
      ),
      h("div", { style: { marginTop: "auto" } }, h("h3", null, copy.title), h("p", null, copy.description))
    )
  );
}

function RemesasBento() {
  const uid = "ib" + React.useId().replace(/[^a-zA-Z0-9]/g, "");
  const [reduced, setReduced] = React.useState(false);
  React.useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(motion.matches);
    sync();
    motion.addEventListener?.("change", sync);
    return () => motion.removeEventListener?.("change", sync);
  }, []);

  const [featRef, featIn] = useInView(0.12);

  return h(
    "div",
    { className: "ib-root", "data-theme": "dark" },
    h("style", null, IB_CSS),
    h(
      "div",
      { className: "ib-shell" },
      h(
        "div",
        { className: "ib-sec" },
        h(
          "div",
          { className: "ib-reveal", ref: featRef, "data-in": featIn },
          h("div", { className: "ib-head" }, h("span", { className: "ib-tag" }, REMESA_FEATURES.tag), h(Title, { text: REMESA_FEATURES.title })),
          h(
            "div",
            { className: "ib-bento" },
            h(FlowCard, { features: REMESA_FEATURES, uid, reduced, inView: featIn }),
            h(IntegrationsCard, { copy: REMESA_FEATURES.integrations, reduced }),
            h(InsightsCard, { copy: REMESA_FEATURES.insights, uid, reduced })
          )
        )
      )
    )
  );
}

const IB_CSS = `
.ib-root{--ib-page:#070809;--ib-hatch:rgba(255,255,255,.045);--ib-paper:#0D0F12;--ib-card:#13161B;--ib-raise:#181C22;--ib-ink:#F4F5F6;--ib-soft:#C9D0D8;--ib-muted:#8C95A0;--ib-faint:#34D399;--ib-line:rgba(255,255,255,.09);--ib-line-strong:rgba(255,255,255,.18);--ib-bracket:#10B981;--ib-inv:#F4F5F6;--ib-inv-ink:#070809;--ib-shadow:0 2px 10px rgba(0,0,0,.45),0 14px 32px -12px rgba(0,0,0,.75);--ib-sans:"Albert Sans",system-ui,sans-serif;--ib-mono:"JetBrains Mono",ui-monospace,monospace;position:relative;width:100%;max-width:100%;overflow-x:clip;box-sizing:border-box;background-color:var(--ib-page);background-image:repeating-linear-gradient(135deg,var(--ib-hatch) 0 1px,transparent 1px 10px);color:var(--ib-ink);font-family:var(--ib-sans);font-size:15px;line-height:1.5;padding:32px clamp(12px,2.4vw,28px)}
.ib-root :where(*){box-sizing:border-box}
.ib-root :where(svg){display:block;max-width:none;flex:none}
.ib-root :where(h2,h3,p){margin:0;padding:0;font-size:inherit;font-weight:inherit}
.ib-shell{width:100%;max-width:1140px;margin:0 auto;container-type:inline-size}
.ib-sec{position:relative;background:var(--ib-paper);border:1px solid var(--ib-line);border-radius:20px;padding:clamp(32px,5cqw,60px) clamp(16px,4cqw,44px)}
.ib-reveal{opacity:0;transform:translateY(18px);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1)}
.ib-reveal[data-in="true"]{opacity:1;transform:none}
.ib-head{display:flex;flex-direction:column;align-items:center;text-align:center;gap:14px;margin-bottom:clamp(28px,4.5cqw,48px)}
.ib-tag{display:inline-block;padding:5px 12px;font-size:12px;font-weight:600;letter-spacing:.02em;color:#6EE7B7;background:rgba(16,185,129,.14);border:1px solid rgba(16,185,129,.35);border-radius:999px}
.ib-h2{font-family:"Bricolage Grotesque",system-ui,sans-serif;font-size:clamp(28px,4.2cqw,44px);line-height:1.08;letter-spacing:-.025em;font-weight:700}
.ib-h2>span{display:block}
.ib-muted{color:var(--ib-faint)}
.ib-frame{position:relative}
.ib-c{position:absolute;width:12px;height:12px;border-color:var(--ib-bracket);border-style:solid;border-width:0;pointer-events:none;transition:border-color .3s,transform .35s cubic-bezier(.2,.8,.2,1)}
.ib-c-tl{top:-6px;left:-6px;border-top-width:1.5px;border-left-width:1.5px}
.ib-c-tr{top:-6px;right:-6px;border-top-width:1.5px;border-right-width:1.5px}
.ib-c-bl{bottom:-6px;left:-6px;border-bottom-width:1.5px;border-left-width:1.5px}
.ib-c-br{bottom:-6px;right:-6px;border-bottom-width:1.5px;border-right-width:1.5px}
.ib-frame-hover:hover>.ib-c{border-color:var(--ib-ink)}
.ib-frame-hover:hover>.ib-c-tl{transform:translate(-3px,-3px)}
.ib-frame-hover:hover>.ib-c-tr{transform:translate(3px,-3px)}
.ib-frame-hover:hover>.ib-c-bl{transform:translate(-3px,3px)}
.ib-frame-hover:hover>.ib-c-br{transform:translate(3px,3px)}
.ib-bento{display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(22px,3cqw,32px)}
@container (min-width:720px){.ib-bento{grid-template-columns:repeat(2,minmax(0,1fr))}.ib-wide{grid-column:1 / -1;width:min(100%,840px);justify-self:center}}
.ib-card{background:linear-gradient(180deg,var(--ib-raise),var(--ib-card));border:1px solid var(--ib-line);border-radius:14px;padding:clamp(14px,2cqw,22px);display:flex;flex-direction:column;gap:14px;transition:border-color .3s,box-shadow .35s}
.ib-card:hover{border-color:var(--ib-line-strong);box-shadow:var(--ib-shadow)}
.ib-card h3{font-family:"Bricolage Grotesque",system-ui,sans-serif;font-size:15.5px;font-weight:700;letter-spacing:-.01em}
.ib-card p{font-size:13.5px;line-height:1.55;color:var(--ib-muted);max-width:44ch}
.ib-diagram{width:100%;height:auto;overflow:visible}
.ib-wide-copy{display:grid;grid-template-columns:1fr;gap:16px}
@container (min-width:560px){.ib-wide-copy{grid-template-columns:1fr 1fr}.ib-wide-copy>div:last-child{justify-self:end;text-align:left}}
.ib-flow{stroke:var(--ib-line-strong);fill:none;stroke-width:1.2;transition:stroke .3s}
.ib-flow-on{stroke:var(--ib-faint)}
.ib-dash{stroke-dasharray:3 4;animation:ib-dash 1.2s linear infinite}
.ib-pkt{fill:var(--ib-faint)}
.ib-node{fill:var(--ib-raise);stroke:var(--ib-line-strong);transition:stroke .3s,transform .3s}
.ib-av{cursor:pointer;transition:transform .35s cubic-bezier(.2,.8,.2,1);transform-box:fill-box;transform-origin:center}
.ib-av:hover,.ib-av:focus-visible{transform:scale(1.18)}
.ib-av-tip{opacity:0;transition:opacity .2s;pointer-events:none}
.ib-av:hover .ib-av-tip,.ib-av:focus .ib-av-tip{opacity:1}
.ib-presence{animation:ib-pulse 2.2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
.ib-sheet{transition:transform .7s cubic-bezier(.2,.8,.2,1),opacity .7s}
.ib-sheet-new{animation:ib-sheet-in .7s cubic-bezier(.2,.8,.2,1) both}
.ib-tool{cursor:pointer;transition:transform .3s cubic-bezier(.2,.8,.2,1);transform-box:fill-box;transform-origin:center}
.ib-tool:hover,.ib-tool-on{transform:translateY(-2px)}
.ib-tool-on rect.ib-node{stroke:var(--ib-faint)}
.ib-chart{cursor:crosshair}
.ib-line-draw{stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset 1.8s cubic-bezier(.4,.1,.2,1)}
[data-in="true"] .ib-line-draw{stroke-dashoffset:0}
.ib-glow{animation:ib-pulse 2s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes ib-dash{to{stroke-dashoffset:-14}}
@keyframes ib-pulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:.45;transform:scale(1.35)}}
@keyframes ib-sheet-in{from{opacity:0;transform:translate(14px,-10px) rotate(4deg)}to{opacity:1;transform:none}}
.ib-bento>.ib-frame{display:flex;flex-direction:column}
.ib-bento>.ib-frame>.ib-card{flex:1}
@media (prefers-reduced-motion:reduce){
.ib-reveal{opacity:1;transform:none;transition:none}
.ib-dash,.ib-presence,.ib-glow,.ib-sheet-new{animation:none}
.ib-line-draw{transition:none;stroke-dashoffset:0}
}
`;

const mountNode = document.getElementById("remesas-bento-root");
if (mountNode) {
  createRoot(mountNode).render(h(RemesasBento));
}
