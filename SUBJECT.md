# 超市精明買手 · Smart Shopper

## 學習設計

三排貨架有十八類商品，每類三款包裝。另有甜橙、紅蘋果和青梨，按個選購。全店五十七款貨品，每款十五件，共八百五十五個獨立貨位。第 1 至 12 關練習辨認牌子、找續、兩件優惠、單價和預算。第 13 至 25 關再加入買一送一、折扣和優惠比較。按訂單名稱即可選關。

- 「指定」要求牌子及每件容量相符。「不限牌子」仍需符合每件容量、數量及全單預算。不同家人要同類商品時，每件只會分配一次。
- 比較每百克價格時，把標價除以百克的份數。第四關的三款燕麥每百克分別為 5.50、4.50、4.60 元。售價最低的一包未必最划算。
- 優惠只適用於相同貨品。六件相同貨品可配三對，三件只配一對。第六關原價 135 元，節省 11 元，應付 124 元。以 150 元付款應找回 26 元，125 元預算還餘 1 元。
- 第七關兩位家人分別需要沐丘和花牧的 1,000 毫升鮮奶。拿同一牌子兩盒便會收到換貨提示。
- 第 13 關的檸檬水每支 8 元。買一送一時取三支，只需付兩支的價錢。兩杯乳酪原價每杯 10 元，八折後合共 16 元。全單節省 12 元，應付 32 元，交付 50 元應找回 18 元。換成其他牌子不能配對。
- 第 16 關有一款豆漿每盒 6 元。取三盒，買一送一需付 12 元，七五折需付 13.50 元，整行只用前者。取一盒時則選七五折。
- 第 25 關取三個甜橙、兩個紅蘋果和一個青梨。橙買一送一，蘋果八折，梨按原價。全單節省 6.50 元，應付 23.50 元，交付 50 元應找回 26.50 元。
- 清單、價錢和家人均屬模擬，沒有定位、購物、真實優惠或付款服務。私隱及來源見 [資料說明](notices/week-three/DATA.md)。

## Classroom design

The three aisles offer 18 product families with three packs each. Add oranges, red apples and pears sold by the piece. Each of the 57 products has 15 positions, for 855 items. Orders 1–12 cover labels, change, pair deals, unit prices and budgets. Orders 13–25 introduce free items, percentage reductions and competing offers. The order menu supports direct practice.

- An exact request fixes the brand and size. An open request allows any brand of the specified size within the whole basket budget. Each unit can meet only one request.
- Divide the pack price by the number of 100 g portions. The three oat packs in order 4 cost $5.50, $4.50 and $4.60 per 100 g. The cheapest pack does not always offer the best unit price.
- Deals apply to pairs of identical products. A third single costs the regular price. In order 6, regular prices total $135 and savings are $11. A $124 bill leaves $1 of the $125 budget. Paying $150 gives $26 in change.
- In order 7, two relatives need 1,000 mL of different milk brands. Try buying two identical cartons and correcting the mismatch.
- In order 13, take three $8 lemonades and pay for two. Two $10 yogurts cost $16 after 20% off. Savings are $12, the bill is $32 and change from $50 is $18. A different brand cannot complete a pair.
- In order 16, three $6 soy drinks cost $12 with buy one get one free or $13.50 with 25% off. Use the first deal for the entire line. With a single carton, the percentage offer wins.
- In order 25, take three oranges, two apples and a pear. Apply the free item to the oranges, 20% off to the apples and full price to the pear. Save $6.50 and pay $23.50. Change from $50 is $26.50.
- No geolocation, purchases or payments occur. See the [data note](notices/week-three/DATA.md) for the fictional content and privacy boundaries.

## 存取作品 · Files

遊戲沿用課堂的 `.dd365` 作品格式，學科內容為 `smart-shopper-v2`。每件貨品均有獨立貨位，加入購物籃後留空，減少數量時按相反次序放回。新訂單會補齊貨品。舊版 `smart-shopper-v1` 只有數量，開啟時會按固定次序分配貨位。只保存訂單、購物籃、貨位、填寫中的金額、過關狀態和每關最近一次完成的收據。開啟時會驗證貨品、數量和金額，重新計算每張收據。遇到舊路線作品或損壞檔案時，原有進度會保留。課堂回應另存 PDF，購物清單和收據匯出為 PNG。

The shared `.dd365` envelope holds a `smart-shopper-v2` project with the active order, basket, exact stock positions, draft amounts, completion and most recent receipt for each finished order. Removal leaves a real gap. Returning items restores their positions in reverse order. New orders restock the floor. Earlier `smart-shopper-v1` files contain counts only, so loading assigns deterministic slots. Loading verifies the product set, quantities, answers and each paid receipt. Earlier route projects and malformed files leave the current session intact. Classroom responses use separate PDFs. Shopping lists and receipts export as PNGs.

## 開發 · Development

以 [365-app-template](https://github.com/evoke-AI-lab/365-app-template/tree/a87e56224376c06cb071f1519522f79638ee5ccd) 的 `game` 課堂版本為基礎，沿用 015 已有的同型課堂外框和三頁作品歷史。正式儲存網址保留 `school-journey`。雙語教學和詞彙集中在 `lib/i18n.ts`。開發命令見 [README](README.md)。

The Hillman game starter supplies the game release contract. The existing 015 classroom integration keeps the shared bar, notebook, language switch, evidence, teacher session and file operations. The registered slug remains `school-journey`. The three activities are `shop`, `basket` and `checkout`. See [README](README.md) for commands.

| 位置 · Path | 用途 · Purpose |
| --- | --- |
| `lesson/week-three/src/route/main.js` | 購物、收銀、觸控及鍵盤操作 · Shopping, checkout, touch and keyboard |
| `shop-model.js` and `shop-model.test.ts` | 港仙整數運算、訂單分配及作品驗證 · Integer cents, allocation and file validation |
| `market-layout.js` and `walking.test.ts` | 步行、碰撞、近距離選購及方向指示 · Collision, reach, wayfinding and tests |
| `market-art.js`, `market-mesh.js` and `market-engine.js` | 原創材質、立體模型與兩種渲染路徑 · Materials, meshes and both rendering paths |
| `stock-layout.js`, `pick-mesh.js` | 貨位、可見三角面點選及原位放回 · Slot allocation, visible mesh picking and returns |
| `package-shapes.js`, `fruit-profiles.js` and `sale-labels.js` | 包裝與鮮果輪廓、優惠標籤 · Packaging, fruit geometry and promotion labels |
| `walk-controls.js` | 搖桿、轉頭、點地面及鍵盤步行 · Stick, look, floor taps and keyboard |
| `store.js` and `pack-art.js` | 近看、轉動包裝、提籃和輸送帶 · Close view, rotating packs, basket and belt |
| `words.js` and `receipt.js` | 課堂證據及可攜收據 · Bounded evidence and receipt export |
| `lib/i18n.ts` and `lesson/walkthrough.json` | 中英文教材及導賞目標 · Bilingual prompts and walkthrough targets |

玩家可在同一間超市自由步行，繞過雙面貨架。指路只提供朝向。全速每秒 4.6 米，點地面最多走 3.35 米，取貨上限是 2.72 米，必須走到收銀台前 2.12 米內才可付款。攝影機位置不寫入作品，也不佔用復原記錄。購物籃作品在入口繼續，已輸入金額或已付帳的作品在收銀處繼續。WebGL 2 與軟件渲染共用三角網格、原創圖像、深度、視角和取貨位置。毋須下載素材。獨立及入口建置都保留 `getUser()` 和原有權限檢查，不使用 AI 或瀏覽器共用儲存。

Walk around either end of the double-sided shelves. The arrow gives a bearing only. Walking speed is up to 4.6 metres per second. A floor tap travels up to 3.35 metres. A pack must be within 2.72 metres and visible. Payment requires standing within 2.12 metres of the front of the counter. Camera movement does not change the file or consume undo history. Open an unfinished basket at the entrance or a draft payment or receipt at the till. WebGL 2 and the CPU depth renderer share the original materials, triangular meshes, camera and picking bounds. Both Next modes retain the original `getUser()` and access boundaries. The game uses no tracking, AI, remote assets or shared browser storage.
