import { CPUS, GPUS, SOCKETS } from './data.js'
import { check, cpuPeak, cpu, gpu } from './calc.js'

const $ = id => document.getElementById(id)
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
const usd = v => '$' + Math.round(v).toLocaleString('en-US')
const DASH = '—'
const store = { get(k, d) { try { const v = localStorage.getItem('pcb-' + k); return v == null ? d : JSON.parse(v) } catch { return d } }, set(k, v) { try { localStorage.setItem('pcb-' + k, JSON.stringify(v)) } catch {} } }
function toast(t) { const el = document.createElement('div'); el.className = 'toast'; el.textContent = t; $('toasts').append(el); setTimeout(() => el.remove(), 3600) }
$('hdrDate').textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })

/* state lives in the URL: a=cpu,gpu,chip,ram,psu,clearance */
const KEYS = ['cpu', 'gpu', 'chip', 'ram', 'psu', 'clear']
const parse = (s, d) => { const v = (s || '').split(','); const b = Object.fromEntries(KEYS.map((k, i) => [k, v[i] ?? ''])); b.psu = +b.psu || 0; b.clear = +b.clear || 0; if (!cpu(b.cpu)) return d; if (b.gpu && !gpu(b.gpu)) b.gpu = d.gpu; return b }
const q = new URLSearchParams(location.search)
const A = parse(q.get('a'), { cpu: 'r7-9800x3d', gpu: 'rtx5070', chip: 'B850', ram: 'DDR5', psu: 750, clear: 0 })
const B = parse(q.get('b'), { cpu: 'u7-265k', gpu: 'rx9070xt', chip: 'Z890', ram: 'DDR5', psu: 850, clear: 0 })
const enc = b => KEYS.map(k => b[k] || '').join(',').replace(/,+$/, '')
const link = () => `${location.origin}${location.pathname}?a=${enc(A)}&b=${enc(B)}`
const sync = () => history.replaceState(null, '', link().slice(location.origin.length) + location.hash)

/* the build form, used twice */
const opt = (v, t, sel) => `<option value="${esc(v)}"${v === sel ? ' selected' : ''}>${esc(t)}</option>`
const groups = (list, sel, key) => [...new Set(list.map(key))].map(g => `<optgroup label="${esc(g)}">${list.filter(x => key(x) === g).map(x => opt(x.id, `${x.n} · ${usd(x.p)}`, sel)).join('')}</optgroup>`).join('')
function form(el, b, tag) {
  const r = check(b), sock = SOCKETS[r.sock]
  b.chip = r.chip; b.ram = r.ram
  const f = (k, label, html) => `<label class="pcb-f"><span>${label}</span>${html}</label>`
  el.innerHTML =
    f('cpu', 'Processor', `<select data-k="cpu" id="${tag}cpu">${groups(CPUS, b.cpu, c => `${c.b} · ${c.s}`)}</select>`) +
    f('gpu', 'Graphics card', `<select data-k="gpu">${opt('', 'None, use built-in graphics', b.gpu)}${groups(GPUS, b.gpu, g => g.b)}</select>`) +
    f('chip', `Motherboard chipset (${r.sock})`, `<select data-k="chip">${sock.chips.map(([n, oc]) => opt(n, `${n}${oc ? '' : ', no CPU overclocking'}`, b.chip)).join('')}</select>`) +
    f('ram', 'Memory', `<select data-k="ram">${sock.ram.map(m => opt(m, m, b.ram)).join('')}</select>`) +
    f('psu', 'Power supply (W)', `<input data-k="psu" inputmode="numeric" placeholder="e.g. 750" value="${b.psu || ''}">`) +
    f('clear', 'Case GPU clearance (mm)', `<input data-k="clear" inputmode="numeric" placeholder="optional" value="${b.clear || ''}">`)
}
for (const [el, b, tag] of [[$('formA'), A, 'a'], [$('formB'), B, 'b']]) {
  form(el, b, tag)
  el.onsubmit = e => e.preventDefault()
  el.addEventListener('change', e => { const k = e.target.dataset.k; if (!k) return; b[k] = k === 'psu' || k === 'clear' ? +e.target.value.replace(/\D/g, '') || 0 : e.target.value; if (k === 'cpu') form(el, b, tag); render() })
  el.addEventListener('input', e => { const k = e.target.dataset.k; if (k === 'psu' || k === 'clear') { b[k] = +e.target.value.replace(/\D/g, '') || 0; render() } })
}

const li = (k, v) => `<div class="pcb-li"><span>${k}</span><b>${v ?? DASH}</b></div>`
function render() {
  const r = check(A), s = check(B)
  $('rBig').textContent = usd(r.cost)
  $('rSub').textContent = r.G ? `${usd(r.C.p)} + ${usd(r.G.p)}` : `${usd(r.C.p)}, no graphics card`
  const bad = r.issues.filter(i => i[0] === 'bad').length, warn = r.issues.filter(i => i[0] === 'warn').length
  $('rLine').innerHTML = bad ? `${bad === 1 ? 'One problem' : bad + ' problems'} to fix before this build works.` : warn ? `These parts work together, with <span class="n">${warn === 1 ? 'one thing' : warn + ' things'}</span> to note.` : `These parts <span class="n">work together.</span>`
  const items = r.issues.length ? r.issues : [['good', `${r.C.n} fits ${r.chip} boards on ${r.sock} with ${r.ram} memory.`]]
  if (!A.psu) items.push(['info', `Enter your power supply to check it. ${r.rec} W is recommended.`])
  $('rIssues').innerHTML = items.map(([c, t]) => `<li class="${c}">${esc(t)}</li>`).join('')
  $('rMeta').innerHTML = `<span>Peak draw about ${r.load} W</span><span>Recommended supply ${r.rec} W</span><span>${r.sock} · ${r.chip} · ${r.ram}</span>`

  const C = r.C, G = r.G
  $('specs').innerHTML = `<article class="panel"><p class="caps">Processor · ${C.y}</p><h3 class="t-h3">${esc(C.n)}</h3>
      ${li('Launch price', usd(C.p))}${li('Cores', C.c)}${li('Threads', C.t)}${li('Base / boost clock', `${C.base.toFixed(1)} / ${C.boost.toFixed(1)} GHz`)}
      ${li(C.mw ? 'Base / max turbo power' : 'Rated power (TDP)', C.mw ? `${C.w} / ${C.mw} W` : `${C.w} W`)}${li('Socket', C.s)}${li('Built-in graphics', C.ig ? 'Yes' : 'No')}</article>
    <article class="panel"><p class="caps">Graphics card${G ? ' · ' + G.y : ''}</p><h3 class="t-h3">${G ? esc(G.n) : 'None'}</h3>
      ${G ? li('Launch price', usd(G.p)) + li('Video memory', G.v + ' GB') + li('Board power', G.w + ' W') + li("Maker's recommended supply", G.psu ? G.psu + ' W' : null) + li('Reference card length', G.len ? G.len + ' mm' : null)
        : `<p class="muted" style="margin-top:var(--s2)">${C.ig ? 'The CPU’s built-in graphics will drive the display. Fine for desktop work, not for modern games.' : 'This CPU has no built-in graphics, so it needs a card.'}</p>`}</article>`

  const row = (k, a, b, better) => { const w = better ? better(a, b) : 0; const fmt = v => v == null || v === '' ? DASH : v; return `<tr><th scope="row">${k}</th><td${w > 0 ? ' class="win"' : ''}>${fmt(a?.t ?? a)}</td><td${w < 0 ? ' class="win"' : ''}>${fmt(b?.t ?? b)}</td></tr>` }
  const v = x => x?.v ?? x, lo = (a, b) => Math.sign(v(b) - v(a)), hi = (a, b) => Math.sign(v(a) - v(b))
  const n = (val, t) => ({ v: val, t })
  $('cmp').innerHTML = `<thead><tr><th scope="col"></th><th scope="col">Your build</th><th scope="col">Other build</th></tr></thead><tbody>
    ${row('Launch price, CPU + card', n(r.cost, usd(r.cost)), n(s.cost, usd(s.cost)), lo)}
    ${row('Processor', r.C.n, s.C.n)}${row('Threads', r.C.t, s.C.t, hi)}${row('Boost clock', n(r.C.boost, r.C.boost.toFixed(1) + ' GHz'), n(s.C.boost, s.C.boost.toFixed(1) + ' GHz'), hi)}
    ${row('Graphics card', r.G?.n ?? 'None', s.G?.n ?? 'None')}${row('Video memory', n(r.G?.v ?? 0, r.G ? r.G.v + ' GB' : DASH), n(s.G?.v ?? 0, s.G ? s.G.v + ' GB' : DASH), hi)}
    ${row('Peak draw', n(r.load, r.load + ' W'), n(s.load, s.load + ' W'), lo)}${row('Recommended supply', r.rec + ' W', s.rec + ' W')}
    ${row('Platform', `${r.sock} · ${r.chip} · ${r.ram}`, `${s.sock} · ${s.chip} · ${s.ram}`)}
    ${row('Works as picked', r.ok ? 'Yes' : 'No, see the problems', s.ok ? 'Yes' : 'No: ' + s.issues.filter(i => i[0] === 'bad').map(i => i[1]).join(' '))}</tbody>`
  sync()
}

async function saveImg() {
  await document.fonts.ready
  const c = document.createElement('canvas'), W = 1080, H = 1080, g = c.getContext('2d'); c.width = W; c.height = H
  g.fillStyle = '#121110'; g.fillRect(0, 0, W, H); g.fillStyle = '#c2410c'; g.fillRect(0, 0, W, 10)
  g.fillStyle = '#9b948b'; g.font = '500 28px "Space Grotesk"'; g.fillText('PC BUILD PLANNER', 72, 130)
  const r = check(A); g.fillStyle = '#bdb6ad'; g.font = '400 40px "Space Grotesk"'; g.fillText(r.C.n, 72, 250); g.fillText(r.G ? r.G.n : 'No graphics card', 72, 310)
  g.fillStyle = '#f4f1ec'; g.font = 'italic 400 150px Newsreader'; g.fillText(usd(r.cost), 72, 490)
  g.fillStyle = '#bdb6ad'; g.font = '400 36px "Space Grotesk"'; g.fillText(`Launch price · peak draw ~${r.load} W · ${r.rec} W supply`, 72, 570)
  const words = $('rLine').textContent.split(' '); let line = '', y = 720; g.fillStyle = '#f4f1ec'; g.font = 'italic 400 50px Newsreader'
  for (const w of words) { if (g.measureText(line + w).width > W - 144) { g.fillText(line, 72, y); line = ''; y += 66 } line += w + ' ' } g.fillText(line, 72, y)
  g.fillStyle = '#9b948b'; g.font = '400 24px "Space Grotesk"'; g.fillText(`${r.sock} · ${r.chip} · ${r.ram} · US launch prices`, 72, H - 64)
  const a = document.createElement('a'); a.download = 'pc-build.png'; a.href = c.toDataURL('image/png'); a.click()
}

$('rand').onclick = () => {
  const C = CPUS[Math.floor(Math.random() * CPUS.length)], G = GPUS[Math.floor(Math.random() * GPUS.length)]
  Object.assign(A, { cpu: C.id, gpu: G.id, chip: '', ram: '' }); form($('formA'), A, 'a'); render()
}
const copy = () => navigator.clipboard?.writeText(link()).then(() => toast('Link copied'), () => toast(link()))
$('copyLink').onclick = copy; $('copyLink2').onclick = copy; $('saveImg').onclick = saveImg

const top = [...GPUS].sort((a, b) => b.w - a.w)[0], low = [...GPUS].sort((a, b) => a.w - b.w)[0]
$('topW').textContent = top.w + ' W'; $('topN').textContent = top.n
$('topLine').innerHTML = `The ${esc(top.n)} can draw <span class="n">${(top.w / low.w).toFixed(1)}×</span> the power of the ${esc(low.n)}, the most frugal card on this list at ${low.w} W.`

/* theme, studio popup (shared with the other RTX Studios sites) */
const theme = () => document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
const paintTheme = () => { $('themeBtn').innerHTML = theme() === 'dark' ? '☀' : '☾'; $('themeBtn').setAttribute('aria-label', theme() === 'dark' ? 'Switch to light theme' : 'Switch to dark theme') }
$('themeBtn').onclick = () => { const t = theme() === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; store.set('theme', t); paintTheme() }
paintTheme()
const tabs = [...document.querySelectorAll('.tab')]
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) tabs.forEach(t => t.hash === '#' + en.target.id ? t.setAttribute('aria-current', 'page') : t.removeAttribute('aria-current')) }), { rootMargin: '-45% 0px -50% 0px' })
;['top', 'parts', 'compare', 'how'].forEach(id => io.observe($(id)))
const SITES = [['Days Until', 'Countdowns to any date, holiday or event.', 'https://days-until-3pa.pages.dev', 'D'], ['Rigscope', 'Simulate and compare GPU and RAM builds.', 'https://rigscope.pages.dev', 'R'], ['Salary Compare', 'What a salary is really worth, after tax and prices.', 'https://salarycompare.pages.dev', '⇄'], ['Inflation Time Machine', 'What everyday things cost, then and now.', 'https://inflationtime.pages.dev', '$'], ['By The Second', 'The world, counted live.', 'https://bythesecond.pages.dev', 'S']]
$('sites').innerHTML = SITES.map(([n, d, u, i]) => `<a class="site-link" href="${u}" target="_blank" rel="noopener noreferrer"><span class="site-ico" style="background:#c2410c" aria-hidden="true">${i}</span><span><b style="font-weight:500">${esc(n)}</b><br><span class="small muted">${esc(d)}</span></span><span class="btn btn--secondary btn--sm">Visit</span></a>`).join('')
const av = $('avatar'), fb = () => { av.onerror = null; av.src = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120"><rect width="120" height="120" fill="#1b1a19"/><circle cx="60" cy="46" r="20" fill="#bdb6ad"/><path d="M20 112c4-26 22-38 40-38s36 12 40 38z" fill="#bdb6ad"/><rect x="38" y="92" width="44" height="16" rx="8" fill="#c2410c"/><text x="60" y="104" text-anchor="middle" font-family="Arial" font-weight="700" font-size="11" fill="#fff">RTX</text></svg>') }
av.onerror = fb; if (av.complete && !av.naturalWidth) fb()
let prev
const open = () => { prev = document.activeElement; $('studio').hidden = false; $('studio').classList.add('open'); document.documentElement.classList.add('lock'); $('studio').querySelector('.m-close').focus() }
const close = () => { $('studio').hidden = true; $('studio').classList.remove('open'); document.documentElement.classList.remove('lock'); prev?.focus() }
$('rtxBtn').onclick = open; $('studio').onclick = e => { if (e.target.closest('[data-close]')) close() }
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('studio').hidden) close() })

render()
