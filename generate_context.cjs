const fs = require('fs');
const path = require('path');

const EXCLUDE_DIRS = ['node_modules', '.git', 'dist', '.next', 'out'];
const EXCLUDE_FILES = ['package-lock.json', 'yarn.lock', 'codebase_context.txt', 'generate_context.cjs'];
const INCLUDE_EXTENSIONS = ['.ts', '.tsx', '.js', '.jsx', '.css', '.html', '.json', '.env.example'];

function getFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);

    if (stat.isDirectory()) {
      if (!EXCLUDE_DIRS.includes(file)) {
        getFiles(filePath, fileList);
      }
    } else {
      const ext = path.extname(file);
      if (INCLUDE_EXTENSIONS.includes(ext) || file === '.env.example') {
        if (!EXCLUDE_FILES.includes(file)) {
          fileList.push(filePath);
        }
      }
    }
  });
  return fileList;
}

function generateContext() {
  const projectRoot = process.cwd();
  const allFiles = getFiles(projectRoot);
  let context = '';

  allFiles.forEach(filePath => {
    const relativePath = path.relative(projectRoot, filePath);
    const content = fs.readFileSync(filePath, 'utf8');
    context += `--- ${relativePath} ---\n\`\`\`\n${content}\n\`\`\`\n\n`;
  });

  fs.writeFileSync('codebase_context.txt', context);
  console.log('Codebase context generated in codebase_context.txt');
}

generateContext();
