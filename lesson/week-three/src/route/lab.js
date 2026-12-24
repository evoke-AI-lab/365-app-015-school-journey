import { compile, calculate, project, options } from './model.js'
import { tx, btn, icon, esc, modal, ib } from '../shared/ui.js'
export const missions = () => [
  [
    'wai',
    'noStairs',
    'distance',
    tx("k46ae2dc54893"),
    tx("k61b8c0f761d1"),
  ],
  [
    'wai',
    'bypass',
    'time',
    tx("k0eb82ac399c6"),
    tx("k6ea560247c1e"),
  ],
  [
    'tin',
    'rain',
    'open',
    tx("k1079d2bc5677"),
    tx("k2ad830fc526c"),
  ],
  [
    'shau',
    'rain',
    'steps',
    tx("k387ba23d121c"),
    tx("k669eceae6d0c"),
  ],
  [
    'jordan',
    'noStairs',
    'time',
    tx("ka9c663abf235"),
    tx("k6089e6bcf265"),
  ],
  [
    'tko',
    'rain',
    'time',
    tx("k907e8bc6f417"),
    tx("ke435ec83945a"),
  ],
]
export function quest(state, db, pick) {
  const list = missions()
  modal(
    tx("k5bbf2133f621"),
    `<p class="note">${tx("k53b37f8d9dbf")}</p><div class="quests">${list
      .map(([key, flag, d, q], j) => {
        const a = db.areas.find((v) => v.key === key)
        return `<button type="button" data-act="question:${j}"><b>0${j + 1} · ${tx(a.name, a.en)}</b><span>${esc(q)}</span>${icon('ChevronRight')}</button>`
      })
      .join('')}</div>`,
    true,
  )
}
export function study(db, index, answer) {
  const [key, flag, metric, question, comment] = missions()[index]
  const demo = project(db, key),
    a = db.areas.find((a) => a.key === key),
    graph = compile(a)
  const scores = demo.pair.map((leg) =>
    [calculate(graph, leg, options), calculate(graph, leg, { ...options, [flag]: true })].map((r) =>
      Math.round(r[metric]),
    ),
  )
  const diff = scores.map(([pre, after]) => (metric === 'open' ? pre - after : after - pre))
  const best = diff[0] === diff[1] ? 2 : diff[0] > diff[1] ? 0 : 1
  const labels = ['A', 'B', tx("ka61aea57ce52")]
  const unit =
    metric === 'time' ? tx("k580320be8711") : metric === 'steps' ? tx("k848832999bb5") : tx("k90ef5664597e")
  const names = [
    tx("kd13577336281"),
    tx("k9a11b9564b8d"),
    tx("k7b3fbe6bf64c"),
    metric === 'open' ? tx("k6e9274989b49") : tx("k013667ad8f80"),
  ]
  modal(
    '0' + (index + 1) + '　' + tx(a.name, a.en),
    `<div class="stack"><h3>${question}</h3>
 <div class="simGrid">${names.map((n) => '<b>' + n + '</b>').join('')}
 ${scores.map(([u, v], i) => `<strong>${labels[i]}</strong><span>${u} ${unit}</span><span>${answer == null ? '?' : v + ' ' + unit}</span><strong>${answer == null ? '?' : diff[i] + ' ' + unit}</strong>`).join('')}</div>
 ${demo.pair.map((leg, j) => '<small>' + labels[j] + '　' + esc(db.schools[leg.school][0]) + '</small>').join('')}
 ${
   answer == null
     ? `<div class="actions">${labels.map((l, i) => btn('guess:' + index + ':' + i, l, '', 'solid grow')).join('')}</div>`
     : `<div class="warning">${icon(best === answer ? 'Check' : 'Info')}<span>${best === answer ? tx("k3f17c85d3ecf") : tx("k9324434c1927") + labels[best] + '。'}${comment}</span></div>
 ${btn('take:' + index, tx("kc89cc798a91a"), 'Map', 'solid')}${btn('quest', tx("k5d7ae776e2d8"), 'ChevronLeft', 'ghost')}<p class="note">${tx("kd0297fc42fa8")}</p>`
 }</div>`,
    true,
  )
  return { demo, flag, best }
}
