# 西湖公車小幫手

手機友善的小工具，列出西湖捷運站周邊往返美麗華、IKEA 內湖店與瑞光路站的直達候選路線。瑞光路清單只列出能依官方站序確認、在捷運西湖站、基湖路口或內湖基湖路口與瑞光路之間直達的路線。可分別追蹤去程或回程的路線號碼；只輪詢已追蹤的路線，收到新資料後更新 ETA，並把已追蹤且 ETA 較快的項目排前面。

每個目的地卡片可獨立收合。瑞光路卡片列出 51 組去程與 42 組回程站牌搭乘組合；步行分鐘數依使用者提供的起點與 Google Maps 估算，程式碼只保存各站的分鐘數，不保存起點地址或座標。步行連結使用官方站牌座標，開啟 Google Maps 的步行路線。已取得即時 ETA 的路線依「到站秒數 + 步行秒數」排序；瑞光路回程到捷運西湖站加 10 分鐘塞車風險緩衝，但仍顯示原始 ETA。瑞光路去程預設略過捷運西湖站上車選項，可按鈕展開查看。未追蹤或沒有 ETA 的路線排後面，依步行時間排序。平日 8:25–8:30 標記依官方首末班營運時間估算，只代表路線可能營運，不保證該站的到站時刻。

## 開啟

在 PowerShell 進入此資料夾並執行：

```powershell
node server.js
```

電腦瀏覽器開啟 `http://localhost:4173`。若要讓同一個 Wi-Fi 的手機開啟，在 PowerShell 設定 `BUS_HOST` 後啟動：

```powershell
$env:BUS_HOST = '0.0.0.0'
node server.js
```

終端會列出可供同網路手機使用的網址。手機與電腦需在同一個 Wi-Fi。

## 即時資料與追蹤

1. 點選路線旁的「追蹤」。追蹤選擇保存在這台裝置的瀏覽器中。
2. 輸入自己的 TDX Client ID 和 Client Secret。憑證與 access token 僅保存在目前分頁記憶體，不寫入檔案或瀏覽器儲存空間；重新整理後需重新連線。
3. 連線後，每 10 秒對每個不同的已追蹤路線號碼查詢一次 ETA。靜態站序只在首次追蹤某路線時查詢，並在目前分頁記憶體快取。
4. 以站序核對上車站與目的站確實在同一方向，再用到站秒數更新 UI；有效 ETA 由近到遠排序。切到背景分頁時暫停，回到前景立即更新。
5. 若 TDX 無法連線，可點該路線的「官方」連結，開啟臺北市即時公車頁面。

TDX API 需會員金鑰。不要把 Client Secret 寫進程式碼、提交到版本控制或分享給他人。此頁直接從瀏覽器呼叫 TDX，若瀏覽器或網路環境阻擋跨來源請求，需改用有憑證保護的後端代理。

## 方法取捨

- **TDX 路線 ETA API（主來源）**：正式結構化介面，可按路線查詢與處理 JSON；需 API 金鑰，資料更新週期不一定等於前端輪詢週期。
- **臺北市官方即時頁（備援）**：不需自行整併資料，遇到 API 無法使用時仍可檢視官方到站資訊；但每個路線需另外開頁，不適合在小工具內排序。
- **5284 網站內部端點（不作主來源）**：社群程式有直接讀取 `RouteDyna` 的例子，省下 API 金鑰設定，但格式不是承諾穩定的正式介面，改版可能失效。

## 資料來源

- TDX API 說明：https://tdx.transportdata.tw/api-service/swagger/basic/
- TDX 動態資料更新說明：https://motc-ptx.gitbook.io/tdx-zi-liao-shi-yong-kui-hua-bao-dian/data_notice/public_transportation_data/bus_dynamic_data
- 大臺北公車：https://ebus.gov.taipei/
- 臺北市交通資訊無障礙網：https://atis.taipei.gov.tw/
- 臺北市公車站牌與路線站序資料（每日更新）：https://tcgbusfs.blob.core.windows.net/blobbus/GetStop.gz、https://tcgbusfs.blob.core.windows.net/blobbus/GetRoute.gz
- IKEA 內湖店交通資訊：https://www.ikea.com.tw/zh/store/nei-hu/info
- `RouteDyna` 社群實作範例：https://github.com/Wangpoching/taipeiBusInfo

