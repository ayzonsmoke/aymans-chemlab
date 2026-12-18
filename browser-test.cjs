const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const p = await browser.newPage({ viewport: { width: 1360, height: 900 } });
    p.setDefaultTimeout(3000);
    let errors = [];
    p.on("pageerror", (e) => {
      errors.push(e);
      console.log(e.message);
    });
    await p.goto(
      require("url").pathToFileURL(
        require("path").resolve(process.argv[2] || "index.html"),
      ).href,
    );
    await p.screenshot({ path: ".test-home.png" });
    assert.equal(await p.locator(".tile").count(), 41);
    await p.fill("#search", "rp9");
    await p.click(".tile a");
    await p.waitForSelector("#plot");
    await p.screenshot({ path: ".test-lab.png" });
    await p.click("#run");
    await p.waitForTimeout(300);
    await p.click("#run");
    await p.click('button:text-is("Reset")');
    await p.click("text=Record reading");
    await p.fill("#notes", "test <em>hello</em>");
    await p.click("#done");
    await p.click(".bookmark");
    await p.reload();
    assert.equal(await p.inputValue("#notes"), "test <em>hello</em>");
    let [download] = await Promise.all([
      p.waitForEvent("download"),
      p.click("text=Export CSV"),
    ]);
    console.log(require("fs").readFileSync(await download.path(), "utf8"));
    await p.click("text=Notebook");
    await p.waitForSelector("table");
    await p.click("text=Saved");
    await p.waitForSelector(".tile");
    assert.equal(await p.locator(".tile").count(), 1);
    await p.click("text=Practicals");
    await p.waitForTimeout(150);
    console.log("practicals", await p.locator(".tile").count());
    await p.setViewportSize({ width: 390, height: 844 });
    await p.click("text=Library");
    await p.waitForSelector(".hero");
    await p.screenshot({ path: ".test-mobile.png" });
    await p.click("#theme");
    for (let i = 1; i <= 41; i++) {
      await p.evaluate((i) => (location.hash = "lab-" + i), i);
      await p.waitForFunction((i) => lab?.id === i, i);
      let ok = await p.evaluate(() => {
        lab.fields.forEach((f, j) => {
          change(j, f.min);
          change(j, f.max);
          if (!lab.cases) {
            axis = j;
            draw();
          }
        });
        document.querySelector("#guess").value = question.answer;
        document.querySelector("#attempt").requestSubmit();
        return [
          document.querySelector("#feedback").textContent.startsWith("Correct"),
          document.documentElement.scrollWidth,
        ];
      });
      assert.deepEqual(ok, [true, 390], "Lab " + i);
      if ([4, 7, 8, 9, 19].includes(i)) {
        let fit = await p.evaluate(() => {
          reset();
          record();
          change(0, lab.fields[0].max);
          record();
          return $("records").querySelector("blockquote b").textContent;
        });
        console.log(fit);
        assert(
          fit.includes(
            { 4: "0.16", 7: "50 kJ", 8: "= 2", 9: "0.02", 19: "150 J" }[i],
          ),
        );
      }
    }
    assert.equal(errors.length, 0);
    console.log("tested 41");
  } finally {
    await browser.close();
  }
})();
