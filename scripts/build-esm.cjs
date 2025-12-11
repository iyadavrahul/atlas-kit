const fs = require("fs");
const path = require("path");

function processDirectory(dir) {
  const items = fs.readdirSync(dir, { recursive: true });

  for (const item of items) {
    const fullPath = path.join(dir, item);

    if (fs.statSync(fullPath).isFile() && item.endsWith(".js")) {
      // Read and update import paths from .js to .mjs
      let content = fs.readFileSync(fullPath, "utf8");
      content = content.replace(/from "(.+?)\.js"/g, 'from "$1.mjs"');
      content = content.replace(/import "(.+?)\.js"/g, 'import "$1.mjs"');
      fs.writeFileSync(fullPath, content);

      // Rename .js to .mjs
      const newPath = fullPath.replace(/\.js$/, ".mjs");
      fs.renameSync(fullPath, newPath);
    }
  }
}

processDirectory("dist/esm");
