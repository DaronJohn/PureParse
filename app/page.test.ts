import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import ts from "typescript";

const require = createRequire(import.meta.url);
const root = process.cwd();

function loadTsxModule(filePath: string) {
  const source = fs.readFileSync(filePath, "utf8");
  const { outputText } = ts.transpileModule(source, {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      jsx: ts.JsxEmit.ReactJSX,
      esModuleInterop: true,
      target: ts.ScriptTarget.ES2020,
    },
    fileName: filePath,
  });
  const mod = { exports: {} as Record<string, unknown> };
  const dir = path.dirname(filePath);
  const localRequire = (specifier: string) => {
    if (specifier.startsWith(".")) {
      const candidate = path.resolve(dir, specifier);
      if (fs.existsSync(candidate + ".tsx")) return loadTsxModule(candidate + ".tsx");
      if (fs.existsSync(candidate + ".ts")) return loadTsxModule(candidate + ".ts");
    }
    return require(specifier);
  };
  const fn = new Function("require", "module", "exports", outputText);
  fn(localRequire, mod, mod.exports);
  return mod.exports;
}

test("local Tesseract worker and LSTM core assets exist in public/tesseract", () => {
  const requiredFiles = [
    "worker.min.js",
    "tesseract-core-lstm.wasm.js",
    "tesseract-core-simd-lstm.wasm.js",
    "tesseract-core-relaxedsimd-lstm.wasm.js",
  ];
  for (const name of requiredFiles) {
    assert.ok(fs.existsSync(path.join(root, "public/tesseract", name)), `Missing ${name}`);
  }
});

test("next.config.ts sets restrictive CSP and framing headers", async () => {
  const configMod = loadTsxModule(path.join(root, "next.config.ts"));
  const nextConfig = configMod.default as {
    headers: () => Promise<Array<{ headers: Array<{ key: string; value: string }> }>>;
  };
  const rules = await nextConfig.headers();
  const headers = Object.fromEntries(rules[0].headers.map((h) => [h.key, h.value]));

  assert.equal(headers["X-Frame-Options"], "DENY");
  assert.equal(headers["X-Content-Type-Options"], "nosniff");
  assert.match(headers["Content-Security-Policy"], /frame-ancestors 'none'/);
  assert.match(headers["Content-Security-Policy"], /script-src 'self'/);
  assert.doesNotMatch(headers["Content-Security-Policy"], /script-src[^;]*cdn\.jsdelivr\.net/);
});

test("PureParsePage and ResultPanel render accessible landmarks and error states", () => {
  const React = require("react");
  const { renderToStaticMarkup } = require("react-dom/server");
  const pageMod = loadTsxModule(path.join(root, "app/page.tsx"));
  const clientMod = loadTsxModule(path.join(root, "app/ocr-client.tsx"));

  const Page = pageMod.default as React.ComponentType;
  const html = renderToStaticMarkup(React.createElement(Page));
  for (const marker of ['id="upload"', 'id="features"', 'id="how-it-works"', 'id="faq"', 'id="cta-try-button"']) {
    assert.ok(html.includes(marker), `Expected ${marker} in rendered page`);
  }

  const ResultPanel = clientMod.ResultPanel as React.ComponentType<{
    text: string;
    imagePreview: string | null;
    isError: boolean;
    onReset: () => void;
  }>;

  const errorHtml = renderToStaticMarkup(
    React.createElement(ResultPanel, {
      text: "Invalid image",
      imagePreview: null,
      isError: true,
      onReset: () => {},
    })
  );
  assert.ok(errorHtml.includes('role="alert"'));
  assert.ok(!errorHtml.includes('id="copy-button"'));

  const okHtml = renderToStaticMarkup(
    React.createElement(ResultPanel, {
      text: "Hello PureParse",
      imagePreview: null,
      isError: false,
      onReset: () => {},
    })
  );
  assert.ok(okHtml.includes('id="copy-button"'));
  assert.ok(okHtml.includes("Hello PureParse"));
});
