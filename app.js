const $ = (id) => document.getElementById(id),
  main = $("main"),
  subjects = ["All labs", "Physical", "Inorganic", "Organic"],
  pages = ["Library", "Practicals", "Saved", "Notebook"],
  routes = ["home", "practicals", "saved", "notebook"];
const fmt = (n) => (typeof n === "number" ? String(+n.toPrecision(6)) : n);
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const number = (n) => String(n).padStart(2, "0");
const key = "ayman-chem-v1";
let state = {
    stars: [],
    done: [],
    notes: {},
    rows: {},
    values: {},
    dark: false,
  },
  filter = 0,
  query = "",
  page = 0,
  lab,
  v,
  axis,
  question,
  run;
try {
  Object.assign(state, JSON.parse(localStorage.getItem(key) || "{}"));
} catch {}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    $("warning").textContent =
      "Browser storage unavailable. Export readings before leaving.";
  }
}
function toggle(arr, id) {
  if (arr.includes(id)) arr.splice(arr.indexOf(id), 1);
  else arr.push(id);
  save();
}
function theme() {
  document.documentElement.classList.toggle("dark", state.dark);
  $("theme").innerHTML = icon(state.dark ? "sun" : "moon");
}
$("logo").innerHTML = icon("flask");
$("theme").onclick = () => {
  state.dark = !state.dark;
  theme();
  save();
};
theme();
function star(l) {
  let on = state.stars.includes(l.id);
  return `<button class="bookmark ${on ? "on" : ""}" aria-label="Save ${l.title}" aria-pressed="${on}" onclick="bookmark(${l.id},this)">${icon("book")}</button>`;
}
function bookmark(id, btn) {
  toggle(state.stars, id);
  if (page === 2 && !lab) list();
  else btn.outerHTML = star(labs[id - 1]);
}
function route() {
  stop();
  let hash = location.hash.slice(1);
  lab = labs.find((l) => "lab-" + l.id === hash);
  let p = routes.indexOf(hash || "home");
  if (p >= 0 && page !== p) {
    page = p;
    filter = 0;
    query = "";
  }
  $("nav").innerHTML = pages
    .map(
      (t, i) =>
        `<a href="#${routes[i]}" class="${page === i ? "active" : ""}">${icon(["grid", "flask", "book", "notes"][i])}${t}</a>`,
    )
    .join("");
  main.innerHTML = '<div role="status" id="warning"></div>';
  if (lab) openLab();
  else if (page === 3) notebook();
  else library();
  window.scrollTo(0, 0);
}
function library() {
  document.title = "Ayman’s ChemLab · AQA 7405";
  main.innerHTML += `${page === 0 ? `<div class="hero">${document.getElementById("lab-art").innerHTML}<div class="kicker">AQA A-level Chemistry &nbsp; / &nbsp; 7405</div><h1>Your chemistry <span>lab.</span></h1><p>Run experiments, explore reactions and turn your readings into graphs. All in your browser.</p><div class="stats"><span><b>${labs.length}</b> activities</span><span><b>12</b> practicals</span><span><b>34</b> topics</span></div></div>` : ""}
<div class="row title"><h2>${["Explore labs", "Required practicals", "Saved labs"][page]}</h2>${page === 0 && labs[state.last - 1] ? `<a class="btn" href="#lab-${state.last}">Resume ${labs[state.last - 1].title} →</a>` : ""}<div class="progress">${state.done.length} / ${labs.length} complete<progress aria-label="Labs completed" value="${state.done.length}" max="${labs.length}"></progress></div><div class="search">${icon("search")}<input type="search" aria-label="Search labs" id="search" placeholder="Search labs, topics or RP number" value="${esc(query)}"></div></div>
${page === 1 ? "<p>Activities are grouped by practical number. Try both parts where a number appears twice or more.</p>" : ""}
<div class="filters" id="filters"></div><div class="grid" id="cards"></div><p id="empty"></p>`;
  $("search").oninput = (e) => {
    query = e.target.value;
    list();
  };
  list();
}
const topicNames = [
  [],
  "Atomic structure|Amount of substance|Bonding|Energetics|Kinetics|Chemical equilibria and Kc|Oxidation, reduction and redox|Thermodynamics|Rate equations|Equilibrium constant Kp|Electrode potentials and cells|Acids and bases".split(
    "|",
  ),
  "Periodicity|Group 2 alkaline earth metals|Group 7 halogens|Period 3 elements and oxides|Transition metals|Reactions of ions in aqueous solution".split(
    "|",
  ),
  "Introduction to organic chemistry|Alkanes|Halogenoalkanes|Alkenes|Alcohols|Organic analysis|Optical isomerism|Aldehydes and ketones|Carboxylic acids and derivatives|Aromatic chemistry|Amines|Polymers|Amino acids, proteins and DNA|Organic synthesis|Nuclear magnetic resonance spectroscopy|Chromatography".split(
    "|",
  ),
];
const topic = (l) => topicNames[l.spec[2]][Number(l.spec.slice(4)) - 1];
function list() {
  $("filters").innerHTML = [...subjects, "Unfinished", "Completed"]
    .map(
      (t, i) =>
        `<button onclick="filter=${i};list()" aria-pressed="${i === filter}" class="${i === filter ? "on" : ""}">${t}</button>`,
    )
    .join("");
  let q = query
    .trim()
    .toLowerCase()
    .replace(/^rp\s*0*/, "rp");
  let items = labs.filter((l) => {
    let done = state.done.includes(l.id);
    if ((page === 1 && !l.rp) || (page === 2 && !state.stars.includes(l.id)))
      return false;
    if (
      filter &&
      !(filter === 4 ? !done : filter === 5 ? done : +l.spec[2] === filter)
    )
      return false;
    if (/^3\.\d\.\d+$/.test(q)) return q === l.spec;
    if (/^rp\d+$/.test(q)) return "rp" + l.rp === q;
    if (/^\d+$/.test(q)) return +q === l.id;
    return [
      l.title,
      l.spec,
      topic(l),
      l.fields.map((f) => f.name + " " + (f.list || "")).join(" "),
      l.aim,
      l.rule,
      l.task,
      l.cases?.flat().join(" "),
      subjects[l.spec[2]],
      l.rp ? "rp" + l.rp : "",
    ]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });
  if (page === 1) items.sort((a, b) => a.rp - b.rp);
  $("cards").innerHTML = items
    .map(
      (l) =>
        `<article class="tile">${star(l)}<a href="#lab-${l.id}"><span class="badge">${l.rp ? "RP " + number(l.rp) : l.spec}${state.done.includes(l.id) ? " ✓" : ""}</span>${art(l.art)}<div class="copy"><div class="tag c${l.spec[2]}">${subjects[l.spec[2]]} · ${l.cases ? "Case study" : "Model"}</div><h3>${l.title}</h3><p>${l.aim}</p></div></a></article>`,
    )
    .join("");
  $("empty").innerHTML = items.length
    ? ""
    : page === 2 && !state.stars.length
      ? 'Use the bookmark on any lab to save it here. <a href="#home">Browse labs →</a>'
      : "No matching activities. Try a different topic or filter.";
}
const show = (f, x) => (f.list ? f.list[x] : fmt(x));
const options = (arr, k) =>
  arr
    .map(
      (t, i) =>
        `<option value="${i}" ${i === k ? "selected" : ""}>${t}</option>`,
    )
    .join("");
function openLab() {
  let l = lab;
  document.title = l.title + " · Ayman’s ChemLab";
  v = state.values[l.id]?.slice() || l.fields.map((f) => f.start);
  axis = l.axis;
  state.last = l.id;
  save();
  main.innerHTML += `<div class="row"><a href="#${routes[page]}" class="back">← ${pages[page]}</a><a href="https://www.aqa.org.uk/subjects/chemistry/a-level/chemistry-7405/specification/subject-content/${subjects[l.spec[2]].toLowerCase()}-chemistry" target="_blank" rel="noopener">AQA ${l.spec} ↗</a></div>
<div class="kicker" style="margin-top:22px">${subjects[l.spec[2]]} · ${topic(l)} ${l.rp ? " · Required practical " + l.rp : ""}</div>
<h1>${l.title}</h1><p>${l.aim}</p>
<div class="lab"><div><section>${star(l)}<h3>${l.cases ? "Observation" : "Live reading"}</h3><div id="scene"></div><output id="value"></output><div id="detail"></div>
${
  l.cases
    ? ""
    : `<label>Horizontal axis<select id="axis">${options(
        l.fields.map((f) => f.name),
        axis,
      )}</select></label><div id="plot"></div><small>Select a point on the graph to change the reading.</small>`
}
</section><section><h3>Investigation</h3><p>${l.task}</p>${l.cases ? "" : `<blockquote>${l.rule}</blockquote><details><summary>${l.why}</summary><p>${l.answer}</p></details>`}</section>
<section id="records"></section></div><div><section><div class="row"><h3>Controls</h3><button onclick="reset()">Reset</button></div>
${l.fields.map((f, i) => `<label for="c${i}">${f.list ? `${f.name}<select id="c${i}" onchange="change(${i},this.value)">${options(f.list, v[i])}</select>` : `<span class="row">${f.name}<input aria-label="${f.name}" id="n${i}" type="number" min="${f.min}" max="${f.max}" step="${f.step}" onchange="change(${i},this.value)"></span><input aria-label="${f.name} slider" id="c${i}" type="range" min="${f.min}" max="${f.max}" step="${f.step}" oninput="change(${i},this.value)">`}</label>`).join("")}
<div class="filters"><button class="go" onclick="record()">+ Record reading</button>${l.cases ? "" : '<button id="run" onclick="sweep()">▶ Sweep</button>'}</div><small id="status" role="status"></small></section>
<section><h3>Test yourself</h3><small>${l.cases || l.id === 22 ? "Choose the best match." : "Numerical answers allow 1% tolerance."}</small><div id="quiz"></div></section>
<section><h3>Lab notes</h3><textarea aria-label="Lab notes" rows="5" placeholder="Predictions, observations and conclusions…" id="notes">${esc(state.notes[l.id] || "")}</textarea><small>Saved on this device when storage is available.</small></section>
<section><div class="row"><button id="done"></button><a href="#lab-${(l.id % labs.length) + 1}">Next lab →</a></div></section></div></div>`;
  if ($("axis"))
    $("axis").onchange = (e) => {
      stop();
      axis = +e.target.value;
      draw();
    };
  $("notes").oninput = (e) => {
    state.notes[l.id] = e.target.value;
    save();
  };
  let done = () => {
    $("done").textContent = state.done.includes(l.id)
      ? "✓ Completed · Undo"
      : "Mark complete";
  };
  $("done").onclick = () => {
    toggle(state.done, l.id);
    done();
  };
  done();
  draw();
  records();
  quiz();
}
function snap(f, x) {
  return +Math.min(
    f.max,
    Math.max(f.min, f.min + Math.round((x - f.min) / f.step) * f.step),
  ).toFixed(6);
}
function change(i, x, auto = false) {
  if (!auto) stop();
  if (x !== "" && Number.isFinite(+x)) v[i] = snap(lab.fields[i], +x);
  state.values[lab.id] = v.slice();
  save();
  draw();
}
function reset() {
  stop();
  v = lab.fields.map((f) => f.start);
  axis = lab.axis;
  if ($("axis")) $("axis").value = axis;
  change(0, v[0]);
}
function stop() {
  clearInterval(run);
  run = null;
  if ($("run")) $("run").textContent = "▶ Sweep";
}
function sweep() {
  if (run) return stop();
  let f = lab.fields[axis],
    x = f.min;
  $("run").textContent = "■ Stop";
  change(axis, x, true);
  run = setInterval(
    () => {
      x = Math.min(f.max, x + Math.max(f.step, (f.max - f.min) / 100));
      change(axis, x, true);
      if (x >= f.max) stop();
    },
    f.list ? 850 : 70,
  );
}
function draw() {
  let l = lab,
    r = l.calc(...v);
  l.fields.forEach((f, i) => {
    $("c" + i).value = v[i];
    if (!f.list) $("n" + i).value = v[i];
  });
  $("value").textContent = fmt(r) + " " + l.unit;
  $("status").textContent = "";
  $("scene").innerHTML = scene(l, v, r);
  $("detail").innerHTML = l.cases
    ? `<blockquote>${l.cases[v[0]][2]}</blockquote>`
    : l.id === 1
      ? `<p>Equivalence volume · ${fmt((25 * v[1]) / v[2])} cm³</p>`
      : l.id === 4
        ? `<p>Rᶠ = ${fmt(r / v[0])}</p>`
        : "";
  if (!l.cases) plot(r);
}
function plot(result) {
  const f = lab.fields[axis],
    steps = Math.round((f.max - f.min) / f.step),
    n = Math.min(240, steps);
  let xs = Array.from({ length: n + 1 }, (_, i) =>
    snap(f, f.min + ((f.max - f.min) * i) / n),
  );
  xs.push(v[axis]);
  if (lab.id === 1 && axis === 0) {
    let eq = (25 * v[1]) / v[2];
    for (let i = -10; i <= 10; i++) xs.push(snap(f, eq + 0.05 * i));
  }
  xs = [...new Set(xs)].sort((a, b) => a - b);
  let ys = xs.map((x) => lab.calc(...v.map((z, i) => (i === axis ? x : z))));
  let low = Math.min(...ys),
    high = Math.max(...ys);
  if (low === high) {
    low--;
    high++;
  }
  const X = (x) => 74 + (436 * (x - f.min)) / (f.max - f.min),
    Y = (y) => 211 - (184 * (y - low)) / (high - low);
  let content = repeat(
    5,
    (i) =>
      path("M74 " + (27 + i * 46) + "H510", "var(--line)", 1) +
      label(
        34,
        32 + i * 46,
        +(high - ((high - low) * i) / 4).toPrecision(3),
        "currentColor",
        12,
      ),
  );
  let ticks = f.list && steps <= 8 ? steps : Math.min(4, steps);
  content += repeat(ticks + 1, (i) => {
    let x = snap(f, f.min + ((f.max - f.min) * i) / ticks),
      t = show(f, x);
    return label(
      X(x),
      232,
      String(t).length > 7 ? x + 1 : t,
      "currentColor",
      12,
    );
  });
  if (!f.list)
    content += path(
      xs.map((x, i) => (i ? "L" : "M") + X(x) + " " + Y(ys[i])).join(" "),
      "var(--curve)",
      3,
    );
  if (f.list)
    content += xs
      .map((x, i) => circle(X(x), Y(ys[i]), 4, "var(--curve)"))
      .join("");
  content +=
    path("M" + X(v[axis]) + " 211V" + Y(result), "#e38326", 1.5) +
    circle(X(v[axis]), Y(result), 7, "#ec902e") +
    label(290, 257, f.name, "currentColor") +
    label(290, 14, lab.unit, "currentColor", 13);
  $("plot").innerHTML =
    `<svg viewBox="0 0 548 268" aria-label="${lab.unit} against ${f.name}" role="img">${content}</svg>`;
  $("plot").onclick = (e) => {
    let b = $("plot").getBoundingClientRect();
    change(
      axis,
      f.min +
        ((f.max - f.min) * (((e.clientX - b.left) * 548) / b.width - 74)) / 436,
    );
  };
}
function quiz() {
  const l = lab,
    random = (n) => Math.floor(Math.random() * n);
  let values = l.fields.map((f) =>
    snap(f, f.min + random(1 + Math.round((f.max - f.min) / f.step)) * f.step),
  );
  let answer = l.calc(...values);
  let prompt = values
    .map((x, i) => l.fields[i].name + " = " + show(l.fields[i], x))
    .join("<br>");
  let explanation = l.rule,
    choices;
  if (l.cases) {
    answer = values[0];
    prompt = l.cases[answer][1];
    explanation = l.cases[answer][2];
    choices = l.fields[0].list;
  } else if (l.id === 1) {
    answer = (25 * values[1]) / values[2];
    prompt =
      "Find the equivalence volume in cm³ for a 25 cm³ sample.<br>" +
      prompt.split("<br>").slice(1).join("<br>");
  } else if (l.id === 22) {
    prompt =
      "Which element has a first ionisation energy of " +
      answer +
      " kJ mol⁻¹ in this model?";
    choices = l.fields[0].list;
    answer = values[0];
  }
  question = { answer, explanation, choices };
  $("quiz").innerHTML =
    `<p>${prompt}</p><form id="attempt"><label>${choices ? "Identify the case" : l.id === 1 ? "Volume / cm³" : "Predict · " + l.unit}${choices ? `<select id="guess" required><option value="">Choose…</option>${options(choices, -1)}</select>` : ' <input id="guess" required type="number" step="any">'}</label><div class="row"><button class="go">Check</button><button type="button" onclick="quiz()">New question</button></div></form><div role="status" id="feedback"></div>`;
  $("attempt").onsubmit = (e) => {
    e.preventDefault();
    let { choices, answer, explanation } = question;
    let correct =
      Math.abs(+$("guess").value - answer) <=
      (choices ? 0 : Math.max(1e-9, 0.010001 * Math.abs(answer)));
    $("feedback").innerHTML =
      `<b>${correct ? "Correct!" : "Answer · " + (choices ? choices[answer] : fmt(answer))}</b><p>${explanation}</p>`;
  };
}
const headings = (l) => [
  ...l.fields.map((f) => f.name),
  l.unit || "Observation",
];
const cells = (l, row) => [
  ...row.map((x, i) => show(l.fields[i], x)),
  fmt(l.calc(...row)),
];
function table(l) {
  let rows = state.rows[l.id] || [];
  return `<div class="row"><h3>${lab ? "Readings" : '<a href="#lab-' + l.id + '">' + l.title + " →</a>"}</h3>${rows.length ? `<button onclick="csv(${l.id})">Export CSV</button>` : ""}</div>
${
  rows.length
    ? `<div class="scroll"><table><thead><tr>${headings(l)
        .map((x) => "<th>" + x + "</th>")
        .join("")}<th></th></tr></thead><tbody>${rows
        .map(
          (r, i) =>
            `<tr>${cells(l, r)
              .map((x) => "<td>" + x + "</td>")
              .join(
                "",
              )}<td><button aria-label="Remove reading ${i + 1}" onclick="removeRow(${l.id},${i})">×</button></td></tr>`,
        )
        .join("")}</tbody></table></div>`
    : lab
      ? "Record your first reading using the controls."
      : ""
}`;
}
function record() {
  (state.rows[lab.id] ??= []).push(v.slice());
  save();
  records();
  $("status").textContent =
    "Reading " + state.rows[lab.id].length + " saved to Notebook.";
}
function records() {
  $("records").innerHTML =
    table(lab) + analysisPanel(lab, state.rows[lab.id] || []);
}
function removeRow(id, i) {
  state.rows[id].splice(i, 1);
  save();
  if (lab) {
    records();
    $("status").textContent = "Reading removed.";
  } else notebook();
}
function csv(id) {
  let l = labs[id - 1],
    data = [headings(l), ...state.rows[id].map((r) => cells(l, r))]
      .map((row) =>
        row.map((x) => '"' + String(x).replaceAll('"', '""') + '"').join(","),
      )
      .join("\r\n");
  let a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(["\ufeff" + data], { type: "text/csv;charset=utf-8" }),
  );
  a.download = "ChemLab-" + id + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}
function notebook() {
  const entries = labs.filter(
    (l) => state.notes[l.id] || state.rows[l.id]?.length,
  );
  main.innerHTML = `<div id="warning"></div><h1>Lab notebook</h1><p>Readings and notes on this device</p>${entries.map((l) => `<section>${table(l)}<p style="white-space:pre-wrap;overflow-wrap:anywhere">${esc(state.notes[l.id] || "")}</p></section>`).join("") || '<section>Open a lab and record a reading or write a note to start your notebook. <a href="#home">Browse labs →</a></section>'}`;
}
window.onhashchange = route;
route();
function analysisPanel(l, rows) {
  const transforms = {
    7: [
      "ln(1/t) against 1/T",
      (x) => 1 / x,
      (y) => -Math.log(y),
      (m) => "Eₐ = " + fmt((-m * R) / 1000) + " kJ mol⁻¹",
    ],
    8: [
      "ln(rate) against ln[A]",
      Math.log,
      Math.log,
      (m) => "Order = " + fmt(m),
    ],
    9: [
      "ln[A] against time",
      (x) => x,
      Math.log,
      (m) =>
        "k = " + fmt(-m) + " s⁻¹ · Half-life = " + fmt(-Math.LN2 / m) + " s",
    ],
    4: [
      "Spot distance against front distance",
      (x) => x,
      (y) => y,
      (m) => "Rᶠ = " + fmt(m),
    ],
    19: [
      "ΔG against T",
      (x) => x,
      (y) => y,
      (m) => "ΔS = " + fmt(-1000 * m) + " J K⁻¹ mol⁻¹",
    ],
  };
  if (!transforms[l.id]) return "";
  let [title, X, Y, interpret] = transforms[l.id];
  let html = `<h3 style="margin-top:18px">Practical analysis</h3><p>${title}</p>`;
  const groups = new Map();
  for (let row of rows) {
    const key = JSON.stringify(row.slice(1));
    if (!groups.has(key)) groups.set(key, new Map());
    groups.get(key).set(X(row[0]), Y(l.calc(...row)));
  }
  let fits = "";
  for (let [key, points] of groups) {
    if (points.size < 2) continue;
    let xy = [...points],
      xs = [...points.keys()],
      ys = [...points.values()];
    let mean = (a) => a.reduce((a, b) => a + b, 0) / a.length;
    let u = mean(xs),
      w = mean(ys),
      m =
        mean(xy.map(([x, y]) => (x - u) * (y - w))) /
        mean(xs.map((x) => (x - u) ** 2));
    let a = Math.min(...xs),
      b = Math.max(...xs),
      c = Math.min(...ys),
      d = Math.max(...ys);
    let px = (x) => 50 + ((x - a) * 420) / (b - a),
      py = (y) => (d === c ? 84 : 145 - (120 * (y - c)) / (d - c));
    fits += `<blockquote>${JSON.parse(key)
      .map((x, i) => l.fields[i + 1].name + " = " + show(l.fields[i + 1], x))
      .join(
        " · ",
      )}<svg viewBox="0 0 520 186">${path("M50 15V145H470", "currentColor", 1)}${path("M50 " + py(w + m * (a - u)) + "L470 " + py(w + m * (b - u)), "var(--curve)", 3)}${xy.map(([x, y]) => circle(px(x), py(y), 5, "#dc8125")).join("")}${label(50, 169, fmt(a), "currentColor", 12)}${label(470, 169, fmt(b), "currentColor", 12)}${label(23, 24, +d.toPrecision(3), "currentColor", 11)}${label(23, 138, +c.toPrecision(3), "currentColor", 11)}</svg>Gradient ${fmt(m)} · ${points.size} points<br><b>${interpret(m)}</b></blockquote>`;
  }
  return (
    html +
    (fits ||
      `Record at least two distinct values of ${l.fields[0].name} with other settings fixed to fit a straight line.`)
  );
}
