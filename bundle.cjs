const fs = require("node:fs");
const read = (path) => fs.readFileSync(path, "utf8");
const html = read("index.html")
  .replace(
    /<link rel="stylesheet" href="style.css"\s*\/?>/,
    () => "<style>" + read("style.css") + "</style>",
  )
  .replace(
    /<script src="([a-z]+\.js)"><\/script>/g,
    (_, path) => "<script>" + read(path) + "</script>",
  );
if (/<script src=|rel="stylesheet"/.test(html))
  throw Error("Unbundled resource");
fs.writeFileSync("standalone.html", html);
