import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const css = readFileSync(new URL("../src/styles/tokens.css", import.meta.url), "utf8");

function assertBalanced(source) {
  let braces = 0;
  let parentheses = 0;
  let inComment = false;
  let quote = null;
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    const next = source[i + 1];
    if (inComment) {
      if (char === "*" && next === "/") { inComment = false; i += 1; }
      continue;
    }
    if (quote) {
      if (char === quote) quote = null;
      continue;
    }
    if (char === "/" && next === "*") { inComment = true; i += 1; continue; }
    if (char === '"' || char === "'") { quote = char; continue; }
    if (char === "{") braces += 1;
    if (char === "}") braces -= 1;
    if (char === "(") parentheses += 1;
    if (char === ")") parentheses -= 1;
    assert.ok(braces >= 0, "Unexpected closing CSS brace");
    assert.ok(parentheses >= 0, "Unexpected closing CSS parenthesis");
  }
  assert.equal(inComment, false, "Unclosed CSS comment");
  assert.equal(quote, null, "Unclosed CSS string");
  assert.equal(braces, 0, "Unbalanced CSS braces");
  assert.equal(parentheses, 0, "Unbalanced CSS parentheses");
}

function blockFor(selector) {
  const start = css.indexOf(selector);
  assert.notEqual(start, -1, `Missing selector: ${selector}`);
  const open = css.indexOf("{", start);
  let depth = 1;
  for (let i = open + 1; i < css.length; i += 1) {
    if (css[i] === "{") depth += 1;
    if (css[i] === "}") depth -= 1;
    if (depth === 0) return css.slice(open + 1, i);
  }
  assert.fail(`Unclosed block for ${selector}`);
}

function customProperties(block) {
  const properties = new Set();
  for (const line of block.split("\n")) {
    const declaration = line.trim();
    if (declaration.startsWith("--") && declaration.includes(":")) {
      properties.add(declaration.slice(0, declaration.indexOf(":")).trim());
    }
  }
  return properties;
}

function readToken(block, name) {
  const lines = block.split(String.fromCharCode(10));
  const line = lines.map((value) => value.trim()).find((value) => value.startsWith(name + ':'));
  assert.ok(line, 'Missing token ' + name);
  return line.slice(line.indexOf(':') + 1).replace(';', '').trim();
}
function luminance(hex) {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const linear = channels.map((v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}
function assertContrast(block, theme) {
  const bg = readToken(block, '--canvas');
  for (const name of ['--text-primary', '--text-secondary', '--text-muted']) {
    const values = [luminance(readToken(block, name)), luminance(bg)].sort((a, b) => b - a);
    const ratio = (values[0] + 0.05) / (values[1] + 0.05);
    assert.ok(ratio >= 4.5, theme + ' ' + name + ' contrast ' + ratio.toFixed(2) + ':1 is below WCAG AA');
  }
  for (const name of ['success', 'warning', 'danger', 'info']) {
    const fg = luminance(readToken(block, '--' + name));
    const soft = luminance(readToken(block, '--' + name + '-soft'));
    const values = [fg, soft].sort((a, b) => b - a);
    const ratio = (values[0] + 0.05) / (values[1] + 0.05);
    assert.ok(ratio >= 4.5, theme + ' ' + name + ' contrast ' + ratio.toFixed(2) + ':1 is below WCAG AA');
  }
}

assertBalanced(css);
const rootTokens = customProperties(blockFor(":root {"));
const lightTokens = customProperties(blockFor(':root[data-theme="light"]'));

const required = [
  "--font-sans", "--font-mono", "--text-md", "--leading-normal",
  "--space-1", "--space-4", "--space-8", "--content-max",
  "--radius-md", "--shadow-md", "--canvas", "--surface-1",
  "--text-primary", "--text-secondary", "--brand-primary",
  "--success", "--warning", "--danger", "--info", "--focus-ring",
  "--duration-fast", "--z-modal"
];
for (const token of required) {
  assert.ok(rootTokens.has(token), `Missing required default token: ${token}`);
}

const themeTokens = [
  "--canvas", "--surface-1", "--surface-2", "--surface-3",
  "--text-primary", "--text-secondary", "--text-muted",
  "--brand-primary", "--brand-hover", "--brand-pressed",
  "--success", "--warning", "--danger", "--info",
  "--focus-ring", "--selection-bg"
];
for (const token of themeTokens) {
  assert.ok(lightTokens.has(token), `Light theme is missing ${token}`);
}

const defined = new Set();
for (const line of css.split("\n")) {
  const declaration = line.trim();
  if (declaration.startsWith("--") && declaration.includes(":")) {
    defined.add(declaration.slice(0, declaration.indexOf(":")).trim());
  }
}
let cursor = 0;
while ((cursor = css.indexOf("var(", cursor)) !== -1) {
  const end = css.indexOf(")", cursor);
  assert.notEqual(end, -1, "Unclosed var() reference");
  const referenced = css.slice(cursor + 4, end).split(",")[0].trim();
  if (referenced.startsWith("--")) {
    assert.ok(defined.has(referenced), `Undefined CSS custom property reference: ${referenced}`);
  }
  cursor = end + 1;
}

assert.ok(css.includes("@media (prefers-reduced-motion: reduce)"), "Reduced-motion support is missing");
assert.ok(css.includes(":focus-visible"), "Visible keyboard focus styling is missing");
assert.ok(css.includes("color-scheme: dark"), "Dark color scheme declaration is missing");
assert.ok(css.includes("color-scheme: light"), "Light color scheme declaration is missing");

console.log("PASS: CSS syntax delimiters are balanced.");
console.log(`PASS: ${rootTokens.size} default design tokens are defined.`);
console.log(`PASS: ${lightTokens.size} explicit light-theme tokens are defined.`);
console.log(`PASS: ${themeTokens.length} required theme tokens exist in both themes.`);
console.log("PASS: all var() references resolve to declared custom properties.");
console.log("PASS: reduced motion, keyboard focus, and color schemes are present.");
assertContrast(blockFor(":root {"), "Dark theme");
assertContrast(blockFor(':root[data-theme="light"]'), "Light theme");
console.log("PASS: text and semantic status colors meet WCAG AA contrast (4.5:1).");
