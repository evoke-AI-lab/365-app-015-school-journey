import { clamp, en, tx } from '../shared/ui.js'
import { shape, line, box, dot, text, mono, font, lerp, label } from '../shared/art.js'
import { along } from './model.js'
export const colors = ['#45f8ce', '#ffb358']
const navy = '#0c2232'
function projection(w, h, model, view) {
  const { pair, graph, paths } = model
  const points = pair.flatMap((leg, i) =>
    model.manual[i] !== null && model.manual.some((n) => n === null)
      ? []
      : [
          graph.points[leg.from],
          graph.points[leg.to],
          ...(paths[i]?.path || []),
          ...(leg.via === null ? [] : [graph.points[leg.via]]),
        ],
  )
  const cos = Math.cos(view.angle),
    sin = Math.sin(view.angle)
  const tilt = view.flat ? 1 : 0.685
  const lift = view.flat ? 0 : 0.725
  const rotate = ([x, y]) => [x * cos + y * sin, (x * sin - y * cos) * tilt]
  const bounds = points.map(rotate)
  const x = bounds.map((p) => p[0]),
    y = bounds.map((p) => p[1])
  const x1 = Math.min(...x),
    y1 = Math.min(...y)
  const x2 = Math.max(...x),
    y2 = Math.max(...y)
  const ox = (x2 + x1) / 2,
    oy = (y2 + y1) / 2
  const u =
    Math.min((w - (w < 450 ? 90 : 187)) / Math.max(x2 - x1, 260), (h - 153) / Math.max(y2 - y1, 180)) *
    view.zoom
  const cx = w / 2 + view.panX,
    cy = h * 0.54 + view.panY
  const proj = ([xx, yy, z = 0]) => [
    cx + (xx * cos + yy * sin - ox) * u,
    cy + ((xx * sin - yy * cos) * tilt - oy - z * lift) * u,
  ]
  return {
    u,
    tilt,
    lift,
    proj,
    unproject(x, y) {
      const a = (x - cx) / u + ox,
        b = ((y - cy) / u + oy) / tilt
      return [a * cos + b * sin, a * sin - b * cos]
    },
  }
}
function footprint(m, poly) {
  const p = []
  for (let k = 0; k < poly.length; k += 2) p.push(m.proj([poly[k] / 2, poly[k + 1] / 2]))
  return p
}
function city(c, w, h, m, d, view) {
  const { area, graph } = d
  const grad = c.createLinearGradient(0, 0, w * 0.3, h)
  grad.addColorStop(0, '#0b2030')
  grad.addColorStop(1, '#19384a')
  c.fillStyle = grad
  c.fillRect(0, 0, w, h)
  const bw = area.width / 2,
    bh = area.height / 2
  const boundary = [
    [-bw, bh],
    [bw, bh],
    [bw, -bh],
    [-bw, -bh],
  ].map(m.proj)
  shape(c, boundary, '#18394a', '#447185', 1)
  c.save()
  c.clip()
  for (let j = -1; j <= 1; j += 2) {
    const a = j < 0 ? bw : bh,
      b = j < 0 ? bh : bw
    for (let i = Math.ceil(-a / 50) * 50; i < a; i += 50) {
      line(c, [m.proj(j < 0 ? [i, -b] : [-b, i]), m.proj(j < 0 ? [i, b] : [b, i])], '#739bb01a', 0.75)
    }
  }
  const blocks = []
  for (const [z, poly] of area.buildings) {
    const pts = footprint(m, poly)
    const mean = pts.reduce(([u, v], [x, y]) => [u + x / pts.length, v + y / pts.length], [0, 0])
    const yspan = pts.map((p) => p[1]),
      xspan = pts.map((p) => p[0])
    const e = Math.min(z || 2, 120) * m.u * m.lift * 0.74
    if (
      Math.max(...xspan) < -24 ||
      Math.min(...xspan) > w + 24 ||
      Math.max(...yspan) < -20 ||
      Math.min(...yspan) > h + e + 24
    )
      continue
    blocks.push({ pts, depth: mean[1], e, z, mean })
  }
  blocks.sort((a, b) => a.depth - b.depth)
  for (const { pts, e } of blocks) {
    if (e > 0)
      shape(
        c,
        pts.map(([x, y]) => [x + e * 0.45, y + e * 0.32]),
        '#03142255',
      )
  }
  const highlight = []
  const minor = [],
    major = [],
    cross = [],
    bridges = []
  for (const edge of graph.edges) {
    if (edge.flags & 8 && view.detail !== 'roof') continue
    const arr = edge.geometry.map(m.proj)
    if (
      arr.every(([x]) => x < -10) ||
      arr.every(([x]) => x > w + 10) ||
      arr.every(([, y]) => y < -10) ||
      arr.every(([, y]) => y > h + 10)
    )
      continue
    const bucket = edge.kind >= 30 ? cross : edge.kind === 2 ? bridges : edge.name ? major : minor
    bucket.push(arr)
    if (view.detail === 'roof' && edge.roof === 1) highlight.push(arr)
  }
  const strokes = (lines, col, width) => {
    c.beginPath()
    for (const pts of lines) {
      c.moveTo(...pts[0])
      for (let k = 1; k < pts.length; k++) c.lineTo(...pts[k])
    }
    c.lineJoin = 'round'
    c.lineCap = 'round'
    c.lineWidth = width
    c.strokeStyle = col
    c.stroke()
  }
  strokes(major, '#0f2b3c80', clamp(m.u * 12, 2, 18))
  strokes(minor, '#477285', clamp(m.u * 2.2, 0.68, 4))
  strokes(major, '#5e8495', clamp(m.u * 3.3, 1, 6))
  strokes(cross, '#94aab0', clamp(m.u * 3.3, 1.5, 5))
  for (const { pts, e, z } of blocks) {
    const top = pts.map(([x, y]) => [x, y - e]),
      low = z <= 8
    if (e > 0) {
      for (let k = 0; k < pts.length; k++) {
        const j = (k + 1) % pts.length
        const dx = pts[j][0] - pts[k][0],
          dy = pts[j][1] - pts[k][1]
        if (dx > 0) continue
        const face = [pts[k], pts[j], top[j], top[k]]
        shape(c, face, dy > 0 ? '#28475d' : '#326075', '#0c293c', 0.6)
        if (!view.coarse && e > 6 && dx < -2) {
          const step = clamp(4 * m.u, 3.5, 20)
          for (let h1 = 2; h1 < e; h1 += step) {
            line(
              c,
              [
                [pts[k][0], pts[k][1] - h1],
                [pts[j][0], pts[j][1] - h1],
              ],
              dy > 0 ? '#87c0d531' : '#95d8f04f',
              0.78,
            )
          }
        }
      }
    }
    shape(c, top, low ? '#345d71' : z >= 45 ? '#7393aa' : '#50788d', low ? '#497082' : '#8db2c677', 0.84)
  }
  strokes(bridges, '#b8e2e5', clamp(m.u * 2.7, 1, 7))
  strokes(highlight, '#c2f09f', clamp(m.u * 4, 2, 8))
  c.restore()
  const fade = c.createLinearGradient(0, 0, 0, h)
  fade.addColorStop(0, '#00172555')
  fade.addColorStop(0.24, '#03223400')
  fade.addColorStop(0.73, '#021d2700')
  fade.addColorStop(1, '#041c2b99')
  c.fillStyle = fade
  c.fillRect(0, 0, w, h)
}
function pin(c, w, h, at, symbol, caption, color, side) {
  const [x, y] = at
  if (x < 0 || x > w || y < 4 || y > h) return
  const rx = w < 530 ? 12 : 15,
    sign = y < 101 ? 1 : -1
  const ty = y + sign * (rx + 16)
  line(
    c,
    [
      [x, y],
      [x, ty],
    ],
    '#0b1927',
    4,
  )
  line(
    c,
    [
      [x, y],
      [x, ty],
    ],
    color,
    2.3,
  )
  dot(c, x, y, 4, color, navy, 2)
  const fs = w < 480 ? 11 : 13
  c.font = '700 ' + fs + 'px ' + font
  const bw = Math.min(c.measureText(caption).width + 30, w * 0.36)
  let left = side ? x + rx - 4 : x - rx + 4 - bw
  if (left < 5) left = x + rx - 4
  if (left + bw > w - 5) left = x - rx + 4 - bw
  if (caption) {
    box(c, left, ty - 14, bw, 28, 8, '#081f2ef2', '#accbd657', 1)
    text(c, caption, left + bw / 2, ty, fs, '#fff', 680, 'center', bw - 18)
  }
  dot(c, x, ty, rx + 1, navy)
  dot(c, x, ty, rx, color, '#fff9', 1.2)
  text(c, symbol, x, ty + 0.3, rx, navy, 850, 'center')
}
export function paint(c, w, h, d, view) {
  const m = projection(w, h, d, view)
  city(c, w, h, m, d, view)
  const order = [1 - d.focus, d.focus]
  for (const i of order) {
    const route = d.paths[i]
    if (!route || d.manual[i] !== null) continue
    const pts = route.path.map(m.proj)
    line(c, pts, '#001825cf', i === d.focus ? 9 : 7)
    c.save()
    c.shadowColor = colors[i]
    c.shadowBlur = view.coarse ? 0 : 8
    line(c, pts, colors[i], i === d.focus ? 5 : 3.5, i === d.focus ? [] : [8, 5])
    c.restore()
  }
  // Split strokes on shared sections. This makes common paths visible even if the plans coincide.
  if (d.paths.every(Boolean) && d.manual.every((v) => v === null)) {
    const ids = new Set(d.paths[d.focus].arcs.map((e) => e.id))
    for (const e of d.paths[1 - d.focus].arcs)
      if (ids.has(e.id)) line(c, e.geometry.map(m.proj), colors[1 - d.focus], 3, [4, 6])
  }
  for (const j of order) {
    if (d.manual[j] !== null) continue
    const { to, from, via } = d.pair[j],
      p = d.graph.points
    if (via != null) pin(c, w, h, m.proj(p[via]), '•', tx("k7b74736c6839"), colors[j], true)
    const sc = d.schools[d.pair[j].school]
    const here = m.proj(p[to])
    const real = m.proj([sc[5] - d.area.center[0], sc[6] - d.area.center[1]])
    if (Math.hypot(here[0] - real[0], here[1] - real[1]) > 8) {
      line(c, [here, real], '#fff9', 1.5, [3, 5])
      dot(c, ...real, 4, navy, colors[j], 2)
    }
    const tag = j ? 'B' : 'A'
    const same = d.pair[1 - j].to === to && d.manual[1 - j] === null
    let name = sc[0].replace(/\([^)]*\)|（[^）]*）/g, '').trim()
    if (name.length > (w < 500 ? 6 : 11)) name = '…' + name.slice(w < 500 ? -5 : -8)
    if (!same || j === d.focus) pin(c, w, h, here, same ? 'AB' : tag, name, colors[j], !j)
    if (j === d.focus || d.pair[d.focus].from !== from || d.manual[d.focus] !== null) {
      const start = m.proj(p[from])
      const title = d.area.starts.find((a) => a[1] === from)?.[0]
      pin(c, w, h, start, '◎', title || tx("k7d595e71164a"), '#fff', start[0] < w * 0.55)
    }
  }
  const r = d.paths[d.focus]
  if (r && d.manual[d.focus] === null) {
    const taken = []
    for (const e of r.changes) {
      const [x, y] = m.proj(e.p)
      if (
        x < 24 ||
        x > w - 24 ||
        y < 70 ||
        y > h - 50 ||
        [r.path[0], r.path.at(-1)].map(m.proj).some(([a, b]) => Math.hypot(a - x, b - y) < 35) ||
        taken.some(([a, b]) => Math.hypot(a - x, b - y) < 46)
      )
        continue
      taken.push([x, y])
      const word = e.kind === 12 ? tx("kbc83d9c158e1") : e.kind === 10 ? tx("k373a67642f22") : tx("kdd91c86922bc")
      dot(c, x, y, 11, '#0a2130', '#fff', 1.6)
      text(c, word, x, y, 12, '#fff', 720, 'center')
    }
  }
  const len = [10, 20, 50, 100, 200, 500].filter((v) => v * m.u < Math.min(w * 0.23, 96)).at(-1) || 10
  const x = 20,
    y = h - 23
  line(
    c,
    [
      [x, y - 5],
      [x, y],
      [x + len * m.u, y],
      [x + len * m.u, y - 5],
    ],
    '#c5dfea',
    2,
  )
  text(c, len + ' m', x, y - 14, 11, '#d8f8fa', 610, 'left', 130, mono)
  c.save()
  c.translate(w - 34, h - 36)
  dot(c, 0, 0, 22, '#071f31b0', '#a8ccd95e', 1)
  c.rotate(Math.atan2(Math.sin(view.angle), m.tilt * Math.cos(view.angle)))
  shape(
    c,
    [
      [0, -16],
      [-6, 10],
      [0, 6],
      [6, 10],
    ],
    '#fff',
  )
  shape(
    c,
    [
      [0, -16],
      [0, 6],
      [6, 10],
    ],
    '#73c4c5',
  )
  c.restore()
  text(c, 'N', w - 34, h - 67, 11, '#d4f8f7', 800, 'center')
  return m
}
export function trace(c, w, h, r, progress, color, m) {
  if (!r) return
  const { p, seg, d } = along(r, progress)
  const [x, y] = m.proj(p)
  dot(c, x, y, 16, color + '41')
  dot(c, x, y, 10, '#fff', navy, 2)
  dot(c, x, y, 6, color, navy, 1.4)
  if (progress > 0 && progress < 1) {
    const s = Math.round(d) + ' m'
    label(c, s, clamp(x, 36, w - 36), clamp(y + 28, 45, h - 24), navy, 'white', 11)
  }
}
export function profile(c, w, h, r, progress) {
  if (!r) return
  const low = Math.min(...r.path.map((v) => v[2])) - 1,
    hi = Math.max(...r.path.map((v) => v[2])) + 2
  const project = (d, z) => [(d / r.distance) * w, h - 13 - ((h - 25) * (z - low)) / (hi - low)]
  const points = r.pieces.map((s) => project(s.dist, s.p[2]))
  points.push(project(r.distance, r.path.at(-1)[2]))
  const g = c.createLinearGradient(0, 0, 0, h)
  g.addColorStop(0, '#87dabc')
  g.addColorStop(1, '#e6f4ea')
  shape(c, [[0, h - 10], ...points, [w, h - 10]], g)
  line(c, points, '#12816e', 2.2)
  for (const s of r.pieces) {
    line(
      c,
      [
        [(s.dist / r.distance) * w, h - 4],
        [((s.dist + s.len) / r.distance) * w, h - 4],
      ],
      s.edge.roof === 1 ? '#067569' : s.edge.roof === 2 ? '#f0aa43' : '#bbc7cd',
      5,
    )
  }
  const v = along(r, progress)
  const pt = project(v.d, v.p[2])
  line(
    c,
    [
      [pt[0], 3],
      [pt[0], h],
    ],
    '#072f42',
    1.35,
    [2, 4],
  )
  dot(c, ...pt, 4, '#fff', '#0b3447', 2)
}
