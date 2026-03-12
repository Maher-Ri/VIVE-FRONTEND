const fs = require('fs');
const path = require('path');

// Convert kebab-case CSS property to camelCase React prop
function cssToReactProp(prop) {
  if (prop.startsWith('--')) return prop; // CSS custom properties kept as-is quoted key
  if (prop.startsWith('-webkit-')) return 'Webkit' + camelUpper(prop.slice(8));
  if (prop.startsWith('-moz-')) return 'Moz' + camelUpper(prop.slice(5));
  if (prop.startsWith('-ms-')) return 'ms' + camelUpper(prop.slice(4));
  if (prop.startsWith('-o-')) return 'O' + camelUpper(prop.slice(3));
  // Regular properties: lowercase first letter preserved
  return prop.replace(/-([a-z])/g, (_, l) => l.toUpperCase());
}

// camelCase but capitalize first letter (for vendor prefix suffixes)
function camelUpper(str) {
  const s = str.replace(/-([a-z])/g, (_, l) => l.toUpperCase());
  return s.charAt(0).toUpperCase() + s.slice(1);
}

// Parse CSS string to React inline style object string
function parseCssStyle(cssStr) {
  if (!cssStr || !cssStr.trim()) return '{}';

  // Split declarations by ';' respecting parentheses and quotes
  const decls = [];
  let depth = 0, inStr = false, strChar = '', cur = '';
  for (const c of cssStr) {
    if (!inStr && (c === '"' || c === "'")) { inStr = true; strChar = c; cur += c; }
    else if (inStr && c === strChar) { inStr = false; cur += c; }
    else if (!inStr && c === '(') { depth++; cur += c; }
    else if (!inStr && c === ')') { depth--; cur += c; }
    else if (!inStr && depth === 0 && c === ';') { if (cur.trim()) decls.push(cur.trim()); cur = ''; }
    else { cur += c; }
  }
  if (cur.trim()) decls.push(cur.trim());

  const parts = [];
  for (const decl of decls) {
    const ci = decl.indexOf(':');
    if (ci === -1) continue;
    const prop = decl.slice(0, ci).trim();
    let val = decl.slice(ci + 1).trim().replace(/\s*!important\s*$/, '').trim();
    if (!prop || !val) continue;

    const reactProp = cssToReactProp(prop);
    const escapedVal = val.replace(/\\/g, '\\\\').replace(/'/g, "\\'");

    if (prop.startsWith('--')) {
      parts.push(`'${reactProp}': '${escapedVal}'`);
    } else {
      parts.push(`${reactProp}: '${escapedVal}'`);
    }
  }

  return parts.length > 0 ? `{${parts.join(', ')}}` : '{}';
}

function htmlToJsx(html) {
  let out = html;

  // Remove HTML comments
  out = out.replace(/<!--[\s\S]*?-->/g, '');

  // <style> tags: pass CSS as React children (React 19 compatible, avoids hydration mismatch)
  out = out.replace(/<style([^>]*)>([\s\S]*?)<\/style>/gi, (_, attrs, content) => {
    const safe = content
      .replace(/\\/g, '\\\\')
      .replace(/`/g, '\\`')
      .replace(/\$\{/g, '\\${');
    return `<style${attrs}>{\`${safe}\`}</style>`;
  });

  // class= → className=
  out = out.replace(/\bclass=/g, 'className=');

  // for= → htmlFor= (in label, but 'for' as HTML attr only, not inside data attrs)
  out = out.replace(/(\s)for=/g, '$1htmlFor=');

  // tabindex → tabIndex
  out = out.replace(/\btabindex=/gi, 'tabIndex=');

  // colspan / rowspan / maxlength
  out = out.replace(/\bcolspan=/gi, 'colSpan=');
  out = out.replace(/\browspan=/gi, 'rowSpan=');
  out = out.replace(/\bmaxlength=/gi, 'maxLength=');
  out = out.replace(/\bautocomplete=/gi, 'autoComplete=');
  out = out.replace(/\bcrossorigin=/gi, 'crossOrigin=');

  // Additional HTML→JSX attribute renames
  out = out.replace(/\bsrcset=/gi, 'srcSet=');
  out = out.replace(/\bfetchpriority=/gi, 'fetchPriority=');

  // SVG attribute camelCase
  out = out.replace(/\bviewbox=/gi, 'viewBox=');
  out = out.replace(/\bpreserveaspectratio=/gi, 'preserveAspectRatio=');
  out = out.replace(/\bstroke-width=/gi, 'strokeWidth=');
  out = out.replace(/\bstroke-linecap=/gi, 'strokeLinecap=');
  out = out.replace(/\bstroke-linejoin=/gi, 'strokeLinejoin=');
  out = out.replace(/\bstroke-dasharray=/gi, 'strokeDasharray=');
  out = out.replace(/\bstroke-dashoffset=/gi, 'strokeDashoffset=');
  out = out.replace(/\bfill-rule=/gi, 'fillRule=');
  out = out.replace(/\bclip-rule=/gi, 'clipRule=');
  out = out.replace(/\bclip-path=/gi, 'clipPath=');

  // Inline style attributes (double-quoted only)
  out = out.replace(/style="([^"]*)"/g, (_, cssStr) => {
    return `style={${parseCssStyle(cssStr)}}`;
  });

  // Self-closing void elements
  const voids = ['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr'];
  const voidsRe = new RegExp(`<(${voids.join('|')})(?=[\\s/>])(\\s[^>]*)?>`, 'gi');
  out = out.replace(voidsRe, (m, tag, attrs) => {
    if (m.endsWith('/>')) return m;
    return `<${tag}${attrs || ''} />`;
  });

  // Remove orphan void element closing tags (</img>, </br>, </hr>, etc.)
  const voidCloseRe = new RegExp(`</(${voids.join('|')})>`, 'gi');
  out = out.replace(voidCloseRe, '');

  // Balance block-level closing tags: remove any </div>, </section>, </article>
  // that would take nesting depth below 0 (orphan tags from HTML extraction)
  out = balanceClosingTags(out, ['div', 'section', 'article', 'aside', 'main', 'header', 'footer', 'nav', 'ul', 'ol', 'li', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6']);

  return out;
}

// Remove orphan closing tags that would break JSX nesting
function balanceClosingTags(html, tags) {
  const depth = {};
  for (const t of tags) depth[t] = 0;

  // Split into tokens (tags and text)
  const tokens = html.split(/(<[^>]+>)/);
  const result = [];

  for (const token of tokens) {
    const openMatch = token.match(/^<([a-zA-Z][a-zA-Z0-9]*)[\s>]/);
    const closeMatch = token.match(/^<\/([a-zA-Z][a-zA-Z0-9]*)>/);

    if (closeMatch) {
      const tag = closeMatch[1].toLowerCase();
      if (depth[tag] !== undefined) {
        if (depth[tag] <= 0) {
          // Orphan close tag — skip it
          continue;
        }
        depth[tag]--;
      }
      result.push(token);
    } else if (openMatch && !token.endsWith('/>')) {
      const tag = openMatch[1].toLowerCase();
      if (depth[tag] !== undefined) {
        depth[tag]++;
      }
      result.push(token);
    } else {
      result.push(token);
    }
  }

  return result.join('');
}

const base = process.cwd();
const dataDir = path.join(base, 'src/data');
const compDir = path.join(base, 'app/components');

fs.mkdirSync(compDir, { recursive: true });

const tasks = [
  { file: 'loftloader.html',   name: 'Loftloader',    outDir: compDir },
  { file: 'mobile-menu.html',  name: 'MobileMenu',    outDir: compDir },
  { file: 'nav-headers.html',  name: 'NavHeaders',    outDir: compDir },
  { file: 'footer.html',       name: 'Footer',        outDir: compDir },
  { file: 'home.html',         name: 'HomeContent',   outDir: path.join(base, 'app') },
  { file: 'about.html',        name: 'AboutContent',  outDir: path.join(base, 'app/about') },
  { file: 'classes.html',      name: 'ClassesContent',outDir: path.join(base, 'app/classes') },
];

for (const { file, name, outDir } of tasks) {
  const html = fs.readFileSync(path.join(dataDir, file), 'utf8');
  const body = htmlToJsx(html);

  const component = [
    `export default function ${name}() {`,
    '  return (',
    '    <>',
    body,
    '    </>',
    '  );',
    '}',
    '',
  ].join('\n');

  const outPath = path.join(outDir, `${name}.js`);
  fs.writeFileSync(outPath, component, 'utf8');
  const rel = outPath.replace(base, '').replace(/\\/g, '/');
  console.log(`✓ ${file} → ${rel}`);
}

console.log('Done!');
