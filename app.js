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
const last = "2026-12-07";
const monthEnd = (y, m) =>
  y == 2026 && m == 12 ? last : iso(new Date(Date.UTC(y, m, 0)));
const bounds = () => [
  state.year + "-" + pad(state.month) + "-01",
  monthEnd(state.year, state.month),
];
const periodName = () =>
  state.year === 2026 && state.month === 12
    ? "1–7 dic 2026"
    : months[state.month - 1] + " " + state.year;
const periodSelect = () =>
  select(
    "month",
    state.month,
    months
      .map((m, i) => [i + 1, i === 11 ? "1–7 dic 2026" : m + " 2026"])
      .reverse(),
  );
function ranking(
  metric = 0,
  region = 0,
  year = state.year,
  month = state.month,
  span = 0,
) {
  const list = [];
  for (const [name, series] of Object.entries(data.offices)) {
    if (region === 0 && !series[0]) continue;
    const a = series[1 + metric * 2 + (year - 2025)];
    list.push([name, span ? total(a.slice(0, month)) : a[month - 1]]);
  }
  return list.sort((a, b) => b[1] - a[1]);
}
const value = (metric, year, month) =>
  data.offices[office][1 + metric * 2 + year - 2025][month - 1];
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
  const w = el.clientWidth,
    h = el.clientHeight,
    l = 52,
    b = h - 29,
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
  let count = Math.min(
    labels.length,
    Math.max(3, Math.floor((r - l) / 61) + 1),
  );
  for (let j = 0; j < count; j++) {
    let i = Math.round((j * (labels.length - 1)) / (count - 1 || 1));
    svg += text(
      x(i),
      h - 6,
      labels[i],
      i === labels.length - 1 && w < 500 ? "end" : "middle",
    );
  }
  series.forEach((a, k) => {
    let d = a.map((v, i) => (i ? "L" : "M") + x(i) + " " + y(v)).join(" ");
    if (!k)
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
          (v, i) =>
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
      series.map((a, k) => legend[k] + " · " + money(a[i], 2)).join("<br>");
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
          (a, k) =>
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
  el.onpointerleave = () => {
    tip.hidden = true;
    guide.innerHTML = "";
  };
}
function sumDays(a, b) {
  return dates
    .filter((d) => d >= a && d <= b)
    .reduce((s, d) => s + data.days[d][0], 0);
}
function byGroup(a, b, type) {
  let totals = new Map();
  for (let d of dates)
    if (d >= a && d <= b)
      for (let [n, v] of Object.entries(data.days[d][type + 1]))
        totals.set(n, (totals.get(n) || 0) + v);
  return [...totals].sort((a, b) => b[1] - a[1]);
}
function groupName(n, type) {
  return type ? data.agents[n] + "<small>Clave " + n + "</small>" : n;
}
function breakdown(a, b, mini = false, comp = null) {
  let type = state.group,
    items = byGroup(a, b, type),
    sum = sumDays(a, b);
  let ref = new Map(comp ? byGroup(...comp, type) : []);
  if (comp) {
    const current = new Set(items.map((x) => x[0]));
    for (const n of ref.keys()) if (!current.has(n)) items.push([n, 0]);
  }
  state.drill = { a, b, comp, type, items, ref, sum };
  let title = headLine(
    "Composición de cobranza",
    toggle("group", type, ["Empresas", "Agentes"]),
  );
  return card(
    title +
      table(
        [
          type ? "Agente" : "Empresa",
          "Cobranza",
          ...(comp ? ["Cambio"] : []),
          "Participación",
        ],
        items.slice(0, mini ? 5 : items.length).map(([n, v], index) => {
          const change = v - (ref.get(n) || 0);
          return tr([
            btn(groupName(n, type), "detail", index, "detail"),
            money(v, 2),
            ...(comp
              ? [
                  '<span class="' +
                    (change < 0 ? "minus" : "positive") +
                    '">' +
                    money(change) +
                    "</span>",
                ]
              : []),
            '<div class="share"><div class="bar"><i style="width:' +
              Math.max(0, (100 * v) / sum) +
              '%"></i></div>' +
              (sum ? pct(v / sum) : "—") +
              "</div>",
          ]);
        }),
      ) +
      (mini
        ? '<div class="foot">' +
          btn("Consultar cobranza", "go", 1, "link") +
          "</div>"
        : ""),
  );
}
function rankCard() {
  const ranks = ranking(state.metric),
    i = ranks.findIndex((a) => a[0] === office);
  let shown = ranks.slice(0, 5);
  if (i >= 5) shown = [...ranks.slice(0, 4), ranks[i]];
  return card(
    headLine("Ranking metropolitano", btn("Ver todas", "go", 3, "link")) +
      '<div class="between wrap" style="margin-top:13px">' +
      toggle("metric", state.metric, ["Cobranza", "Producción"]) +
      '<small>28 oficinas</small></div><div class="ranklist">' +
      shown
        .map(
          ([n, v], j) =>
            '<div class="rank ' +
            (n === office ? "me" : "") +
            '"><span>' +
            (n === office ? i + 1 : j + 1) +
            "</span><div>" +
            pretty(n) +
            '<div class="bar"><i style="width:' +
            (100 * v) / ranks[0][1] +
            '%"></i></div></div><strong>' +
            money(v) +
            "</strong></div>",
        )
        .join("") +
      '</div><div class="foot">' +
      (i
        ? "A <b>" +
          money(ranks[i - 1][1] - ranks[i][1]) +
          "</b> del puesto " +
          i +
          " · " +
          pretty(ranks[i - 1][0])
        : "Echegaray lidera la zona metropolitana.") +
      "</div>",
  );
}
function dailyGraph(
  a,
  b,
  c,
  d,
  controls = "",
  title = "Evolución de cobranza",
) {
  if (
    !controls &&
    Date.parse(b) - Date.parse(a) > 86400000 * 55 &&
    a.slice(5) === c.slice(5) &&
    b.slice(5) === d.slice(5)
  ) {
    const list = [];
    let f = a;
    while (f <= b) {
      const next = iso(new Date(Date.UTC(+f.slice(0, 4), +f.slice(5, 7), 1)));
      const stop = next > b ? b : add(next, -1);
      list.push([
        mon(f),
        sumDays(f, stop),
        sumDays(c.slice(0, 4) + f.slice(4), d.slice(0, 4) + stop.slice(4)),
      ]);
      f = next;
    }
    if (a.slice(0, 4) === b.slice(0, 4) && c.slice(0, 4) === d.slice(0, 4)) {
      return graphPanel(
        "Cobranza por mes",
        list.map((x) => x[0]),
        [list.map((x) => x[1]), list.map((x) => x[2])],
        [a.slice(0, 4), c.slice(0, 4)],
      );
    }
  }
  const days = (start, end) => dates.filter((x) => x >= start && x <= end);
  let current = days(a, b),
    prev = days(c, d);
  let series = [current, prev].map((arr) => arr.map((v) => data.days[v][0]));
  const labels = (current.length >= prev.length ? current : prev).map(short);
  if (current.length !== prev.length)
    return graphPanel(
      title,
      current.map(short),
      [series[0]],
      ["Prima neta diaria"],
      controls,
      "Periodos de distinta duración · gráfica del periodo principal",
    );
  return graphPanel(
    title,
    labels,
    series,
    [
      a.slice(0, 4) === c.slice(0, 4)
        ? short(a) + " – " + short(b)
        : a.slice(0, 4),
      a.slice(0, 4) === c.slice(0, 4)
        ? short(c) + " – " + short(d)
        : c.slice(0, 4),
    ],
    controls,
  );
}
function home() {
  const [a, b] = bounds(),
    m = state.month;
  const now = sumDays(a, b),
    before = sumDays(sameDay(a), sameDay(b));
  const prod = value(1, 2026, m),
    res = data.res.at(-1);
  const prodMeta =
    m === 12
      ? '<span class="chip">' +
        (ranking(1).findIndex(([n]) => n === office) + 1) +
        ".º</span><small>Metropolitana</small>"
      : chip(prod, value(1, 2025, m)) + "<small>vs. 2025</small>";
  const cards =
    metricCard(
      "Cobranza",
      money(now),
      chip(now, before) + "<small>vs. 2025</small>",
      dates
        .filter((d) => d <= b)
        .slice(-12)
        .map((d) => data.days[d][0]),
      1,
      true,
      short(b),
    ) +
    metricCard(
      "Producción",
      money(prod),
      prodMeta,
      data.offices[office][4].slice(0, m),
      2,
      false,
      short(b),
    ) +
    metricCard(
      "Reservas",
      money(res[3] * 100),
      chip(res[3], data.res.at(-2)[3], true) +
        "<small>vs. corte anterior</small>",
      data.res.map((r) => r[3]),
      4,
      false,
      "11 dic",
    );
  const controls = toggle("range", state.range, ["7 d", "30 d", "6 m"]);
  let start = add(b, state.range === 0 ? -6 : -29);
  let evolution =
    state.range < 2
      ? dailyGraph(start, b, sameDay(start), sameDay(b), controls)
      : monthlyCash(b, controls);
  return (
    '<div class="grid">' +
    cards +
    '</div><div class="split">' +
    evolution +
    rankCard() +
    '</div><div class="split">' +
    breakdown(a, b, true) +
    recent(b) +
    "</div>"
  );
}
function monthlyCash(b, controls) {
  let monthsToShow = Array.from({ length: 6 }, (_, i) =>
    iso(new Date(Date.UTC(+b.slice(0, 4), +b.slice(5, 7) - 6 + i, 1))),
  );
  const totals = (idx) =>
    monthsToShow.map((f, j) => {
      let a = idx ? sameDay(f) : f;
      return sumDays(
        a,
        j === 5
          ? idx
            ? sameDay(b)
            : b
          : monthEnd(+a.slice(0, 4), +a.slice(5, 7)),
      );
    });
  return graphPanel(
    "Evolución de cobranza",
    monthsToShow.map(mon),
    [totals(0), totals(1)],
    ["Periodo seleccionado", "Un año antes"],
    controls,
  );
}
function recent(b) {
  return card(
    headLine(
      "Movimientos del día",
      btn("Ver detalle", "day", b, "link"),
      full(b),
    ) +
      (data.moves[b] || [])
        .slice(0, 4)
        .map(([v, c]) => row(data.agents[c], money(v, 2), "Clave " + c))
        .join("") +
      (data.moves[b]
        ? ""
        : '<p class="sub">Sin movimientos en esta fecha.</p>'),
  );
}
function dateInput(id, label, date) {
  return (
    "<label>" +
    label +
    '<input type="date" name="' +
    id +
    '" min="2025-01-01" max="' +
    last +
    '" value="' +
    date +
    '" required></label>'
  );
}
function setDay(day, rule, other) {
  if (!data.days[day]) return;
  if (rule === "anual" && !data.days[sameDay(day)]) rule = "none";
  if (rule === "prev" && !data.days[add(day, -1)]) rule = "none";
  if (rule === "manual" && !data.days[other]) return;
  Object.assign(state, {
    daily: true,
    from: day,
    to: day,
    compare: rule,
    other,
    endOther: other,
  });
}
function dayPicker() {
  const day = state.from;
  const options = [];
  if (data.days[sameDay(day)])
    options.push(["anual", "Mismo día del año anterior"]);
  if (data.days[add(day, -1)]) options.push(["prev", "Día anterior"]);
  options.push(["manual", "Otra fecha"], ["none", "Sin comparación"]);
  return card(
    '<div class="filters single">' +
      dateInput("oneDate", "Día de cobranza", day) +
      "<label>Comparar con" +
      select("oneCompare", state.compare, options) +
      "</label>" +
      (state.compare === "manual"
        ? dateInput("otherDate", "Otro día", state.other)
        : "") +
      '<small id="dayError" role="alert"></small></div>',
  );
}
function dateForm() {
  modal.innerHTML =
    headLine("Periodo de cobranza", btn(icon("close"), "close", 0, "round")) +
    '<form class="filters">' +
    dateInput("from", "Desde", state.from) +
    dateInput("to", "Hasta", state.to) +
    '<label style="flex-basis:100%">Comparar con' +
    select("compare", state.compare, [
      ["anual", "Mismas fechas del año anterior"],
      ["prev", "Periodo anterior"],
      ["manual", "Elegir otras fechas"],
      ["none", "Sin comparación"],
    ]) +
    '</label><div id="manual" class="filters" style="width:100%">' +
    dateInput("other", "Comparar desde", state.other) +
    dateInput("endOther", "Comparar hasta", state.endOther) +
    '</div><div class="error"></div><button class="btn primary">Aplicar periodo</button></form>';
  const form = modal.querySelector("form"),
    s = form.querySelector("select");
  const sync = () =>
    (form.querySelector("#manual").style.display =
      s.value === "manual" ? "flex" : "none");
  sync();
  s.onchange = sync;
  form.onsubmit = (e) => {
    e.preventDefault();
    let trial = { ...Object.fromEntries(new FormData(form)), compare: s.value };
    let comparison = compare(trial);
    if (
      trial.from > trial.to ||
      (comparison &&
        (comparison[0] > comparison[1] ||
          comparison[0] < dates[0] ||
          comparison[1] > last))
    ) {
      form.querySelector(".error").textContent =
        "Revisa las fechas. Hay datos del 1 ene 2025 al 7 dic 2026. Puedes elegir otro periodo o quitar la comparación.";
      return;
    }
    if (
      trial.from === trial.to &&
      (trial.compare !== "manual" || trial.other === trial.endOther)
    ) {
      setDay(trial.from, trial.compare, trial.other);
    } else Object.assign(state, trial, { daily: false });
    modal.close();
    render();
  };
  modal.showModal();
}
function compare(s) {
  if (s.compare === "none") return null;
  if (s.compare === "anual") return [sameDay(s.from), sameDay(s.to)];
  if (s.compare === "manual") return [s.other, s.endOther];
  return [
    add(s.from, (Date.parse(s.from) - Date.parse(s.to)) / 86400000 - 1),
    add(s.from, -1),
  ];
}
const interval = (a, b) => (a === b ? full(a) : full(a) + " – " + full(b));
function cash() {
  const a = state.from,
    b = state.to,
    c = compare(state);
  const now = sumDays(a, b),
    before = c ? sumDays(...c) : null;
  const trendSeries = dates
    .filter((d) => d >= a && d <= b)
    .map((d) => data.days[d][0]);
  let choices = ["Día", "Semana", "Mes", "6 meses", "Año"]
    .map((s, i) =>
      btn(s, "preset", i, state.daily && i === 0 ? "btn primary" : "btn"),
    )
    .join("");
  let cards = metricCard(
    "Prima neta",
    money(now, 2),
    "<small>" + interval(a, b) + "</small>",
    null,
    1,
    true,
  );
  if (c)
    cards +=
      metricCard(
        "Comparación",
        money(before, 2),
        "<small>" + interval(...c) + "</small>",
        null,
        1,
      ) +
      metricCard(
        "Diferencia",
        money(now - before, 2),
        chip(now, before),
        null,
        1,
      );
  const allMoves = dates
    .filter((d) => d >= a && d <= b)
    .flatMap((d) => (data.moves[d] || []).map(([v, k]) => [v, k, d]))
    .sort((x, y) => Math.abs(y[0]) - Math.abs(x[0]))
    .slice(0, 10);
  const top = card(
    headLine(
      "Principales movimientos",
      "",
      "Por importe absoluto · prima neta",
    ) +
      table(
        ["Agente", "Fecha", "Movimiento"],
        allMoves.map(([v, k, f]) =>
          tr([groupName(k, 1), full(f), money(v, 2)]),
        ),
      ),
  );
  let chart =
    a === b
      ? ""
      : c
        ? dailyGraph(a, b, ...c)
        : graphPanel(
            "Cobranza diaria",
            dates.filter((d) => d >= a && d <= b).map(short),
            [trendSeries],
            ["Prima neta"],
          );
  return (
    '<div class="row wrap">' +
    choices +
    btn(
      icon("date") + "Fechas y comparativa",
      "pick",
      0,
      state.daily ? "btn" : "btn primary",
    ) +
    "</div>" +
    (state.daily ? dayPicker() : "") +
    '<div class="' +
    (c ? "grid" : "") +
    '">' +
    cards +
    "</div>" +
    chart +
    '<div class="split">' +
    breakdown(a, b, false, c) +
    top +
    "</div>"
  );
}
function officePage(prod) {
  let m = state.month,
    metric = prod ? 1 : state.metric,
    region = state.area;
  const ranks = ranking(metric, region, 2026, m, state.span),
    pos = ranks.findIndex((r) => r[0] === office);
  let sum = total(ranks.map((a) => a[1])),
    v = ranks[pos][1];
  const prev = new Map(ranking(metric, region, 2025, m, state.span));
  let cards =
    metricCard(
      nav[metric + 1],
      money(v),
      "<small>" +
        (state.span ? "Enero a " + mon(bounds()[1]) : periodName()) +
        "</small>",
      null,
      prod ? 2 : 3,
      true,
    ) +
    metricCard(
      "Posición",
      pos + 1 + " de " + ranks.length,
      "<small>" + (region ? "Nacional" : "Metropolitana") + "</small>",
      null,
      3,
    ) +
    metricCard(
      "Participación",
      pct(v / sum),
      "<small>Sobre " + money(sum) + "</small>",
      null,
      3,
    );
  let plot = "";
  if (prod) {
    const series = [4, 3].map((k) => data.offices[office][k].slice(0, m));
    if (m === 12) series[1].pop();
    plot = graphPanel(
      "Producción mensual",
      months.slice(0, m).map((s) => s.slice(0, 3)),
      series,
      ["2026", "2025"],
      "",
      m === 12
        ? "Diciembre de 2026 al día 7. Comparación anual hasta noviembre."
        : "",
    );
  }
  const rows = ranks.map(([n, v], i) =>
    tr(
      [
        i + 1 + ". " + pretty(n),
        money(v, 2),
        m === 12 ? pct(v / sum) : money(prev.get(n), 2),
        m === 12 ? "" : chip(v, prev.get(n)),
      ],
      n === office ? "me" : "",
    ),
  );
  return (
    '<div class="row wrap">' +
    (prod ? "" : toggle("metric", metric, ["Cobranza", "Producción"])) +
    toggle("area", region, ["Metropolitana", "Nacional"]) +
    toggle("span", state.span, ["Mes", "Acumulado"]) +
    '</div><div class="grid">' +
    cards +
    "</div>" +
    plot +
    card(
      headLine(
        "Ranking de " + nav[metric + 1].toLowerCase(),
        '<input id="search" type="search" placeholder="Buscar oficina" aria-label="Buscar oficina">',
        "Consolidado por oficina · " + periodName(),
      ) +
        table(
          [
            "Oficina",
            "2026",
            m === 12 ? "Participación" : "2025",
            m === 12 ? "" : "Variación",
          ],
          rows,
        ),
    )
  );
}
// Agrupar por año y mes evita que dos diciembres compartan días.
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
      headLine("Cambio por cobertura", "", short(p[0]) + " – " + full(r[0])) +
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
const pdfs = [
  [
    "Cobranza",
    "Detalle del 1 al 7 de diciembre y comparación interanual",
    "cobranza",
  ],
  ["Producción", "Evolución mensual y posición metropolitana", "produccion"],
  [
    "Oficinas metropolitanas",
    "Las 28 oficinas por producción y cobranza",
    "oficinas",
  ],
  ["Reservas", "Movimientos y saldo al 11 de diciembre", "reservas"],
];
function docs() {
  return (
    '<div class="grid docs">' +
    pdfs
      .map(([title, desc, file], i) =>
        card(
          '<div class="between"><span class="mark">' +
            icon("file") +
            "</span><small>PDF · " +
            (i === 3 ? 11 : 7) +
            " dic 2026</small></div><h2>" +
            title +
            '</h2><p class="sub">' +
            desc +
            '</p><div class="row"><a class="btn primary" target="_blank" rel="noopener" href="' +
            reportLinks[file] +
            '">Ver informe</a><a class="btn" download="' +
            file +
            '.pdf" href="' +
            reportLinks[file] +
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
      "go",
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
  let subtitle = [
    "Oficina 615 · Importes en MXN",
    "Prima neta de SISE · Oficina 615",
    "Emisión consolidada · Oficina 615",
    "Comparativa de oficinas · MXN",
    "Oficinas 615 y 325 · MXN",
    "Reportes ejecutivos en PDF",
  ][t];
  if (t === 4)
    subtitle = 
      (data.res[state.cut][0] < "2026-11-17"
        ? "Oficina 615"
        : data.res[state.cut][0] === "2026-11-17" ? "Se incorpora la oficina 325 a la 615 en este corte" : "Oficinas 615 y 325") + " · MXN";
  const action =
    t === 0 || t === 2 || t === 3 ? periodSelect() : t === 4 ? cutPicker() : "";
  page.innerHTML =
    '<div class="heading between ' +
    (t ? "" : "home") +
    '"><div><h1>' +
    (t ? nav[t] : "Resumen ejecutivo") +
    '</h1><p class="sub">' +
    subtitle +
    "</p></div>" +
    action +
    '</div><div class="stack">' +
    [
      home,
      cash,
      () => officePage(true),
      () => officePage(false),
      reserves,
      docs,
    ][t]() +
    '</div><div class="note">' +
    [
      "Cobranza · prima neta SISE &nbsp; / &nbsp; Producción y ranking · consolidado de oficinas &nbsp; / &nbsp; Reservas · 11 dic 2026",
      "Detalle del 1 ene 2025 al 7 dic 2026 · SISE · MXN",
      "Consolidado mensual por oficina · MXN",
      "Consolidado mensual por oficina · MXN",
      "Desde el 17 de noviembre se incluye la oficina 325. Las bajas observadas requieren confirmación administrativa.",
      "Echegaray · Dirección",
    ][t] +
    "</div>";
  if (t === 1) page.querySelector("table").classList.add("cols");
  const search = document.querySelector("#search");
  if (search)
    search.oninput = () =>
      document
        .querySelectorAll("tbody tr")
        .forEach(
          (r) =>
            (r.hidden = !r.cells[0].textContent
              .toLowerCase()
              .includes(search.value.toLowerCase())),
        );
  draw();
}
function doAction(k, v) {
  if (k === "detail") {
    const { a, b, comp, type, items, ref, sum } = state.drill;
    const [name, amount] = items[v];
    const amounts = dates
      .filter((d) => d >= a && d <= b && data.days[d][type + 1][name])
      .map((d) => [d, data.days[d][type + 1][name]]);
    amounts.sort((x, y) => Math.abs(y[1]) - Math.abs(x[1]));
    const before = ref.get(name) || 0;
    modal.innerHTML =
      headLine(groupName(name, type), btn(icon("close"), "close", 0, "round")) +
      row("Cobranza", money(amount, 2), interval(a, b)) +
      (comp
        ? row("Comparación", money(before, 2), interval(...comp)) +
          row("Variación", money(amount - before, 2))
        : "") +
      row("Participación", sum ? pct(amount / sum) : "—") +
      (amounts.length
        ? table(
            ["Mayores movimientos diarios", "Monto"],
            amounts.slice(0, 10).map(([d, x]) => tr([full(d), money(x, 2)])),
          )
        : "");
    modal.showModal();
    return;
  }
  if (k === "close") return modal.close();
  if (k === "theme") {
    const theme = document.body.classList.toggle("dark") ? "dark" : "light";
    try {
      localStorage.qTheme = theme;
    } catch {}
  } else if (k === "news") {
    state.read = true;
    head.querySelector(".bell").classList.add("read");
    modal.innerHTML =
      headLine("Actualizaciones", btn(icon("close"), "close", 0, "round")) +
      row("Reservas", "11 dic", "Cierre actualizado · oficinas 615 y 325") +
      row("Producción y cobranza", "7 dic", "Corte comercial de diciembre") +
      row("Informes", "4 PDF", "Disponibles para descargar") +
      '<p class="foot">Del 1 al 7 de diciembre, la prima neta SISE suma ' +
      money(sumDays("2026-12-01", last), 2) +
      " y el consolidado por oficina registra " +
      money(value(0, 2026, 12), 2) +
      ". El ranking utiliza el consolidado.</p>";
    return modal.showModal();
  } else if (k === "pick") return dateForm();
  else if (k === "go" || k === "day") {
    if (k === "day")
      Object.assign(state, {
        tab: 1,
        from: v,
        to: v,
        daily: true,
        compare: "anual",
      });
    else {
      if (state.tab === 0 && v === 1) {
        [state.from, state.to] = bounds();
        state.compare = "anual";
        state.daily = false;
      }
      const previousTab = state.tab;
      state.tab = v;
      if (v === 3) {
        state.area = 0;
        state.span = 0;
      }
      if (v === 4 && previousTab === 0) state.cut = data.res.length - 1;
    }
    window.scrollTo(0, 0);
  } else if (k === "preset") {
    if (v === 0) {
      const selected = state.to;
      setDay(
        selected,
        "anual",
        add(selected, -1) < dates[0] ? dates[0] : add(selected, -1),
      );
      render();
      return;
    }
    state.daily = false;
    const d = last;
    state.to = d;
    state.from = [
      d,
      add(d, -6),
      d.slice(0, 8) + "01",
      iso(new Date(Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 6, 1))),
      d.slice(0, 4) + "-01-01",
    ][v];
    if (v === 3 && add(d, 1).slice(-2) !== "01") {
      state.to = add(d.slice(0, 8) + "01", -1);
      state.from = iso(
        new Date(Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 7, 1)),
      );
      if (state.to < dates[0]) state.to = d;
    }
    if (state.from < dates[0]) state.from = dates[0];
    state.compare = state.from < "2026-01-01" ? "none" : "anual";
  } else state[k] = v;
  render();
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-key]");
  if (b)
    doAction(
      b.dataset.key,
      b.dataset.key === "day" ? b.dataset.value : +b.dataset.value,
    );
});
page.onchange = (e) => {
  const target = e.target;
  const k = target.dataset.select;
  if (k === "cutMonth") {
    state.cut = data.res.findLastIndex(([date]) =>
      date.startsWith(target.value),
    );
    render();
  } else if (
    k === "oneCompare" ||
    ["oneDate", "otherDate"].includes(target.name)
  ) {
    const day = page.querySelector("[name=oneDate]").value;
    const other = page.querySelector("[name=otherDate]")?.value || state.other;
    const rule = page.querySelector("[data-select=oneCompare]").value;
    if (!data.days[day] || (rule === "manual" && !data.days[other])) {
      page.querySelector("#dayError").textContent =
        "Elige un día del 1 ene 2025 al 7 dic 2026.";
      return;
    }
    setDay(day, rule, other);
    render();
  } else if (k) doAction(k, +target.value);
};
window.onresize = draw;
try {
  document.body.classList.toggle("dark", localStorage.qTheme === "dark");
} catch {}

// Solo se leen datos en memoria. Ningún importe se guarda en el navegador.
const reportLinks = {};
const fileInput = document.getElementById("file");
function start(payload) {
  if (
    payload.version !== 1 ||
    !payload.days?.[last] ||
    !payload.offices?.[office] ||
    !payload.res?.length
  )
    throw Error("Formato incompatible");
  if (/[<>]/.test(JSON.stringify(payload)))
    throw Error("Contenido no admitido");
  for (const [, , name] of pdfs) {
    const raw = atob(payload.reports[name]);
    if (!raw.startsWith("%PDF-")) throw Error("Informe inválido");
    const bytes = Uint8Array.from(raw, (c) => c.charCodeAt(0));
    reportLinks[name] = URL.createObjectURL(
      new Blob([bytes], { type: "application/pdf" }),
    );
  }
  data = payload;
  dates = Object.keys(data.days).sort();
  state.cut = data.res.length - 1;
  render();
}
function landing(error = "") {
  head.innerHTML =
    '<div><div class="brand"><img src="q.svg" alt="Q"><span>Echegaray<small>Oficina 615</small></span></div></div>';
  page.innerHTML = card(
    '<div class="mark">' +
      icon("file") +
      '</div><h1>Abrir informe de dirección</h1><p class="sub">Selecciona el corte en formato JSON desde este dispositivo. Las cifras y los PDF se leen en esta pestaña.</p><button class="btn primary" id="choose">' +
      icon("file") +
      'Elegir archivo de corte</button><p role="alert" class="minus">' +
      error +
      "</p>",
    "entry",
  );
  document.getElementById("choose").onclick = () => fileInput.click();
}
fileInput.onchange = async () => {
  const file = fileInput.files[0];
  if (!file) return;
  try {
    start(JSON.parse(await file.text()));
  } catch {
    landing("No se pudo leer el corte. Elige el JSON de Q Echegaray.");
  } finally {
    fileInput.value = "";
  }
};
const snapshot = JSON.parse(document.getElementById("snapshot").textContent);
if (snapshot) start(snapshot);
else landing();
