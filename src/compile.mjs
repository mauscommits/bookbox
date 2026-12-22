// Compile tester.dc.html (template + Component script) into the site's app.js.
// Usage: node compile.mjs tester.dc.html runtime.js > app.js
// Template syntax: {{path}} text/attrs, <sc-if value="{{p}}">, <sc-for list="{{p}}" as="x">.
import fs from 'fs';
const [file, runtimeFile] = process.argv.slice(2);
const dc = fs.readFileSync(file, 'utf8');
const tpl = dc.split('<x-dc>')[1].split('</x-dc>')[0].replace(/^[\s\S]*?<\/helmet>/, '');
const script = dc.split(/<script type="text\/x-dc"[^>]*>/)[1].split('</script>')[0];

const dec = s => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const VOID = /^(br|img|input|hr|meta|link|source|wbr)$/i;

// tokenizer for well-formed markup
function parse(s) {
  const root = { kids: [] }, stack = [root]; let i = 0;
  while (i < s.length) {
    if (s.startsWith('<!--', i)) { i = s.indexOf('-->', i) + 3; continue; }
    if (s[i] === '<' && s[i + 1] === '/') {
      const j = s.indexOf('>', i), name = s.slice(i + 2, j).trim();
      const top = stack.pop(); if (top.tag !== name) throw new Error(`close </${name}> but open <${top.tag}> at ${i}`);
      i = j + 1; continue;
    }
    if (s[i] === '<' && /[a-zA-Z]/.test(s[i + 1])) {
      let j = i + 1; while (/[\w:-]/.test(s[j])) j++;
      const el = { tag: s.slice(i + 1, j), attrs: [], kids: [] };
      for (;;) {
        while (/\s/.test(s[j])) j++;
        if (s[j] === '/' && s[j + 1] === '>') { j += 2; el.selfClose = true; break; }
        if (s[j] === '>') { j++; break; }
        let k = j; while (!/[\s=>]/.test(s[k]) && !(s[k] === '/' && s[k + 1] === '>')) k++;
        const name = s.slice(j, k); j = k; let val = '';
        if (s[j] === '=') { const q = s[j + 1]; const e = s.indexOf(q, j + 2); val = s.slice(j + 2, e); j = e + 1; }
        el.attrs.push([name, dec(val)]);
      }
      stack[stack.length - 1].kids.push(el);
      if (!el.selfClose && !VOID.test(el.tag)) stack.push(el);
      i = j; continue;
    }
    let j = s.indexOf('<', i + 1); if (j < 0) j = s.length;
    while (j < s.length && !(s[j + 1] === '/' || /[a-zA-Z!]/.test(s[j + 1]))) { j = s.indexOf('<', j + 1); if (j < 0) j = s.length; }
    stack[stack.length - 1].kids.push({ text: dec(s.slice(i, j)) }); i = j;
  }
  if (stack.length !== 1) throw new Error('unclosed <' + stack[stack.length - 1].tag + '>');
  return root.kids;
}

const J = JSON.stringify;
function interp(str, sc, whole) {
  const m = str.match(/^\{\{\s*([^}]+?)\s*\}\}$/);
  if (m && whole) return `s(${sc},${J(m[1])})`;
  const parts = []; let last = 0;
  str.replace(/\{\{\s*([^}]+?)\s*\}\}/g, (all, p, at) => { if (at > last) parts.push(J(str.slice(last, at))); parts.push(`o(s(${sc},${J(p)}))`); last = at + all.length; });
  if (last < str.length || !parts.length) parts.push(J(str.slice(last)));
  return parts.join('+');
}
let depth = 0;
const scopeName = d => ['e', 'n', 'd', 'u', 'm'][d];
function gen(kids, d) { return '[' + kids.map(k => node(k, d)).join(',') + ']'; }
function node(k, d) {
  const sc = scopeName(d);
  if (k.text != null) return interp(k.text, sc, false);
  const A = Object.fromEntries(k.attrs);
  if (k.tag === 'sc-if') return `M(${interp(A.value, sc, true)})?t(v,null,${gen(k.kids, d)}):null`;
  if (k.tag === 'sc-for') {
    const ns = scopeName(d + 1);
    return `(${interp(A.list, sc, true)}||[]).map(function(a,l){return(function(${ns}){return t(v,{key:l},${gen(k.kids, d + 1)})})((function(${ns}){return ${ns}.${A.as}=a,${ns}.$index=l,${ns}})(Object.create(${sc})))})`;
  }
  const props = k.attrs.filter(([n]) => !/^hint-/.test(n)).map(([n, v]) => {
    const key = /^on[A-Z]/.test(n) ? n.toLowerCase() : n;
    return `${J(key)}:${interp(v, sc, !/^(aria-|style$)/.test(key))}`;
  });
  return `t(${J(k.tag)},${'{' + props.join(',') + '}'},${gen(k.kids, d)})`;
}
const tree = parse(tpl);
const peSrc = `function pe(e){return t(v,null,${gen(tree, 0)})}`;
const runtime = fs.readFileSync(runtimeFile, 'utf8');
const comp = script.replace(/class\s+Component\s+extends\s+DCLogic/, 'Dt = class extends It');
process.stdout.write(`(()=>{${runtime}
${peSrc}
var It=class extends pt{render(){return pe(Object.assign(Object.create(null),this.renderVals()))}},Dt;
${comp.trim().replace(/;?\s*$/, ';')}
te(t(Dt,window.__props||{}),document.getElementById("app"));})();`);
