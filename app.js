const paths = {
  home: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  cash: "M20 8H5a2 2 0 0 1 0-4h13v4 M3 6v12a2 2 0 0 0 2 2h15V8 M21 12h-5a2 2 0 0 0 0 4h5Z",
  chart: "M3 21V4 M3 21h18 M7 17v-5 M12 17V9 M17 17V5 M6 8l5-4 3 1 6-4",
  office: "M4 21V3h11v18 M15 9h5v12 M8 7h3 M8 11h3 M8 15h3 M2 21h20",
  shield: "M12 2L3 6v6q1 6 9 10 8-4 9-10V6Z M8 12l3 3 5-6",
  file: "M5 2h9l5 5v15H5Z M14 2v6h5 M9 12h6 M9 16h6",
  moon: "M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0 M12 2v2 M12 20v2 M2 12h2 M20 12h2 M5 5l1 1 M18 18l1 1 M5 19l1-1 M18 6l1-1",
  bell: "M4 17h16l-2-3V9a6 6 0 0 0-12 0v5Z M10 20q2 3 4 0",
  date: "M3 5h18v16H3z M7 3v4 M17 3v4 M3 10h18",
  close: "M5 5l14 14M5 19L19 5",
  download: "M12 3v12 M7 10l5 5 5-5 M4 16v5h16v-5",
};
const icon = (k) =>
  '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="' +
  paths[k] +
  '"/></svg>';
const nav = [
  "Inicio",
  "Cobranza",
  "Producción",
  "Oficinas",
  "Reservas",
  "Informes",
];
const logos = ["home", "cash", "chart", "office", "shield", "file"];
const months =
  "Enero Febrero Marzo Abril Mayo Junio Julio Agosto Septiembre Octubre Noviembre Diciembre".split(
    " ",
  );
const pad = (n) => String(n).padStart(2, "0");
const iso = (d) => d.toISOString().slice(0, 10);
const add = (d, n) => iso(new Date(Date.parse(d) + 86400000 * n));
const mon = (d) => months[+d.slice(5, 7) - 1].slice(0, 3).toLowerCase();
const short = (d) => +d.slice(-2) + " " + mon(d);
const full = (d) => short(d) + " " + d.slice(0, 4);
const sameDay = (d) => +d.slice(0, 4) - 1 + d.slice(4);
const pretty = (n) =>
  n.toLowerCase().replace(/(^| )\S/g, (c) => c.toUpperCase());
const money = (c, dec = 0) =>
  c == null
    ? "—"
    : (c < 0 ? "−" : "") +
      "$" +
      (Math.abs(c) / 100).toLocaleString("en-US", {
        minimumFractionDigits: dec,
        maximumFractionDigits: dec,
      });
const pct = (x) => (100 * x).toFixed(1) + "%";
const total = (a) => a.reduce((s, v) => s + v, 0);
const chip = (a, b, invert = false) =>
  b == null || !b
    ? "<small>Sin base</small>"
    : '<span class="chip ' +
      (a < b !== invert ? "negative" : "") +
      '">' +
      (a > b ? "↗ " : a < b ? "↘ " : "") +
      pct(Math.abs((a - b) / b)) +
      "</span>";
const key = (k, v) => ' data-key="' + k + '" data-value="' + v + '"';
const btn = (s, k, v, cl = "btn") =>
  '<button class="' + cl + '"' + key(k, v) + ">" + s + "</button>";
const select = (k, v, opts) =>
  '<select aria-label="' +
  ({
    month: "Mes del informe",
    year: "Año",
    cut: "Día de reservas",
    cutMonth: "Mes de reservas",
    oneCompare: "Comparar día con",
    span: "Periodo",
    area: "Región",
  }[k] || k) +
  '" data-select="' +
  k +
  '">' +
  opts
    .map(
      ([j, t]) =>
        '<option value="' +
        j +
        '" ' +
        (j == v ? "selected" : "") +
        ">" +
        t +
        "</option>",
    )
    .join("") +
  "</select>";
const toggle = (k, v, opts) =>
  '<div class="switch">' +
  opts.map((s, i) => btn(s, k, i, v === i ? "active" : "")).join("") +
  "</div>";
const card = (s, cl = "") =>
  '<section class="panel ' + cl + '">' + s + "</section>";
const headLine = (title, control = "", sub = "") =>
  '<div class="between"><div><h2>' +
  title +
  "</h2>" +
  (sub ? '<p class="sub">' + sub + "</p>" : "") +
  "</div>" +
  control +
  "</div>";
const row = (s, v, sub = "") =>
  '<div class="item"><span>' +
  s +
  "<small>" +
  sub +
  "</small></span><b>" +
  v +
  "</b></div>";
const table = (titles, rows) =>
  '<div class="hscroll"><table><thead><tr>' +
  titles.map((v) => "<th>" + v + "</th>").join("") +
  "</tr></thead><tbody>" +
  rows.join("") +
  "</tbody></table></div>";
const tr = (arr, cl = "") =>
  '<tr class="' +
  cl +
  '">' +
  arr.map((v) => "<td>" + v + "</td>").join("") +
  "</tr>";
const state = {
  month: 12,
  year: 2026,
  metric: 0,
  area: 0,
  range: 0,
  group: 0,
  cut: 0,
  span: 0,
  from: "2026-12-01",
  to: "2026-12-07",
  compare: "anual",
  other: "2025-12-01",
  endOther: "2025-12-07",
  daily: false,
  tab: 0,
};
let data, dates, graph;
const page = document.querySelector("#page"),
  head = document.querySelector("#head"),
  modal = document.querySelector("#modal");
const office = "ECHEGARAY";
function trend(values, color) {
  let lo = Math.min(...values),
    hi = Math.max(...values);
  if (values.length < 2) return "";
  const pts = values.map((v, i) => [
    (i * 100) / (values.length - 1),
    36 - (32 * (v - lo)) / (hi - lo || 1),
  ]);
  let d = "M" + pts.map((p) => p.join(",")).join(" L");
  const id = "s" + ++serial;
  return (
    '<svg class="spark" viewBox="0 0 100 40" preserveAspectRatio="none"><defs><linearGradient id="' +
    id +
    '" x2="0" y2="1"><stop stop-color="' +
    color +
    '" stop-opacity=".24"/><stop offset="1" stop-color="' +
    color +
    '" stop-opacity="0"/></linearGradient></defs><path d="' +
    d +
    'V40H0Z" fill="url(#' +
    id +
    ')"/><path d="' +
    d +
    '" fill="none" stroke="' +
    color +
    '" stroke-width="2.2" stroke-linejoin="round"/></svg>'
  );
}
let serial = 0;
function metricCard(name, v, meta, values, tab, hero = false, when = "") {
  const content =
    '<div class="between"><span class="label"><span class="mark">' +
    icon(logos[tab]) +
    "</span>" +
    name +
    '</span><span class="when">' +
    when +
    "</span></div><strong>" +
    v +
    '</strong><div class="row">' +
    meta +
    "</div>" +
    (values
      ? trend(
          values,
          hero ? "#ffffff" : tab === 4 ? "var(--aqua)" : "var(--purple)",
        )
      : "");
  const cl = "kpi" + (hero ? " hero" : "");
  return tab === state.tab || !tab
    ? '<div class="' + cl + '">' + content + "</div>"
    : btn(content, "go", tab, cl);
}
function graphPanel(title, labels, series, legend, actions = "", sub = "") {
  graph = { labels, series, legend };
  let extra = "";
  if (actions) {
    const peak = Math.max(...series[0]),
      i = series[0].indexOf(peak);
    extra =
      '<div class="foot">Mayor cobranza · <b>' +
      labels[i] +
      " &nbsp; " +
      money(peak, 2) +
      "</b></div>";
  }
  return card(
    headLine(title, actions, sub) +
      '<div class="legend">' +
      legend.map((l) => "<span>" + l + "</span>").join("") +
      '</div><div id="graph" class="chart"></div>' +
      extra,
  );
}
function draw() {
  const el = document.querySelector("#graph");
  if (!el) return;
  const { labels, series, legend } = graph;
  const monthly = state.tab < 3 && period === 3;
  const w = el.clientWidth,
    compactMonths = monthly && w < 465,
    h = el.clientHeight,
    l = 52,
    b = h - (compactMonths ? 47 : 29),
    r = w - 18;
  let max = Math.max(1, ...series.flat()),
    min = Math.min(0, ...series.flat());
  if (series.length === 1 && min === 0)
    min = Math.floor(Math.min(...series[0]) / 1e8 - 1) * 1e8;
  const unit = 10 ** Math.floor(Math.log10((max - min) / 4));
  const step = Math.ceil((max - min) / 4 / unit) * unit || 1;
  const x = (i) =>
    l + (r - l) * (labels.length === 1 ? 0.5 : i / (labels.length - 1));
  const y = (v) => b - ((b - 11) * (v - min)) / (step * 4);
  const colors = ["var(--purple)", "var(--aqua)"];
  let svg =
    '<svg role="img" aria-label="' +
    legend.join(", ") +
    '" viewBox="0 0 ' +
    w +
    " " +
    h +
    '"><defs><linearGradient id="wash" x2="0" y2="1"><stop stop-color="var(--purple)" stop-opacity=".17"/><stop offset="1" stop-color="var(--purple)" stop-opacity=".015"/></linearGradient></defs>';
  const text = (xx, yy, v, a = "middle") =>
    '<text x="' +
    xx +
    '" y="' +
    yy +
    '" fill="var(--sub)" font-size="12" text-anchor="' +
    a +
    '">' +
    v +
    "</text>";
  for (let j = 0; j <= 4; j++) {
    const n = min + j * step,
      z = y(n);
    svg +=
      '<path d="M' +
      l +
      " " +
      z +
      "H" +
      r +
      '" stroke="var(--line)" stroke-dasharray="4 4"/>' +
      text(
        l - 9,
        z + 4,
        Math.abs(n) >= 1e8
          ? "$" + +(n / 1e8).toFixed(2) + "M"
          : Math.abs(n) >= 1e5
            ? "$" + +(n / 1e5).toFixed(1) + "k"
            : money(n),
        "end",
      );
  }
  let count = monthly
    ? labels.length
    : Math.min(labels.length, Math.max(3, Math.floor((r - l) / 61) + 1));
  for (let j = 0; j < count; j++) {
    let i = Math.round((j * (labels.length - 1)) / (count - 1 || 1));
    svg += text(
      x(i),
      h - 6 - (compactMonths && i % 2 === 0 ? 17 : 0),
      labels[i],
      i === labels.length - 1 && w < 500 && !monthly ? "end" : "middle",
    );
  }
  series.forEach((a, k) => {
    let d = a.map((v,i)=>v==null?"":((i&&a[i-1]!=null)?"L":"M")+x(i)+" "+y(v)).join(" ");
    if (!k && a.every(v=>v!=null))
      svg +=
        '<path d="' + d + " V" + b + " H" + x(0) + 'Z" fill="url(#wash)"/>';
    svg +=
      '<path fill="none" d="' +
      d +
      '" stroke="' +
      colors[k] +
      '" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" ' +
      (k ? 'stroke-dasharray="6 6"' : "") +
      "/>";
    if (a.length < 17)
      svg += a
        .map(
          (v, i) => v==null?"":
            '<circle cx="' +
            x(i) +
            '" cy="' +
            y(v) +
            '" fill="var(--paper)" stroke="' +
            colors[k] +
            '" stroke-width="2.5" r="3.8"/>',
        )
        .join("");
  });
  el.innerHTML = svg + '<g id="guide"></g></svg><div class="tip" hidden></div>';
  const tip = el.lastChild,
    guide = el.querySelector("#guide");
  function show(e) {
    let i = Math.max(
      0,
      Math.min(
        labels.length - 1,
        Math.round(
          ((e.clientX - el.getBoundingClientRect().left - l) / (r - l)) *
            (labels.length - 1),
        ),
      ),
    );
    tip.hidden = false;
    tip.innerHTML =
      "<b>" +
      labels[i] +
      "</b>" +
      series.map((a, k) => legend[k] + " · " + (a[i]==null?"Sin dato":money(a[i], 2))).join("<br>");
    tip.style.left =
      Math.max(0, Math.min(w - tip.offsetWidth, x(i) - tip.offsetWidth / 2)) +
      "px";
    guide.innerHTML =
      '<path d="M' +
      x(i) +
      " 8V" +
      b +
      '" stroke="var(--sub)" stroke-dasharray="3 3"/>' +
      series
        .map(
          (a, k) => a[i]==null?"":
            '<circle cx="' +
            x(i) +
            '" cy="' +
            y(a[i]) +
            '" r="5" fill="' +
            colors[k] +
            '"/>',
        )
        .join("");
  }
  el.onpointermove = el.onpointerdown = show;
  if (state.tab < 3)
    el.onclick = (e) => {
      const i = Math.max(
        0,
        Math.min(
          labels.length - 1,
          Math.round(
            ((e.clientX - el.getBoundingClientRect().left - l) / (r - l)) *
              (labels.length - 1),
          ),
        ),
      );
      quick(period === 3 ? "monthPreview" : "datePreview", annualBins[i]);
    };
  el.onpointerleave = () => {
    tip.hidden = true;
    guide.innerHTML = "";
  };
}
function cutPicker() {
  const ym = data.res[state.cut][0].slice(0, 7);
  const monthsWithData = [
    ...new Set(data.res.map((r) => r[0].slice(0, 7))),
  ].reverse();
  const available = data.res
    .map(([d], i) => [i, d])
    .filter(([, d]) => d.startsWith(ym));
  const opts = monthsWithData.map((k) => [
    k,
    months[Number(k.slice(5)) - 1] + " " + k.slice(0, 4),
  ]);
  return (
    '<div class="cuts"><label>Mes' +
    select("cutMonth", ym, opts) +
    "</label><label>Día" +
    select(
      "cut",
      state.cut,
      available.map(([i, d]) => [i, d.slice(-2) + " " + mon(d)]),
    ) +
    "</label></div>"
  );
}
function reserves() {
  let i = state.cut,
    r = data.res[i],
    p = data.res[i - 1];
  if (p && r.length === 8) return latestRes(i, r, p);
  if (!p) {
    return (
      '<div class="grid">' +
      metricCard(
        "Reserva total",
        money(r[3] * 100),
        "<small>Primer corte</small>",
        null,
        4,
        true,
      ) +
      metricCard(
        "Siniestros",
        r[2].toLocaleString("en-US"),
        "<small>" + full(r[0]) + "</small>",
        null,
        4,
      ) +
      metricCard(
        "En trámite",
        money(r[5] * 100),
        "<small>" + r[4] + " siniestros</small>",
        null,
        4,
      ) +
      "</div>" +
      card(
        headLine(
          "Saldo de apertura",
          "",
          "Este corte inicia el histórico. Las diferencias se calculan desde el siguiente corte disponible.",
        ) +
          row("Pérdida total", money(r[6] * 100, 2)) +
          row("Concentran el 80% de la reserva", r[7] + " siniestros"),
      )
    );
  }
  return (
    '<div class="grid">' +
    metricCard(
      "Reserva total",
      money(r[3] * 100),
      chip(r[3], p[3], true) + "<small>vs. " + short(p[0]) + "</small>",
      null,
      4,
      true,
    ) +
    metricCard(
      "Siniestros",
      r[2].toLocaleString("en-US"),
      "<small>" + r[13] + " altas · " + r[14] + " bajas</small>",
      null,
      4,
    ) +
    metricCard(
      "Cambio neto",
      money(r[12] * 100),
      "<small>Desde el " + full(p[0]) + "</small>",
      null,
      4,
    ) +
    '</div><div class="split">' +
    graphPanel(
      "Evolución de la reserva",
      data.res.slice(0, i + 1).map((d) => short(d[0])),
      [data.res.slice(0, i + 1).map((d) => d[3] * 100)],
      ["Reserva total · MXN"],
    ) +
    card(
      headLine("Movimientos del corte", "", short(p[0]) + " – " + full(r[0])) +
        ["Altas", "Bajas", "Incrementos", "Reducciones"]
          .map((t, k) => row(t, money(r[k + 8] * 100, 2)))
          .join("") +
        row("Cambio neto", money(r[12] * 100, 2)),
    ) +
    "</div>" +
    card(
      headLine("Seguimiento al cierre") +
        row(
          "En trámite de depuración",
          money(r[5] * 100, 2),
          r[4] + " siniestros con coberturas marcadas",
        ) +
        row("Pérdida total", money(r[6] * 100, 2)) +
        row("Concentran el 80% de la reserva", r[7] + " siniestros"),
    )
  );
}
const $ = (s) => document.querySelector(s);
const esc = (x) =>
  String(x ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const norm = (x) =>
  String(x)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
const nice = (x) => esc(x === x.toUpperCase() && x.length > 8 ? pretty(x) : x);
const range = (a, b) => (a == b ? full(a) : full(a) + " – " + full(b));
const diff = (x, y) => Math.round((Date.parse(y) - Date.parse(x)) / 86400000);
const sign = (x) => (x > 0 ? "+" : "") + money(x);
const first = "2025-01-01",
  roots = ["Empresa", "Agente", "Red"],
  titles = ["Producción", "Cobranza"];
let last,
  terms = [],
  entity = null,
  historyStack = [],
  mode = 0,
  cmp = 0,
  metric = 1,
  period = 1,
  source = 0,
  region = 0,
  oy = 2026,
  om = 12,
  seeAll = false,
  links = {},
  keys = {},
  by = {},
  filterOut = new Set(),
  limit = 10;
function setPeriod(i, b = state.to) {
  period = i;
  state.to = b;
  state.from = [
    b,
    add(b, -6),
    b.slice(0, 7) + "-01",
    b.slice(0, 4) + "-01-01",
    state.from,
  ][i];
  if (state.from < first) state.from = first;
}
function compare() {
  let { from: a, to: b, other: x, endOther: y } = state;
  if (cmp == 0) {
    x = sameDay(a);
    y = sameDay(b);
  }
  if (cmp == 1) {
    y = add(a, -1);
    x = add(y, -diff(a, b));
  }
  return x >= first && y <= last && x <= y ? [x, y] : null;
}
function field(id, label, v) {
  return (
    "<label>" +
    label +
    '<input required type="date" id="' +
    id +
    '" value="' +
    v +
    '" min="' +
    first +
    '" max="' +
    last +
    '"></label>'
  );
}
function toolbar() {
  let c = compare();
  return (
    '<div class="tools">' +
    toggle("period", period, ["Día", "Semana", "Mes", "Año", "Rango"]) +
    quickDates() +
    btn(icon("date") + range(state.from, state.to), "dates", "open") +
    select("comparar", cmp, [
      [0, "Año anterior"],
      [1, "Periodo anterior"],
      [2, "Otras fechas"],
    ]) +
    '</div><small class="caption">' +
    (c
      ? "Comparado con " + range(...c)
      : "Sin histórico comparable · elige otras fechas") +
    " · MXN</small>"
  );
}
function popup(s) {
  modal.innerHTML =
    '<div class="between"><b>Q Echegaray</b>' +
    btn("Cerrar", "close", "") +
    "</div>" +
    s;
  if (!modal.open) modal.showModal();
}
function picker() {
  modal.dataset.period = period;
  let c = compare() || [state.from, state.to];
  popup(
    '<h2>Fechas de consulta</h2><div class="fields">' +
      (period === 4 ? field("start", "Desde", state.from) : "") +
      field("end", period === 0 ? "Día" : "Hasta", state.to) +
      '</div><p class="sub">' +
      [
        "Un solo día",
        "Últimos 7 días, incluido el elegido",
        "Desde el primer día del mes",
        "Desde el 1 de enero",
        "Intervalo personalizado",
      ][period] +
      "</p><h2>Comparar con</h2>" +
      select("tipo", cmp, [
        [0, "Mismas fechas del año anterior"],
        [1, "Periodo anterior de igual duración"],
        [2, "Otras fechas"],
      ]) +
      '<div class="fields" id="custom" ' +
      (cmp == 2 ? "" : "hidden") +
      ">" +
      field("alt", "Desde", c[0]) +
      (period === 0 ? "" : field("altEnd", "Hasta", c[1])) +
      '</div><p id="error"></p>' +
      btn("Aplicar fechas", "apply", "", "btn primary"),
  );
}
function applyDates() {
  let i = +modal.querySelector("select").value,
    b = $("#end").value,
    a = $("#start")?.value || b,
    x = $("#alt").value,
    y = $("#altEnd")?.value || x;
  if (
    ![...modal.querySelectorAll("input")].every((e) => e.checkValidity()) ||
    a > b ||
    (i === 2 && x > y)
  ) {
    $("#error").textContent = "Revisa las fechas y el orden del intervalo.";
    return false;
  }
  cmp = i;
  Object.assign(state, { from: a, other: x, endOther: y });
  setPeriod(+modal.dataset.period, b);
  syncOffice();
  moveLimit = 10;
  modal.close();
  return true;
}
function latestRes(i, r, p) {
  return (
    '<div class="grid">' +
    metricCard(
      "Reserva total",
      money(r[3] * 100),
      chip(r[3], p[3], true) + " vs. " + short(p[0]),
      null,
      4,
      true,
    ) +
    metricCard(
      "Siniestros",
      r[2].toLocaleString("en-US"),
      r[2] - p[2] + " netos",
      null,
      4,
    ) +
    metricCard(
      "Cambio neto",
      money((r[3] - p[3]) * 100),
      "Desde " + short(p[0]),
      null,
      4,
    ) +
    '</div><div class="split">' +
    graphPanel(
      "Evolución de la reserva",
      data.res.map((r) => short(r[0])),
      [data.res.map((r) => r[3] * 100)],
      ["Saldo · MXN"],
    ) +
    card(
      headLine("Seguimiento al cierre") +
        row("En depuración", money(r[5] * 100), r[4] + " siniestros") +
        row("Pérdida total", money(r[6] * 100)) +
        row("Concentran el 80%", r[7] + " casos") +
        '<p class="sub">Variación neta desde el corte anterior. Sin desglose validado de altas y bajas para este corte.</p>',
    ) +
    "</div>"
  );
}
// These derived groups live only in the view. The source and the updater retain their identifiers.
const groupNames = ["Sin clasificar", "Personas físicas", "Otras empresas"];
const accountTypes = new Set();
function splitAccounts() {
  const other = data.emp.indexOf("Otros");
  if (other < 0) return;
  const ids = [data.emp.length, other, data.emp.length + 1];
  data.emp[other] = groupNames[1];
  data.emp.push(groupNames[0], groupNames[2]);
  for (const [t, i] of ids.entries()) {
    accountTypes.add("c" + i);
    data.alias[i] = [
      "Otros",
      ["Tipo pendiente", "Persona física", "Personas morales"][t],
    ];
  }
  for (const day in data.days) {
    const clean = [];
    for (const r of data.days[day]) {
      if (r[2] !== other) {
        clean.push(r);
        continue;
      }
      const buckets = [[], [], []];
      for (const op of r[6]) buckets[data.personas[op[1]]?.[0] ?? 0].push(op);
      let amount = 0,
        num = 0;
      buckets.forEach((ops, t) => {
        if (!ops.length) return;
        let value = 0,
          peak = 0;
        for (const [v] of ops) {
          value += v;
          if (Math.abs(v) > Math.abs(peak)) peak = v;
        }
        clean.push([r[0], r[1], ids[t], value, ops.length, peak, ops]);
        amount += value;
        num += ops.length;
      });
      if (amount !== r[3] || num !== r[4])
        throw new Error("El detalle no cuadra con el total del corte.");
    }
    data.days[day] = clean;
  }
}
function typeInfo(u, selected = null) {
  const counts = Object.fromEntries(
    [...accountTypes].map((id) => [id, { names: new Set(), num: 0, value: 0 }]),
  );
  for (const [, r] of u.records) {
    const v = counts[r[6][0]];
    if (!v || r[0] !== metric) continue;
    for (const [amount, j] of r[7]) {
      if (j) v.names.add(j);
      v.value += amount;
      v.num++;
    }
  }
  const ids = selected
    ? [selected]
    : [...accountTypes]
        .filter((id) => counts[id].num)
        .sort((a, b) => counts[b].value - counts[a].value);
  if (!ids.length) return "";
  const detail = ids
    .map((id) => {
      const c = counts[id],
        meta =
          c.names.size.toLocaleString("es-MX") +
          " nombres · " +
          c.num.toLocaleString("es-MX") +
          " movimientos";
      return selected
        ? row(nice(by[id]), money(c.value, 2), meta)
        : link(id, money(c.value, 2), meta);
    })
    .join("");
  const note =
    "<small>Solo cuentas sin empresa agrupada. El conteo usa nombres distintos y puede variar por abreviaturas. Sin clasificar indica que el tipo de persona está pendiente de confirmar.</small>";
  return selected
    ? detail + note
    : '<details class="others"><summary>Desglose por tipo de persona · ' +
        titles[metric] +
        "</summary>" +
        detail +
        note +
        "</details>";
}
const initial = { ...state };
function resetHome() {
  const depth = historyStack.length;
  modal.close();
  historyStack.length = 0;
  quickStack = [];
  currentQuick = null;
  priorSearch = "";
  priorScroll = 0;
  Object.assign(state, initial, { cut: data.res.length - 1, read: state.read });
  cmp = 0;
  region = 0;
  seeAll = false;
  moveLimit = 10;
  go(0);
  setPeriod(1, last);
  syncOffice();
  if (depth && history.state?.qdepth === depth) history.go(-depth);
  window.scrollTo({ top: 0, behavior: "instant" });
  render();
}
const dock = document.createElement("aside");
dock.className = "dock30";
dock.hidden = true;
document.body.append(dock);
let dockThreshold = 150;
function syncDock() {
  dock.hidden = !data || window.scrollY < dockThreshold;
}
function updateDock(title) {
  const t = state.tab;
  const dates =
    t < 3
      ? range(state.from, state.to)
      : t === 3
        ? officeLabel()
        : t === 4
          ? full(data.res[state.cut][0])
          : "Informes con corte propio";
  const label =
    (t <= 2 && (entity || !t)) || t === 3 ? titles[metric] + " · " : "";
  dock.innerHTML =
    "<div>" +
    btn(
      '<img src="q.svg" alt="Q Echegaray · Reiniciar">',
      "resetHome",
      "",
      "dockLogo",
    ) +
    '<button class="context30" data-key="up" aria-label="Volver arriba"><b>' +
    title +
    "</b><small>" +
    label +
    dates +
    "</small></button>" +
    (historyStack.length
      ? btn("‹ Volver", "back", "", "dockBack")
      : btn("↑ Inicio", "up", "", "dockBack")) +
    "</div>";
  dockThreshold =
    document.querySelector(".heading").getBoundingClientRect().bottom +
    window.scrollY -
    16;
  syncDock();
}
window.addEventListener("scroll", syncDock, { passive: true });
function officeLabel() {
  return source === 0
    ? range(add(data.prev, 1), data.oc)
    : source === 1
      ? "1 – " + full(data.oc)
      : (source === 3 ? "Ene – " : "") +
        months[om - 1] +
        " " +
        oy +
        (oy === +data.oc.slice(0, 4) && om === +data.oc.slice(5, 7)
          ? " · al " + Number(data.oc.slice(-2))
          : "");
}
function startSplash() {
  const el = document.createElement("div");
  el.className = "splash30";
  el.setAttribute("role", "status");
  el.innerHTML =
    '<div class="intro30"><div class="introLogo"><img alt="" src="q.svg"></div><b>Q Echegaray</b><small>OFICINA 615</small><div class="meter30"></div><span>Preparando tu resumen…</span></div>';
  document.body.append(el);
  const when = performance.now();
  return async (ok = true) => {
    if (ok)
      await new Promise((r) =>
        setTimeout(r, Math.max(0, 820 - (performance.now() - when))),
      );
    el.classList.add("leaving");
    setTimeout(() => el.remove(), 230);
  };
}

function register() {
  splitAccounts();
  keys = {};
  by = {};
  terms = [];
  const addTerm = (id, label, extra = "") => {
    by[id] = label;
    terms.push([id, norm(label + " " + extra)]);
  };
  data.emp.forEach((n, i) =>
    addTerm("c" + i, n, (data.alias[i] || []).join(" ")),
  );
  for (let [k, [ag, ej, red]] of Object.entries(data.agents)) {
    for (const [id, name] of [
      ["a" + ag, ag],
      ["r" + red, red],
    ])
      if (name) {
        (keys[id] ??= []).push(k);
        by[id] = name;
      }
  }
  const networks = Object.keys(keys).filter((n) => n.startsWith("rAARCO"));
  keys["rAARCO · Todas las oficinas"] = networks.flatMap((n) => keys[n]);
  by["rAARCO · Todas las oficinas"] = "AARCO · Todas las oficinas";
  for (let [id, ks] of Object.entries(keys)) addTerm(id, by[id], ks.join(" "));
  for (let [f, rs] of Object.entries(data.days))
    for (let r of rs) {
      const [m, k, i] = r,
        [ag, ej, red] = data.agents[k];
      r[7] = r[6];
      r[6] = ["c" + i, "a" + ag, red ? "r" + red : "none"];
      (keys["c" + i] ??= new Set()).add(String(k));
    }
  for (let n in keys) keys[n] = [...keys[n]];
  by.none = "Sin promotor identificado";
}
function searchResults(query) {
  let s = norm(query),
    found = terms.filter(([id, x]) =>
      !s
        ? id[0] == "r"
        : x.includes(s) || keys[id]?.some((k) => k === s.replace(/^0+/, "")),
    );
  found.sort(([i], [j]) => score(i) - score(j));
  function score(i) {
    if (i === "rAARCO · Todas las oficinas" && s === "aarco") return -3;
    return keys[i]?.includes(s) && i[0] == "a"
      ? -2
      : norm(by[i]) === s
        ? -1
        : norm(by[i]).startsWith(s)
          ? 0
          : 1;
  }
  $("#hits").innerHTML =
    found
      .slice(0, 60)
      .map(([id]) =>
        link(
          id,
          "",
          kind(id) + (id[0] == "a" ? " · " + keys[id].join(", ") : ""),
        ),
      )
      .join("") +
    (found.length > 60
      ? "<p>Hay más coincidencias. Escribe más letras.</p>"
      : !found.length
        ? "<p>Sin coincidencias.</p>"
        : "");
}
function kind(id) {
  if (accountTypes.has(id)) return "Grupo";
  return roots["car".indexOf(id[0])] || "Grupo";
}
function link(id, value, small = "", tone = "") {
  const html =
    "<span>" +
    nice(by[id]) +
    "<small>" +
    esc(small) +
    '</small></span><b class="' +
    tone +
    '">' +
    value +
    "</b>";
  return id === "none"
    ? '<div class="item">' + html + "</div>"
    : btn(html, "open", esc(id), "item pick");
}
let coverage;
function initCoverage(){
 const all=[];for(let f=first;f<=data.last;f=add(f,1))all.push(f);
 coverage=(data.coverage||[all,all]).map(a=>new Set(a));
}
function cuts(m){return [...coverage[m]].sort().at(-1)}
function coverageNote(u,i){
 let n=u.missing[i].length;
 return n? n===u.days.length?'Sin datos para este periodo':n+' día(s) sin reporte · parcial':'Corte completo para este periodo';
}
function hasData(u,i){return u.missing[i].length<u.days.length}
function complete(u,i){return !!u&&u.missing[i].length===0}
function availableMoney(u,i,dec=0){return hasData(u,i)?money(u.sums[i],dec):'Sin dato'}
function statusCards(u){
 if(!u.missing.some(a=>a.length))return '';
 return '<div class="brief"><b>Cobertura de reportes</b>'+titles.map((t,i)=>'<div>'+t+' · al '+full(cuts(i))+' · '+coverageNote(u,i)+'</div>').join('')+'</div>'
}
function summarize(a, b, id = entity) {
  let sums = [0, 0],
    days = [],
    groups = [{}, {}, {}],
    records = [],
    counts = [0, 0],
    agents = {};
  for (let f = a; f <= b; f = add(f, 1)) {
    let dv = [0, 0];
    for (const r of data.days[f] || []) {
      let [m, k, i, v, n, peak, ids] = r;
      if (
        (id &&
          (id === "rAARCO · Todas las oficinas"
            ? !ids[2].startsWith("rAARCO")
            : !ids.includes(id))) ||
        filterOut.has(ids[0])
      )
        continue;
      sums[m] += v;
      dv[m] += v;
      counts[m] += n;
      ids.forEach((j, g) => {
        (groups[g][j] ??= [0, 0])[m] += v;
      });
      (agents[k] ??= [0, 0])[m] += v;
      records.push([f, r]);
    }
    days.push([f, ...dv]);
  }
  return { sums, days, groups, counts, agents, records, missing:[0,1].map(i=>days.filter(d=>!coverage[i].has(d[0])).map(d=>d[0])) };
}
function listPanel(u, v, m, g, top, change = false) {
  let a = u.groups[g],
    b = v?.groups[g] || {},
    ids = [...new Set([...Object.keys(a), ...Object.keys(b)])];
  const val = (i) => a[i]?.[m] || 0,
    delta = (i) => val(i) - (b[i]?.[m] || 0);
  ids = ids
    .filter((i) => (change ? delta(i) : val(i) || b[i]?.[m]))
    .sort((i, j) =>
      change ? Math.abs(delta(j)) - Math.abs(delta(i)) : val(j) - val(i),
    );
  return card(
    headLine(
      (change ? "Mayores cambios" : titles[m]) +
        " · " +
        ["empresas", "agentes", "redes"][g],
      top ? btn("Ver más", "seeGroup", g) : "",
      change
        ? "Diferencia frente al periodo comparado"
        : "Toca un nombre para consultar su ficha",
    ) +
      ids
        .slice(0, top ? 5 : change ? 5 : limit)
        .map((i) =>
          link(
            i,
            change ? sign(delta(i)) : money(val(i)),
            (g == 1
              ? "Claves · " +
                keys[i].slice(0, 2).join(", ") +
                (keys[i].length > 2 ? " + más" : "") +
                " · "
              : "") + (v ? "Antes " + money(b[i]?.[m] || 0) : ""),
            change ? (delta(i) < 0 ? "down" : "up") : "",
          ),
        )
        .join("") +
      (!ids.length
        ? '<p class="sub">Sin movimientos para esta selección.</p>'
        : "") +
      (!top && !change && ids.length > limit
        ? btn("Ver más (" + ids.length + ")", "more", "")
        : ""),
  );
}
let screenData,
  annualBins = [],
  quickStack = [],
  currentQuick = null,
  moveLimit = 10,
  quickKey = "",
  priorSearch = "",
  priorScroll = 0;
const periodEnd = (year, month) =>
  [last, iso(new Date(Date.UTC(+year, +month, 0)))].sort()[0];
function syncOffice() {
  const d = state.to > data.oc ? data.oc : state.to;
  oy = +d.slice(0, 4);
  om = +d.slice(5, 7);
  source = period === 3 ? 3 : 2;
}
function choosePeriod(n, y = state.to.slice(0, 4), m = state.to.slice(5, 7)) {
  if (cmp === 2) cmp = 0;
  let end = n === 3 ? periodEnd(y, 12) : n === 2 ? periodEnd(y, m) : last;
  setPeriod(n, end);
  syncOffice();
  moveLimit = 10;
  limit = 10;
}
function quickDates() {
  const y = +state.to.slice(0, 4),
    m = +state.to.slice(5, 7);
  const years = Array.from({ length: +last.slice(0, 4) - 2024 }, (_, i) => [
    2025 + i,
    2025 + i,
  ]);
  return (
    (period === 2
      ? select(
          "mes",
          m,
          months
            .slice(0, y === +last.slice(0, 4) ? +last.slice(5, 7) : 12)
            .map((v, i) => [i + 1, v]),
        )
      : "") + ([2, 3].includes(period) ? select("año", y, years) : "")
  );
}
function plot(u, v, m) {
  const annual = period === 3;
  function bins(a) {
    const obj = new Map();
    for (const d of a.days) {
      let name = d[0].slice(0, annual ? 7 : 10);
      const e=obj.get(name)||{value:0,available:0,missing:0};
      if(coverage[m].has(d[0])){e.value+=d[1+m];e.available++}else e.missing++;
      obj.set(name,e);
    }
    return [...obj];
  }
  const a = bins(u),
    b = v ? bins(v) : [],
    same = b.length === a.length;
  annualBins = a.map((o) => o[0]);
  const labels = a.map(([d]) =>
    annual ? months[+d.slice(5) - 1].slice(0, 3)+(a.find(x=>x[0]===d)[1].missing?"*":"") : short(d),
  );
  const sub = annual
    ? "Totales mensuales · * mes parcial · toca un punto"
    : "Toca un punto para consultar ese día";
  return graphPanel(
    titles[m] + (annual ? " por mes" : " diaria"),
    labels,
    [a.map((x) => x[1].available?x[1].value:null), ...(same ? [b.map((x) => x[1].available?x[1].value:null)] : [])],
    [range(state.from, state.to), ...(same ? [range(...compare())] : [])],
    "",
    sub,
  );
}
function participation(u, g, m) {
  const all = Object.entries(u.groups[g]).map(([id, x]) => [id, x[m]]),
    pos = all.filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]),
    base = total(pos.map((x) => x[1]));
  const slices = pos.slice(0, 5);
  if (pos.length > 5)
    slices.push(["rest", total(pos.slice(5).map((x) => x[1]))]);
  let stops = [],
    acc = 0;
  const colors = [
    "#793794",
    "#0da9af",
    "#ae76cb",
    "#4983bc",
    "#e8a351",
    "#adb1c8",
  ];
  let list = slices
    .map(([id, amt], j) => {
      let f = amt / base;
      stops.push(colors[j] + " " + 100 * acc + "% " + 100 * (acc += f) + "%");
      let content =
        '<i style="background:' +
        colors[j] +
        '"></i><span>' +
        (id === "rest" ? "Resto de grupos" : nice(by[id])) +
        "<small>" +
        money(amt) +
        "</small></span><b>" +
        pct(f) +
        "</b>";
      return id === "rest" || id === "none"
        ? '<div class="slice">' + content + "</div>"
        : btn(content, "open", esc(id), "slice");
    })
    .join("");
  return card(
    headLine(
      "Participación por " + ["empresa", "agente", "red"][g],
      toggle("mode", g, ["Empresas", "Agentes", "Redes"]),
      titles[m] + " · " + range(state.from, state.to),
    ) +
      (base
        ? '<div class="share29"><div class="pie29" style="background:conic-gradient(' +
          stops.join(",") +
          ')"><div><b>' +
          pct(slices[0][1] / base) +
          "</b><small>Primer lugar</small></div></div><div>" +
          list +
          "</div></div><small>Base de participación · " +
          money(base) +
          " en grupos con saldo positivo." +
          (u.sums[m] < base
            ? " Saldos negativos aparte · " + money(u.sums[m] - base)
            : "") +
          "</small>"
        : "<p>Sin saldos positivos en el periodo.</p>"),
  );
}
const types = ["Sin clasificar", "Persona física", "Persona moral"];
function person(j) {
  const [t, label] = data.personas[j];
  return t === 2 ? nice(label) : types[t] + (label ? " · " + esc(label) : "");
}
function details(u, v) {
  let id = entity,
    ks = [...(keys[id] || [])],
    r = data.sin[id.slice(1)],
    corp = id[0] === "c";
  let relation = {},
    active = [],
    inactive = [];
  for (const [f, a] of u.records) {
    const k = a[1],
      co = a[6][0],
      rows = (relation[k] ??= new Map());
    for (const [v, j] of a[7]) {
      const code =
        accountTypes.has(co) || data.personas[j][0] === 1 ? "p" + j : co;
      if (!rows.has(code)) rows.set(code, [0, 0]);
      rows.get(code)[a[0]] += v;
    }
  }
  ks.sort(
    (a, b) =>
      Math.abs(u.agents[b]?.[metric] || 0) -
      Math.abs(u.agents[a]?.[metric] || 0),
  );
  for (const k of ks) {
    const [agent, ej] = data.agents[k],
      codes = relation[k];
    const ag = btn(nice(agent), "open", esc("a" + agent), "inline");
    const top =
      '<div class="between"><div>' +
      ag +
      "<small>Clave " +
      k +
      " · " +
      nice(ej || "Sin ejecutivo asignado") +
      "</small></div><b>" +
      money(u.agents[k]?.[metric] || 0, 2) +
      "</b></div>";
    let sub = "";
    if (codes && (!corp || accountTypes.has(id))) {
      const sorted = [...codes].sort(
        (a, b) => Math.abs(b[1][metric]) - Math.abs(a[1][metric]),
      );
      const display = ([code, amount]) =>
        '<div class="rel">' +
        (code[0] === "p"
          ? person(+code.slice(1))
          : btn(nice(by[code]), "open", code, "inline")) +
        "<b>" +
        money(amount[metric], 2) +
        "</b></div>";
      sub =
        sorted.slice(0, 2).map(display).join("") +
        (sorted.length > 2
          ? "<details><summary>Ver " +
            (sorted.length - 2) +
            " más</summary>" +
            sorted.slice(2).map(display).join("") +
            "</details>"
          : "");
    }
    (codes ? active : inactive).push(
      '<div class="keyrow">' + top + sub + "</div>",
    );
  }
  return card(
    headLine(
      "Claves y responsables",
      "",
      "Importes de " +
        titles[metric].toLowerCase() +
        " · " +
        active.length +
        " claves con actividad",
    ) +
      (corp && !accountTypes.has(id)
        ? row(
            "Siniestralidad",
            r == null ? "Sin dato" : pct(r),
            "Vigentes vinculadas · " +
              full(data.sc) +
              " · actualización prevista los lunes",
          )
        : "") +
      (accountTypes.has(id) ? typeInfo(u, id) : "") +
      active.slice(0, 3).join("") +
      (active.length > 3
        ? "<details><summary>Ver " +
          (active.length - 3) +
          " claves más</summary>" +
          active.slice(3).join("") +
          "</details>"
        : "") +
      (inactive.length
        ? "<details><summary>Sin actividad en este periodo (" +
          inactive.length +
          ")</summary>" +
          inactive.join("") +
          "</details>"
        : "") +
      (corp && data.alias[id.slice(1)]?.length
        ? "<details><summary>Razones sociales de referencia</summary>" +
          data.alias[id.slice(1)]
            .map((n) => "<p>" + nice(n) + "</p>")
            .join("") +
          "</details>"
        : ""),
  );
}
function topMovements(u) {
  // Keep only the largest visible records without duplicating the full book.
  let rows = [];
  for (let [date, r] of u.records)
    if (r[0] === metric) {
      for (let i = 0; i < r[7].length; i++) {
        const v = r[7][i][0];
        if (
          !v ||
          (rows.length === moveLimit && Math.abs(v) <= Math.abs(rows.at(-1).v))
        )
          continue;
        const at = rows.findIndex((a) => Math.abs(a.v) < Math.abs(v));
        rows.splice(at < 0 ? rows.length : at, 0, { date, r, i, v });
        if (rows.length > moveLimit) rows.pop();
      }
    }
  u.top = rows;
  return card(
    headLine(
      "Principales movimientos",
      "",
      "Operaciones individuales por importe absoluto",
    ) +
      rows
        .map(({ date, r, i, v }, j) => {
          const co = r[6][0],
            ag = r[6][1];
          return (
            '<div class="mov29">' +
            btn(short(date), "datePreview", date, "date29") +
            btn(
              "<span>" +
                (accountTypes.has(co) ? person(r[7][i][1]) : nice(by[co])) +
                "<small>" +
                nice(by[ag]) +
                " · " +
                r[1] +
                "</small></span><b>" +
                money(v, 2) +
                "</b>",
              "operation",
              j,
              "item pick",
            ) +
            "</div>"
          );
        })
        .join("") +
      (!rows.length
        ? "<p>Sin operaciones con importe.</p>"
        : rows.length >= moveLimit
          ? btn("Ver más", "moreMoves", "")
          : ""),
  );
}
function snapshot() {
  return {
    state: { ...state },
    metric,
    entity,
    mode,
    period,
    cmp,
    source,
    oy,
    om,
    region,
    seeAll,
    limit,
    moveLimit,
    filters: [...filterOut],
    y: window.scrollY,
    query: $("#officeSearch")?.value,
    expanded: [...document.querySelectorAll("main details")].map((d) => d.open),
  };
}
function remember() {
  const p = snapshot();
  historyStack.push(p);
  try {
    history.pushState({ qdepth: historyStack.length }, "");
  } catch {}
  modal.close();
  window.scrollTo(0, 0);
}
function restore() {
  const p = historyStack.pop();
  if (!p) return;
  modal.close();
  Object.assign(state, p.state);
  ({
    metric,
    entity,
    mode,
    period,
    cmp,
    source,
    oy,
    om,
    region,
    seeAll,
    limit,
    moveLimit,
  } = p);
  filterOut = new Set(p.filters);
  render();
  if (p.query && $("#officeSearch")) {
    $("#officeSearch").value = p.query;
    officeSearch(p.query);
  }
  document
    .querySelectorAll("main details")
    .forEach((d, i) => (d.open = !!p.expanded[i]));
  window.scrollTo(0, p.y);
}
history.scrollRestoration = "manual";
window.onpopstate = (e) => {
  if (data && historyStack.length) restore();
};
function quick(type, v, save = true) {
  if (type === "open" && $("#find") && modal.open) {
    priorSearch = $("#find").value;
    priorScroll = modal.scrollTop;
    quickStack = [];
    currentQuick = ["fromSearch", ""];
  }
  if (type === "fromSearch") {
    finder();
    $("#find").value = priorSearch;
    $("#find").oninput();
    modal.scrollTop = priorScroll;
    return;
  }
  if (!modal.open) {
    quickStack = [];
    currentQuick = null;
  }
  if (save && currentQuick) quickStack.push(currentQuick);
  currentQuick = [type, v];
  let html = quickStack.length
    ? btn("‹ Anterior", "quickBack", "", "inline")
    : "";
  const m = metric;
  if (type === "operation") {
    const { date, r, i } = screenData.top[+v],
      k = r[1],
      ids = r[6],
      [amount, j, pol, endo, num, desc, status] = r[7][i];
    html +=
      '<small class="eyebrow">' +
      titles[m] +
      " · Operación individual</small><h2>" +
      money(amount, 2) +
      "</h2>" +
      btn(full(date) + " · Ver el día ›", "datePreview", date, "inline") +
      row("Empresa", btn(nice(by[ids[0]]), "open", ids[0], "inline")) +
      row("Asegurado", person(j), types[data.personas[j][0]]) +
      row(
        "Agente",
        btn(nice(by[ids[1]]), "open", esc(ids[1]), "inline"),
        "Clave " + k,
      ) +
      (pol ? row("Póliza", "•••••" + esc(pol)) : "") +
      (endo ? row("Endoso", esc(endo)) : "") +
      (num ? row(m ? "Recibo" : "Inciso", esc(num)) : "") +
      (desc ? row(m ? "Motivo de pago" : "Descripción", esc(desc)) : "") +
      (status ? row(m ? "Motivo de remesa" : "Estatus", esc(status)) : "") +
      row(
        "Total del día para esta clave y cuenta",
        money(r[3], 2),
        r[4] + (r[4] === 1 ? " movimiento" : " movimientos"),
      ) +
      btn("Ver el día completo", "visitDay", date, "btn primary");
  } else if (type === "datePreview" || type === "monthPreview") {
    let month = type === "monthPreview",
      a = month ? v + "-01" : v,
      b = month ? periodEnd(v.slice(0, 4), v.slice(-2)) : v;
    const u = summarize(a, b),
      g = entity?.startsWith("c") ? 1 : 0;
    html +=
      "<h2>" +
      (month ? months[+v.slice(-2) - 1] + " " + v.slice(0, 4) : full(v)) +
      "</h2><small>" +
      (entity ? nice(by[entity]) : "Oficina 615") +
      "</small>" +
      titles
        .map((n, i) =>
          row(n, availableMoney(u,i,2), coverageNote(u,i)+" · "+u.counts[i]+" movimientos"),
        )
        .join("") +
      "<h3>" +
      titles[m] +
      " · " +
      (g ? "Agentes" : "Cuentas") +
      "</h3>" +
      Object.entries(u.groups[g])
        .filter(([id, x]) => x[m])
        .sort((a, b) => Math.abs(b[1][m]) - Math.abs(a[1][m]))
        .slice(0, 4)
        .map(([id, amt]) => link(id, money(amt[m])))
        .join("") +
      btn(
        month ? "Explorar este mes" : "Ver todo el día",
        month ? "visitMonth" : "visitDay",
        v,
        "btn primary",
      );
  } else {
    const id = v,
      scope = quickStack.findLast(
        (x) => x[0] === "datePreview" || x[0] === "monthPreview",
      ),
      op = quickStack.findLast((x) => x[0] === "operation");
    let a = state.from,
      b = state.to;
    if (scope) {
      a = scope[1];
      b = a;
      if (a.length === 7) {
        b = periodEnd(a.slice(0, 4), a.slice(-2));
        a += "-01";
      }
    }
    const u = summarize(a, b, id);
    let execs = [
      ...new Set(
        Object.keys(u.agents)
          .map((k) => data.agents[k][1])
          .filter(Boolean),
      ),
    ];
    html +=
      '<small class="eyebrow">' +
      kind(id) +
      "</small><h2>" +
      nice(by[id]) +
      "</h2><small>" +
      range(a, b) +
      " · Ficha global</small>" +
      (op
        ? row(
            "Operación seleccionada",
            money(screenData.top[+op[1]].v, 2),
            full(screenData.top[+op[1]].date),
          )
        : "") +
      titles
        .map((n, i) =>
          row(n, availableMoney(u,i,2), coverageNote(u,i)+" · "+u.counts[i]+" movimientos"),
        )
        .join("") +
      row(
        "Claves activas",
        Object.keys(u.agents).length,
        (keys[id] || []).slice(0, 5).join(", ") +
          ((keys[id] || []).length > 5 ? "…" : ""),
      ) +
      (execs.length
        ? row(
            "Ejecutivo",
            execs.length === 1 ? nice(execs[0]) : execs.length + " asignados",
          )
        : "") +
      (accountTypes.has(id) ? typeInfo(u, id) : "") +
      (id[0] === "c" && data.sin[id.slice(1)] != null
        ? row("Siniestralidad", pct(data.sin[id.slice(1)]), full(data.sc))
        : "") +
      btn("Ver ficha completa", "visit", esc(id), "btn primary");
  }
  popup('<div class="preview">' + html + "</div>");
  modal.scrollTop = 0;
}
function officeData(y){
 return data.officeYears?.[y]||Object.fromEntries(Object.entries(data.off).filter(([k,a])=>a[(y-2025)*2+1]?.length&&a[(y-2025)*2+2]?.length).map(([k,a])=>[k,a.slice(0,1).concat(a.slice((y-2025)*2+1,(y-2025)*2+3))]))
}
function officeCut(y){return data.officeCut?.[y]||(y==+data.oc.slice(0,4)?data.oc:y+'-12-31')}
function officeYears(){return data.officeYears?Object.keys(data.officeYears).sort().map(Number):[2025,2026]}
function ranking(m,p=source,zone=region){
 const y=p<2?+data.oc.slice(0,4):oy,n=p<2?+data.oc.slice(5,7):om
 const book=officeData(y)
 // El selector usa 0 para Metropolitana y 1 para Nacional.
 return Object.entries(book).filter(([, a]) => zone === 1 || Boolean(a[0])).map(([k,a])=>{
 let value=p===0?total(a[m+1])-(data.officePrevTotal?.[k]?.[m]??total(data.off[k]?.[5+m]||[])):p===3?total(a[m+1].slice(0,n)):a[m+1][n-1]
 return [k,value]
 }).sort((a,b)=>b[1]-a[1])
}
function rankRows(rs) {
  return rs
    .map(
      ([n, x], i) =>
        '<div class="rank ' +
        (n == office ? "me" : "") +
        '"><small>' +
        (i + 1) +
        "</small><span>" +
        nice(n) +
        "</span><strong>" +
        money(x) +
        "</strong></div>",
    )
    .join("");
}
function rankShort() {
  syncOffice();
  let rs = ranking(metric, source, 0),
    i = rs.findIndex(([n]) => n == office);
  return card(
    headLine(
      "Metropolitana",
      btn("Ranking", "go", 3),
      titles[metric] +
        " · " +
        (source === 3 ? "Ene – " : "") +
        months[om - 1] +
        " " +
        oy +
        (officeCut(oy).slice(0,7)===String(oy)+"-"+pad(om)?" al "+Number(officeCut(oy).slice(-2)):""),
    ) +
      rankRows(rs.slice(0, 4)) +
      (i > 3 ? row(i + 1 + ".º Echegaray", money(rs[i][1])) : "") +
      "<small>Consolidado por mes de término</small>",
  );
}
function offices() {
  const rs = ranking(metric),
    idx = rs.findIndex(([n]) => n == office),
    nat = ranking(metric, source, 1),
    metro = ranking(metric, source, 0);
  const curr = rs[idx]?.[1] || 0,
    sub =
      source === 0
        ? range(add(data.prev, 1), data.oc)
        : source === 1
          ? "1 – " + full(data.oc)
          : (source === 3 ? "Enero – " : "") +
            months[om - 1] +
            " " +
            oy +
            (officeCut(oy).slice(0,7)===String(oy)+"-"+String(om).padStart(2,"0")?" · al "+Number(officeCut(oy).slice(-2)):"");
  const tile = (name, list) =>
    metricCard(
      name,
      list.findIndex(([n]) => n == office) + 1 + ".º",
      "<small>" +
        pct(curr / total(list.map((l) => l[1]))) +
        " del total · " +
        list.length +
        " oficinas</small>",
      null,
      3,
    );
  return (
    '<div class="tools">' +
    toggle("metric", metric, titles) +
    select("periodoOficina", source, [
      [0, "Entre últimos cortes"],
      [1, "Mes actual"],
      [2, "Consultar mes"],
      [3, "Acumulado anual"],
    ]) +
    (source >= 2
      ? select("oy", oy, officeYears().map(y=>[y,y])) +
        select(
          "om",
          om,
          months.slice(0, +officeCut(oy).slice(5,7)).map((n, i) => [i + 1, n]),
        )
      : "") +
    '</div><div class="grid">' +
    metricCard("Echegaray", money(curr), titles[metric], null, 3, true) +
    tile("Metropolitana", metro) +
    tile("Nacional", nat) +
    "</div>" +
    card(
      headLine(
        "Ranking · " + sub,
        toggle("region", region, ["Metro", "Nacional"]),
        "Consolidado independiente de SISE. Para días y rangos se toma el mes de término completo o su último corte.",
      ) +
        '<input type="search" id="officeSearch" placeholder="Buscar oficina">' +
        '<div id="ranks">' +
        rankRows(rs) +
        "</div>" +
        btn(seeAll ? "Solo top 10" : "Ver ranking completo", "expand", ""),
    ) +
    card(
      headLine(
        "Echegaray por mes",
        "",
        titles[metric] + " · últimos cortes disponibles",
      ) +
        table(
          ["Mes", String(oy-1), String(oy), "Cambio"],
          months.map((n, i) => {
            let a = officeData(oy-1)[office]?.[metric+1]?.[i],
              b = officeData(oy)[office]?.[metric+1]?.[i];
            if(i+1>+officeCut(oy).slice(5,7))b=null;
            return tr([
              n,
              money(a),
              money(b),
              b==null||a==null?"—":i+1===+officeCut(oy).slice(5,7)&&officeCut(oy)!==periodEnd(oy,i+1)?"Parcial":chip(b,a),
            ]);
          }),
        ),
    )
  );
}
function summaryText(u, v, m) {
  const name = entity?.startsWith("c") ? "Agente" : "Cuenta",
    g = name === "Agente" ? 1 : 0;
  const a = u.groups[g],
    b = v?.groups[g] || {};
  const ids = [...new Set([...Object.keys(a), ...Object.keys(b)])],
    val = (z, i) => z[i]?.[m] || 0;
  const delta = (i) => val(a, i) - val(b, i);
  const main = ids.sort((i, j) => Math.abs(delta(j)) - Math.abs(delta(i)))[0];
  if (!v || !main || !delta(main)) return "";
  let d = u.sums[m] - v.sums[m],
    rest = d - delta(main);
  return (
    '<div class="brief"><b>' +
    titles[m] +
    " " +
    sign(d) +
    "</b> frente al periodo comparado. La mayor variación corresponde a " +
    btn(nice(by[main]), "open", esc(main), "inline") +
    " (" +
    sign(delta(main)) +
    "). El resto suma " +
    sign(rest) +
    ".</div>"
  );
}
function dashboard() {
  const c = compare(),
    u = summarize(state.from, state.to),
    comparison = c ? summarize(...c) : null,
    home = !entity && !state.tab,
    m = metric,
    g = mode, v=complete(u,m)&&complete(comparison,m)?comparison:null;
  const kpi = (i, hero) =>
    metricCard(
      titles[i],
      availableMoney(u,i),
      complete(u,i)&&complete(comparison,i)
        ? chip(u.sums[i], comparison.sums[i]) +
            "<small>vs. " +
            money(comparison.sums[i]) +
            "</small>"
        : "<small>"+(u.missing[i].length?coverageNote(u,i):"Sin base comparable")+"</small>",
      !complete(u,i)?null:period === 3
        ? Object.values(
            u.days.reduce((out, r) => {
              const k = r[0].slice(0, 7);
              out[k] = (out[k] || 0) + r[i + 1];
              return out;
            }, {}),
          )
        : u.days.slice(-14).map((r) => r[i + 1]),
      2 - i,
      hero,
      short(cuts(i)<state.to?cuts(i):state.to),
    );
  const r = data.res.at(-1),
    prev = data.res.at(-2);
  let cards =
    '<div class="grid">' +
    kpi(m, true) +
    kpi(1 - m, false) +
    (home
      ? metricCard(
          "Reservas",
          money(r[3] * 100),
          chip(r[3], prev[3], true) +
            "<small>vs. " +
            short(prev[0]) +
            "</small>",
          data.res.map((a) => a[3]),
          4,
          false,
          short(r[0]),
        )
      : metricCard(
          "Movimientos",
          u.counts[m].toLocaleString("en-US"),
          titles[m],
          null,
          2 - m,
        )) +
    "</div>";
  screenData = u;
  const chart = plot(u, v, m);
  const topDays = u.days
    .filter(d=>coverage[m].has(d[0]))
    .sort((a, b) => b[m + 1] - a[m + 1])
    .slice(0, 4);
  const insights = card(
    headLine("Días con mayor importe") +
      topDays
        .map((x) =>
          btn(
            "<span>" +
              full(x[0]) +
              " ›</span><b>" +
              money(x[m + 1], 2) +
              "</b>",
            "datePreview",
            x[0],
            "item pick",
          ),
        )
        .join("") +
      (v ? row("Cambio total", sign(u.sums[m] - v.sums[m])) : ""),
  );
  const changes = v
    ? listPanel(u, v, m, entity?.startsWith("c") ? 1 : 0, false, true)
    : "";
  const moves = topMovements(u);
  return (
    toolbar() + statusCards(u) +
    (filterOut.size
      ? card(
          "Escenario sin " +
            [...filterOut].map((i) => nice(by[i])).join(", ") +
            " " +
            btn("Restablecer", "reset", ""),
        )
      : "") +
    cards +
    '<div class="tools">' +
    toggle("metric", m, titles) +
    (!entity ? btn("Excluir empresas", "scenario", "") : "") +
    "</div>" +
    (entity ? details(u, v) : "") +
    (!home ? participation(u, g, m) : "") +
    summaryText(u, v, m) +
    '<div class="split">' +
    chart +
    (home ? rankShort() : insights) +
    "</div>" +
    (home
      ? '<div class="split equal">' +
        listPanel(u, v, m, 0, true) +
        listPanel(u, v, m, 1, true) +
        "</div>"
      : '<div class="tools">' +
        toggle("mode", g, ["Empresas", "Agentes", "Redes"]) +
        "</div>" +
        listPanel(u, v, m, g, false)) +
    (!accountTypes.has(entity) &&
    [...accountTypes].some((id) => u.groups[0][id]?.[m])
      ? card(typeInfo(u))
      : "") +
    '<div class="split equal">' +
    changes +
    moves +
    "</div>"
  );
}
function docs() {
  return (
    '<div class="grid docs">' +
    [
      ...(data.extra || []),
      ["semanal", "Resumen ejecutivo", "16–22 dic 2026 · 2 páginas"],
      ["detalle", "Análisis semanal", "16–22 dic 2026 · 5 páginas"],
      ["reservas", "Reservas", "11 dic"],
      ["produccion", "Producción", "7 dic"],
      ["cobranza", "Cobranza", "7 dic"],
      ["oficinas", "Oficinas", "7 dic"],
    ]
      .map(([id, t, s]) =>
        card(
          '<span class="mark">' +
            icon("file") +
            "</span><h2>" +
            esc(t) +
            '</h2><p class="sub">' +
            esc(s) +
            (id.startsWith("pdf") || s.includes("2026") ? "" : " 2026") +
            ' · PDF</p><div class="row"><a class="btn primary" target="_blank" rel="noopener" href="' +
            links[id] +
            '">Abrir</a><a class="btn" download="' +
            id +
            '.pdf" href="' +
            links[id] +
            '">' +
            icon("download") +
            "Descargar</a></div>",
        ),
      )
      .join("") +
    "</div>"
  );
}
function render() {
  const t = state.tab;
  head.innerHTML =
    "<div>" +
    btn(
      '<img src="q.svg" alt="Q"><span>Echegaray<small>Oficina 615</small></span>',
      "resetHome",
      0,
      "brand",
    ) +
    "<nav>" +
    nav
      .map((n, i) => btn(icon(logos[i]) + n, "go", i, t === i ? "active" : ""))
      .join("") +
    '</nav><div class="actions"><button aria-label="Cambiar tema" class="round" data-key="theme">' +
    icon(document.body.classList.contains("dark") ? "sun" : "moon") +
    '</button><button aria-label="Actualizaciones" class="round bell ' +
    (state.read ? "read" : "") +
    '" data-key="news">' +
    icon("bell") +
    '</button><span class="badge" title="Dirección de oficina">DE</span></div></div>';
  const title = entity ? nice(by[entity]) : t ? nav[t] : "Resumen ejecutivo";
  const subtitle =
    t < 3
      ? "615 · Prod. " + short(cuts(0)) + " · Cob. " + short(cuts(1))
      : t == 3
        ? "Consolidado al " + full(data.oc)
        : t == 4
          ? "Cortes disponibles · MXN"
          : "Informes de corte fijo";
  page.innerHTML =
    (historyStack.length ? btn("‹ Volver", "back", "", "back29") : "") +
    '<div class="heading between ' +
    (entity ? "profile29" : "") +
    '"><div>' +
    (entity
      ? '<small class="eyebrow">Ficha de ' +
        kind(entity).toLowerCase() +
        "</small>"
      : "") +
    "<h1>" +
    title +
    '</h1><p class="sub">' +
    subtitle +
    "</p></div>" +
    (t == 4 ? cutPicker() : "") +
    '</div><div class="stack">' +
    btn(
      "<span>Buscar empresa, agente, clave o red</span><b>⌕</b>",
      "search",
      "",
      "lookup",
    ) +
    (t < 3 ? dashboard() : t == 3 ? offices() : t == 4 ? reserves() : docs()) +
    '</div><div class="note">' +
    (t < 3
      ? "SISE · Prima neta en moneda nacional. Las cuentas sin empresa agrupada se separan en personas físicas, otras empresas y sin clasificar. Las asignaciones por clave son de referencia. Los escenarios solo afectan movimientos."
      : t === 3
        ? "El consolidado tiene importes distintos a SISE. No se estiman días sin cortes."
        : t === 4
          ? "Desde el 17 de noviembre se incluye la oficina 325 junto a la 615. Las bajas requieren confirmación."
          : "Desarrollo de Alexis Casas") +
    "</div>";
  if (t == 3) officeSearch("");
  updateDock(title);
  draw();
}
function officeSearch(s) {
  document
    .querySelectorAll("#ranks .rank")
    .forEach(
      (e, i) =>
        (e.hidden = s
          ? !norm(e.textContent).includes(norm(s))
          : !seeAll && i >= 10 && !e.classList.contains("me")),
    );
}
function go(t) {
  entity = null;
  state.tab = t;
  mode = 0;
  limit = 10;
  if (t === 1 || t === 2) metric = 2 - t;
  if (t === 0) {
    metric = 1;
    filterOut.clear();
  }
  if (t === 3) syncOffice();
  window.scrollTo(0, 0);
}
function finder(scenario = false) {
  currentQuick = null;
  quickStack = [];
  popup(
    "<h2>" +
      (scenario ? "Excluir de ambos periodos" : "Directorio") +
      '</h2><input id="find" type="search" placeholder="' +
      (scenario ? "Buscar empresa" : "Nombre o clave") +
      '"><div id="hits"></div>',
  );
  const el = $("#find");
  el.focus();
  function show() {
    if (!scenario) return searchResults(el.value);
    $("#hits").innerHTML = terms
      .filter(([i, n]) => i.startsWith("c") && n.includes(norm(el.value)))
      .sort(([a], [b]) => Number(filterOut.has(b)) - Number(filterOut.has(a)))
      .slice(0, 70)
      .map(([i]) =>
        btn(
          (filterOut.has(i) ? "✓ " : "+ ") + nice(by[i]),
          "exclude",
          i,
          "item pick",
        ),
      )
      .join("");
  }
  el.oninput = show;
  show();
}
document.addEventListener("click", (ev) => {
  const target = ev.target.closest("[data-key]");
  if (!target) return;
  const { key: k, value: v } = target.dataset;
  const n = +v;
  if (k === "resetHome") return resetHome();
  if (k === "up") return window.scrollTo(0, 0);
  if (k === "unlock") return unlock($("#secret").value);
  if (k === "close") {
    modal.close();
    return;
  }
  if (["operation", "open", "datePreview", "monthPreview"].includes(k))
    return quick(k, v);
  if (k === "quickBack") {
    const prev = quickStack.pop();
    return quick(...prev, false);
  }
  if (k === "back") {
    if (history.state?.qdepth === historyStack.length) history.back();
    else restore();
    return;
  }
  if (k === "moreMoves") moveLimit += 15;
  if (k === "seeGroup") {
    remember();
    go(2 - metric);
    mode = n;
  }
  if (k === "visitDay" || k === "visitMonth") {
    remember();
    if (!entity) go(2 - metric);
    if (k === "visitMonth") choosePeriod(2, v.slice(0, 4), v.slice(-2));
    else {
      setPeriod(0, v);
      syncOffice();
      cmp = 0;
    }
    moveLimit = 10;
  }
  if (k === "visit") {
    const scope = quickStack.findLast(
      (x) => x[0] === "datePreview" || x[0] === "monthPreview",
    );
    remember();
    if (scope) {
      if (scope[0] === "datePreview") {
        setPeriod(0, scope[1]);
        cmp = 0;
        syncOffice();
      } else choosePeriod(2, scope[1].slice(0, 4), scope[1].slice(-2));
    }
    entity = v;
    mode = v[0] == "c" ? 1 : 0;
    limit = moveLimit = 10;
    state.tab = 2 - metric;
  }
  if (k === "dates") return picker();
  if (k === "search" || k === "scenario") return finder(k === "scenario");
  if (k === "logout") {
    location.reload();
    return;
  }
  if (k === "news") {
    state.read = true;
    $(".bell").classList.add("read");
    return popup(
      "<h2>Últimos cortes</h2>" +
        row("Producción", full(cuts(0)))+row("Cobranza",full(cuts(1)))+
        row("Oficinas", full(data.oc)) +
        row("Reservas", full(data.res.at(-1)[0])) +
        row("Siniestralidad", full(data.sc)) +
        "<p>Los informes y el ranking usan cortes fijos. El consolidado y los movimientos SISE tienen diferencias pendientes de conciliación.</p>" +
        btn("Informes", "go", 5) +
        " " +
        btn("Cerrar sesión", "logout", ""),
    );
  }
  if (k === "theme") {
    document.body.classList.toggle("dark");
    try {
      localStorage.qtheme = document.body.className;
    } catch {}
  }
  if (k === "apply" && !applyDates()) return;
  if (k === "period") {
    if (n === 4 || n === 0) {
      const old = period;
      period = n;
      picker();
      modal.dataset.period = n;
      period = old;
      return;
    }
    choosePeriod(n);
  }
  if (k === "metric") {
    if (metric !== n) remember();
    metric = n;
    if (state.tab === 1 || state.tab === 2) state.tab = 2 - n;
  }
  if (k === "mode") {
    mode = n;
    limit = 10;
    requestAnimationFrame(() =>
      document
        .querySelector(".share29")
        ?.closest("section")
        ?.scrollIntoView({ block: "start" }),
    );
  }
  if (k === "region") region = n;
  if (k === "more") limit += 40;
  if (k === "expand") seeAll = !seeAll;
  if (k === "go") {
    remember();
    if (entity && target.classList.contains("kpi") && n < 3) {
      metric = 2 - n;
      state.tab = n;
    } else go(n);
  }
  if (k === "exclude") {
    filterOut.has(v) ? filterOut.delete(v) : filterOut.add(v);
    $("#find").oninput();
  }
  if (k === "reset") filterOut.clear();
  render();
});
document.addEventListener("change", (e) => {
  let { select: k } = e.target.dataset,
    v = e.target.value,
    n = +v;
  if (!k) return;
  if (k === "tipo") {
    $("#custom").hidden = n !== 2;
    return;
  }
  if (k === "comparar") {
    if (n === 2) {
      picker();
      modal.querySelector("select").value = 2;
      $("#custom").hidden = false;
      render();
      return;
    }
    cmp = n;
  }
  if (k === "cut") state.cut = n;
  if (k === "cutMonth")
    state.cut = data.res.map((a) => a[0].slice(0, 7)).lastIndexOf(v);
  if (k === "mes") choosePeriod(2, state.to.slice(0, 4), n);
  if (k === "año") choosePeriod(period, n);
  if (k === "periodoOficina"){source=n;if(n===0&&data.prev.slice(0,4)!==data.oc.slice(0,4))source=1;}
  if (k === "oy"){oy=n;om=Math.min(om,+officeCut(oy).slice(5,7));}
  if (k === "om") om = n;
  render();
});
document.addEventListener("input", (e) => {
  if (e.target.id === "officeSearch") officeSearch(e.target.value);
});
window.onresize = () => {
  draw();
  if (data && document.querySelector(".heading"))
    updateDock(document.querySelector("h1").innerHTML);
};
function bytes(s) {
  const raw = atob(s),
    a = new Uint8Array(raw.length);
  for (let i = 0; i < a.length; i++) a[i] = raw.charCodeAt(i);
  return a;
}
async function unlock(secret) {
  if ($("#secret").disabled) return;
  $("#secret").disabled = true;
  $("#secret").value = "";
  $("#hint").textContent = "Abriendo el corte…";
  const closeSplash = startSplash();
  await new Promise((r) =>
    requestAnimationFrame(() => requestAnimationFrame(r)),
  );
  try {
    const buf = bytes(window.corte);
    const material = await crypto.subtle.importKey(
      "raw",
      new TextEncoder().encode(secret.trim()),
      "PBKDF2",
      false,
      ["deriveKey"],
    );
    secret = "";
    const key = await crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: buf.slice(0, 16),
        iterations: 750000,
        hash: "SHA-256",
      },
      material,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"],
    );
    const plain = await crypto.subtle.decrypt(
      { name: "AES-GCM", iv: buf.slice(16, 28) },
      key,
      buf.slice(28),
    );
    const stream = new Blob([plain])
      .stream()
      .pipeThrough(new DecompressionStream("gzip"));
    data = await new Response(stream).json();
  } catch (e) {
    closeSplash(false);
    $("#hint").textContent = !window.DecompressionStream
      ? "Actualiza el navegador para abrir este archivo."
      : !crypto.subtle
        ? "Usa una conexión HTTPS."
        : "Revisa la contraseña o la versión del archivo de datos.";
    $("#secret").disabled = false;
    $("#secret").focus();
    return;
  }
  last = data.last;
  initCoverage();
  state.cut = data.res.length - 1;
  setPeriod(1, last);
  syncOffice();
  try {
    register();
  } catch (e) {
    closeSplash(false);
    $("#hint").textContent =
      "No fue posible conciliar este corte. Verifica datos.js.";
    data = null;
    $("#secret").disabled = false;
    return;
  }
  for (let [id, s] of Object.entries(data.reports))
    links[id] = URL.createObjectURL(
      new Blob([bytes(s)], { type: "application/pdf" }),
    );
  render();
  await closeSplash();
}
try {
  sessionStorage.removeItem("qaccess");
  history.replaceState({ qdepth: 0 }, "", location.pathname + location.search);
} catch {}
try {
  if (localStorage.qtheme === "dark") document.body.classList.add("dark");
} catch {}
page.innerHTML =
  '<div class="login panel"><img src="q.svg" width="58" alt="Q"><h1>Q Echegaray</h1><p class="sub">Dirección · Oficina 615</p><p id="hint">Ingresa la contraseña de la oficina.</p><input id="secret" type="password" autocomplete="off" autocapitalize="none" placeholder="Contraseña">' +
  btn("Entrar", "unlock", "", "btn primary") +
  "</div>";
$("#secret").onkeydown = (e) => {
  if (e.key === "Enter") unlock(e.target.value);
};
