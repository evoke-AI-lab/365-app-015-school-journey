// Points are decimetres relative to the neighbourhood centre, including altitude.
// Group crossings, stairs and lifts in state space, otherwise a split feature is charged twice.
export const measure = (p) =>
  p.slice(1).reduce((d, v, i) => d + Math.hypot(...v.map((a, j) => a - p[i][j])), 0)
export function compile(area) {
  const points = area.points.map((v) => v.map((n) => n / 10))
  const arcs = points.map(() => []),
    edges = []
  for (const [u, v, kind, roof, direction, name, flags, middle] of area.edges) {
    const geometry = [points[u]]
    for (let i = 0; i < middle.length; i += 3) geometry.push(middle.slice(i, i + 3).map((a) => a / 10))
    geometry.push(points[v])
    const length = measure(geometry)
    if (length <= 0) continue
    const group = kind === 30 ? 1 : kind === 10 ? 2 : kind === 12 ? 3 : 0
    const edge = {
      u,
      v,
      kind,
      roof,
      name: area.streets[name],
      flags,
      geometry,
      length,
      group,
      id: edges.length,
    }
    edges.push(edge)
    if (direction >= 0) arcs[u].push(edge)
    if (direction <= 0) arcs[v].push({ ...edge, u: v, v: u, geometry: geometry.slice().reverse() })
  }
  return { arcs, points, edges }
}
function cost(edge, last, options) {
  const { kind, length, roof, group } = edge
  const start = group !== last
  const wait = start ? (group === 1 ? options.signal : group === 2 ? options.lift : 0) : 0
  const walk = ((length * 60) / options.speed) * (kind === 12 ? 1.65 : kind === 11 ? 1.1 : 1)
  const penalty = options.rain && roof !== 1 ? ((length * 60) / options.speed) * 3 : 0
  return { wait, walk, value: wait + walk + penalty }
}
class MinHeap {
  q = []
  push(pair) {
    const a = this.q
    let i = a.length
    while (i > 0) {
      const p = (i - 1) >> 1
      if (a[p][0] <= pair[0]) break
      a[i] = a[p]
      i = p
    }
    a[i] = pair
  }
  pop() {
    const a = this.q,
      out = a[0],
      last = a.pop()
    if (a.length) {
      let i = 0
      while (2 * i + 1 < a.length) {
        let j = i * 2 + 1
        if (j + 1 < a.length && a[j + 1][0] < a[j][0]) j++
        if (last[0] <= a[j][0]) break
        a[i] = a[j]
        i = j
      }
      a[i] = last
    }
    return out
  }
}
function find(g, from, to, o, via) {
  if (!g.arcs[from] || !g.arcs[to] || from === to) return null
  const phase = g.points.length * 4
  const start = from * 4 + (via == null || from === via ? phase : 0)
  const heap = new MinHeap()
  const best = new Float64Array(phase * 2).fill(Infinity),
    prev = new Map()
  best[start] = 0
  heap.push([0, start])
  while (heap.q.length) {
    const [score, state] = heap.pop()
    if (best[state] < score) continue
    const at = (state % phase) >> 2
    if (at === to && state >= phase) {
      const route = []
      for (let i = state; i !== start;) {
        const [p, e] = prev.get(i)
        route.push(e)
        i = p
      }
      return route.reverse()
    }
    for (const edge of g.arcs[at]) {
      // A detour must be reached before the handover point. Do not walk through
      // the final stop or return to the start just to satisfy a waypoint.
      if (edge.v === from || (state < phase && edge.v === to && via !== to)) continue
      if (o.noStairs && [8, 12, 13].includes(edge.kind)) continue
      if (o.bypass && edge.kind === 10) continue
      if (o.strict && edge.flags & 13) continue
      const next = edge.v * 4 + edge.group + (state >= phase || edge.v === via ? phase : 0)
      const s = score + cost(edge, state % 4, o).value
      if (s >= best[next]) continue
      best[next] = s
      prev.set(next, [state, edge])
      heap.push([s, next])
    }
  }
  return null
}
export function plan(g, from, to, o, via = null) {
  const arcs = find(g, from, to, o, via)
  if (!arcs) return null
  const r = {
    open: 0,
    covered: 0,
    unknown: 0,
    signals: 0,
    steps: 0,
    lifts: 0,
    wait: 0,
    walk: 0,
    restricted: false,
    barrier: false,
    uncertain: false,
    indoor: false,
    ascent: 0,
    descent: 0,
    distance: 0,
    pieces: [],
    streets: [],
    changes: [],
    path: [g.points[from]],
    arcs,
  }
  let last = 0,
    road = ''
  for (const e of arcs) {
    const times = cost(e, last, o)
    if (e.name && e.name !== road) {
      road = e.name
      r.streets.push(road)
    }
    const start = e.group !== last
    if (start && e.group) {
      r[['', 'signals', 'lifts', 'steps'][e.group]]++
      r.changes.push({ at: r.distance, kind: e.kind, road, p: e.geometry[0] })
    }
    last = e.group
    r.restricted ||= !!(e.flags & 1)
    r.barrier ||= !!(e.flags & 2)
    r.uncertain ||= !!(e.flags & 4)
    r.indoor ||= !!(e.flags & 8)
    r.wait += times.wait
    r.walk += times.walk
    r[e.roof === 1 ? 'covered' : e.roof === 2 ? 'open' : 'unknown'] += e.length
    for (const p of e.geometry.slice(1)) {
      const a = r.path.at(-1),
        len = measure([a, p])
      if (!len) continue
      const up = p[2] - a[2]
      r.ascent += Math.max(0, up)
      r.descent += Math.max(0, -up)
      r.pieces.push({ p: a, q: p, dist: r.distance, len, edge: e })
      r.path.push(p)
      r.distance += len
    }
  }
  r.time = r.wait + r.walk
  return r
}
export function along(route, fraction) {
  const d = Math.min(route.distance, Math.max(0, fraction * route.distance))
  const seg = route.pieces.find((v) => v.dist + v.len >= d) ?? route.pieces.at(-1)
  const ratio = Math.max(0, Math.min(1, (d - seg.dist) / seg.len))
  return { p: seg.p.map((v, i) => v + (seg.q[i] - v) * ratio), d, seg }
}
export function metrics(r) {
  return [r.distance, r.steps, r.lifts, r.signals, r.open, r.unknown]
}
export const defaults = {
  jordan: [0, 4],
  heng: [4, 10],
  shau: [4, 9],
  wai: [2, 9],
  tin: [7, 8],
  tko: [8, 10],
  yau: [9, 10],
}
export const options = {
  speed: 65,
  signal: 30,
  lift: 35,
  noStairs: false,
  rain: false,
  bypass: false,
  strict: false,
}
export function project(d, key = d.areas[0].key) {
  const a = d.areas.find((x) => x.key === key)
  const from = a.starts[0][1]
  const pair = defaults[key].map((i) => ({
    school: a.schools[i][0],
    from,
    to: a.schools[i][1],
    via: null,
    reverse: false,
  }))
  return {
    snapshot: d.snapshot,
    key,
    focus: 0,
    pair,
    trials: [],
    options: { ...options },
    manual: [null, null],
    meeting: [0, 1],
  }
}
export const field = (state, index, d) => ({
  ...state.pair[index],
  key: state.key,
  name: d.schools[state.pair[index].school][0],
})
export function calculate(g, leg, options) {
  const { from, to, reverse, via } = leg
  return plan(g, reverse ? to : from, reverse ? from : to, options, via)
}
export function trialKey(s, i) {
  const b = s.pair[i]
  return s.manual[i] !== null
    ? ['field', s.manual[i], s.meeting[i], b.reverse].join('/')
    : [
        s.key,
        b.school,
        b.from,
        b.to,
        b.via,
        b.reverse,
        ...Object.keys(options).map((k) => s.options[k]),
      ].join('/')
}
export function validate(x, d) {
  try {
    const a = d.areas.find((a) => a.key === x.key)
    const int = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi
    const list = (arr, len) => Array.isArray(arr) && arr.length === len
    const school = (k) => int(k, 0, d.schools.length - 1)
    const flag = (v) => typeof v === 'boolean'
    if (
      !a ||
      x.snapshot !== d.snapshot ||
      !int(x.focus, 0, 1) ||
      !list(x.pair, 2) ||
      !list(x.manual, 2) ||
      !list(x.meeting, 2)
    )
      return null
    const result = project(d, x.key)
    result.focus = x.focus
    for (const i of [0, 1]) {
      const { from, to, via, school: id, reverse } = x.pair[i]
      if (
        !a.schools.some((r) => r[0] === id) ||
        !a.public.includes(from) ||
        !a.public.includes(to) ||
        !flag(reverse)
      )
        return null
      if (via !== null && !a.public.includes(via)) return null
      result.pair[i] = { from, to, via, school: id, reverse }
      if (x.manual[i] !== null && !school(x.manual[i])) return null
      result.manual[i] = x.manual[i]
      if (!int(x.meeting[i], 0, 4)) return null
      result.meeting[i] = x.meeting[i]
    }
    const o = x.options
    if (!int(o.speed, 30, 110) || !int(o.signal, 0, 180) || !int(o.lift, 0, 300)) return null
    for (const k of Object.keys(options)) {
      if (typeof options[k] === 'boolean' && !flag(o[k])) return null
      result.options[k] = o[k]
    }
    if (!Array.isArray(x.trials) || x.trials.length > 50) return null
    for (const {
      key,
      id,
      school: idx,
      seconds,
      delay,
      gate,
      reason,
      weather,
      reverse,
      meeting,
    } of x.trials) {
      if (!int(id, 0, 1) || !school(idx) || typeof key !== 'string' || !/^[a-z0-9/]{2,132}$/.test(key))
        return null
      if (
        !int(seconds, 1, 21600) ||
        !int(delay, 0, seconds) ||
        !flag(gate) ||
        !flag(reverse) ||
        !int(reason, 0, 5) ||
        !int(weather, 0, 2) ||
        !int(meeting, 0, 4)
      )
        return null
      result.trials.push({ key, id, school: idx, seconds, delay, gate, reason, weather, reverse, meeting })
    }
    return result
  } catch {
    return null
  }
}
