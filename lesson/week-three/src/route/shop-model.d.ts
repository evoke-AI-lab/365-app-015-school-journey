type Pair = [string, string]
type Basket = Record<string, number>
type Entries = Record<string, string>
type Product = {
  id: string, kind: string, aisle: number, unit: 'g' | 'mL' | 'pc', shape: string,
  brand: Pair, name: Pair, cents: number, pair: number, free:boolean, pct:number, sale:boolean, amount: number,
  dark: string, light: string, paper: string
}
type Need = {who: string, id: string, count: number, choice: 'any' | 'exact' | 'unit'}
type Order = {title: Pair, budget: number, tender: number, needs: Need[], discount: boolean}
type Receipt = {index: number, basket: Basket, entries: Entries}
type State = Receipt & {schema:'smart-shopper-v2', picked:Record<string,number[]>,  complete:boolean, receipts:Receipt[]}
type Issue = {id?:string, reason:string, need?:Need}
type Assessment = {
  promotion:'' | 'mathFree' | 'mathPercent' | 'mathMixed' | 'noStack',
  progress: {need:Need, n:number, done:boolean, wrong:boolean}[],
  total:number, saved:number, issues:Issue[], questions:Record<string, number>, compare?:Need
}
export const orders: Order[]
export const goods: Record<string,Product>
export const departments: [string,string,string,string][]
export const families: Record<string,Pair>
export const shelves: Product[][]
export function money(cents:number):string
export function pack(g:Product):string
export function unitPrice(id:string):number
export function offer(g:Product,n:number):{kind:string,free:number,saved:number}
export function price(id:string,n:number):{regular:number,saved:number,net:number}
export function parseMoney(raw:string):number|null
export function begin(index?:number,receipts?:Receipt[]):State
export function paid(state:State):boolean
export function receipt(state:State):Receipt|undefined
export function nextOrder(state:State):State
export function count(state:Receipt):number
export function edit(state:State,id:string,delta:number,from?:number):State
export function mismatch(need:Need,id:string):string
export function assess(state:Receipt):Assessment
export function verify(state:Receipt):Issue|{field:string,reason:string}|null
export function submit(state:State):State
export function validate(x:unknown):State|null
