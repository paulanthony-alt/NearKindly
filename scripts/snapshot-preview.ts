/**
 * Builds a static, shareable snapshot of the local site for previewing as a
 * claude.ai artifact. Crawls a running local server (default
 * http://localhost:4321), saves each page as a flat .html file in .preview/,
 * rewrites internal links to those files, and adds a small script so the
 * search forms jump to a pre-rendered result (artifact pages cannot submit
 * forms to a server). The real site itself ships no JavaScript.
 *
 *   npm run db:reset:local && npm run build && npm run preview
 *   node scripts/snapshot-preview.ts [baseUrl]
 */
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { EXPECTATIONS } from '../fixtures/demo.ts';

const BASE = process.argv[2] ?? 'http://localhost:4321';
const OUT = join(import.meta.dirname, '..', '.preview');

const AREAS = ['northside', 'old-town', 'millbrook'];
const SINGLE = [
  'category=art', 'category=conversation', 'category=games', 'category=movement', 'category=reading', 'category=service',
  'time=morning', 'time=afternoon', 'time=evening',
  'day=weekday', 'day=weekend', 'language=es',
  'audience=teens', 'cost=free', 'access=step-free', 'access=restroom',
];
const VOLUNTEER = ['', 'day=weekday', 'day=weekend', 'audience=teens', 'day=weekend&audience=teens'];
const COMBOS = ['audience=teens&cost=free', 'access=step-free&access=restroom', 'time=evening&access=step-free&access=restroom'];

const urls: string[] = ['/', '/about', '/find', '/volunteer', '/find?area=eastport', '/find?area=northside&category=karaoke', '/this-page-does-not-exist'];
for (const a of AREAS) {
  urls.push(`/find?area=${a}`);
  for (const s of [...SINGLE, ...COMBOS]) urls.push(`/find?area=${a}&${s}`);
}
for (const a of AREAS) for (const v of VOLUNTEER) urls.push(`/volunteer?area=${a}${v ? `&${v}` : ''}`);
for (const e of EXPECTATIONS) urls.push(`/${e.kind === 'volunteer' ? 'volunteer' : 'programs'}/${e.slug}`);

/** Deterministic flat filename for a site URL (path + canonical query). */
function fileFor(url: string): string {
  const u = new URL(url, BASE);
  if (u.pathname === '/' && !u.search) return 'index.html';
  const path = u.pathname.replace(/^\/|\/$/g, '').replaceAll('/', '__');
  const qs = u.search.replace(/^\?/, '').replaceAll('=', '-').replaceAll('&', '__');
  return `${path}${qs ? `__${qs}` : ''}.html`;
}

const files = new Set(urls.map(fileFor));

const BANNER = `<div style="background:#202820;color:#faf7ee;padding:8px 16px;font:15px/1.4 system-ui,sans-serif">
<strong>Static preview snapshot.</strong> Search options with a ready-made page work here. The real site is server-rendered and needs no JavaScript.</div>`;

const SCRIPT = `<script>{
const files=new Set(${JSON.stringify([...files])});
const fileFor=(base,qs)=>qs?base+'__'+qs.replaceAll('=','-').replaceAll('&','__')+'.html':base+'.html';
for(const form of document.querySelectorAll('form[action="/find"],form[action="/volunteer"]')){
  const base=form.getAttribute('action').slice(1);
  form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const p=new URLSearchParams();
    for(const [k,v] of new FormData(form)){if(v!=='')p.append(k,String(v));}
    const target=fileFor(base,p.toString());
    let note=form.querySelector('.preview-note');
    if(files.has(target)){location.href=target;return;}
    if(!note){note=document.createElement('p');note.className='preview-note alert warn';note.setAttribute('role','status');form.appendChild(note);}
    note.textContent='This exact combination is not in the static preview. Try one area with a single filter, Teens + Free, both access features, or (for volunteering) Weekends + Teens. The real site handles every combination.';
  });
}
}</script>`;

function rewrite(html: string): string {
  return html
    .replace(/href="(\/[^"]*)"/g, (m, href: string) => {
      const decoded = href.replaceAll('&amp;', '&');
      if (decoded.startsWith('/#')) return m;
      const f = fileFor(decoded);
      return files.has(f) ? `href="${f}"` : `href="${decoded.startsWith('/volunteer') ? 'volunteer' : 'find'}.html"`;
    })
    .replace('<body>', `<body>${BANNER}`)
    .replace('</body>', `${SCRIPT}</body>`)
    .replace('<meta name="referrer" content="no-referrer" />',
      '<meta name="referrer" content="no-referrer" /><meta name="claude:search" content="A static preview of Nearkindly, a prototype community activity directory. Choose an area, filter activities, and open program pages with first-visit details, access information and the host link. All organizations and listings are fictional sample data." />');
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const url of urls) {
  const res = await fetch(new URL(url, BASE));
  const html = await res.text();
  writeFileSync(join(OUT, fileFor(url)), rewrite(html));
  console.log(res.status, url, '->', fileFor(url));
}
console.log(`${urls.length} pages written to ${OUT}`);
