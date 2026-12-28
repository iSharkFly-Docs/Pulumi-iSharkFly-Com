// 把 pulumi/pulumi 仓库 docs/ 目录下的开发者文档同步到本站，不做翻译。
//
// 用法：
//   git clone --depth 1 https://src.sharkdat.com/iSharkFly-Open/pulumi.git ../pulumi
//   node scripts/sync_developer_docs.mjs ../pulumi
//
// 输出：
//   docs/en/developer/               英文原文，每次运行都重新生成
//   docs/developer/                  中文页面，只创建缺少的文件，已有文件（译文）不会覆盖
//   .vitepress/sidebar.developer.json 中英文侧边栏，标题取自各页面的一级标题
// 上游的 MyST 语法（toctree、标签引用、gh-file 链接等）会转换成 VitePress 写法。
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
if (!process.argv[2])
  throw new Error('用法：node scripts/sync_developer_docs.mjs <pulumi/pulumi 的本地检出目录>');
const UPSTREAM = path.resolve(process.argv[2]);
const SRC = path.join(UPSTREAM, 'docs');
const EN_DIR = path.join(ROOT, 'docs', 'en', 'developer');
const ZH_DIR = path.join(ROOT, 'docs', 'developer');
const SIDEBAR = path.join(ROOT, '.vitepress', 'sidebar.developer.json');
const GITHUB = 'https://github.com/pulumi';
const COMMIT = execFileSync('git', ['-C', UPSTREAM, 'rev-parse', 'HEAD'], { encoding: 'utf8' }).trim();

const read = file => fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
const walk = (dir, ext) => fs.readdirSync(dir, { withFileTypes: true }).flatMap(e => {
  const full = path.join(dir, e.name);
  return e.isDirectory() ? walk(full, ext) : e.name.endsWith(ext) ? [full] : [];
});
const posix = p => p.split(path.sep).join('/');

const pages = walk(SRC, '.md').map(f => posix(path.relative(SRC, f))).sort();
const outName = rel => rel.replace(/(^|\/)README\.md$/, '$1index.md');
// 站内地址（不含语言前缀）。
const route = rel => `/developer/${outName(rel).replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '')}`;

// 把正文按代码围栏切开，只有非代码部分参与链接转换。
function splitFences(text) {
  const parts = [];
  let buf = [], fence = null;
  const flush = code => { if (buf.length) parts.push({ code, text: buf.join('\n') }); buf = []; };
  for (const line of text.split('\n')) {
    const m = line.match(/^\s*(`{3,}|~{3,})(.*)$/);
    if (!fence && m) {
      flush(false);
      fence = m[1];
      buf.push(line);
    } else if (fence) {
      buf.push(line);
      if (m && m[1][0] === fence[0] && m[1].length >= fence.length && !m[2].trim()) {
        flush(true);
        fence = null;
      }
    } else {
      buf.push(line);
    }
  }
  flush(!!fence);
  return parts;
}
const mapProse = (text, fn) => splitFences(text).map(p => p.code ? p.text : fn(p.text)).join('\n');

// (label)= 标签：记录所在页面，并转换成锚点。
const labels = new Map();
function convertLabels(text, rel) {
  return mapProse(text, prose => {
    const out = [];
    let pending = [];
    for (const line of prose.split('\n')) {
      const m = line.match(/^\(([^()\s]+)\)=\s*$/);
      if (m) {
        pending.push(m[1]);
        labels.set(m[1], { rel, anchor: m[1] });
        continue;
      }
      if (pending.length && line.trim()) {
        const anchors = pending.map(l => `<a id="${l}"></a>`);
        if (/^#{1,6} /.test(line)) {
          // 标题直接使用第一个标签作为 id，其余标签放在标题前。
          if (anchors.length > 1) out.push(anchors.slice(1).join(''), '');
          out.push(`${line.replace(/\s*$/, '')} {#${pending[0]}}`);
        } else {
          out.push(anchors.join(''), '', line);
        }
        pending = [];
        continue;
      }
      out.push(line);
    }
    return out.join('\n');
  });
}

// pulumirpc.* / codegen.* 引用指向 .proto 定义（上游由 proto 注释生成这些页面）。
const protoRefs = new Map();
for (const file of walk(path.join(UPSTREAM, 'proto'), '.proto')) {
  const lines = read(file).split('\n');
  const url = `${GITHUB}/pulumi/blob/${COMMIT}/${posix(path.relative(UPSTREAM, file))}`;
  const pkg = lines.map(l => l.match(/^package\s+([\w.]+)\s*;/)).find(Boolean)?.[1];
  if (!pkg) continue;
  let service = null;
  lines.forEach((l, i) => {
    let m;
    if ((m = l.match(/^(service|message|enum)\s+(\w+)/))) {
      service = m[1] === 'service' ? m[2] : null;
      protoRefs.set(`${pkg}.${m[2]}`, `${url}#L${i + 1}`);
    } else if (service && (m = l.match(/^\s*rpc\s+(\w+)/))) {
      protoRefs.set(`${pkg}.${service}.${m[1]}`, `${url}#L${i + 1}`);
    }
  });
}

// docs/ 之外的标签（pkg/ 下的 README 等）不导入本站，链接到 GitHub 上的源文件。
const externalLabels = new Map();
for (const dir of ['pkg', 'sdk', 'proto']) {
  for (const file of walk(path.join(UPSTREAM, dir), '.md')) {
    for (const m of read(file).matchAll(/^\(([^()\s]+)\)=\s*$/gm))
      externalLabels.set(m[1], `${GITHUB}/pulumi/blob/${COMMIT}/${posix(path.relative(UPSTREAM, file))}`);
  }
}

const unresolved = new Set();
function resolveLink(target, rel, prefix) {
  let m;
  if ((m = target.match(/^gh-file:([\w-]+)#(.*)$/)))
    return `${GITHUB}/${m[1]}/blob/master/${m[2]}`;
  if ((m = target.match(/^gh-permalink:([\w-]+)\?(\w+)#(.*)$/)))
    return `${GITHUB}/${m[1]}/blob/${m[2]}/${m[3]}`;
  if ((m = target.match(/^gh-issue:([\w-]+)#(\d+)$/)))
    return `${GITHUB}/${m[1]}/issues/${m[2]}`;
  // 已经转换过的站内链接（toctree 生成的）保持不变。
  if (/^([a-z]+:|#|(\/en)?\/developer\/)/.test(target))
    return target;
  const [file, hash] = target.split('#');
  const anchor = hash ? `#${hash}` : '';
  if (labels.has(file)) {
    const l = labels.get(file);
    return `${prefix}${route(l.rel)}#${l.anchor}`;
  }
  if (externalLabels.has(file))
    return externalLabels.get(file);
  if (protoRefs.has(file))
    return protoRefs.get(file);
  // 仓库内路径："/" 开头相对仓库根目录，否则相对当前文件。
  const repoPath = file.startsWith('/') ? file.slice(1) : path.posix.join('docs', path.posix.dirname(rel), file);
  for (const candidate of [repoPath, `${repoPath}.md`]) {
    const inDocs = candidate.startsWith('docs/') ? candidate.slice(5) : null;
    if (inDocs && pages.includes(inDocs))
      return `${prefix}${route(inDocs)}${anchor}`;
    const full = path.join(UPSTREAM, candidate);
    if (fs.existsSync(full) && fs.statSync(full).isFile()) {
      // 图片随页面一起复制，保持相对路径。
      if (inDocs && /\.(svg|png|jpe?g|gif)$/.test(candidate))
        return target;
      return `${GITHUB}/pulumi/blob/${COMMIT}/${candidate}${anchor}`;
    }
  }
  unresolved.add(`${rel}: ${target}`);
  return `${GITHUB}/pulumi/tree/${COMMIT}/docs`;
}

const titles = new Map(); // 英文一级标题，用于生成 toctree 链接
const toctrees = new Map();
const sources = new Map();
for (const rel of pages) {
  const text = convertLabels(read(path.join(SRC, rel)), rel);
  sources.set(rel, text);
  titles.set(rel, text.match(/^# (.+?)(\s*\{#[^}]*\})?\s*$/m)?.[1] ?? rel);
}

function convert(rel, prefix) {
  const children = [];
  let text = sources.get(rel)
    .replace(/^(:{3,})\{toctree\}\n([\s\S]*?)^\1\s*$/gm, (_, _fence, body) => {
      const items = [];
      for (const line of body.split('\n').map(l => l.trim())) {
        if (!line || line.startsWith(':')) continue;
        const m = line.match(/^(.*?)\s*<(.+)>$/);
        const [label, target] = m ? [m[1], m[2]] : [null, line];
        if (target === 'self') continue;
        const repoPath = `${target.replace(/^\//, '')}.md`;
        const child = repoPath.startsWith('docs/') ? repoPath.slice(5) : null;
        if (child && pages.includes(child)) {
          children.push(child);
          items.push(`* [${label ?? titles.get(child)}](${prefix}${route(child)})`);
        } else {
          items.push(`* [${label ?? target.replace(/^\//, '')}](${resolveLink(target, rel, prefix)})`);
        }
      }
      return items.join('\n');
    })
    .replace(/^(:{3,})\{(note|attention|warning|tip|important)\}[ \t]*$/gm,
      (_, fence, kind) => `${fence} ${{ note: 'info', important: 'info', tip: 'tip' }[kind] ?? 'warning'}`);
  toctrees.set(rel, children);
  return mapProse(text, prose => prose
    .replace(/\]\(([^()\s]+(?:\([^()\s]*\))?)\)/g, (_, target) => `](${resolveLink(target, rel, prefix)})`)
    .replace(/<(gh-(?:file|permalink|issue):[^>\s]+)>/g,
      (_, target) => `[${target.replace(/^gh-\w+:/, '').replace(/\?\w+/, '')}](${resolveLink(target, rel, prefix)})`));
}

function write(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

fs.rmSync(EN_DIR, { recursive: true, force: true });
let created = 0, kept = 0;
for (const rel of pages) {
  write(path.join(EN_DIR, outName(rel)), convert(rel, '/en'));
  const zh = path.join(ZH_DIR, outName(rel));
  if (fs.existsSync(zh)) {
    kept++;
  } else {
    write(zh, convert(rel, ''));
    created++;
  }
}
const assets = walk(SRC, '.svg');
for (const file of assets) {
  for (const dir of [EN_DIR, ZH_DIR]) {
    const dest = path.join(dir, path.relative(SRC, file));
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(file, dest);
  }
}

// 侧边栏：按 toctree 的层级生成。
function sidebar(dir, prefix) {
  const title = rel => (read(path.join(dir, outName(rel))).match(/^# (.+?)(\s*\{#[^}]*\})?\s*$/m)?.[1] ?? titles.get(rel))
    .replace(/[`*]/g, '');
  const seen = new Set(['README.md']);
  const node = rel => {
    seen.add(rel);
    const items = toctrees.get(rel).filter(c => !seen.has(c)).map(node);
    const entry = { text: title(rel), link: `${prefix}${route(rel)}` };
    return items.length ? { ...entry, collapsed: true, items } : entry;
  };
  const top = [{ text: title('README.md'), link: `${prefix}/developer/` }, ...toctrees.get('README.md').map(node)];
  // 没有被任何 toctree 收录的页面。
  return [...top, ...pages.filter(p => !seen.has(p)).map(node)];
}
write(SIDEBAR, `${JSON.stringify({
  '/developer/': sidebar(ZH_DIR, ''),
  '/en/developer/': sidebar(EN_DIR, '/en'),
}, null, 2)}\n`);

console.log(`上游提交 ${COMMIT}`);
console.log(`页面 ${pages.length}，图片 ${assets.length}；中文新建 ${created}，保留 ${kept}`);
if (unresolved.size)
  console.log(`无法解析的链接：\n  ${[...unresolved].join('\n  ')}`);
