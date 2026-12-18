const labs = require("./models.js");
const assert = require("node:assert/strict");
const close = (a, b, eps = 1e-7) =>
  assert(Math.abs(a - b) < eps, a + " != " + b);
const calc = (id, ...args) => labs[id - 1].calc(...args);
assert.equal(labs.length, 41);
for (const [index, n] of [12, 6, 16].entries())
  for (let i = 1; i <= n; i++)
    assert(labs.some((l) => l.spec === "3." + (index + 1) + "." + i));
for (let i = 1; i <= 12; i++) assert(labs.some((l) => l.rp === i));
for (const l of labs) {
  if (l.cases) {
    assert.equal(new Set(l.cases.map((r) => r[1])).size, l.cases.length);
    for (let r of l.cases) assert(r.length === 3 && r.every(Boolean));
    continue;
  }
  const sweep = (args = []) => {
    if (args.length === l.fields.length) {
      assert(Number.isFinite(l.calc(...args)), l.title);
      return;
    }
    let f = l.fields[args.length];
    for (let x of f.list ? f.list.map((_, i) => i) : [f.min, f.start, f.max])
      sweep([...args, x]);
  };
  sweep();
}
close(calc(1, 12.5, 0.1, 0.1, 0), 4.76, 0.001);
close(calc(1, 25, 0.1, 0.1, 0), 8.73, 0.01);
close(calc(1, 25, 0.1, 0.1, 1), 5.28, 0.01);
for (let mode of [0, 1])
  for (let i = 1; i <= 1200; i++)
    assert(
      (calc(1, i / 20, 0.1, 0.1, mode) -
        calc(1, (i - 1) / 20, 0.1, 0.1, mode)) *
        (mode ? -1 : 1) >
        0,
    );
close(calc(2, 6.8, 50, 25), -56.848);
close(calc(3, 1, 3), 1.1);
close(calc(3, 3, 1), -1.1);
close(calc(4, 80, 0, 1) / 80, 0.42);
close(calc(5, 2.65, 1), 0.1);
close(calc(6, 25, 0.05, 25), 0.1);
close(calc(7, 298, 50), 60);
close(calc(8, 0.4, 2, 0.1), 0.016);
close(calc(9, Math.LN2 / 0.02, 0.1, 0.02), 0.05);
close(calc(10, 50, 4), 80);
close(calc(11, 20, 2, 3), 2.6);
close(calc(12, 50, 1, 3), 75);
close(calc(13, 75), 35.5);
close(calc(14, 24, 1, 2), 9.983, 0.001);
close(calc(15, 100, 298, 1), 24.77572);
close(calc(16, 431, 436, 242), -184);
const x = calc(17, 2, 1, 5);
close(x / (2 - x) / (1 - x), 5);
close(calc(18, 20, 0.02, 25), 0.08);
close(calc(19, 600, 90, 150), 0);
close(calc(20, 0.5, 100), 50);
close(calc(21, 0, 5, 5), 4.76);
close(calc(22, 1), 738);
close(calc(23, 4, 2), 13);
close(calc(24, 500, 1), 21000);
console.log(
  "Passed model checks for all 41 labs, 34 specification sections and 12 practical numbers.",
);
