// Every string the app shows, in both languages. Add a key to both; TypeScript reports one that is missing.

export type Locale = 'zh-HK' | 'en'

const zhHK = {
  back: '返回 {brand}',
  loading: '正在準備課堂材料…',
  needsJs: '請啟用 JavaScript，再重新載入。',
  loadFailed: '課堂材料未能載入。請檢查連線或重新由入口網站開啟。',
  retry: '重新載入',
  starter: '這是開發範本。請先完成實際活動及測試，再加入課堂目錄。',
  credit: 'AI 額度 剩 {percent}%',
  source: '在 GitHub 查看原始碼',
  newTab: '（在新分頁開啟）',
  promptLabel: '想問 AI 甚麼？',
  send: '傳送',
  stop: '停止',
  answer: '回應',
  creditExhausted: '免費額度已用完',
  copyApp: '你可以在 GitHub 複製這個 App，用自己的 AI 服務（網址、金鑰和模型）執行。',
  aiPaused: 'AI 暫時停用',
  aiPausedWhy: '本網站這個月的免費 AI 預算已經用完，下個月會恢復。',
  rateLimited: '太頻密，請稍後再試',
  usageUnavailable: '用量服務暫時未能使用，請稍後再試。',
  accountInactive: '這個帳戶已停用。',
  reload: '登入已過期，請重新載入頁面。',
  invalidPrompt: '請輸入 1 至 4000 字。',
  error: '出現問題，請再試一次。',
  openFrom: '請由 {brand} 進入',
  openLink: '前往 {brand} 打開這個 App',
  notConfigured: '這個 App 尚未完成設定',
}

export type Key = keyof typeof zhHK

const en: Record<Key, string> = {
  back: 'Back to {brand}',
  loading: 'Preparing the activity…',
  needsJs: 'Enable JavaScript and reload the page.',
  loadFailed: 'Could not load the activity. Check the connection or reopen it from the portal.',
  retry: 'Reload',
  starter: 'Development starter. Complete and test the activity before adding it to a class catalogue.',
  credit: 'AI credit {percent}% left',
  source: 'View the source on GitHub',
  newTab: ' (opens in a new tab)',
  promptLabel: 'What would you like to ask the AI?',
  send: 'Send',
  stop: 'Stop',
  answer: 'Answer',
  creditExhausted: 'Your free AI credit is used up',
  copyApp: 'You can copy this app from GitHub and run it with your own AI service (its address, key and model).',
  aiPaused: 'AI is paused for now',
  aiPausedWhy: 'This site\'s free AI budget for this month is used up; it comes back next month.',
  rateLimited: 'Too many requests. Please try again shortly.',
  usageUnavailable: 'The usage service is not available at the moment. Please try again shortly.',
  accountInactive: 'This account is not active.',
  reload: 'Your session has expired. Please reload the page.',
  invalidPrompt: 'Please type between 1 and 4000 characters.',
  error: 'Something went wrong. Please try again.',
  openFrom: 'Please open this app from {brand}',
  openLink: 'Open this app from {brand}',
  notConfigured: 'This app is not set up yet',
}

const messages: Record<Locale, Record<Key, string>> = { 'zh-HK': zhHK, en }

/**
 * The first language in an Accept-Language header (browsers list them by preference) that the app knows, else Chinese.
 * Cantonese, which has a tag of its own (`yue`), is Chinese here.
 */
export function localeFrom(acceptLanguage: string | null): Locale {
  const known = (acceptLanguage ?? '').split(',').map((s) => /^\s*(zh|yue|en)\s*(?:[-;]|$)/i.exec(s)?.[1].toLowerCase())
  return known.find(Boolean) === 'en' ? 'en' : 'zh-HK'
}

/** The text for `key` in `locale`, with `{name}` placeholders filled from `values`. */
export function t(locale: Locale, key: Key, values: Record<string, string> = {}): string {
  return messages[locale][key].replace(/\{(\w+)\}/g, (m, name: string) => values[name] ?? m)
}

// Classroom interface. Question data is in the activity folder.
export const classroomTexts: Record<string,Record<Locale,string>> = {
  "k66e559ab12b0": {
    "zh-HK": "關閉",
    "en": "Close"
  },
  "kdbf2f1a0fb32": {
    "zh-HK": "已建立工作檔，可在本作品重新開啟。",
    "en": "Open the saved file here to resume."
  },
  "k5902114c52bf": {
    "zh-HK": "載入工作檔",
    "en": "Open project"
  },
  "k636f4f38bd61": {
    "zh-HK": "載入後會取代目前的進度。如要保留，請先下載原有工作檔。",
    "en": "Opening this file replaces this session. Save your current work first if you want to keep it."
  },
  "k97dd8d6de73f": {
    "zh-HK": "先儲存",
    "en": "Save first"
  },
  "k1800e4dbf3b7": {
    "zh-HK": "取消",
    "en": "Cancel"
  },
  "k454e67ce328c": {
    "zh-HK": "載入",
    "en": "Open"
  },
  "k4caa36f5d05c": {
    "zh-HK": "已載入工作檔。",
    "en": "Project opened."
  },
  "kdf10c5d6c7b4": {
    "zh-HK": "這份檔案不適用。請選擇本作品匯出的工作檔。",
    "en": "Choose a valid file previously saved from this activity."
  },
  "kc65c933569a5": {
    "zh-HK": "作品與顯示",
    "en": "Work and display"
  },
  "k559de1991d13": {
    "zh-HK": "匯出圖卡",
    "en": "Export a card"
  },
  "k89fa1b6c7de2": {
    "zh-HK": "下載工作檔",
    "en": "Save project"
  },
  "kade0b2af36a6": {
    "zh-HK": "開啟工作檔",
    "en": "Open project"
  },
  "k9901af49ec96": {
    "zh-HK": "教師手記與資料來源",
    "en": "Teaching notes and sources"
  },
  "k8ab674115cc3": {
    "zh-HK": "退出全螢幕",
    "en": "Exit full screen"
  },
  "kf46fc0c3957d": {
    "zh-HK": "全螢幕",
    "en": "Full screen"
  },
  "kf5acf9a9eed1": {
    "zh-HK": "重新開始",
    "en": "Start over"
  },
  "ka09f973fdea4": {
    "zh-HK": "活動內容只在這一頁處理。離開前請另存工作檔，在共用裝置上使用後請關閉分頁。",
    "en": "All activity data stays on this page. Save before leaving. Close the tab on a shared device."
  },
  "k8f3710caaef7": {
    "zh-HK": "教師手記",
    "en": "Teaching notes"
  },
  "k1017c63cd0b2": {
    "zh-HK": "資料來源",
    "en": "References"
  },
  "kfede16efe167": {
    "zh-HK": "作品圖卡",
    "en": "Your card"
  },
  "k46f9544fda95": {
    "zh-HK": "下載圖卡",
    "en": "Save PNG"
  },
  "k62ad7f590e2b": {
    "zh-HK": "列印",
    "en": "Print"
  },
  "k52e42641d4e4": {
    "zh-HK": "分享",
    "en": "Share"
  },
  "k1ab23415058a": {
    "zh-HK": "工作檔",
    "en": "Project"
  },
  "kf380772ecfb4": {
    "zh-HK": "分享前請核對畫面及文字，避免包含個人資料。",
    "en": "Check the picture and text for personal details before sharing."
  },
  "kab10523f10ed": {
    "zh-HK": "可先下載，再傳送圖卡。",
    "en": "Download the card to share it."
  },
  "kfd22e67bd4fb": {
    "zh-HK": "暫時未能匯出，請再試一次。",
    "en": "Could not export. Please try again."
  },
  "kef8921a9b938": {
    "zh-HK": "教師手記",
    "en": "Notes"
  },
  "kabe77e262114": {
    "zh-HK": "活動",
    "en": "Activities"
  },
  "k003afa5c8d12": {
    "zh-HK": "匯出",
    "en": "Export"
  },
  "kdc927c5c41c8": {
    "zh-HK": "更多選項",
    "en": "More"
  },
  "k8955ba2df942": {
    "zh-HK": "此裝置未能切換全螢幕。",
    "en": "Full screen is unavailable."
  },
  "ke9a6c94317f8": {
    "zh-HK": "重新開始？",
    "en": "Start over?"
  },
  "kfe2b2612ed6d": {
    "zh-HK": "這次活動的紀錄將會清除。",
    "en": "This clears the current activity."
  },
  "k46ae2dc54893": {
    "zh-HK": "避開樓梯，哪條路需要多走較遠？",
    "en": "Which walk grows more without stairs?"
  },
  "k61b8c0f761d1": {
    "zh-HK": "比較增加的距離，不要只看最後的總長。",
    "en": "Compare the added distance on each walk."
  },
  "k0eb82ac399c6": {
    "zh-HK": "升降機停用，哪一方要預留更多額外時間？",
    "en": "Which walk loses more time if the lift shuts?"
  },
  "k6ea560247c1e": {
    "zh-HK": "先找出目前使用升降機的路線，再看路網能否找到替代路。",
    "en": "Find which walk relies on the lift. Then inspect the alternative."
  },
  "k1079d2bc5677": {
    "zh-HK": "下雨時偏好有蓋路段，哪條路能減少較多露天距離？",
    "en": "Which walk sheds more uncovered metres in rain mode?"
  },
  "k2ad830fc526c": {
    "zh-HK": "減少露天距離可能增加樓梯或步行時間，還要查看未分類路段。",
    "en": "Reducing rain exposure may add stairs or time. Also check unclassified sections."
  },
  "k387ba23d121c": {
    "zh-HK": "選擇有蓋路段後，哪條路會多了一段樓梯？",
    "en": "Which walk gains a staircase in rain mode?"
  },
  "k669eceae6d0c": {
    "zh-HK": "請在剖面中找到新增的樓梯，想想同行者是否能使用。",
    "en": "Find the new stairs on the profile. Can everyone use them?"
  },
  "ka9c663abf235": {
    "zh-HK": "改用避開樓梯後，哪條路增加的時間較多？",
    "en": "Which walk adds more time when stairs are avoided?"
  },
  "k6089e6bcf265": {
    "zh-HK": "兩條路都可能已經避開樓梯。原有路線符合條件時，路線可以不變。",
    "en": "Both paths may already avoid staircases. A valid route can remain unchanged."
  },
  "k907e8bc6f417": {
    "zh-HK": "偏好有蓋時，哪條路要多預留較多時間？",
    "en": "Which walk needs more extra time under cover?"
  },
  "ke435ec83945a": {
    "zh-HK": "把多走的時間和減少的露天距離一起交給家人衡量。",
    "en": "Compare time lost against the reduction in uncovered distance."
  },
  "k5bbf2133f621": {
    "zh-HK": "親子挑戰",
    "en": "Family challenges"
  },
  "k53b37f8d9dbf": {
    "zh-HK": "先猜，再核對。每題使用獨立的預設條件，不影響你的試走紀錄。",
    "en": "Predict, then check. Each challenge has its own settings and leaves the log untouched."
  },
  "ka61aea57ce52": {
    "zh-HK": "相同",
    "en": "Equal"
  },
  "k580320be8711": {
    "zh-HK": "秒",
    "en": "s"
  },
  "k848832999bb5": {
    "zh-HK": "段樓梯",
    "en": "stair runs"
  },
  "k90ef5664597e": {
    "zh-HK": "米",
    "en": "m"
  },
  "kd13577336281": {
    "zh-HK": "路線",
    "en": "Walk"
  },
  "k9a11b9564b8d": {
    "zh-HK": "原來",
    "en": "Before"
  },
  "k7b3fbe6bf64c": {
    "zh-HK": "改變後",
    "en": "After"
  },
  "k6e9274989b49": {
    "zh-HK": "減少",
    "en": "Saved"
  },
  "k013667ad8f80": {
    "zh-HK": "增加",
    "en": "Added"
  },
  "k3f17c85d3ecf": {
    "zh-HK": "判斷正確。",
    "en": "Correct. "
  },
  "k9324434c1927": {
    "zh-HK": "再看差額。答案是 ",
    "en": "Look at the difference. Answer: "
  },
  "kc89cc798a91a": {
    "zh-HK": "在模型上驗證",
    "en": "Inspect on map"
  },
  "k5d7ae776e2d8": {
    "zh-HK": "其他題目",
    "en": "More problems"
  },
  "kd0297fc42fa8": {
    "zh-HK": "套用示例會替換比較中的路線，實測簿保留不變。",
    "en": "The model replaces the comparison only. Trials remain saved."
  },
  "k7b74736c6839": {
    "zh-HK": "途經",
    "en": "Via"
  },
  "k7d595e71164a": {
    "zh-HK": "集合點",
    "en": "Meet"
  },
  "kbc83d9c158e1": {
    "zh-HK": "梯",
    "en": "S"
  },
  "k373a67642f22": {
    "zh-HK": "升",
    "en": "L"
  },
  "kdd91c86922bc": {
    "zh-HK": "燈",
    "en": "●"
  },
  "k9ab462128039": {
    "zh-HK": " 米",
    "en": " m"
  },
  "kc049bef094db": {
    "zh-HK": "港鐵站外",
    "en": "Station"
  },
  "k687b54c530a9": {
    "zh-HK": "巴士站",
    "en": "Bus stop"
  },
  "k9240d843d599": {
    "zh-HK": "公共圖書館",
    "en": "Library"
  },
  "k4b7fea5d0f58": {
    "zh-HK": "商場門口",
    "en": "Mall entrance"
  },
  "kf558f1c3efa2": {
    "zh-HK": "其他公共地點",
    "en": "Public meeting point"
  },
  "kc3342d40abe0": {
    "zh-HK": "沒有特別阻滯",
    "en": "No delay"
  },
  "k73e03633b119": {
    "zh-HK": "等候交通燈",
    "en": "Traffic lights"
  },
  "k80f0921aad81": {
    "zh-HK": "升降機輪候",
    "en": "Lift queue"
  },
  "kf792b704fcd8": {
    "zh-HK": "轉車等候",
    "en": "Transfer"
  },
  "k93eea687491c": {
    "zh-HK": "繞道或封路",
    "en": "Detour"
  },
  "k42f17f5a5acd": {
    "zh-HK": "其他",
    "en": "Other"
  },
  "k79bb37372a7c": {
    "zh-HK": "天晴",
    "en": "Dry"
  },
  "kbe1425175635": {
    "zh-HK": "下雨",
    "en": "Rain"
  },
  "k37c16e5edf3d": {
    "zh-HK": "附近",
    "en": " vicinity"
  },
  "k882ab6cf8060": {
    "zh-HK": "自訂公共起點",
    "en": "Custom public point"
  },
  "k9148ebe59ba9": {
    "zh-HK": "天橋",
    "en": "Footbridge"
  },
  "k1dfa1cffa2f2": {
    "zh-HK": "隧道",
    "en": "Underpass"
  },
  "kc1e9684abf5f": {
    "zh-HK": "扶手電梯",
    "en": "Escalator"
  },
  "kf05d635b0435": {
    "zh-HK": "升降機",
    "en": "Lift"
  },
  "kd98c989d88fa": {
    "zh-HK": "斜道",
    "en": "Ramp"
  },
  "kd7595cfcfee7": {
    "zh-HK": "樓梯",
    "en": "Stairs"
  },
  "kd59c3e60d226": {
    "zh-HK": "樓梯升降台",
    "en": "Platform lift"
  },
  "kd753952a1dd2": {
    "zh-HK": "有燈過路處",
    "en": "Signal"
  },
  "k3290dcbfc13f": {
    "zh-HK": "斑馬線",
    "en": "Zebra crossing"
  },
  "ke45383da5050": {
    "zh-HK": "過路處",
    "en": "Crossing"
  },
  "k0b61ab9f4a90": {
    "zh-HK": "行人路",
    "en": "Footway"
  },
  "ka419522e1d92": {
    "zh-HK": "一家人分別選擇一條路。孩子指出哪裏要轉彎，成人到現場核實校門和通道。",
    "en": "Choose two walks. Have a child describe the turns and an adult check the entrance and access on site."
  },
  "k58e7b9294c67": {
    "zh-HK": "先作預測",
    "en": "Predict"
  },
  "k122f582d111a": {
    "zh-HK": "由大圍站附近出發，比較 A、B 兩個校址附近的路點。轉動立體模型，按地圖上的白點和色線解釋預測。",
    "en": "Start near Tai Wai station. Compare A and B. Rotate the model and explain your prediction."
  },
  "kad60471a5234": {
    "zh-HK": "只改一個條件",
    "en": "Change one condition"
  },
  "k2ed63f1c9d26": {
    "zh-HK": "選「避開樓梯」或模擬升降機停用。路線是否改變？把 A 複製到 B 再加入途經點，可比較同一間學校的兩條路。",
    "en": "Avoid stairs or simulate a lift outage. Duplicate A into B and add a waypoint to compare two walks to the same school."
  },
  "kb839d4d975bc": {
    "zh-HK": "在現場驗證",
    "en": "Verify in person"
  },
  "ke7370903f29a": {
    "zh-HK": "請由成人陪同。先到安全位置，才記下全程及當中等候時間。在實測簿比較來回或不同天氣的結果。",
    "en": "Travel with an adult. Only enter times while stationary in a safe place. Record total and waiting time, then compare other days."
  },
  "k2629458e64ca": {
    "zh-HK": "估算方法和圖例",
    "en": "Method and legend"
  },
  "ke31c9f6c3149": {
    "zh-HK": "圖中的梯、升、燈分別代表樓梯、升降機及有燈過路處。小圓點是校址，虛線顯示校址與路點的偏差。此段沒有計入距離。",
    "en": "S, L and the dot mark stairs, lifts and signals. The school location is connected to its path point by an unmeasured dotted gap."
  },
  "k55db87a5f8fe": {
    "zh-HK": "只供教學及試路規劃。只涵蓋七個有限範圍，路網外可能另有選擇。終點未核實為校門，室內通道、施工、開放時間、升降機及無障礙情況均須親身核實。切勿用作導航或推算派位。",
    "en": "Planning exercise only. Routes outside the seven extracts may differ. Check gates, opening hours, construction, lifts and accessibility in person. Do not use for navigation or school placement predictions."
  },
  "k4729205beb6e": {
    "zh-HK": "自行試走，未提供路網",
    "en": "Field trial only"
  },
  "kf90b4236ef19": {
    "zh-HK": "未找到相連的通道",
    "en": "No matching path"
  },
  "kf342b1c0c728": {
    "zh-HK": " 段樓梯",
    "en": " stairs"
  },
  "kd9f4608645e0": {
    "zh-HK": " 組升降機",
    "en": " lifts"
  },
  "kb471b85a80d5": {
    "zh-HK": "放學",
    "en": "Return"
  },
  "kef6177a2181f": {
    "zh-HK": "上學",
    "en": "Out"
  },
  "kf4d7ef27cf93": {
    "zh-HK": "更改路線",
    "en": "Edit route"
  },
  "k5eba6f79c706": {
    "zh-HK": "校門路點",
    "en": "Gate point"
  },
  "kf2ac0cce70a0": {
    "zh-HK": "途經點",
    "en": "Via"
  },
  "kb20842154e00": {
    "zh-HK": "路程、時間及露天距離不變。",
    "en": "No change in distance, time or exposure."
  },
  "k74f343f53e70": {
    "zh-HK": "與上次設定比較",
    "en": "Change"
  },
  "k183d0b7a2226": {
    "zh-HK": "露天 ",
    "en": "Open "
  },
  "kb4fe45d7840d": {
    "zh-HK": "校址附近的路點，請實地核對校門。",
    "en": "Check the gate on site. Routes end near the school."
  },
  "kab4566768514": {
    "zh-HK": "親子挑戰",
    "en": "Challenge"
  },
  "k496f917feba6": {
    "zh-HK": "搜尋學校",
    "en": "Schools"
  },
  "kf652a73fbe9f": {
    "zh-HK": "路網模型，方向鍵平移，左右方括號旋轉",
    "en": "Model. Pan with arrow keys and rotate with brackets."
  },
  "kcd08fecb6050": {
    "zh-HK": "平面",
    "en": "Plan"
  },
  "k8c3035ed021f": {
    "zh-HK": "立體",
    "en": "3D"
  },
  "kac62d875476d": {
    "zh-HK": "放大",
    "en": "Zoom in"
  },
  "kbc5d648cf04c": {
    "zh-HK": "縮小",
    "en": "Zoom out"
  },
  "k746540966b68": {
    "zh-HK": "重置視角",
    "en": "Reset view"
  },
  "k1998a205aae0": {
    "zh-HK": "輕觸地圖設定",
    "en": "Tap a path for"
  },
  "kd3d396dc16b0": {
    "zh-HK": "只顯示街區，未提供所選校址的路線",
    "en": "District only. No map for selected schools."
  },
  "k285baa853181": {
    "zh-HK": "拖動平移",
    "en": "Drag to pan"
  },
  "k4351d58476e2": {
    "zh-HK": "拖動旋轉 · 路線示意",
    "en": "Drag to orbit · Planning model"
  },
  "kc242f47ac9c3": {
    "zh-HK": "沿路查看",
    "en": "Trace the route"
  },
  "kdeca84fd002e": {
    "zh-HK": "沿路查看",
    "en": "Trace path"
  },
  "kf66c6e814cfa": {
    "zh-HK": "上升",
    "en": "Ascent"
  },
  "k6089f671c361": {
    "zh-HK": "有蓋",
    "en": "Covered"
  },
  "ka2a9a9211559": {
    "zh-HK": "露天",
    "en": "Open"
  },
  "k47dd30574985": {
    "zh-HK": "不詳",
    "en": "Unknown"
  },
  "kceb026253e36": {
    "zh-HK": "校址在路網以外。可先記錄試走時間，再比較兩份實測。",
    "en": "This site is outside the extracts. Compare two timed walks in the log."
  },
  "k0d87532d342a": {
    "zh-HK": "在此範圍及條件下找不到路線。請移動路點或放寬條件。",
    "en": "No route for these conditions. Move a point or revise the filters."
  },
  "kaaf97957e4da": {
    "zh-HK": "兩條上學路",
    "en": "Compare walks"
  },
  "kce5bf65a2d7a": {
    "zh-HK": "估算設定",
    "en": "Estimates"
  },
  "k39e159c2b38b": {
    "zh-HK": "避開樓梯",
    "en": "No stairs"
  },
  "kbc1b2d7a0582": {
    "zh-HK": "偏好有蓋",
    "en": "Prefer cover"
  },
  "k61706b883f1d": {
    "zh-HK": "停用升降機",
    "en": "No lifts"
  },
  "k506b314f9b37": {
    "zh-HK": "估算",
    "en": "Estimate"
  },
  "kb2e0d140b4d2": {
    "zh-HK": "當中等候",
    "en": "incl. waits"
  },
  "k54846a4b2536": {
    "zh-HK": "請用實測結果比較。",
    "en": "Use measured times."
  },
  "k88ad0a0ad4ad": {
    "zh-HK": "記錄實地試走",
    "en": "Time this walk"
  },
  "ka6f175987c98": {
    "zh-HK": "編輯路點",
    "en": "Edit stops"
  },
  "k7fecb74f19ac": {
    "zh-HK": "移除途經點",
    "en": "Remove stop"
  },
  "k2eb48addad05": {
    "zh-HK": "複製至",
    "en": "Copy to"
  },
  "kd2bd3dd383b8": {
    "zh-HK": "部分通道未有街名。",
    "en": "Some paths have no street name."
  },
  "kb8525b4c833e": {
    "zh-HK": "校址與所選路點直線相距約",
    "en": "Gap to the school location"
  },
  "k469573b4804c": {
    "zh-HK": "虛線部分不計入估算。",
    "en": "Dotted gap excluded."
  },
  "k951a6e307ad3": {
    "zh-HK": "路線包含室內、有限時或定位待核對的通道。",
    "en": "Check indoor, restricted or uncertain sections. "
  },
  "k680e1bc2254b": {
    "zh-HK": "沒有樓梯也不代表輪椅可以通行。路網只供試路規劃，切勿用作導航。",
    "en": "Step-free results do not establish accessibility. For planning only. Never rely on this for navigation."
  },
  "kdd803c7082d3": {
    "zh-HK": "路線設定",
    "en": "Choose stops"
  },
  "k04d4ab7063f5": {
    "zh-HK": "公共集合點",
    "en": "Meeting point"
  },
  "kd35256d32ed9": {
    "zh-HK": "自訂路點",
    "en": "Placed point"
  },
  "kd872e7a52639": {
    "zh-HK": "校址附近",
    "en": "School vicinity"
  },
  "k867cad1e9a18": {
    "zh-HK": "方向",
    "en": "Direction"
  },
  "k244fd3b4debc": {
    "zh-HK": "上學 · 前往校門",
    "en": "To school"
  },
  "k54a63e43a8c5": {
    "zh-HK": "放學 · 前往集合點",
    "en": "From school"
  },
  "k5747c9c7a3f2": {
    "zh-HK": "另選學校",
    "en": "Other school"
  },
  "kb7c90cee849e": {
    "zh-HK": "返回街區模型",
    "en": "Use map again"
  },
  "k577705a5ae19": {
    "zh-HK": "集合點是地標附近的公共路點。從地圖移動路點，核對實際出入口。請勿使用住址。",
    "en": "These are nearby path points. Adjust on the map and check the actual gate. Keep home addresses private."
  },
  "ka4c8f11ef867": {
    "zh-HK": "更新路線",
    "en": "Update walk"
  },
  "kef5dad1bdb61": {
    "zh-HK": "選擇校址",
    "en": "Select a school"
  },
  "ke279a7428005": {
    "zh-HK": "輸入中英文校名或街道",
    "en": "Name or street"
  },
  "k29979f0cdbe4": {
    "zh-HK": "校名或街道",
    "en": "School or street"
  },
  "kd0bb7a624b1c": {
    "zh-HK": "地區",
    "en": "District"
  },
  "kdd225622abee": {
    "zh-HK": "全港",
    "en": "All"
  },
  "k9731e1ed1bd4": {
    "zh-HK": "學段",
    "en": "Level"
  },
  "k9194dffe6ada": {
    "zh-HK": "全部",
    "en": "All"
  },
  "k95dd58b2889d": {
    "zh-HK": "小學",
    "en": "Primary"
  },
  "kebbefdca2f15": {
    "zh-HK": "中學",
    "en": "Secondary"
  },
  "k48dc9be7efbc": {
    "zh-HK": "七個街區可預覽路線，其他地區可用實測簿比較。轉換街區會更換地圖上的兩條路，已儲存的實測不變。",
    "en": "Seven areas have path maps. Time other walks in the log. Changing areas resets mapped stops but keeps saved trials."
  },
  "k81162263dfa2": {
    "zh-HK": " 筆紀錄",
    "en": " records"
  },
  "k55b2d53edaed": {
    "zh-HK": "路網",
    "en": "Map"
  },
  "k55125e7d9205": {
    "zh-HK": "實測",
    "en": "Log"
  },
  "keb638459bca3": {
    "zh-HK": "找不到校址。請試用部分校名。",
    "en": "Try part of the name."
  },
  "k703b8191ac97": {
    "zh-HK": "調整比較假設",
    "en": "Walking assumptions"
  },
  "k04f570b60a79": {
    "zh-HK": "步速（米／分鐘）",
    "en": "Speed (m/min)"
  },
  "kbf7f9a54f18a": {
    "zh-HK": "每次等燈（秒）",
    "en": "Signal wait (s)"
  },
  "kc48f7f9f02eb": {
    "zh-HK": "等候升降機（秒）",
    "en": "Lift wait (s)"
  },
  "k0cfe4a67c64d": {
    "zh-HK": "排除室內、限時及定位不確定通道",
    "en": "Exclude indoor, restricted and uncertain links"
  },
  "k969a8904ac2e": {
    "zh-HK": "還原預設",
    "en": "Defaults"
  },
  "ke3ebd6170f94": {
    "zh-HK": "重新比較",
    "en": "Compare"
  },
  "k73eb43ef7c46": {
    "zh-HK": "由集合點到校門，實際要多久？",
    "en": "How long did it take?"
  },
  "kcc694ed5ec25": {
    "zh-HK": "改路線",
    "en": "Edit route"
  },
  "ke01bf2b39941": {
    "zh-HK": "全程時間，包括等候",
    "en": "Total including waits"
  },
  "k25060893f426": {
    "zh-HK": "開始計時",
    "en": "Start"
  },
  "k81c7e27d6b2c": {
    "zh-HK": "開始等候",
    "en": "Start wait"
  },
  "k728659c085eb": {
    "zh-HK": "清除計時",
    "en": "Reset timer"
  },
  "kc6305979912c": {
    "zh-HK": "由成人陪同，請在安全位置操作。也可到達後直接輸入時間。",
    "en": "Travel with an adult. Operate only while safely stopped, or enter the times after arriving."
  },
  "k8abeb37a0216": {
    "zh-HK": "全程（分鐘）",
    "en": "Total (minutes)"
  },
  "k38593348fb27": {
    "zh-HK": "當中等候（分鐘）",
    "en": "Waiting (minutes)"
  },
  "ka3e7c7f11f3e": {
    "zh-HK": "天氣",
    "en": "Weather"
  },
  "kd3f89a99b2fc": {
    "zh-HK": "主要阻滯",
    "en": "Delay"
  },
  "k10d087dceff4": {
    "zh-HK": "已在現場核對校門及通道",
    "en": "I verified the gate and access on site"
  },
  "kca891b8c3f47": {
    "zh-HK": "加入實測簿",
    "en": "Log walk"
  },
  "k0e1ba4b0742e": {
    "zh-HK": "實地核對",
    "en": "Field checks"
  },
  "k6ae93bec6967": {
    "zh-HK": "預計至校址附近",
    "en": "Estimated to nearby path"
  },
  "k0d0a0dbfbf49": {
    "zh-HK": "未有估算",
    "en": "No estimate"
  },
  "kbaaf0aa741d1": {
    "zh-HK": "上學和放學是否使用同一校門？",
    "en": "Is the same gate open for both journeys?"
  },
  "k3cec1a75cb9a": {
    "zh-HK": "若需要升降機，開放時間合適嗎？",
    "en": "Can we use the lift at that time?"
  },
  "k3bca68526eb7": {
    "zh-HK": "下雨或轉車時，在哪裏等候？",
    "en": "Where will we wait if it rains?"
  },
  "k5b856b90bace": {
    "zh-HK": "這條路的實測",
    "en": "Same walk"
  },
  "kd5381a3aed73": {
    "zh-HK": "次紀錄 · 中位數",
    "en": "trials · median"
  },
  "k260429caa92b": {
    "zh-HK": "比較及交接",
    "en": "Compare logs"
  },
  "k4f334abbb0b9": {
    "zh-HK": "交接給下一位接送者",
    "en": "Pass it on"
  },
  "k2cecd8542fa0": {
    "zh-HK": "放學",
    "en": "After school"
  },
  "k24e204c5f532": {
    "zh-HK": "上學",
    "en": "To school"
  },
  "k5790d587bcbc": {
    "zh-HK": "估算至路點",
    "en": "Estimate"
  },
  "ke79c83e13559": {
    "zh-HK": "實測中位數",
    "en": "Median trial"
  },
  "kb22c4fb58f9d": {
    "zh-HK": "次試走",
    "en": "walks"
  },
  "kf590a8b7fa08": {
    "zh-HK": "現場核對過校門",
    "en": "Gate checked"
  },
  "k5bb04f4387f3": {
    "zh-HK": "校門仍待核對",
    "en": "Check the gate"
  },
  "k7398de3205ee": {
    "zh-HK": "加入實測",
    "en": "Add trial"
  },
  "kdb9c564878ad": {
    "zh-HK": "兩條路的實測中位數相同。",
    "en": "The median times match."
  },
  "k9900020fd654": {
    "zh-HK": "的實測中位數較短，相差 ",
    "en": "has a shorter median by "
  },
  "k4738676a44d5": {
    "zh-HK": "兩條路都有紀錄後才可比較。",
    "en": "Time both walks to compare."
  },
  "k191e7261e605": {
    "zh-HK": "只比較相同路點及設定的紀錄。請另核對天氣、等候和校門。",
    "en": "Only records with matching settings count. Consider weather, waits and gates."
  },
  "k269f0c71adae": {
    "zh-HK": "所有實測",
    "en": "All trials"
  },
  "ka4f281e5210a": {
    "zh-HK": "製作交接卡",
    "en": "Make handover"
  },
  "k176cac37ccb6": {
    "zh-HK": "已核對校門",
    "en": "Gate checked"
  },
  "kbcc4b5771924": {
    "zh-HK": "未核對校門",
    "en": "Gate unknown"
  },
  "kecf64ae47df9": {
    "zh-HK": "等候",
    "en": "Wait"
  },
  "kb843472a7900": {
    "zh-HK": "移除此紀錄",
    "en": "Remove trial"
  },
  "kbf6631d6fafa": {
    "zh-HK": "還沒有實測。先用空白交接卡到現場試走。",
    "en": "No timed walks yet. Bring a blank card on site."
  },
  "k4eaecd20417f": {
    "zh-HK": "等候",
    "en": "Waiting"
  },
  "kf6154168cc6b": {
    "zh-HK": "停止並填入",
    "en": "Stop and fill"
  },
  "kee46ab7b757d": {
    "zh-HK": "繼續",
    "en": "Resume"
  },
  "kb44ba21b172b": {
    "zh-HK": "結束等候",
    "en": "End wait"
  },
  "k06db8a614885": {
    "zh-HK": "請靠近行人通道選點。",
    "en": "Choose a point closer to the path."
  },
  "k5c741b2b6099": {
    "zh-HK": "請選擇另一個路點。",
    "en": "Choose another point."
  },
  "k9019de5d4611": {
    "zh-HK": "暫停",
    "en": "Pause"
  },
  "k99bae71e8604": {
    "zh-HK": "沿路查看",
    "en": "Trace route"
  },
  "k7cd1e785d243": {
    "zh-HK": "樓梯 ",
    "en": "Stairs "
  },
  "k919908e8bac3": {
    "zh-HK": "升降機 ",
    "en": "Lifts "
  },
  "kf47fe7966d48": {
    "zh-HK": "燈位 ",
    "en": "Signals "
  },
  "k085de0693b8b": {
    "zh-HK": "未有路網估算",
    "en": "No estimate"
  },
  "k8016a4897090": {
    "zh-HK": "實測中位數",
    "en": "Timed median"
  },
  "ka2e37d47d7d0": {
    "zh-HK": " 次",
    "en": " trials"
  },
  "k44cfdc4817e8": {
    "zh-HK": "曾核對校門",
    "en": "Gate checked"
  },
  "k153b3d968106": {
    "zh-HK": "校門待核對",
    "en": "Gate unknown"
  },
  "k7772b156b7d4": {
    "zh-HK": "全程 ______ 分鐘　等候 ______ 分鐘　□ 已核對校門",
    "en": "Total ____ min   Wait ____ min   □ Gate checked"
  },
  "kc20b534834c6": {
    "zh-HK": "上學路線交接卡",
    "en": "School walk handover"
  },
  "k2d79ec8d3268": {
    "zh-HK": "只供試路規劃 · 必須實地核對校門及通道",
    "en": "Planning only · check entrances and access on site"
  },
  "kddf7e3b223ee": {
    "zh-HK": "兩點之間的虛線為未計算的校址偏差。灰白路網只供示意，不能代替導航。",
    "en": "Dotted approach excluded. This plan is not a navigation aid."
  },
  "k43754d2713cb": {
    "zh-HK": "每分鐘步行 ",
    "en": "Speed "
  },
  "k39493dd37fa5": {
    "zh-HK": "等燈 ",
    "en": "Signal "
  },
  "k9387a9ef3faa": {
    "zh-HK": "等升降機 ",
    "en": "Lift "
  },
  "kf1fd3db14035": {
    "zh-HK": "偏好有蓋",
    "en": "Cover"
  },
  "kb9a83527c325": {
    "zh-HK": "只用室外等通道",
    "en": "Outdoor filter"
  },
  "k1e71db01b96b": {
    "zh-HK": "另約集合處 __________________________　遇雨備案 __________________________",
    "en": "Backup meeting point __________________  Rain plan __________________"
  },
  "k3af562eac1fb": {
    "zh-HK": "選擇街區",
    "en": "Choose a neighbourhood"
  },
  "ke97ccdfcd9dd": {
    "zh-HK": "筆校址",
    "en": "sites"
  },
  "ke0e26bb764ea": {
    "zh-HK": "段通道",
    "en": "links"
  },
  "kb0bee9a38455": {
    "zh-HK": "更換街區會重設兩條路線，保留已儲存的實測。",
    "en": "Switching areas resets both walks and keeps saved trials."
  },
  "kc1254c45af2f": {
    "zh-HK": "已複製。加入途經點，試走另一條路。",
    "en": "Copied. Add a waypoint to try a different path."
  },
  "kc281a272f134": {
    "zh-HK": "請填寫全程及等候時間。等候時間不可超過全程。",
    "en": "Enter a total up to six hours. Waiting cannot exceed it."
  },
  "k710202433f57": {
    "zh-HK": "已有 50 次紀錄，請先匯出或移除舊紀錄。",
    "en": "Save or remove a trial before adding a new one."
  },
  "k6daa98ee0cb3": {
    "zh-HK": "移除這次實測？",
    "en": "Remove this trial?"
  },
  "kca30f18b3cd2": {
    "zh-HK": "移除",
    "en": "Remove"
  },
  "k820293e18d37": {
    "zh-HK": "比較路線",
    "en": "Routes"
  },
  "k7a32c9c36211": {
    "zh-HK": "實地試走",
    "en": "Time walk"
  },
  "k31e0048b7a98": {
    "zh-HK": "實測簿",
    "en": "Logbook"
  },
  "kc1589fd97ade": {
    "zh-HK": "交接卡",
    "en": "Handover card"
  }
}

// The two languages of the shared desk and the authored task prompts.
export const dd365Texts = {
  'zh-HK': {
    graphics: '繪圖方式',
    flat: '另開輕量版',
    depth: '另開立體版',
    alternate: '從示例開始，本頁保留。立體效果視裝置的圖像處理能力而定。',
    flatOn: '正在使用輕量繪圖。學習任務及計算方式維持不變。',
    chapters: '章節',
    back: '返回作品目錄',
    about: '作品資料',
    native: '顯示原有工具列',
    nativeOff: '收起原有工具列',
    home: '活動',
    common: '課堂工具',
    actions: '學科操作',
    undo: '復原',
    redo: '重做',
    restart: '另開一次活動',
    retry: '重新開始',
    retryBody: '另開一頁由示例開始，本頁的進度會保留至關閉為止。',
    fresh: '開啟新分頁',
    cancel: '取消',
    disabled: '目前沒有可以復原的步驟。',
    original: '原有工具',
    files: '檔案',
    desk: '教學',
    close: '關閉',
    return: '返回活動',
    done: '完成',
    lang: '切換課堂工具語言至英文',
    language: 'EN',
    frameOnly: '課堂工具已切換為繁體中文，原有教材保留原文。',
    fullLang: '已切換至繁體中文。',
    room: '教師桌',
    plan: '備課',
    send: '派題',
    review: '看回應',
    team1: '個人',
    team2: '二人一組',
    team3: '小組',
    length: '課堂時間',
    minutes: '分鐘',
    timed: '建議時間',
    step0: '想一想',
    step1: '動手做',
    step2: '說明發現',
    step: '步驟',
    next: '下一步',
    prev: '上一步',
    board: '投影題目',
    boardNow: '在本頁投影',
    second: '另開投影視窗',
    otherWindow: '投影視窗已開啟。請只分享題目視窗。',
    focus: '顯示投影視窗',
    end: '結束投影',
    hide: '遮蓋題目',
    reveal: '顯示題目',
    covered: '已暫停投影',
    free: '請看老師示範',
    start: '開始計時',
    pause: '暫停計時',
    clearTime: '重新計時',
    timeEnd: '時間到',
    pen: '畫筆',
    rubber: '清除筆畫',
    hideToolbar: '隱藏工具列',
    view: '檢視',
    question: '本節問題',
    penHint: '在題目上畫線，或點選起點和終點。切換步驟後可返回查看。',
    presentHint: '投影只顯示預設題目和課堂筆畫。請在返回教學頁前停止分享螢幕。',
    blocked: '視窗未能開啟。請選「在本頁投影」。',
    onPage: '結束後返回本頁活動。',
    showWork: '示範目前作品',
    showWorkHint: '這會顯示作品現有內容。請先檢查姓名、相片和答案。',
    nativeGuide: '原有教學指引',
    more: '教學提示與資料',
    expected: '學習成果',
    check: '課前留意',
    choose: '選擇開場步驟',
    handout: '下載任務紙',
    print: '列印或另存 PDF',
    assignBody: '學生開啟後會看見所選步驟，然後進入相同的活動示例。',
    link: '複製題目連結',
    qr: '學生題目二維碼',
    noLink: '這個版本只在本機使用。請投影題目或下載任務紙交給學生。',
    noState: '連結只包含預設步驟，不會傳送目前作品、姓名或答案。學生仍須有權使用學校入口。',
    copied: '已複製題目連結。',
    selectLink: '請複製已選取的網址。',
    openTask: '開始活動',
    safety: '不含作答資料',
    taskHint: '活動後，在「檔案」開啟「學習卡」，寫下自己的發現。',
    filesTitle: '作品與學習卡',
    work: '目前作品',
    continue: '繼續編輯',
    save: '下載工作檔',
    open: '開啟工作檔',
    solo: '課堂紀錄',
    card: '學習卡',
    cardHint: '寫下觀察，下載後交給老師。',
    fileHint: '工作檔和學習卡用途不同。離開前請另存所需檔案。',
    noFile: '目前畫面可另存學習卡。',
    tip: '只保留在這個分頁，不會自動交給老師。',
    safe: '毋須填寫姓名。請避免寫入個人資料。',
    a0: '我的想法',
    a1: '我做了甚麼',
    a2: '我的證據',
    ph0: '我原先認為……',
    ph1: '我改動了……',
    ph2: '我觀察到……因此……',
    openCard: '開啟學習卡',
    downloadCard: '下載學習卡',
    printCard: '列印學習卡',
    workCard: '交給老師的檔案為 .dd365card。原有作品請另存工作檔。',
    nothing: '請先寫下一項觀察。',
    wrong: '這份學習卡不適用。請核對作品編號、活動和檔案內容。',
    replace: '用檔案取代現有學習卡？',
    replaceHint: '目前這張學習卡的內容將會被取代，課堂作品維持不變。',
    confirm: '確認取代',
    ready: '已建立下載，請檢查下載資料夾。',
    opened: '已開啟本作品的學習卡。',
    reviewTitle: '比較同一題的回應',
    collect: '開啟學生學習卡',
    moreCards: '加入學習卡',
    how: '請學生從「檔案」下載學習卡，經學校原有渠道交回。可一次選取多份檔案，在本機並排閱讀。',
    accepts: '只讀取本活動的 .dd365card，每次課堂最多 50 份。關閉分頁後清除。',
    loaded: '已讀取',
    omit: '未能加入',
    badGroup: '只接受本活動的有效學習卡。請核對檔案、大小和數量。',
    clearGroup: '清除這批回應',
    areYouSure: '從本頁清除全部回應？',
    stillThere: '原來下載的檔案不會刪除。',
    clear: '清除',
    blank: '未填寫',
    side: '選兩份並排閱讀',
    response: '學習卡',
    prevCard: '上一份',
    nextCard: '下一份',
    error: '這個操作暫時未能使用，請查看原有工具。',
    challenge: '課堂任務紙',
    demo: '放大示範',
    stop: '停止',
    status: '投影中',
    notice: '資料只在本機處理',
    guide: '操作說明',
    shortcuts: '投影時可用左右鍵轉頁、空白鍵計時、P 鍵畫線、Esc 鍵離開。',
    fileClass: '下載及分享',
    report: '學習卡摘要',
    take: '用此步驟開始',
    join: '學生預覽',
    manual: '返回教師桌',
    nativeTip: '學科工具可在原有工作區使用。',
    mode: '顯示選項',
    tag: '課堂',
  },
  en: {
    graphics: 'Rendering',
    flat: 'Open a lighter view',
    depth: 'Open the 3D view',
    alternate: 'The example opens in a new tab. The current tab stays open. 3D depends on device support.',
    flatOn: 'The lighter view keeps the same task and calculations.',
    chapters: 'Chapters',
    back: 'Back to the collection',
    about: 'About this activity',
    native: 'Show original toolbar',
    nativeOff: 'Hide original toolbar',
    home: 'Activity',
    common: 'Class tools',
    actions: 'Activity controls',
    undo: 'Undo',
    redo: 'Redo',
    restart: 'Open a fresh activity',
    retry: 'Start over',
    retryBody: 'A fresh example will open in a new tab. Work in this tab stays here until you close it.',
    fresh: 'Open in a new tab',
    cancel: 'Cancel',
    disabled: 'There is nothing to undo yet.',
    original: 'Original tools',
    files: 'Files',
    desk: 'Teach',
    close: 'Close',
    return: 'Back to activity',
    done: 'Done',
    lang: 'Switch class tools to Traditional Chinese',
    language: '繁',
    frameOnly: 'Class tools are now in English. The lesson retains its original language.',
    fullLang: 'Switched to English.',
    room: 'Teacher desk',
    plan: 'Plan',
    send: 'Assign',
    review: 'Review',
    team1: 'Individual',
    team2: 'Pairs',
    team3: 'Groups',
    length: 'Lesson time',
    minutes: 'min',
    timed: 'Suggested time',
    step0: 'Think',
    step1: 'Try',
    step2: 'Explain',
    step: 'Step',
    next: 'Next',
    prev: 'Back',
    board: 'Present',
    boardNow: 'Present here',
    second: 'Open board window',
    otherWindow: 'Board open. Share only the question window.',
    focus: 'Show board window',
    end: 'End presentation',
    hide: 'Cover',
    reveal: 'Reveal',
    covered: 'Screen covered',
    free: 'Watch the demonstration',
    start: 'Start timer',
    pause: 'Pause timer',
    clearTime: 'Restart timer',
    timeEnd: 'Time is up',
    pen: 'Pen',
    rubber: 'Clear marks',
    hideToolbar: 'Hide tools',
    view: 'View',
    question: 'Lesson question',
    penHint: 'Draw, or tap two endpoints. Your marks stay with this step.',
    presentHint: 'The board shows preset prompts and marks only. Stop sharing before you return to the desk.',
    blocked: 'Window unavailable. Choose Present here.',
    onPage: 'Return to this activity after presenting.',
    showWork: 'Show current work',
    showWorkHint: 'The current work will be visible. Check names, photos and answers first.',
    nativeGuide: 'Activity guide',
    more: 'Notes and sources',
    expected: 'Outcome',
    check: 'Before class',
    choose: 'Start at',
    handout: 'Save task sheet',
    print: 'Print or save PDF',
    assignBody: 'Students see the chosen prompt, then enter the same example.',
    link: 'Copy task link',
    qr: 'Student task QR code',
    noLink: 'This version is local. Present the prompt or give students the task sheet.',
    noState:
      'Links contain a preset step only. No session, names or answers are sent. Students need access to the site.',
    copied: 'Link copied.',
    selectLink: 'Copy the selected address.',
    openTask: 'Start activity',
    safety: 'No responses included',
    taskHint: 'After the activity, open Response card in Files to record a finding.',
    filesTitle: 'Work and responses',
    work: 'Current work',
    continue: 'Keep editing',
    save: 'Save project',
    open: 'Open project',
    solo: 'Class record',
    card: 'Response card',
    cardHint: 'Record a finding and give the file to your teacher.',
    fileHint: 'Projects and response cards are separate. Save what you need before leaving.',
    noFile: 'Save a response card for this activity.',
    tip: 'Kept in this tab only. Nothing is sent automatically.',
    safe: 'No name needed. Leave out personal details.',
    a0: 'My prediction',
    a1: 'What I tried',
    a2: 'My evidence',
    ph0: 'At first I thought…',
    ph1: 'I changed…',
    ph2: 'I noticed… so…',
    openCard: 'Open response',
    downloadCard: 'Save response',
    printCard: 'Print response',
    workCard: 'Give the .dd365card file to your teacher. Save the project separately.',
    nothing: 'Add one observation first.',
    wrong: 'This card cannot be used here. Check the activity and the file.',
    replace: 'Replace this response with the selected file?',
    replaceHint: 'Only the response card will be replaced. Your activity stays intact.',
    confirm: 'Replace',
    ready: 'Download started. Check your Downloads.',
    opened: 'Response card opened.',
    reviewTitle: 'Compare responses',
    collect: 'Open student cards',
    moreCards: 'Add cards',
    how: 'Students save a card in Files and hand it in through your existing channel. Select several files to compare them here.',
    accepts: 'Only .dd365card files for this activity. Up to 50 in this tab. Closing the tab clears the list.',
    loaded: 'Loaded',
    omit: 'Skipped',
    badGroup: 'Check the activity, file size and the 50-card limit.',
    clearGroup: 'Clear these cards',
    areYouSure: 'Remove all responses from this tab?',
    stillThere: 'Your downloaded files will be untouched.',
    clear: 'Clear',
    blank: 'No response',
    side: 'Choose two to compare',
    response: 'Response',
    prevCard: 'Previous card',
    nextCard: 'Next card',
    error: 'This action is unavailable. Check the original toolbar.',
    challenge: 'Task sheet',
    demo: 'Enlarge activity',
    stop: 'Stop',
    status: 'Presenting',
    notice: 'Processed on this device',
    guide: 'Controls',
    shortcuts: 'On the board, use arrows to step, Space for the timer, P to mark and Esc to exit.',
    fileClass: 'Download and share',
    report: 'Response summary',
    take: 'Use this step',
    join: 'Preview as a student',
    manual: 'Return to desk',
    nativeTip: 'Use subject tools on the original stage.',
    mode: 'Display options',
    tag: 'Class',
  },
}
export const dd365Lessons = {
  main: {
    id: '015',
    view: 'main',
    slug: 'school-journey',
    area: 'decide',
    subject: {
      'zh-HK': '家校合作',
      en: 'Home and school',
    },
    team: 2,
    doIt: {
      'zh-HK': '在大圍固定起點和終點。先停用升降機，再試避開樓梯，比較兩條路線。',
      en: 'Keep the same endpoints in Tai Wai. Disable the lift, then avoid stairs. Compare the routes.',
    },
    explain: {
      'zh-HK': '改道從哪裏開始？你會為誰多走這一段？指出距離或時間的改變。',
      en: 'Where does the detour begin? Who would benefit? Give the change in distance or time.',
    },
    expect: {
      'zh-HK': '一張列明改道原因的路線比較卡',
      en: 'A route comparison with a reason for the detour',
    },
    limit: {
      'zh-HK': '街區是教學快照。毋須輸入住址，實際出行前須查證路況及無障礙通道。',
      en: 'These are teaching snapshots. Avoid home addresses. Check real routes and accessibility separately.',
    },
    title: {
      'zh-HK': '上學路線',
      en: 'The Journey to School',
    },
    ask: {
      'zh-HK': '少走一段樓梯，要多走多遠？',
      en: 'How much further is the way without stairs?',
    },
    start: '',
    dark: false,
    accent: '#156256',
    feature: true,
  },
}

export const dd365Files = {
  main_primary_1: {
    'zh-HK': '匯出圖卡與列印',
    en: 'Export or print a card',
  },
}
