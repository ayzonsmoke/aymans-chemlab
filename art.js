const icons = {
  flask: "M9 3h6M10 3v7L4 20q0 1 2 1h12q2 0 2-1l-6-10V3M8 14h8",
  book: "M6 3h12v18l-6-4-6 4z",
  moon: "M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  notes: "M5 3h15v18H5zM3 7h4M3 12h4M3 17h4M10 8h6M10 12h6",
  search: "M17 17l5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0",
  sun: "M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1 1M18 18l1 1M19 5l-1 1M6 18l-1 1M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0",
};
const icon = (n) =>
  `<svg aria-hidden="true" class="ico icon-${n}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path d="${icons[n]}"/></svg>`;
const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const circle = (x, y, r, c) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const path = (d, c, w = 2, f = "none") =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${f}" stroke-linecap="round" stroke-linejoin="round"/>`;
const label = (x, y, t, c = "#163943", size = 14) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="600" text-anchor="middle" fill="${c}">${t}</text>`;
const group = (x, y, s, body) =>
  `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
let uid = 0;
function art(type, v = [], result, hero = false) {
  let id = "g" + uid++,
    ink = hero ? "#b1ffed" : "#204754",
    glass = "url(#" + id + ")",
    mint = "#13d6ae",
    blue = "#42a6f5",
    orange = "#ffac4d",
    purple = "#aa78ef";
  let bg = {
    flask: "#cdf3e8",
    heat: "#ffe8cc",
    cell: "#dceaff",
    tlc: "#eee1fd",
    tube: "#dceffa",
    plot: "#d7f3eb",
    atom: "#e5e5ff",
    molecule: "#fce0d8",
  }[type];
  let defs = `<defs><linearGradient id="${id}"><stop stop-color="#ffffff" stop-opacity=".6"/><stop offset=".16" stop-color="#fff" stop-opacity=".13"/><stop offset=".65" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#89dfea" stop-opacity=".46"/></linearGradient><pattern id="${id}p" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M0 24V0H24" stroke="${ink}" opacity=".13" fill="none"/></pattern></defs>`;
  const box = (x, y, w, h, c, r = 4, stroke = "none") =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${stroke}" stroke-width="2"/>`;
  const oval = (x, y, w, h, c) =>
    `<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`;
  function vessel(x, y, s, c, round = false) {
    let d = round
      ? "M-14 0V46A49 49 0 1 0 14 46V0Z"
      : "M-16 0V45L-61 126Q-67 139-51 139H51Q67 139 61 126L16 45V0Z";
    return group(
      x,
      y,
      s,
      `<clipPath id="${id}v${x}">${path(d, "none", 0, "white")}</clipPath><g clip-path="url(#${id}v${x})">${path("M-70 80Q-34 67 0 80T70 80V150H-70Z", "none", 0, c)}${path("M-70 83Q-34 96 0 82T70 82V150H-70Z", "none", 0, "#032e5733")}${repeat(12, (i) => circle(((i * 17) % 61) - 30, 94 + ((i * 13) % 38), 1 + (i % 4), "#ffffff99"))}</g>` +
        path(d, ink, 2.1, glass) +
        box(-21, -5, 42, 9, glass, 4, ink) +
        path(
          round ? "M-8 9V48M-25 61Q-39 74-39 89" : "M-9 9V45M-16 58L-46 115",
          "#ffffffb8",
          4,
        ) +
        repeat(5, (i) =>
          path("M11 " + (112 - i * 10) + "h" + (i % 2 ? 8 : 15), ink, 1.6),
        ),
    );
  }
  function tube(x, y, c) {
    return group(
      x,
      y,
      1,
      box(-12, 0, 24, 100, glass, 12, ink) +
        box(-9, 38, 18, 59, c, 9) +
        box(-9, 38, 18, 24, c, 0) +
        box(-16, -2, 32, 7, glass, 3, ink) +
        path("M-6 10v70", "#ffffffaa", 3),
    );
  }
  const molecule = `${path("M-50 25L0 0L43 -34M0 0L30 37", ink, 6)}${[
    [-50, 25, 13, orange],
    [43, -34, 14, blue],
    [30, 37, 10, "#fff"],
    [0, 0, 20, mint],
  ]
    .map(
      ([x, y, r, c]) =>
        circle(x, y, r, ink) +
        circle(x, y, r - 2, c) +
        circle(x - r * 0.32, y - r * 0.36, r * 0.25, "#ffffffad"),
    )
    .join("")}`;
  let drawing = "";
  if (hero) {
    drawing =
      box(0, 0, 540, 280, "url(#" + id + "p)") +
      oval(283, 240, 224, 13, "#04252e77") +
      path(
        "M46 110l28-16 28 16v32l-28 16-28-16zM102 110l28-16V62l-28-16M433 40l24 15v28l-24 14-24-14V55zM457 55l29-16",
        "#8dedd557",
      ) +
      group(133, 79, 0.84, molecule) +
      vessel(352, 61, 1.28, blue, true) +
      vessel(227, 23, 1.55, mint) +
      tube(426, 133, purple) +
      tube(462, 133, orange) +
      box(400, 182, 89, 9, "#7bc7ba", 3, ink) +
      box(400, 233, 89, 6, "#90d9c9") +
      path("M406 192v40M483 192v40", ink, 3) +
      repeat(10, (i) =>
        circle(63 + i * 47, 20 + ((i * 67) % 194), (i % 3) + 1, "#bcffecaa"),
      ) +
      label(104, 204, "H₂O", "#91decb", 18) +
      label(334, 43, "OH⁻", "#91decb", 16);
  } else {
    let color =
      result === undefined
        ? mint
        : result < 3
          ? "#fa7060"
          : result < 6
            ? orange
            : result < 8
              ? mint
              : result < 11
                ? blue
                : purple;
    let a = v[0] ?? 0,
      b = v[1] ?? 1;
    drawing = oval(140, 141, 86, 6, "#1e3b5520");
    if (type === "flask")
      drawing +=
        vessel(137, 24, 0.82, color) +
        path("M195 29h28M209 15v28", ink) +
        circle(75, 61, 6, blue) +
        circle(91, 40, 3, ink);
    if (type === "heat")
      drawing +=
        box(95, 52, 90, 86, glass, 8, ink) +
        box(100, 85, 80, 49, orange) +
        box(87, 47, 106, 10, "#546077", 4, ink) +
        box(129, 10, 14, 105, "#fff", 7, ink) +
        box(133, 24 + 15 * Math.cos(a), 6, 85 - 15 * Math.cos(a), "#f36245") +
        circle(136, 113, 7, "#f36245") +
        repeat(5, (i) => path("M161 " + (75 + i * 11) + "h16", ink)) +
        path("M202 105q-9-10 0-20t0-20M215 85q-9-10 0-20", ink);
    if (type === "tube")
      drawing +=
        tube(98, 31, [blue, "#94bb6b", "#c87345", "#fff"][a % 4]) +
        tube(140, 31, orange) +
        tube(182, 31, purple) +
        box(71, 73, 138, 9, "#84b0bf", 3, ink) +
        box(71, 134, 138, 6, ink);
    if (type === "cell")
      drawing +=
        path("M88 70V32H192V70", ink, 3) +
        box(115, 15, 50, 32, "white", 6, ink) +
        label(140, 36, "V") +
        [69, 159]
          .map(
            (x, i) =>
              box(x, 74, 54, 64, glass, 6, ink) +
              box(x + 3, 92, 48, 43, i ? blue : "#9eddd7") +
              box(x + 14, 54, 12, 64, i ? "#ed9755" : "#8a9db0", 2, ink) +
              label(x + 28, 131, metals[v[i] ?? (i ? 3 : 1)], ink, 12),
          )
          .join("") +
        path("M110 99V70Q140 46 170 70V99", ink, 10) +
        path("M110 99V70Q140 46 170 70V99", "#fff", 6);
    if (type === "tlc") {
      let front = a || 80;
      drawing +=
        box(87, 12, 106, 128, "#fffafa", 5, ink) +
        path("M96 121h88M96 " + (121 - front) + "h88", ink, 1.5) +
        [0.16, 0.42, 0.71]
          .map((f, i) =>
            oval(
              121,
              121 - front * (v[1] ? [0.38, 0.68, 0.89][i] : f),
              7,
              4,
              [orange, purple, blue][i],
            ),
          )
          .join("") +
        oval(158, 121 - front * (v[1] ? 0.68 : 0.42), 7, 4, purple) +
        label(121, 135, "Mix", ink, 10) +
        label(158, 135, "Ref", ink, 10);
    }
    if (type === "atom")
      drawing +=
        repeat(
          3,
          (i) =>
            `<ellipse cx="140" cy="76" rx="69" ry="26" stroke="${ink}" stroke-width="2" fill="none" transform="rotate(${i * 60} 140 76)"/>`,
        ) +
        circle(140, 76, 14, purple) +
        circle(71, 76, 6, blue) +
        circle(175, 17, 6, orange) +
        circle(175, 135, 6, mint);
    if (type === "molecule") drawing += group(140, 74, 1.26, molecule);
    if (type === "plot")
      drawing +=
        path("M73 22V126H212", ink, 3) +
        path("M82 37Q103 92 140 99T204 112", ink, 3) +
        circle(82, 37, 6, orange) +
        circle(140, 99, 6, purple) +
        circle(204, 112, 6, mint);
  }
  return `<svg aria-hidden="true" class="art" style="background:${hero ? "transparent" : bg}" viewBox="0 0 ${hero ? "540 280" : "280 155"}">${defs}${drawing}</svg>`;
}
// Quantitative or case-specific illustrations in the workspace.
function scene(l, v, r) {
  const i = v[0],
    teal = "#006d64",
    ink = "#1b4148";
  let body = "";
  if (l.id === 41) {
    const peaks = [
      [
        [1.3, 3, 3],
        [2.1, 1, 3],
        [4.1, 4, 2],
      ],
      [[2.1, 1, 6]],
      [
        [2.2, 2, 3],
        [9.8, 4, 1],
      ],
      [
        [1, 3, 3],
        [1.9, 6, 2],
        [3.4, 3, 2],
      ],
    ][i];
    const x = (p) => 475 - p * 41;
    body =
      path("M23 155H479", ink) +
      repeat(11, (j) => label(x(j), 174, j, ink, 13)) +
      label(250, 194, "δ / ppm", ink, 13);
    for (const [p, n, h] of peaks) {
      const heights = {
        1: [1],
        2: [1, 1],
        3: [0.5, 1, 0.5],
        4: [0.33, 1, 1, 0.33],
        6: [0.15, 0.5, 1, 1, 0.5, 0.15],
      }[n];
      body +=
        label(x(p), 29, h + "H", ink, 14) +
        heights
          .map((a, j) =>
            path(
              "M" + (x(p) + 4 * (j - (n - 1) / 2)) + " 155v-" + a * 105,
              teal,
              2,
            ),
          )
          .join("");
    }
  } else if (l.id === 29) {
    let [centre, outer, points] = [
      [
        "C",
        "H",
        [
          [0, -68],
          [-82, 41],
          [77, 46],
          [13, 71],
        ],
      ],
      [
        "N",
        "H",
        [
          [-78, 45],
          [78, 45],
          [0, 71],
        ],
      ],
      [
        "O",
        "H",
        [
          [-69, 54],
          [69, 54],
        ],
      ],
      [
        "B",
        "F",
        [
          [0, -68],
          [-59, 34],
          [59, 34],
        ],
      ],
      [
        "C",
        "O",
        [
          [-94, 0],
          [94, 0],
        ],
      ],
    ][i];
    body = group(
      250,
      93,
      1,
      points
        .map(
          ([x, y], j) =>
            path("M0 0L" + x + " " + y, ink, 4) +
            (i === 4 ? path("M0 9L" + x + " 9", ink, 3) : "") +
            circle(x, y, 17, "#fff") +
            label(x, y + 5, outer, ink, 16),
        )
        .join("") +
        circle(0, 0, 23, teal) +
        label(0, 6, centre, "white", 18) +
        repeat([0, 1, 2, 0, 0][i], (j) =>
          group(
            i === 1 ? 0 : j ? 31 : -31,
            -34,
            1,
            circle(-5, 0, 4, ink) + circle(5, 0, 4, ink),
          ),
        ),
    );
  } else if (l.id === 27 || l.id === 31) {
    let colors =
      l.id === 27
        ? [
            ["#9fd3fa", "#183fbd"],
            ["#80a47e", "#80a47e"],
            ["#ae5124", "#ae5124"],
            ["white", "white"],
          ][i]
        : [["#90cdff"], ["#edd157"], ["#f49ab4"], ["#3471db"]][i];
    body = colors
      .map((c, j) =>
        group(
          colors.length === 1 ? 250 : 150 + j * 200,
          18,
          1,
          path("M-30 0V104A30 30 0 0 0 30 104V0Z", ink, 3, "#ffffff55") +
            path(
              "M-26 46V104A26 26 0 0 0 26 104V46Z",
              "none",
              0,
              l.id === 31 || (!i && j) ? c : "#cfe2ed",
            ) +
            (l.id === 27 && (i || !j)
              ? path("M-26 95V104A26 26 0 0 0 26 104V95Z", "none", 0, c)
              : "") +
            label(
              0,
              163,
              l.id === 31
                ? l.cases[i][0]
                : j
                  ? "Excess NH₃"
                  : "A few drops of NaOH",
            ),
        ),
      )
      .join("");
  } else if (l.id === 13) {
    body =
      [i, 100 - i]
        .map(
          (p, j) =>
            path("M" + (160 + j * 180) + " 159v-" + p * 1.25, teal, 6) +
            label(160 + j * 180, 182, 35 + 2 * j) +
            label(160 + j * 180, 145 - p * 1.25, p + "%"),
        )
        .join("") +
      path("M65 160H435", ink) +
      label(250, 191, "m/z");
  } else if (l.id === 2 || l.id === 7) {
    let fraction = l.id === 2 ? i / 20 : (i - 280) / 80;
    body =
      path("M190 32V156", "#fff", 27) +
      path("M190 155V" + (150 - 116 * fraction), "#ce4c32", 12) +
      circle(190, 155, 17, "#ce4c32") +
      repeat(9, (j) => path("M207 " + (34 + j * 14.5) + "h14", ink)) +
      label(300, 105, (l.id === 2 ? "ΔT = " : "T = ") + i + " K", ink, 21);
  } else if ([1, 3, 4, 21].includes(l.id))
    return art(l.art, v, l.unit === "pH" ? r : undefined);
  else return "";
  return `<svg aria-hidden="true" class="art" viewBox="0 0 500 204" style="background:#dfefef">${body}</svg>`;
}
