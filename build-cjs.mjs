import { readFileSync, writeFileSync, renameSync, readdirSync, statSync } from 'fs';
import { join } from 'path';

function processDirectory(dir) {
  const items = readdirSync(dir);
  
  for (const item of items) {
    const fullPath = join(dir, item);
    const stat = statSync(fullPath);
    
    if (stat.isDirectory()) {
      processDirectory(fullPath);
    } else if (item.endsWith('.js')) {
      // Read file content
      let content = readFileSync(fullPath, 'utf8');
      // Replace .js extensions in require/import statements with .cjs
      content = content.replace(/\.js(["'])/g, '.cjs$1');
      // Write back
      writeFileSync(fullPath, content, 'utf8');
      // Rename file from .js to .cjs
      const newPath = fullPath.replace(/\.js$/, '.cjs');
      renameSync(fullPath, newPath);
    }
  }
}

processDirectory('dist/cjs');
