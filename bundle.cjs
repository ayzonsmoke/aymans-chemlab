const fs = require("node:fs");
const read = (path) => fs.readFileSync(path, "utf8");
const html = read("index.html")
  // One embedded copy keeps the portable edition fully offline.
  .replace(/\s+srcset="[^"]+"\s+sizes="[^"]+"/, "")
  .replace('src="chemlab-640.webp"', () =>
    'src="data:image/webp;base64,' + fs.readFileSync("chemlab-1280.webp").toString("base64") + '"')
  .replace(
    /<link rel="stylesheet" href="style\.css(?:\?v=\w+)?"\s*\/?>/,
    () => "<style>" + read("style.css") + "</style>",
  )
  .replace(
    /<script src="([a-z]+\.js)(?:\?v=\w+)?"><\/script>/g,
    (_, path) => "<script>" + read(path) + "</script>",
  );
if (/<script src=|rel="stylesheet"/.test(html))
  throw Error("Unbundled resource");
fs.writeFileSync("standalone.html", html);
