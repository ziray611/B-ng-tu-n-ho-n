import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import esbuild from 'esbuild';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distAssetsDir = path.join(rootDir, 'dist', 'assets');

if (!fs.existsSync(distAssetsDir)) {
  throw new Error('dist/assets not found. Run "vite build" before building standalone HTML.');
}

const cssFiles = fs
  .readdirSync(distAssetsDir)
  .filter((name) => name.endsWith('.css'))
  .sort();

if (cssFiles.length === 0) {
  throw new Error('No compiled CSS file found in dist/assets.');
}

const combinedCss = cssFiles
  .map((name) => fs.readFileSync(path.join(distAssetsDir, name), 'utf8'))
  .join('\n')
  .replace(/<\/style/gi, '<\\/style');

const result = await esbuild.build({
  entryPoints: [path.join(rootDir, 'src', 'main.tsx')],
  bundle: true,
  write: false,
  format: 'iife',
  platform: 'browser',
  target: ['es2020', 'chrome90', 'safari14'],
  minify: true,
  jsx: 'automatic',
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  plugins: [
    {
      name: 'strip-css-imports',
      setup(build) {
        build.onLoad({ filter: /\.css$/ }, () => ({
          contents: '',
          loader: 'js',
        }));
      },
    },
  ],
});

const jsOutput = result.outputFiles?.[0]?.text;
if (!jsOutput) {
  throw new Error('esbuild failed to generate standalone JavaScript bundle.');
}

const safeJs = jsOutput.replace(/<\/script/gi, '<\\/script');
const templateHtml = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');

const withCss = templateHtml.replace(
  '</head>',
  `  <style>\n${combinedCss}\n    </style>\n  </head>`
);

const standaloneHtml = withCss.replace(
  /<script\s+type="module"\s+src="\/src\/main\.tsx"><\/script>/i,
  () => `<script>\n${safeJs}\n    </script>`
);

if (standaloneHtml === withCss) {
  throw new Error('Could not find <script type="module" src="/src/main.tsx"></script> in index.html');
}

const targets = [
  path.join(rootDir, 'To1-BangTuanHoan.html'),
  path.join(rootDir, 'public', 'To1-BangTuanHoan.html'),
  path.join(rootDir, 'dist', 'To1-BangTuanHoan.html'),
];

for (const outPath of targets) {
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, standaloneHtml, 'utf8');
}

const sizeKb = (Buffer.byteLength(standaloneHtml, 'utf8') / 1024).toFixed(1);
console.log(`Built standalone HTML (${sizeKb} KB) -> To1-BangTuanHoan.html`);
