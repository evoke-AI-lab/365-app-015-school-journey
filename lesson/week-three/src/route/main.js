// icons: Route MapPin MapPinned Navigation Building2 Search Timer Footprints School Bus TrainFront CloudRain ArrowLeftRight Map Layers3 Sunrise ArrowUpRight UsersRound Milestone ArrowDownToLine Umbrella Pin Clock3 ListChecks PersonStanding NotebookTabs ChartNoAxesCombined Waypoints SignpostBig ArrowUpDown Ban
import { unzlibSync, strFromU8 } from 'fflate'
import { quest, study, missions } from './lab.js'
import packed from '../../data/routes.deflate'
import {
  $,
  $$,
  btn,
  ib,
  icon,
  segments,
  select,
  chosen,
  esc,
  tx,
  en,
  run,
  show,
  output,
  modal,
  dismiss,
  toast,
  page,
  cleanup,
  resize,
  listen,
  clamp,
} from '../shared/ui.js'
import { fit, poster, surface, coords, box, text } from '../shared/art.js'
import { compile, calculate, along, project, validate, trialKey, options } from './model.js'
import { paint, profile, trace, colors } from './map.js'
const db = JSON.parse(strFromU8(unzlibSync(Uint8Array.from(atob(packed), (c) => c.charCodeAt(0)))))
const credits = '© 香港特別行政區政府 地政總署、教育局 · CSDI / DATA.GOV.HK · 2026-12-24'
const start = () => project(db, 'wai')
const camera = () => ({ zoom: 1, flat: false, angle: 0.87, panX: 0, panY: 0, detail: 'city', coarse: false })
let before
let state = start(),
  view = camera(),
  area,
  graph,
  paths,
  placing = '',
  progress = 0
let stopwatch = { running: false, elapsed: 0, wait: 0, now: 0 },
  waiting = false,
  trial = {},
  trialFor = ''
// One-time handoff of the two public switches in the weekly preview.
const preview = new URLSearchParams(location.hash.slice(1))
if (preview.get('lift') === 'off') state.options.bypass = true
if (preview.get('stairs') === 'avoid') state.options.noStairs = true
const letters = ['A', 'B'],
  round = Math.round
const plans = () => [0, 1]
const active = () => state.pair[state.focus]
const observed = (i) => state.trials.filter((t) => t.key === trialKey(state, i))
const median = (arr) => {
  const sorted = arr.map((t) => t.seconds).sort((a, b) => a - b)
  if (!sorted.length) return null
  const i = (sorted.length - 1) / 2
  return round((sorted[Math.floor(i)] + sorted[Math.ceil(i)]) / 2)
}
const measured = (i) => median(observed(i))
const duration = (sec) =>
  sec == null
    ? '—'
    : en()
      ? Math.floor(sec / 60) + 'm ' + round(sec % 60) + 's'
      : Math.floor(sec / 60) + ' 分 ' + round(sec % 60) + ' 秒'
const minutes = (sec) =>
  sec == null ? '—' : Math.floor(sec / 60) + ':' + String(round(sec % 60)).padStart(2, '0')
const meters = (m) => round(m) + tx("k9ab462128039")
const legName = (i = state.focus) => db.schools[state.manual[i] ?? state.pair[i].school][0]
const modes = () => [
  tx("kc049bef094db"),
  tx("k687b54c530a9"),
  tx("k9240d843d599"),
  tx("k4b7fea5d0f58"),
  tx("kf558f1c3efa2"),
]
const reasons = () => [
  tx("kc3342d40abe0"),
  tx("k73e03633b119"),
  tx("k80f0921aad81"),
  tx("kf792b704fcd8"),
  tx("k93eea687491c"),
  tx("k42f17f5a5acd"),
]
const weathers = () => [tx("k79bb37372a7c"), tx("kbe1425175635"), tx("k42f17f5a5acd")]
function origin(i) {
  if (state.manual[i] != null) return modes()[state.meeting[i]]
  const b = state.pair[i],
    p = area.starts.find((a) => a[1] === b.from)
  return p ? p[0] + tx("k37c16e5edf3d") : tx("k882ab6cf8060")
}
function compute() {
  if (!area || area.key !== state.key) {
    area = db.areas.find((a) => a.key === state.key)
    graph = compile(area)
  }
  paths = state.pair.map((l, i) => (state.manual[i] === null ? calculate(graph, l, state.options) : null))
}
function resetCamera() {
  view = camera()
  progress = 0
  placing = ''
}
function update(tab = page()) {
  before = null
  resetCamera()
  show(tab)
}
function model() {
  return {
    area,
    graph,
    paths,
    schools: db.schools,
    focus: state.focus,
    pair: state.pair,
    manual: state.manual,
  }
}
const titleOf = (k) =>
  ({
    2: tx("k9148ebe59ba9"),
    4: tx("k1dfa1cffa2f2"),
    8: tx("kc1e9684abf5f"),
    10: tx("kf05d635b0435"),
    11: tx("kd98c989d88fa"),
    12: tx("kd7595cfcfee7"),
    13: tx("kd59c3e60d226"),
    30: tx("kd753952a1dd2"),
    31: tx("k3290dcbfc13f"),
    32: tx("ke45383da5050"),
    33: tx("ke45383da5050"),
  })[k] || tx("k0b61ab9f4a90")
function help() {
  return {
    intro: tx("ka419522e1d92"),
    steps: [
      [
        tx("k58e7b9294c67"),
        tx("k122f582d111a"),
      ],
      [
        tx("kad60471a5234"),
        tx("k2ed63f1c9d26"),
      ],
      [
        tx("kb839d4d975bc"),
        tx("ke7370903f29a"),
      ],
    ],
    extra: `<details><summary>${tx("k2629458e64ca")}</summary><p>${method()}</p><p>${tx("ke31c9f6c3149")}</p></details>`,
    limit: tx("k55db87a5f8fe"),
    sources: [
      [
        '地政總署 · 三維行人道路網',
        'https://data.gov.hk/tc-data/dataset/hk-landsd-openmap-3d-pedestrian-network',
      ],
      ['地政總署 · 建築物', 'https://data.gov.hk/tc-data/dataset/hk-landsd-openmap-landsd-building'],
      [
        '教育局 · 學校位置及資料',
        'https://data.gov.hk/tc-data/dataset/hk-edb-schinfo-school-location-and-information',
      ],
      ['DATA.GOV.HK · 使用條款', 'https://data.gov.hk/tc/terms-and-conditions'],
    ],
    credit: credits,
  }
}
function method() {
  const { speed, signal, lift } = state.options
  return en()
    ? `We compare directed edges in this extract at ${speed} m/min, adding ${signal} s per run of signals and ${lift} s per run of lifts. We assume stairs take 1.65× and ramps 1.1× as long. Rain mode penalises open or unknown links by three extra walking times when searching only. Building heights are compressed and paths drawn above them. These are editable assumptions.`
    : `只在所選街區沿通道方向搜尋。每分鐘走 ${speed} 米，每組相連交通燈加 ${signal} 秒、升降機加 ${lift} 秒。樓梯及斜道分別用平路時間的 1.65 及 1.1 倍估算。偏好有蓋路段時，搜尋過程會把露天及未分類路段的平路時間另加三倍作比較，顯示的時間不加此權重。建築物高度經壓縮，路線繪於上層。以上均為比較假設。`
}
function stats(i) {
  const r = paths[i],
    b = state.pair[i],
    manual = state.manual[i] !== null
  const stats = manual
    ? tx("k4729205beb6e")
    : !r
      ? tx("kf90b4236ef19")
      : meters(r.distance) +
        '　' +
        r.steps +
        tx("kf342b1c0c728") +
        '　' +
        r.lifts +
        tx("kd9f4608645e0")
  return `<div class="pathOption choice${i} ${i === state.focus ? 'active' : ''}">
 <button type="button" data-act="focus:${i}" ${chosen(i === state.focus)} class="pathBody">
 <span class="between"><span class="row"><b class="letter">${letters[i]}</b><span class="from">${b.reverse ? tx("kb471b85a80d5") : tx("kef6177a2181f")} · ${esc(origin(i))}</span></span>
 <strong class="bigTime">${manual ? minutes(measured(i)) : r ? minutes(round(r.time)) : '—'}</strong></span>
 <span class="pathName">${esc(legName(i))}</span><span class="note">${stats}</span>
 </button>${ib('edit:' + i, tx("kf4d7ef27cf93") + ' ' + letters[i], 'SlidersHorizontal', 'editRoute ghost')}
 </div>`
}
function toggle(k, word, ic) {
  return `<button data-act="toggle:${k}" class="switch" ${chosen(state.options[k])} type="button">${icon(ic, 17)}<span>${word}</span><i></i></button>`
}
const segmentChoices = () => [
  ['from', tx("k7d595e71164a"), 'MapPin'],
  ['to', tx("k5eba6f79c706"), 'School'],
  ['via', tx("kf2ac0cce70a0"), 'Waypoints'],
]
function delta(i) {
  const x = paths[i],
    r = before?.[i]
  if (!r || !x) return ''
  const dif = [
    round(x.distance) - round(r.distance),
    round(x.time) - round(r.time),
    round(x.open) - round(r.open),
  ]
  const sign = (x) => (x > 0 ? '+' + x : String(x))
  return (
    '<div class="delta" aria-live="polite">' +
    letters[i] +
    ' · ' +
    (dif.every((n) => n === 0)
      ? tx("kb20842154e00")
      : tx("k74f343f53e70") +
        '　' +
        sign(dif[0]) +
        ' m　' +
        sign(dif[1]) +
        ' s　' +
        tx("k183d0b7a2226") +
        sign(dif[2]) +
        ' m') +
    '</div>'
  )
}
function comparison() {
  const i = state.focus,
    r = paths[i],
    b = active(),
    letter = letters[i],
    opts = state.options
  const allManual = state.manual.every((v) => v !== null)
  const contact = db.schools[b.school]
  const drift = Math.hypot(
    contact[5] - area.center[0] - graph.points[b.to][0],
    contact[6] - area.center[1] - graph.points[b.to][1],
  )
  return `<div class="titleRow journeyTitle">
 <div class="row"><button type="button" class="district" data-act="district">${icon('MapPin', 23)}${en() ? area.en : area.name}${icon('ChevronDown', 19)}</button>
 <span class="note">${tx("kb4fe45d7840d")}</span></div>
 <div class="actions">${btn('quest', tx("kab4566768514"), 'UsersRound', 'ghost')}${btn('search', tx("k496f917feba6"), 'Search', 'findSchool')}</div></div>
 <div class="split routeLayout"><div class="stack mapStack">
 <section class="panel cityPanel">
 <div class="cityStage">
 <canvas id="city" tabindex="0" aria-label="${tx("kf652a73fbe9f")}"></canvas>
 <div class="mapBar">${segments(
   'mode',
   [
     ['map', tx("kcd08fecb6050"), 'Map'],
     ['3d', tx("k8c3035ed021f"), 'Layers3'],
   ],
   view.flat ? 'map' : '3d',
 )}
 <div class="mapTools">${ib('zoom:in', tx("kac62d875476d"), 'Plus', 'glass')}${ib('zoom:out', tx("kbc5d648cf04c"), 'Minus', 'glass')}${ib('recenter', tx("k746540966b68"), 'RotateCcw', 'glass')}</div></div>
 ${placing ? `<div class="placeHint">${tx("k1998a205aae0")} ${letter} · ${segmentChoices().find((v) => v[0] === placing)[1]} ${ib('finishPlace', tx("k1800e4dbf3b7"), 'X', 'ghost')}</div>` : ''}
 <div class="mapHint">${allManual ? tx("kd3d396dc16b0") : view.flat ? tx("k285baa853181") : tx("k4351d58476e2")}</div>
 </div>
 ${
   r
     ? `<div class="scrubber">
 <div class="between"><strong id="road"></strong><span id="distance" class="note num"></span></div>
 <div class="row">${ib('play', tx("kc242f47ac9c3"), 'Play', 'solid')}<div class="grow altTrack"><canvas id="elevation" aria-hidden="true"></canvas><input id="progress" type="range" min="0" max="1000" step="1" value="${round(progress * 1000)}" aria-label="${tx("kdeca84fd002e")}"></div></div>
 <div class="elevationKey"><span>${tx("kf66c6e814cfa")} ${meters(r.ascent)}</span><span>${tx("k6089f671c361")} ${meters(r.covered)}</span><span>${tx("ka2a9a9211559")} ${meters(r.open)}</span><span>${tx("k47dd30574985")} ${meters(r.unknown)}</span></div>
 </div>`
     : `<div class="pad warning">${icon('Info')}${state.manual[i] !== null ? tx("kceb026253e36") : tx("k0d87532d342a")}</div>`
 }
 </section>
 <div class="cityNote note">${credits}</div>
 </div><aside class="stack panel pad planner">
 <div class="between"><h3>${tx("kaaf97957e4da")}</h3>${btn('tune', tx("kce5bf65a2d7a"), 'SlidersHorizontal', 'ghost small')}</div>
 <div class="choices">${plans().map(stats).join('')}</div>
 <div class="tweaks">${toggle('noStairs', tx("k39e159c2b38b"), 'Footprints')}${toggle('rain', tx("kbc1b2d7a0582"), 'Umbrella')}${toggle('bypass', tx("k61706b883f1d"), 'Ban')}</div>
 ${delta(i)}<div class="timeNote">${r ? tx("k506b314f9b37") + ' ' + duration(round(r.time)) + ' · ' + tx("kb2e0d140b4d2") + ' ' + duration(round(r.wait)) : tx("k54846a4b2536")}</div>
 ${btn('trial:' + i, tx("k88ad0a0ad4ad") + '  ' + letter, 'Timer', 'solid stretch')}
 </aside></div>
 <section class="panel pad routeDetail">
 <div class="between"><h3>${letter}　${esc(legName(i))}</h3>${btn('edit:' + i, tx("ka6f175987c98"), 'MapPinned', 'small')}</div>
 ${
   state.manual[i] === null
     ? `<div class="actions placements">${segmentChoices()
         .map(([k, l, g]) => btn('set:' + k, l, g, k === placing ? 'solid' : ''))
         .join(
           '',
         )}${b.via != null ? btn('viaOff', tx("k7fecb74f19ac"), 'X', 'ghost') : ''}${btn('copy', tx("k2eb48addad05") + ' ' + letters[1 - i], 'ArrowRight', 'ghost')}</div>
 ${
   r
     ? `<div class="checkpoints">${r.changes.map((m, k) => btn('jump:' + k, titleOf(m.kind) + ' · ' + meters(m.at), '', 'small')).join('')}</div>
 <p>${esc((b.reverse ? r.streets.slice() : r.streets).join(' → ') || tx("kd2bd3dd383b8"))}</p>`
     : ''
 }
 <p class="note">${tx("kb8525b4c833e")} ${meters(drift)} · ${tx("k469573b4804c")}</p>`
     : `<p>${esc(db.schools[state.manual[i]][3])}</p>`
 }
 <p class="note">${r && (r.restricted || r.indoor || r.uncertain) ? tx("k951a6e307ad3") : ''}${tx("k680e1bc2254b")}</p></section>`
}
function edit(i) {
  if (state.focus !== i) {
    state.focus = i
    progress = 0
    show()
  }
  const b = active()
  const settings = state.manual[i] === null
  modal(
    letters[i] + '　' + tx("kdd803c7082d3"),
    `<div class="stack">
 ${select('origin', tx("k04d4ab7063f5"), settings ? [...area.starts.map(([s, v]) => [v, s + tx("k37c16e5edf3d")]), ...(area.starts.some((a) => a[1] === b.from) ? [] : [[b.from, tx("kd35256d32ed9")]])] : modes().map((s, v) => [v, s]), settings ? b.from : state.meeting[i])}
 ${
   settings
     ? select(
         'target',
         tx("kd872e7a52639"),
         area.schools.map(([k]) => [k, db.schools[k][0] + ' · ' + db.schools[k][4]]),
         b.school,
       )
     : '<strong>' + esc(legName(i)) + '</strong>'
 }
 ${select(
   'dir',
   tx("k867cad1e9a18"),
   [
     [0, tx("k244fd3b4debc")],
     [1, tx("k54a63e43a8c5")],
   ],
   +b.reverse,
 )}
 <div class="actions">${btn('search', tx("k5747c9c7a3f2"), 'Search', 'ghost')}${settings ? '' : btn('auto', tx("kb7c90cee849e"), 'Map')}</div>
 <div class="warning">${icon('Info')}${tx("k577705a5ae19")}</div>
 ${btn('apply', tx("ka4c8f11ef867"), 'Check', 'solid')}</div>`,
  )
}
function search() {
  const regions = Array.from(new Set(db.schools.map((v) => v[2]))).sort((a, b) => a.localeCompare(b, 'zh-HK'))
  modal(
    tx("kef5dad1bdb61"),
    `<div class="stack">
 <input id="query" data-first type="search" placeholder="${tx("ke279a7428005")}" aria-label="${tx("k29979f0cdbe4")}">
 <div class="pair">${select('region', tx("kd0bb7a624b1c"), [['', tx("kdd225622abee")], ...regions.map((t) => [t, t])], '')}${select(
   'phase',
   tx("k9731e1ed1bd4"),
   [
     ['', tx("k9194dffe6ada")],
     ['P', tx("k95dd58b2889d")],
     ['S', tx("kebbefdca2f15")],
   ],
   '',
 )}</div>
 <div class="between">${segments(
   'desk',
   [
     [0, 'A'],
     [1, 'B'],
   ],
   state.focus,
 )}<span id="found" class="note"></span></div>
 <p class="note">${tx("k48dc9be7efbc")}</p>
 <div class="schools" id="results"></div>
 </div>`,
    true,
  )

  const previews = new Map(db.areas.flatMap((a) => a.schools.map(([k]) => [k, a.key])))
  function matches() {
    const q = $('#query').value.trim().toLowerCase(),
      r = $('#region').value,
      p = $('#phase').value
    const rows = db.schools
      .map((s, k) => ({ s, k }))
      .filter(
        ({ s }) =>
          (!p || s[4] === p) &&
          (!r || s[2] === r) &&
          (!q || [s[0], s[1], s[3]].join(' ').toLowerCase().includes(q)),
      )
      .sort((a, b) => Number(previews.has(b.k)) - Number(previews.has(a.k)))
    $('#found').dataset.desk ??= String(state.focus)
    $('#found').textContent = rows.length + tx("k81162263dfa2")
    $('#results').innerHTML =
      rows
        .map(
          ({ s, k }) =>
            `<button type="button" data-act="school:${k}"><b>${esc(en() ? s[1] : s[0])} · ${s[4]}</b><small>${esc(s[3])}</small><span>${previews.has(k) ? tx("k55b2d53edaed") : tx("k55125e7d9205")}</span></button>`,
        )
        .join('') || '<p>' + tx("keb638459bca3") + '</p>'
  }
  for (const k of ['query', 'region', 'phase']) $('#' + k).oninput = matches
  matches()
}
function tune() {
  const o = state.options
  modal(
    tx("k703b8191ac97"),
    `<div class="stack">${[
      ['speed', tx("k04f570b60a79"), 30, 110],
      ['signal', tx("kbf7f9a54f18a"), 0, 180],
      ['lift', tx("kc48f7f9f02eb"), 0, 300],
    ]
      .map(
        ([id, t, lo, hi]) =>
          `<label><span class="between">${t}<b><output id="${id}Val">${o[id]}</output></b></span><input id="${id}" type="range" value="${o[id]}" min="${lo}" max="${hi}" step="5"></label>`,
      )
      .join('')}
 <label class="row"><input type="checkbox" id="strict" ${o.strict ? 'checked' : ''}>${tx("k0cfe4a67c64d")}</label>
 <p class="note">${method()}</p>
 <div class="actions">${btn('normal', tx("k969a8904ac2e"), 'RotateCcw', 'ghost')}${btn('tuned', tx("ke3ebd6170f94"), 'Check', 'solid')}</div></div>`,
  )
  for (const input of $$('#sheet input[type=range]'))
    input.oninput = () => ($('#' + input.id + 'Val').textContent = input.value)
}

function trialPage() {
  const i = state.focus
  if (trialFor !== trialKey(state, i)) {
    trialFor = trialKey(state, i)
    trial = { seconds: '', delay: 0, gate: false, reason: 0, weather: 0 }
    waiting = false
    stopwatch = { running: false, elapsed: 0, wait: 0, now: 0 }
  }
  const r = paths[i]
  const opts = (a) => a.map((v, i) => [i, v])
  return `<div class="titleRow"><h2>${tx("k73eb43ef7c46")}</h2>${segments(
    'leg',
    [
      [0, 'A'],
      [1, 'B'],
    ],
    i,
  )}</div>
 <div class="split fieldLayout"><section class="panel pad stack">
 <div class="between"><div><span class="over">${letters[i]} · ${esc(origin(i))}</span><h3>${esc(legName())}</h3></div>${btn('switchMap', tx("kcc694ed5ec25"), 'Route', 'small')}</div>
 <div class="watch">
 <div class="note">${tx("ke01bf2b39941")}</div><div id="digits" class="num">00:00</div>
 <div class="actions">${btn('tick', tx("k25060893f426"), 'Play', 'solid')}${btn('waiting', tx("k81c7e27d6b2c"), 'Clock3', '', 'disabled')}${ib('zero', tx("k728659c085eb"), 'RotateCcw', 'ghost')}</div>
 <p id="waitStat"></p></div>
 <div class="warning">${icon('Info')}${tx("kc6305979912c")}</div>
 <div class="pair"><label class="field"><span>${tx("k8abeb37a0216")}</span><input type="number" id="elapsed" min="0.01" max="360" step="any" inputmode="decimal" placeholder="12.5" value="${esc(trial.seconds)}"></label>
 <label class="field"><span>${tx("k38593348fb27")}</span><input type="number" id="delay" min="0" max="360" step="any" inputmode="decimal" value="${esc(trial.delay)}"></label></div>
 <div class="pair">${select('weather', tx("ka3e7c7f11f3e"), opts(weathers()), trial.weather)}${select('reason', tx("kd3f89a99b2fc"), opts(reasons()), trial.reason)}</div>
 <label class="row"><input type="checkbox" id="gate" ${trial.gate ? 'checked' : ''}>${tx("k10d087dceff4")}</label>
 ${btn('submitTrial', tx("kca891b8c3f47"), 'Check', 'solid stretch')}</section>
 <aside class="stack">
 <section class="panel pad stack"><h3>${tx("k0e1ba4b0742e")}</h3><p>${esc(db.schools[state.manual[i] ?? active().school][3])}</p>
 <div class="note">${tx("k6ae93bec6967")}　${r ? duration(round(r.time)) : tx("k0d0a0dbfbf49")}</div>
 ${[tx("kbaaf0aa741d1"), tx("k3cec1a75cb9a"), tx("k3bca68526eb7")].map((v) => '<div class="row">' + icon('CircleHelp') + v + '</div>').join('')}
 </section><section class="panel pad stack"><h3>${tx("k5b856b90bace")}</h3>
 <strong class="loggedTime">${duration(measured(i))}</strong><span class="note">${observed(i).length} ${tx("kd5381a3aed73")}</span>${btn('_tab:family', tx("k260429caa92b"), 'UsersRound')}</section></aside></div>`
}
function family() {
  const a = measured(0),
    b = measured(1)
  return `<div class="titleRow"><h2>${tx("k4f334abbb0b9")}</h2>${btn('_save', tx("k89fa1b6c7de2"), 'FileDown')}</div>
 <div class="pair summaries">${plans()
   .map((i) => {
     const r = paths[i],
       t = observed(i)
     return `<section class="panel pad stack choice${i}"><div class="row"><b class="letter">${letters[i]}</b><h3>${esc(legName(i))}</h3></div><p>${esc(origin(i))} · ${state.pair[i].reverse ? tx("k2cecd8542fa0") : tx("k24e204c5f532")}</p>
 <div class="measurements"><div><small>${tx("k5790d587bcbc")}</small><b>${duration(r && round(r.time))}</b></div><div><small>${tx("ke79c83e13559")}</small><b>${duration(measured(i))}</b></div></div>
 <p class="note">${t.length} ${tx("kb22c4fb58f9d")} · ${t.some((v) => v.gate) ? tx("kf590a8b7fa08") : tx("k5bb04f4387f3")}</p>
 ${btn('trial:' + i, tx("k7398de3205ee") + ' ' + letters[i], 'Plus')}</section>`
   })
   .join('')}</div>
 <div class="familyNote warning">${icon('Info')}<p>${a && b ? (a === b ? tx("kdb9c564878ad") : letters[a < b ? 0 : 1] + ' ' + tx("k9900020fd654") + duration(Math.abs(a - b)) + '。') : tx("k4738676a44d5")} ${tx("k191e7261e605")}</p></div>
 <section class="panel pad stack"><div class="between"><h3>${tx("k269f0c71adae")} · ${state.trials.length}</h3>${btn('_export', tx("ka4f281e5210a"), 'Image', 'solid')}</div>
 ${state.trials.map((t, j) => `<div class="trialEntry"><div><b>${esc(db.schools[t.school][0])}</b><p class="note">${t.reverse ? tx("kb471b85a80d5") : tx("kef6177a2181f")} · ${weathers()[t.weather]} · ${reasons()[t.reason]} · ${t.gate ? tx("k176cac37ccb6") : tx("kbcc4b5771924")}</p></div><div><b>${duration(t.seconds)}</b><p class="note">${tx("kecf64ae47df9")} ${duration(t.delay)}</p></div>${ib('delete:' + j, tx("kb843472a7900"), 'Trash2', 'ghost')}</div>`).join('') || `<p class="note">${tx("kbf6631d6fafa")}</p>`}
 </section>`
}
function watch() {
  const update = () => {
    const now = Date.now()
    if (stopwatch.running) {
      const d = Math.max(0, now - stopwatch.now)
      stopwatch.now = now
      stopwatch.elapsed += d
      if (waiting) stopwatch.wait += d
    }
    $('#digits').textContent = minutes(Math.floor(stopwatch.elapsed / 1000))
    $('#waitStat').textContent = tx("k4eaecd20417f") + ' ' + minutes(Math.floor(stopwatch.wait / 1000))
  }
  const sync = () => {
    const r = stopwatch.running
    $('[data-act=tick]').innerHTML =
      icon(r ? 'Pause' : 'Play') +
      (r
        ? tx("kf6154168cc6b")
        : stopwatch.elapsed
          ? tx("kee46ab7b757d")
          : tx("k25060893f426"))
    $('[data-act=waiting]').disabled = !r
    $('[data-act=waiting]').innerHTML =
      icon('Clock3') + (waiting ? tx("kb44ba21b172b") : tx("k81c7e27d6b2c"))
    $('[data-act=waiting]').classList.toggle('tinted', waiting)
    $('#elapsed').disabled = $('#delay').disabled = $('[data-act=submitTrial]').disabled = r
    update()
  }
  function stop() {
    update()
    if (stopwatch.running) {
      stopwatch.running = false
      waiting = false
      trial.seconds = $('#elapsed').value = (round(stopwatch.elapsed / 1000) / 60).toFixed(2)
      trial.delay = $('#delay').value = (round(stopwatch.wait / 1000) / 60).toFixed(2)
    }
  }
  listen($('[data-act=tick]'), 'click', () => {
    if (stopwatch.running) stop()
    else {
      stopwatch.now = Date.now()
      stopwatch.running = true
    }
    sync()
  })
  listen($('[data-act=waiting]'), 'click', () => {
    update()
    waiting = !waiting
    sync()
  })
  listen($('[data-act=zero]'), 'click', () => {
    waiting = false
    stopwatch = { running: false, elapsed: 0, wait: 0, now: 0 }
    trial.seconds = $('#elapsed').value = ''
    trial.delay = $('#delay').value = '0'
    sync()
  })
  for (const [id, v] of [
    ['elapsed', 'seconds'],
    ['delay', 'delay'],
    ['reason', 'reason'],
    ['weather', 'weather'],
    ['gate', 'gate'],
  ]) {
    const el = $('#' + id)
    listen(
      el,
      'input',
      () => (trial[v] = id === 'gate' ? el.checked : el.tagName === 'SELECT' ? Number(el.value) : el.value),
    )
  }
  const interval = setInterval(update, 250)
  cleanup(() => {
    clearInterval(interval)
    if (stopwatch.running) {
      const now = Date.now()
      const dt = Math.max(0, now - stopwatch.now)
      stopwatch.elapsed += dt
      if (waiting) stopwatch.wait += dt
      stopwatch.running = waiting = false
      trial.seconds = (round(stopwatch.elapsed / 1000) / 60).toFixed(2)
      trial.delay = (round(stopwatch.wait / 1000) / 60).toFixed(2)
    }
  })
  sync()
}
function mapMount() {
  const city = $('#city'),
    elevation = $('#elevation'),
    scrub = $('#progress')
  const r = paths[state.focus],
    play = $('[data-act=play]')
  const base = surface(1, 1)
  let m,
    drag,
    raf = 0,
    updating = 0,
    playing = false,
    at = 0,
    scene
  function frame() {
    const w = city.clientWidth,
      h = city.clientHeight
    const c = fit(city)
    c.drawImage(base, 0, 0, w, h)
    if (r) {
      trace(c, w, h, r, progress, colors[state.focus], m)
      const pos = along(r, progress)
      const edge = pos.seg.edge
      $('#road').textContent = (edge.name ? edge.name + ' · ' : '') + titleOf(edge.kind)
      $('#distance').textContent = meters(pos.d) + ' / ' + meters(r.distance)
      scrub.value = round(progress * 1000)
      const p = fit(elevation)
      profile(p, elevation.clientWidth, elevation.clientHeight, r, progress)
    }
  }
  function redraw() {
    const w = city.clientWidth,
      h = city.clientHeight
    if (!w || !h) return
    m = paint(fit(base, w, h, view.coarse ? 1 : Math.min(2, devicePixelRatio)), w, h, model(), view)
    frame()
  }
  function queue() {
    if (!updating)
      updating = requestAnimationFrame(() => {
        updating = 0
        redraw()
      })
  }
  resize(city, redraw)
  function rotate(delta) {
    view.angle += delta
    queue()
  }
  listen(city, 'keydown', (e) => {
    const k = e.key
    if (['[', ']', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(k)) {
      e.preventDefault()
      if (k === '[' || k === ']') rotate(k === '[' ? -0.17 : 0.17)
      else {
        view.panX += k === 'ArrowLeft' ? -18 : k === 'ArrowRight' ? 18 : 0
        view.panY += k === 'ArrowUp' ? -18 : k === 'ArrowDown' ? 18 : 0
        queue()
      }
    }
  })
  listen(city, 'pointerdown', (e) => {
    if (!e.isPrimary) return
    city.setPointerCapture(e.pointerId)
    drag = { x: e.clientX, y: e.clientY, angle: view.angle, panX: view.panX, panY: view.panY }
  })
  listen(city, 'pointermove', (e) => {
    if (!drag || !e.isPrimary) return
    const dx = e.clientX - drag.x,
      dy = e.clientY - drag.y
    if (Math.abs(dx) + Math.abs(dy) < 4) return
    view.coarse = true
    if (view.flat || e.shiftKey) {
      view.panX = drag.panX + dx
      view.panY = drag.panY + dy
    } else view.angle = drag.angle + dx * 0.009
    queue()
  })
  function release(e) {
    if (!drag || !e.isPrimary) return
    const tap = Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8 && e.type === 'pointerup'
    drag = null
    view.coarse = false
    queue()
    if (tap && placing) {
      const [x, y] = coords(e, city)
      let closest = -1,
        dist = 36
      for (const u of area.public) {
        const [a, b] = m.proj(graph.points[u]),
          v = Math.hypot(a - x, b - y)
        if (v < dist) {
          dist = v
          closest = u
        }
      }
      if (closest < 0) {
        toast(tx("k06db8a614885"))
        return
      }
      const b = active()
      if (['from', 'to', 'via'].some((k) => k !== placing && b[k] === closest)) {
        toast(tx("k5c741b2b6099"))
        return
      }
      b[placing] = closest
      placing = ''
      progress = 0
      show()
    }
  }
  for (const e of ['pointerup', 'pointercancel', 'lostpointercapture']) listen(city, e, release)
  if (play) {
    function toggle(v) {
      playing = v
      play.innerHTML = icon(v ? 'Pause' : 'Play')
      play.setAttribute('aria-label', v ? tx("k9019de5d4611") : tx("k99bae71e8604"))
      cancelAnimationFrame(raf)
      if (v) {
        if (progress >= 1) progress = 0
        at = performance.now()
        raf = requestAnimationFrame(step)
      }
    }
    function step(now) {
      progress = Math.min(1, progress + (now - at) / 14000)
      at = now
      frame()
      if (progress >= 1) toggle(false)
      else raf = requestAnimationFrame(step)
    }
    listen(scrub, 'input', () => {
      toggle(false)
      progress = Number(scrub.value) / 1000
      frame()
    })
    listen(play, 'click', () => toggle(!playing))
  }
  cleanup(() => {
    cancelAnimationFrame(raf)
    cancelAnimationFrame(updating)
    base.width = 1
  })
}
function evidence() {
  const rows = plans().flatMap((i) => {
    const t = observed(i),
      r = paths[i],
      rev = state.pair[i].reverse
    return [
      [
        letters[i] + ' · ' + (rev ? tx("kb471b85a80d5") : tx("kef6177a2181f")),
        rev ? legName(i) + ' → ' + origin(i) : origin(i) + ' → ' + legName(i),
      ],
      [
        tx("k5790d587bcbc"),
        r
          ? duration(round(r.time)) +
            ' · ' +
            meters(r.distance) +
            ' · ' +
            tx("k7cd1e785d243") +
            r.steps +
            ' · ' +
            tx("k919908e8bac3") +
            r.lifts +
            ' · ' +
            tx("kf47fe7966d48") +
            r.signals
          : tx("k085de0693b8b"),
      ],
      [
        tx("k8016a4897090"),
        t.length
          ? duration(measured(i)) +
            ' · ' +
            t.length +
            tx("ka2e37d47d7d0") +
            ' · ' +
            (t.some((t) => t.gate) ? tx("k44cfdc4817e8") : tx("k153b3d968106"))
          : tx("k7772b156b7d4"),
      ],
    ]
  })
  const any = state.manual.some((v) => v === null)
  return poster({
    heading: tx("kc20b534834c6"),
    tag: tx("k2d79ec8d3268"),
    height: 540,
    art: any ? (c, w, h) => paint(c, w, h, model(), { ...camera(), flat: true, angle: 0 }) : null,
    rows,
    notes: [
      tx("kddf7e3b223ee"),
      tx("k43754d2713cb") +
        state.options.speed +
        ' m · ' +
        tx("k39493dd37fa5") +
        state.options.signal +
        ' s · ' +
        tx("k9387a9ef3faa") +
        state.options.lift +
        ' s · ' +
        [
          state.options.noStairs && tx("k39e159c2b38b"),
          state.options.rain && tx("kf1fd3db14035"),
          state.options.bypass && tx("k61706b883f1d"),
          state.options.strict && tx("kb9a83527c325"),
        ]
          .filter(Boolean)
          .join(' · '),
      tx("k1e71db01b96b"),
    ],
    credit: credits,
  })
}

function district(key) {
  const n = project(db, key)
  n.options = state.options
  n.trials = state.trials
  state = n
  update('compare')
}
function action(a, arg, rest) {
  const j = Number(arg),
    i = state.focus,
    b = active()
  switch (a) {
    case 'quest':
      quest(state, db)
      break
    case 'question':
      study(db, j)
      break
    case 'guess':
      study(db, j, +rest[0])
      break
    case 'take': {
      const [key, flag] = missions()[j]
      const s = project(db, key)
      s.trials = state.trials
      state = s
      resetCamera()
      compute()
      const target = study(db, j, 0)
      state.focus = target.best === 1 ? 1 : 0
      state.options[flag] = true
      before = paths
      show('compare', true)
      break
    }
    case 'district':
      modal(
        tx("k3af562eac1fb"),
        `<div class="areaList">${db.areas.map((x) => `<button data-act="area:${x.key}"><strong>${en() ? x.en : x.name}</strong><small>${x.schools.length} ${tx("ke97ccdfcd9dd")} · ${x.edges.length.toLocaleString()} ${tx("ke0e26bb764ea")}</small></button>`).join('')}</div><p class="note">${tx("kb0bee9a38455")}</p>`,
      )
      break
    case 'area':
      district(arg)
      break
    case 'focus':
      state.focus = j
      placing = ''
      progress = 0
      show()
      break
    case 'leg':
      state.focus = j
      show()
      break
    case 'edit':
      edit(j)
      break
    case 'auto':
      state.manual[i] = null
      update()
      break
    case 'search':
      search()
      break
    case 'desk':
      $('#found').dataset.desk = String(j)
      for (const el of $$('#sheet [data-act^="desk:"]'))
        el.setAttribute('aria-pressed', String(el.dataset.act === 'desk:' + j))
      break
    case 'school': {
      const i = (state.focus = +$('#found').dataset.desk)
      const district = db.areas.find((d) => d.schools.some((v) => v[0] === j))
      if (district) {
        if (district.key !== state.key) {
          const n = project(db, district.key)
          n.trials = state.trials
          n.focus = i
          n.options = state.options
          state = n
        }
        state.manual[i] = null
        const leg = state.pair[i]
        leg.school = j
        leg.to = district.schools.find((v) => v[0] === j)[1]
        leg.via = null
        update('compare')
      } else {
        state.manual[i] = j
        update('compare')
        edit(i)
      }
      break
    }
    case 'apply': {
      if (state.manual[i] !== null) state.meeting[i] = +$('#origin').value
      else {
        b.from = +$('#origin').value
        const school = +$('#target').value
        if (school !== b.school) {
          b.school = school
          b.to = area.schools.find((v) => v[0] === school)[1]
          b.via = null
        }
      }
      b.reverse = $('#dir').value === '1'
      update('compare')
      break
    }
    case 'copy':
      state.pair[1 - i] = { ...b }
      state.manual[1 - i] = null
      state.focus = 1 - i
      update()
      toast(tx("kc1254c45af2f"))
      break
    case 'viaOff':
      b.via = null
      update()
      break
    case 'set':
      placing = arg
      view.flat = true
      view.angle = 0
      show('compare')
      $('#city').scrollIntoView({ block: 'center' })
      break
    case 'finishPlace':
      placing = ''
      show()
      break
    case 'mode':
      view.flat = arg === 'map'
      view.angle = view.flat ? 0 : 0.87
      view.panX = view.panY = 0
      placing = ''
      show()
      break
    case 'zoom':
      view.zoom = clamp(view.zoom * (arg === 'in' ? 1.32 : 1 / 1.32), 0.4, 4)
      show()
      break
    case 'recenter':
      update()
      break
    case 'jump':
      progress = clamp((paths[i].changes[j].at + 0.05) / paths[i].distance, 0, 1)
      show()
      $('#city').scrollIntoView({ block: 'center' })
      break
    case 'tune':
      tune()
      break
    case 'normal':
      state.options = { ...options }
      update()
      break
    case 'tuned':
      before = paths
      for (const k of ['speed', 'signal', 'lift']) state.options[k] = +$('#' + k).value
      state.options.strict = $('#strict').checked
      resetCamera()
      show()
      break
    case 'toggle':
      before = paths
      state.options[arg] = !state.options[arg]
      view.detail = state.options.rain ? 'roof' : 'city'
      progress = 0
      show()
      break
    case 'trial':
      state.focus = j
      show('trial', true)
      break
    case 'switchMap':
      show('compare', true)
      edit(i)
      break
    case 'submitTrial': {
      const seconds = round(Number(trial.seconds) * 60),
        delay = round(Number(trial.delay) * 60)
      if (
        !Number.isInteger(seconds) ||
        !Number.isInteger(delay) ||
        seconds <= 0 ||
        seconds > 21600 ||
        delay < 0 ||
        delay > seconds
      ) {
        toast(
          tx("kc281a272f134"),
        )
        return
      }
      if (state.trials.length >= 50) {
        toast(tx("k710202433f57"))
        return
      }
      state.trials.unshift({
        key: trialKey(state, i),
        id: i,
        school: state.manual[i] ?? b.school,
        seconds,
        delay,
        gate: trial.gate,
        reason: trial.reason,
        weather: trial.weather,
        reverse: b.reverse,
        meeting: state.meeting[i],
      })
      trialFor = ''
      show('family', true)
      break
    }
    case 'delete':
      modal(
        tx("k6daa98ee0cb3"),
        `<p>${esc(db.schools[state.trials[j].school][0])} · ${duration(state.trials[j].seconds)}</p><div class="actions">${btn('_close', tx("k1800e4dbf3b7"))}${btn('drop:' + j, tx("kca30f18b3cd2"), 'Trash2', 'solid')}</div>`,
      )
      break
    case 'drop':
      state.trials.splice(j, 1)
      show()
      break
  }
}
run({
  start: 'compare',
  icon: 'Route',
  tabs: () => [
    ['compare', tx("k820293e18d37"), 'Map'],
    ['trial', tx("k7a32c9c36211"), 'Timer'],
    ['family', tx("k31e0048b7a98"), 'NotebookTabs'],
  ],
  render(tab) {
    compute()
    return tab === 'compare' ? comparison() : tab === 'trial' ? trialPage() : family()
  },
  mount(tab) {
    if (tab === 'compare') mapMount()
    if (tab === 'trial') watch()
  },
  action,
  help,
  output: evidence,
  outputLabel: () => tx("kc1589fd97ade"),
  save: () => state,
  validate: (x) => validate(x, db),
  load: (x) => {
    state = x
    trialFor = ''
    before = null
    resetCamera()
    return 'compare'
  },
  reset: () => {
    state = start()
    trialFor = ''
    before = null
    resetCamera()
  },
})
