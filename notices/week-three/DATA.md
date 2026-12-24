# 上學路線 · The Journey to School

供家庭及教師試路。請先試大圍，訂下預測，再改一項設定。七個街區有行人路網。其他學校可使用實測簿。校址與過路位置均未經本團隊實地核實。請由成年人陪同，切勿邊走邊操作。

For planning and supervised fieldwork only. These extracts do not establish gate locations, opening hours, safety, a right of way, step-free access or admission eligibility. The browser makes no requests for location or school searches. Students can export a local file to share or resume.

## 資料及鳴謝 / Data and attribution

© The Government of the Hong Kong Special Administrative Region. The Government, Lands Department and Education Bureau retain the intellectual property rights to the original data. Data supplied through CSDI and DATA.GOV.HK under [the terms of use](https://data.gov.hk/en/terms-and-conditions). The MIT licence applies to code. The processed data retains the original terms. Derived graphics and algorithms are independent educational materials. No official endorsement.

- [地政總署三維行人道路網 / Lands Department 3D Pedestrian Network](https://data.gov.hk/tc-data/dataset/hk-landsd-openmap-3d-pedestrian-network) · CSDI landsd_rcd_1637222018065_52265
- [地政總署建築物 / Buildings](https://data.gov.hk/tc-data/dataset/hk-landsd-openmap-landsd-building) · CSDI landsd_rcd_1637211194312_35158
- [教育局學校位置及資料 / EDB school locations](https://data.gov.hk/tc-data/dataset/hk-edb-schinfo-school-location-and-information) · 13 school categories, 1,167 listings including records at the same school site. These are records rather than a count of distinct schools.
- Snapshot retrieved 24 December 2026 for 佐敦、恆安、筲箕灣、大圍、天水圍、將軍澳、油麻地. HK 1980 Grid in metres, EPSG 2326. All calculations use the local data file, including in the signed edition.

## 方法 / Method

路點取自地標和學校坐標附近的行人路網節點，只估算路點之間的路程。虛線部分沒有計算。大廈模型按地面輪廓簡化，壓縮高度，並把通道繪於上層。模型不顯示每個門口、樓層及屏障。部分相連過路處合併為同一組，因此等候次數只供比較。所有時間均以使用者選擇的假設估算。實測另行記錄。比較時只取本次選定條件及路點下的實測中位數。

The compressed UTF-8 JSON in routes.deflate uses zlib. Local XYZ coordinates are decimetres relative to the centre in XY and retain absolute heights. Footprints use half-metre units. Exclude paid, disabled and proposed segments. The directed graph connects coincident endpoints including height and honours one-way restrictions. A Dijkstra search carries state for consecutive signal, stair and lift runs, plus a bit for passing a waypoint. Costs combine geometric distance divided by the walking speed with a factor of 1.65 on stairs and 1.1 on ramps and user-defined waits. These are classroom assumptions. Rain preference adds three times flat walking cost for open or unknown segments to the search objective only. A no-stairs setting excludes staircases, escalators and stair lifts. This is not a wheelchair routing engine. Restricted, indoor or uncertain paths can be excluded. Missing coverage is counted separately. Nearby nodes are approximate. Turns and closures beyond the boundary are unknown.

開啟教師手記可查看預設數值。實測不收集姓名、電話、住址或 GPS。工作檔仍含用戶選擇的公共路點及試走資料，請自行決定是否交給他人。

Check settings in the teaching notes. A shared project includes selected public points and trial durations. Share only where appropriate.
