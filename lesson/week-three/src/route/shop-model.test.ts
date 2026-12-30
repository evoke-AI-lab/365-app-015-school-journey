import { describe, expect, it, vi } from 'vitest'
import { goods, orders, price, parseMoney, assess, begin, edit, verify, validate, unitPrice, submit, paid, nextOrder, receipt } from './shop-model.js'

const language = vi.hoisted(() => ({ english: true }))
vi.mock('../shared/ui.js', () => ({
  en: () => language.english,
  tx: (zh:string,en:string) => en ?? zh,
}))
const answers = [
  { ma:1, ja:1 }, { mb:2, ca:1, jb:2 }, { va:3, cc:1, jc:1 },
  { ob:1, mc:1 }, { mc:1, rc:1, ja:2 }, { ra:1, ob:1, ca:3, va:2, jb:2 },
  { ma:1, mc:1 }, { ma:1, cc:2, va:2 }, { jb:3, ra:1, ca:1 },
  { rb:1, mb:2 }, { oc:1, mc:1, vc:1 }, { rc:1, oa:1, va:3, jb:3, ca:2 },
  {la:3,ya:2},{la:1,lc:1,lb:1,yb:1},{yc:2,ba:2,tb:2},{sa:3,sb:2,sc:2},
  {ta:1,tc:3,bc:1},{bb:1,ha:1,hc:1},{na:2,nb:1,nc:1},{fa:1,fb:1,fc:2},
  {pa:3,ka:1,pb:1},{kc:2,kb:1,pc:1},{da:3,db:1,dc:1},{ua:1,ub:1,uc:1,hb:1},{ga:3,aa:2,ea:1},
]
const fill = (i:number) => {
  let state=begin(i)
  for(const [sku,n] of Object.entries(answers[i])) state=edit(state,sku,n!)
  return state
}
describe('Smart Shopper / shelf and checkout',()=>{
  it('calculates prices in cents, only discounting complete same-SKU pairs',()=>{
    expect(Object.keys(goods)).toHaveLength(57)
    expect(price('va',3)).toEqual({regular:2700,net:2400,saved:300})
    expect(price('jb',1).net).toBe(1150)
    expect(price('ca',5).net).toBe(6000)
    expect(unitPrice('ob')).toBe(450)
    expect(unitPrice('oc')).toBe(460)
    for (const [amount,cents] of [['5.2',520],['0',0],['215.65',21565],['０５．９０',590],['',null],['1.999',null],['-1',null],['9e3',null],['12a',null]] as const)
      expect(parseMoney(amount)).toBe(cents)
  })
  it('distinguishes brand, size, missing, quantity, extra, budget and unit-price mistakes',()=>{
    expect(assess(begin()).issues[0].reason).toBe('missing')
    expect(assess(edit(begin(),'mc',1)).issues[0].reason).toBe('brand')
    expect(assess(edit(begin(),'mb',1)).issues[0].reason).toBe('size')
    expect(assess(edit(fill(0),'ma',1)).issues[0].reason).toBe('many')
    expect(assess(edit(fill(0),'vb',1)).issues[0].reason).toBe('extra')
    expect(assess(edit(edit(fill(3),'ob',-1),'oc',1)).issues[0].reason).toBe('unit')
    expect(assess(edit(edit(fill(4),'mc',-1),'ma',1)).issues[0].reason).toBe('budget')
    expect(assess(edit(edit(fill(4),'rc',-1),'rb',1)).issues[0].reason).toBe('size')
    expect(assess(edit(fill(0),'ca',12)).issues.some((i:{reason:string})=>i.reason==='extra')).toBe(true)
  })
  it('allocates each carton once even if two relatives both request 1000 mL milk',()=>{
    const one=edit(begin(6),'ma',1)
    expect(assess(one).progress.map((r:{n:number})=>r.n)).toEqual([1,0])
    expect(assess(edit(one,'ma',1)).issues[0].reason).toBe('brand')
    expect(assess(edit(edit(begin(6),'mc',1),'mc',1)).issues[0].reason).toBe('brand')
    expect(assess(edit(one,'mc',1)).issues).toEqual([])
    expect(assess(edit(edit(begin(6),'mc',1),'ma',1)).issues).toEqual([])
  })
  it('has twenty-five solvable orders, payable only with all the right answers',()=>{
    expect(orders).toHaveLength(answers.length)
    for(let i=0;i<orders.length;i++){
      const state=fill(i), check=assess(state)
      expect(check.issues, 'order '+i).toEqual([])
      expect(check.total).toBe([2500,5500,4900,4380,5380,12400,3530,5850,7050,6500,4370,12450,3200,3900,4250,3800,4550,6510,5700,7520,5440,4750,7000,15440,2350][i])
      expect(submit(state)).toEqual(state)
      expect(paid(state)).toBe(false)
      for(const [field,cents] of Object.entries(check.questions)) state.entries[field]=(Number(cents)/100).toFixed(2)
      expect(verify(state)).toBe(null)
      const winning=submit(state)
      expect(paid(winning)).toBe(true)
      expect(receipt(winning)?.basket).toEqual(state.basket)
      expect(validate(JSON.parse(JSON.stringify(winning)))).toEqual(winning)
      expect(edit(winning,'ma',1)).toEqual(winning)
      expect(nextOrder(winning).index).toBe((i+1)%orders.length)
      expect(nextOrder(winning).receipts).toHaveLength(1)
    }
  })
  it('prices whole matching lines only and never stacks a percent with a free copy',()=>{
    expect(price('la',1)).toEqual({regular:800,net:800,saved:0})
    expect(price('la',3)).toEqual({regular:2400,net:1600,saved:800})
    expect(price('la',4)).toEqual({regular:3200,net:1600,saved:1600})
    expect(price('sa',1)).toEqual({regular:600,net:450,saved:150})
    expect(price('sa',3)).toEqual({regular:1800,net:1200,saved:600})
    expect(price('ya',2)).toEqual({regular:2000,net:1600,saved:400})
    expect(assess(fill(12)).questions).toEqual({discount:1200,total:3200,change:1800})
    expect(assess(fill(13)).questions).toEqual({discount:300,total:3900,change:1100})
    expect(new Set(orders.slice(12).flatMap(o=>o.needs.map(n=>n.id))).size).toBe(39)
  })
  it('prices the fruit stand per piece and returns the exact fruits',()=>{
    const state=edit(begin(24),'ga',3,7)
    expect(state.picked.ga).toEqual([7,6,8])
    expect(edit(state,'ga',-1).picked.ga).toEqual([7,6])
    expect(assess(fill(24)).questions).toEqual({discount:650,total:2350,change:2650})
    expect(validate(state)).toEqual(state)
  })
  it('ties every added pack to one real slot and returns it to the right place',()=>{
    const p=edit(begin(12),'la',1,2)
    expect(p.picked.la).toEqual([2])
    expect(edit(p,'la',1,2)).toBe(p)
    const s=edit(p,'la',2,0)
    expect(s.picked.la).toEqual([2,0,1])
    expect(edit(s,'la',-2)).toEqual(p)
    expect(edit(p,'la',-1)).toEqual(begin(12))
    const all=edit(s,'la',111)
    expect(new Set(all.picked.la).size).toBe(15)
    expect(edit(all,'la',1)).toBe(all)
    expect(validate(JSON.parse(JSON.stringify(all)))).toEqual(all)
    for(const picked of [{la:[-1]},{la:[15]},{la:[.5]},{la:[2,2]},{la:[]},{la:[1],lb:[3]},{}]){
      expect(validate({...p,picked})).toBeNull()
    }
  })
  it('reserves real copies when upgrading old quantities and rejects fake old projects',()=>{
    const {picked,...before}=fill(0)
    const old={...before,schema:'smart-shopper-v1'}
    expect(validate(old)?.picked).toEqual(picked)
    expect(validate({...old,index:12})).toBeNull()
    expect(validate({...old,basket:{la:1}})).toBeNull()
    expect(validate({...old,basket:{ma:10}})).toBeNull()
    expect(validate({...old,receipts:[null]})).toBeNull()
  })
  it('never trusts a saved win, stale answer, malformed file or an earlier school project',()=>{
    const draft=fill(0)
    draft.entries.total='24.98'
    expect(verify(draft)).toMatchObject({field:'total',reason:'low'})
    expect(edit(draft,'ma',-1).entries).toEqual({})
    draft.entries.total='25'
    const file=submit(draft)
    const modified=structuredClone(file)
    modified.basket.ma=2
    expect(validate(modified)).toBeFalsy()
    const forged=structuredClone(file)
    forged.receipts[0].entries.total='10'
    expect(validate(forged)).toBeFalsy()
    for(const s of [{area:'wai',plans:[]},null,{}, {...file,index:12}, {...draft,basket:{other:1}}, {...draft,basket:{ma:-1}}, {...draft,entries:{total:'1.999'}}, {...draft,entries:{change:'4'}}, {...draft,extra:1}])
      expect(validate(s)).toBeFalsy()
  })
})

describe('Checkout hints for each promotional order',()=>{
  it('distinguishes the sum to pay from savings in both languages',async()=>{
    const {advice}=await import('./'+'words.js')
    const deals=['mathMixed','mathMixed','mathFree','noStack','mathMixed','mathPercent','mathMixed',
      'mathMixed','mathMixed','mathFree','noStack','mathPercent','mathMixed']
    expect(orders.length).toBe(12+deals.length)
    try {
      for (const [offset,kind] of deals.entries()) {
        const result=assess(fill(offset+12))
        expect(result.promotion).toBe(kind)
        expect(result.questions.discount).toBe(result.saved)
        expect(result.questions.total).toBe(result.total)
        if (offset===0) expect([result.total,result.saved]).toEqual([3200,1200])
        if (offset===5) expect([result.total,result.saved]).toEqual([6510,1590])
        for (const english of [true,false]) {
          language.english=english
          for (const reason of ['low','high']) {
            const clue=(field:string)=>advice(result,{field,reason}).split(english?'. ':'。').slice(1).join(english?'. ':'。')
            const tag='Order '+(offset+13)+', '+(english?'en':'zh-HK')+', '+reason
            const total=clue('total'),discount=clue('discount')
            expect(total,tag).not.toBe(discount)
            expect(total,tag).toMatch(english?/pay|due/i:/應付|需付/)
            expect(discount,tag).toMatch(english?/sav/i:/節省|省下/)
            if(kind==='noStack'){
              for(const text of [total,discount])expect(text,tag).toMatch(english?/lower/i:/較低/)
            }
            if(kind==='mathPercent'||kind==='mathMixed'){
              expect(total,tag).toMatch(english?/after|100%/i:/折後/)
              expect(discount,tag).toMatch(english?/percentage|percent off/i:/減價百分比/)
            }
            expect(advice(result,{field:'total',reason:'blank'})).toBe(advice(result,{field:'discount',reason:'blank'}))
          }
        }
      }
    } finally {language.english=true}
  })
})

describe('Local response evidence',()=>{
  it('preserves all checkout maths and ends on a whole entry within 240 characters',async()=>{
    const {evidence}=await import('./'+'words.js')
    for(let i=0;i<orders.length;i++){
      const s=fill(i)
      const {questions}=assess(s)
      for(const [field,cents] of Object.entries(questions))s.entries[field]=(cents/100).toFixed(2)
      const text=evidence(submit(s))
      expect(text.length).toBeLessThanOrEqual(240)
      for(const cents of Object.values(questions))expect(text, 'order '+(i+1)).toContain('$'+(cents/100).toFixed(2))
      expect(text).toMatch(/\$\d+\.\d{2}$/)
      if(i===5){
        expect(text).toContain('Total $124.00')
        expect(text).toContain('Saved $11.00')
        expect(text).toContain('Change $150.00 − $124.00 = $26.00')
        expect(text).toContain('Oats per 100 g $4.50')
      }
    }
  })
})

describe('Turn a package in hand',()=>{
  it('keeps print readable on both sides and behind the pack',async()=>{
    const {surface}=await import('./'+'store.js')
    for(const corners of [
      [[12,30],[81,26],[83,119],[11,123]],
      [[85,27],[11,34],[12,121],[87,118]],
      [[101,31],[53,24],[55,119],[104,125]],
    ]){
      const orientation:number[]=[]
      const context={
        save(){},restore(){},drawImage(){},
        transform(a:number,b:number,c:number,d:number){orientation.push(a*d-b*c)},
      }
      surface(context,{width:400,height:560},corners,3)
      expect(orientation).toHaveLength(3)
      expect(orientation.every(area=>area>0)).toBe(true)
    }
  })
})
