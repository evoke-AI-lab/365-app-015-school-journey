import { expect, test } from 'vitest'
// @ts-expect-error Editable lesson engine is plain JavaScript
import * as model from './model.js'
const { compile, plan, metrics, along, measure, project, field, validate } = model
import { readFileSync } from 'node:fs'
import { inflateSync } from 'node:zlib'
const dataset = JSON.parse(
  inflateSync(readFileSync(new URL('../../data/routes.deflate', import.meta.url))).toString(),
)
const sample = {
  points: [
    [0, 0, 0],
    [100, 0, 50],
    [200, 0, 50],
    [0, 300, 0],
    [200, 300, 50],
  ],
  streets: [''],
  public: [0, 1, 2, 3, 4],
  edges: [
    [0, 1, 12, 2, 0, 0, 0, []],
    [1, 2, 30, 3, 0, 0, 0, []],
    [0, 3, 1, 1, 0, 0, 0, []],
    [3, 4, 10, 1, 1, 0, 1, []],
    [4, 2, 1, 1, 0, 0, 0, []],
  ],
}
const g = compile(sample)
const plain = { speed: 60, signal: 0, lift: 0, noStairs: false, rain: false, bypass: false }
test('3D lengths and height-aware interpolation', () => {
  const r = plan(g, 0, 2, plain)
  expect(r.distance).toBeCloseTo(Math.hypot(10, 5) + 10)
  expect(r.ascent).toBe(5)
  expect(r.steps).toBe(1)
  expect(r.unknown).toBe(10)
  expect(along(r, 1).p).toEqual([20, 0, 5])
  expect(along(r, 0).p).toEqual([0, 0, 0])
})
test('a one-way lift never creates a reverse path', () => {
  const prefs = { ...plain, noStairs: true }
  expect(plan(g, 2, 0, prefs)).toBeNull()
  expect(plan(g, 0, 2, prefs).lifts).toBe(1)
  expect(plan(g, 0, 2, prefs).restricted).toBeTruthy()
  expect(plan(g, 0, 2, { ...prefs, bypass: true })).toBeNull()
})
test('only a real alternative can be reported', () => {
  expect(plan(g, 0, 6, plain)).toBeNull()
  expect(plan(g, 0, 0, plain)).toBeNull()
  expect(plan(g, 2, 0, plain, 3)).toBeNull()
  expect(plan(g, 0, 2, plain, 3).steps).toBe(0)
})
test('group adjacent signal and lift segments before adding wait', () => {
  const r = compile({
    ...sample,
    edges: [
      [0, 1, 30, 1, 0, 0, 0, []],
      [1, 2, 30, 2, 0, 0, 0, []],
    ],
  })
  const p = plan(r, 0, 2, { ...plain, signal: 30 })
  expect(p.signals).toBe(1)
  expect(p.wait).toBe(30)
  expect(p.distance).toBeCloseTo(p.open + p.covered + p.unknown)
  expect(
    measure([
      [0, 0, 0],
      [3, 4, 0],
    ]),
  ).toBe(5)
  expect(metrics(p).length).toBeGreaterThan(0)
})
test('records and routes remain separate after restoring a file', () => {
  const s = project(dataset)
  expect(validate(JSON.parse(JSON.stringify(s)), dataset)).toEqual(s)
  expect(validate({ ...s, focus: 77 }, dataset)).toBeNull()
  expect(validate({ ...s, trials: [{ seconds: -1 }] }, dataset)).toBeNull()
  expect(validate({ ...s, options: { ...s.options, speed: 0 } }, dataset)).toBeNull()
  expect(field(s, 0, dataset).school).toBe(s.pair[0].school)
})
test('each district has an actual walk from each default start', () => {
  expect(dataset.areas.length).toBe(7)
  for (const a of dataset.areas) {
    const graph = compile(a)
    const s = project(dataset, a.key)
    for (const leg of s.pair) {
      const route = plan(graph, leg.from, leg.to, s.options)
      expect(route?.distance).toBeGreaterThan(40)
      expect(route?.distance).toBeLessThan(2100)
      expect(route?.distance).toBeCloseTo(route?.covered + route?.unknown + route?.open)
    }
  }
})

for (const a of dataset.areas) {
  test('routes and restrictions at ' + a.key, () => {
    const graph = compile(a)
    const current = project(dataset, a.key)
    expect(validate(current, dataset)).toEqual(current)
    for (const leg of current.pair) {
      for (const o of [{ noStairs: true }, { bypass: true }, { strict: true }, { rain: true }]) {
        const r = plan(graph, leg.from, leg.to, { ...current.options, ...o })
        if (!r) continue
        expect(r.path.at(-1)).toEqual(graph.points[leg.to])
        expect(r.time).toBeGreaterThan(0)
        expect(r.time).toBeCloseTo(r.walk + r.wait)
        if (o.noStairs) expect(r.steps).toBe(0)
        if (o.bypass) expect(r.lifts).toBe(0)
        if (o.strict) expect(r.indoor || r.uncertain || r.restricted).toBe(false)
      }
    }
  })
}
test('a lift outage changes the ordering for the Tai Wai example', () => {
  const s = project(dataset, 'wai')
  const graph = compile(dataset.areas.find((a: { key: string }) => a.key === 'wai'))
  const solve = (i: number, bypass: boolean) =>
    plan(graph, s.pair[i].from, s.pair[i].to, { ...s.options, bypass }).time
  expect(solve(1, false)).toBeLessThan(solve(0, false))
  expect(solve(1, true)).toBeGreaterThan(solve(0, true))
})
