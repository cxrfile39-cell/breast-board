const KS=s=>{const sp=s.margin==="spiculated",c=s.margin==="circumscribed",sus=["heterogeneous","rim","clumped","clustered"].includes(s.internal);
 if(sp){if(s.curve==="washout"&&s.edema)return 11;if(s.curve==="persistent"&&!s.edema)return 6;return 0}
 if(s.curve==="washout")return s.edema?0:sus?8:4;if(s.curve==="plateau")return c?2:5;return c?1:3};
const CN={persistent:"persistent（type I）",plateau:"plateau（type II）",washout:"washout（type III）"};
const PAGE={mod:"mr",ch:[
{g:"檢查前",id:"ind",t:"什麼時候做乳房 MRI",b:[
`<p>核心問題只有兩個：高風險族群的篩檢，以及傳統影像無法回答「有沒有癌、範圍多大」的時候。 [[29616496]]</p>`,
{c:"42301480",th:["術前可考慮做的情況","歐洲術前影像共識同意度"],tr:[["懷疑多灶（multifocal）或多中心（multicentric）","100%"],["立體定位切片證實 high-grade DCIS","100%"],["侵襲性小葉癌（invasive lobular carcinoma，ILC）","90%"],["HER2-positive 或 triple-negative","90%"],["傳統影像不一致，或廣泛乳管內成分","90%"],["術前化療：開始前與結束時","90%"]]},
{v:`<p>術前 MRI 有代價。沒有篩選就全部做，存活率與局部控制沒有一致的好處，手術範圍卻容易變大。 [[42192921]]</p><p>多出來的病灶要先切片證實，才能改手術計畫。沒有 MRI-guided biopsy 管道的醫院，不應提供術前 MRI。 [[42301480]]</p>`}]},
{id:"prep",t:"排程與準備",b:[
`<ul><li>停經前的篩檢，安排在月經週期第 5–12 天。 [[18389253]] 背景實質強化（background parenchymal enhancement，BPE）通常在第二週最低。 [[31004391]]</li>
<li>已確診乳癌的術前 MRI，不要為了配合週期而延後治療。 [[36801992]]</li>
<li>問清楚：荷爾蒙治療、tamoxifen 是否剛停、放療、手術、最近切片的日期與位置。停用 tamoxifen 後，BPE 可能反彈。 [[31004391]]</li>
<li>哺乳中：檢查前先餵奶或擠奶，可以降低 BPE。 [[42301480]]</li>
<li>俯臥，使用乳房專用線圈（dedicated breast coil），兩側乳房自然垂下、不要有皺摺。 [[19197974 x]]</li></ul>`,
{f:`<p>也有學者不建議限制檢查時間：排程會變難，而且診斷表現的好處不確定。各院要有一致做法。 [[31004391]]</p>`},
{v:`<p>懷孕：gadolinium 會通過胎盤，不做常規顯影。 [[33062467]] 英國皇家婦產科學院（Royal College of Obstetricians and Gynaecologists，RCOG）認為，不顯影（non-contrast）與 diffusion-weighted MRI 是安全的；顯影劑只在利益明顯大於風險時使用。 [[40855616]]</p>`}]},
{id:"prot",t:"協定：最少要有什麼",b:[
`<p class="mp"><b>MRI 原理：</b><a href="../../mri-board/?from=breastmri_prot#contrast">TR、TE、TI 與影像對比（image contrast）</a><a href="../../mri-board/?from=breastmri_prot#fat">脂肪抑制（fat suppression）與 Dixon</a><a href="../../mri-board/?from=breastmri_prot#tradeoff">訊雜比（SNR）、解析度（resolution）與時間</a></p>`,
{th:["序列","最低要求","回答什麼問題"],tr:[
["T2WI","有無 fat suppression 都可以 [[42301480]]","囊腫、水腫、黏液、淋巴結 [[x]]"],
["Pre-contrast T1WI","平面解析度與切厚都 ≤1 mm [[42301480]]","出血、脂肪、相減（subtraction）的基準 [[x]]"],
["Multiphase post-contrast T1WI","至少兩個 early phase 與一個 delayed phase [[42301480]]","有沒有病灶、形態、time–intensity curve [[x]]"],
["DWI","b-value 0（不超過 50）與 800 s/mm²；一定要 fat suppression 與 ADC map [[31786616]]","細胞密度，輔助鑑別 [[31786616]]"]]},
`<ul><li>顯影劑標準劑量 0.1 mmol/kg。 [[29616496]]</li><li>每一期少於 2 分鐘。注射後 4–5 分鐘以後的影像，增加的資訊很少。 [[29616496]]</li></ul>`,
{f:`<p>各文件的解析度標準不同。Kaiser score 的作者認為平面解析度比切厚重要，切厚約 2 mm、不超過 3 mm；2026 年歐洲術前共識要求三個方向都 ≤1 mm。 [[29616496 42301480]]</p><p>Ultrafast MRI 在注射後第一分鐘內連續取像，抓 wash-in。癌症常比 BPE 更早亮，可減少把 BPE 當成病灶。 [[40278321 31004391]]</p>`},
{v:`<p><b>縮短協定（abbreviated MRI）</b>：DENSE 的讀片研究中，和完整協定相比，敏感度 84.3% 對 85.9%，特異度 73.9% 對 75.8%，讀片時間幾乎減半。 [[40392091]] 這是篩檢的證據，不要直接套到診斷性檢查。[[x]]</p>`}]},
{id:"art",t:"先檢查影像品質",b:[
`<p class="mp"><b>MRI 原理：</b><a href="../../mri-board/?from=breastmri_art#artifact">假影（artifact）與改善方法</a><a href="../../mri-board/?from=breastmri_art#fat">脂肪抑制（fat suppression）與 Dixon</a></p>`,
`<p>開始找病灶前，先花 30 秒確認這份影像能不能判讀。[[x]]</p>`,
{th:["問題","怎麼發現","怎麼辦"],tr:[
["沒打到顯影劑，或時間不對","心臟與血管沒有亮","確認注射，必要時重做 [[18180224 x]]"],
["移動（motion）","Subtraction image 出現黑白雙邊","回頭看沒有相減的 T1WI，前後期逐張比 [[29616496]]"],
["Fat suppression 不均","一側或邊緣的脂肪突然變亮","看 subtraction image；常在乳房外緣與腋下 [[18180223 x]]"],
["金屬（susceptibility）","標記夾旁邊的黑洞","對照病史與乳房攝影 [[18180223 x]]"],
["包裹（wraparound）","手臂或身體疊進來","檢查相位方向與 FOV [[18180224 x]]"]]},
{v:`<p>移動假影會降低敏感度。品質不夠時，在報告寫明限制，或建議重做，不要勉強給 BI-RADS 1。 [[29667880 x]]</p>`}]},
{g:"判讀",id:"flow",t:"判讀順序",b:[
`<ol><li><b>臨床</b>：適應症、舊片、切片史、荷爾蒙。[[x]]</li><li><b>品質</b>：有沒有顯影、移動、fat suppression。[[x]]</li><li><b>整體</b>：看 MIP，比較兩側；記錄纖維腺體組織（fibroglandular tissue，FGT）與 BPE。[[x]]</li><li><b>找病灶</b>：看第一與第二期 subtraction images。[[x]]</li><li><b>描述</b>：mass 或 non-mass enhancement（NME），形態先，曲線後。[[x]]</li><li><b>T2WI 與 DWI</b>：對照同一位置。[[x]]</li><li><b>乳房以外</b>：腋下、內乳淋巴結、胸壁、皮膚乳頭、肝臟、骨頭。[[x]]</li><li><b>結論</b>：每側一個 BI-RADS 與具體建議。[[x]]</li></ol>
<p>超過 99% 有診斷意義的病灶會異常顯影，所以從 early-phase subtraction image 開始找。最容易漏的位置是貼近胸壁處、腋尾部的腺體，以及腋下。 [[29616496]]</p>`,
{f:`<p>固定的掛片方式（hanging protocol）很有用：ADC、DWI、T2WI、pre-contrast T1WI、early 與 delayed phase，全部連動捲動，視窗設定固定。 [[29616496]]</p>`}]},
{id:"bpe",t:"背景實質強化（BPE）",b:[
`<p>BPE 是正常腺體的顯影。在 early phase 判斷，分成 minimal、mild、moderate、marked。 [[31004391]] 它和乳房密度是兩回事，很緻密的乳房也可以幾乎不顯影。 [[31004391]]</p>`,
{lab:"bpe"},
`<ul><li>典型的樣子是由腺體外圍往內亮，像相框（picture framing），兩側對稱。 [[31004391]]</li><li>隨時間越來越亮，所以病灶要在 early phase 找。 [[31004391]]</li></ul>`,
{f:`<p>不對稱的 BPE 容易和 NME 混淆。多半是兩側腺體量本來就不同，例如有副乳腺；一側做過保乳手術與放療，那一側的 BPE 也會變低。 [[31004391 36801992]]</p>`},
{v:`<p>Moderate 或 marked BPE 會提高召回與切片比例，但多數研究中，敏感度與癌症偵測率沒有明顯下降。報告寫出 BPE 程度，並說明它是否影響這次判讀。 [[31004391]]</p>`}]},
{id:"mass",t:"腫塊（mass）：形態與 time–intensity curve",b:[
`<p>先看形態，再看曲線。取最可疑的那一項：有一根毛刺就算 spiculated，有一小區 washout 就算 washout。 [[29616496]]</p>`,
{lab:"mass"},
{c:"29616496 19197974",th:["項目","偏良性","可疑"],tr:[["邊緣（Margin）","清楚（circumscribed）","不規則或模糊（irregular／indistinct）、毛刺（spiculated）"],["內部（Internal enhancement）","均勻（homogeneous）、內部暗隔（dark internal septations）、由中心往外（centrifugal）","不均勻（heterogeneous）、厚環（thick rim）、由外往內（centripetal）"],["Delayed phase","持續上升（persistent）","流失（washout）；平台（plateau）介於中間"],["周圍 T2WI","沒有水腫","病灶周圍水腫（peritumoral edema）"]]},
`<h3>曲線的實際分布 [[10189459]]</h3>`,
{c:"10189459",th:["曲線","癌症 101 個","良性 165 個"],tr:[["第一型（persistent）","8.9%","83.0%"],["第二型（plateau）","33.6%","11.5%"],["第三型（washout）","57.4%","5.5%"]]},
`<p>約一成的癌是 persistent。<b>曲線良性，不能推翻可疑的形態。</b> [[10189459]]</p>`,
{f:`<ul><li>Early phase 是注射後 2 分鐘內，或曲線轉折之前；之後是 delayed phase。 [[19197974]]</li><li>薄而均勻的 rim、中間不顯影，多是發炎的囊腫、脂肪壞死或膿瘍；厚而不規則的 rim 才像癌。 [[29616496]]</li><li>Non-enhancing internal septations 支持 fibroadenoma，但 phyllodes tumor 也可以有。 [[19197974]]</li><li>目測曲線就夠用，ROI 反而容易受移動與體積平均影響。 [[29616496]]</li></ul>`},
{v:`<p>v2025 取消了 focus 這個 finding，irregular margin 改用 non-circumscribed／indistinct，rim 改稱 thick rim，initial phase 改稱 early phase。讀舊報告與舊文獻時要會換算。 [[W_birads]]</p>`}]},
{id:"nme",t:"非腫塊強化（non-mass enhancement，NME）",b:[
`<p>沒有占位效應，也不成腫塊。先看<b>分布（distribution）</b>，再看<b>內部型態（internal enhancement）</b>。DCIS、ILC 與良性增生、發炎都會這樣表現。 [[19197974]]</p>`,
{lab:"nme"},
`<h3>五篇研究的 PPV [[36801992]]</h3>
<p class="sm">數字取自 Kubota 2023 回顧的表 2，整理以下五篇：Almeida 2016 [[27403012]]、Asada 2018 [[29285740]]、Aydin 2019 [[30673299]]、Lunkiewicz 2020 [[31392476]]、Liu 2022 [[35433999]]。</p>`,
{c:"36801992",th:["描述詞","PPV 範圍"],tr:[["節段（segmental）","62.5–90.8%"],["群聚小環（clustered ring）","41.9–86.4%（四篇，Almeida 沒有這一項）"],["團塊（clumped）","20–100%"],["局部（focal）","17.5–69.4%"],["線狀（linear）","5.4–43.8%"],["均勻（homogeneous）","0–22.2%"]]},
`<p>同一個描述詞，各研究差很多，因為收案條件不同。最穩定的是 segmental。 [[36801992]]</p>`,
{f:`<p>NME 的曲線幫助有限：非侵襲癌常是 persistent，小範圍也難放 ROI。 [[36801992]] 一篇 129 個病灶的多變項分析中，只有 segmental 分布與擴散受限和惡性有關。 [[30673299]]</p>`},
{v:`<p>Segmental 分布，或 clustered ring，直接安排切片。單純 linear、homogeneous 的 PPV 低，但仍要對照乳房攝影有沒有鈣化。 [[36801992 x]]</p>`}]},
{id:"t2",t:"T2WI 與 DWI：怎麼用，怎麼不被騙",b:[
`<p class="mp"><b>MRI 原理：</b><a href="../../mri-board/?from=breastmri_t2#relax">T1 與 T2 弛緩（relaxation）</a><a href="../../mri-board/?from=breastmri_t2#diffusion">擴散（DWI 與 ADC）</a></p>`,
{th:["T2WI 表現","想到什麼"],tr:[["很亮、不顯影或薄壁顯影","囊腫 [[20868895]]"],["很亮、會顯影","黏液樣（myxoid）fibroadenoma、淋巴結；也要想到 mucinous carcinoma [[29616496 x]]"],["病灶周圍或胸肌前水腫","支持惡性；先排除剛做過切片或手術 [[25336185]]"]]},
{lab:"dwi"},
{c:"31786616",th:["擴散程度","ADC（×10⁻³ mm²/s）"],tr:[["Very low","≤0.9"],["Low","0.9–1.3"],["Intermediate","1.3–1.7"],["High：正常腺體","1.7–2.1"],["Very high","＞2.1"]]},
`<p class="sm">歐洲乳房影像學會（European Society of Breast Imaging，EUSOBI）DWI 共識。 [[31786616]]</p>
<p>ADC 用小的 ROI，放在病灶最黑、而且有顯影的地方，避開壞死。b800 亮但 ADC 不低，是 T2 shine-through。 [[31786616]]</p>`,
{f:`<p>DWI 會漏掉的病灶：疤痕、纖維化組織，以及部分 ILC，因為水分少，訊號低。 [[31786616]] DCIS 的 ADC 也比侵襲癌高。 [[29616496]]</p>`},
{v:`<p><b>T2WI 亮不等於良性。</b>174 個 T2WI 高訊號而接受 MRI-guided biopsy 的病灶，有 20% 是惡性，以 DCIS 最多。年紀較大與 washout 是較強的預測因子。 [[40536116]]</p>`}]},
{id:"ks",t:"Kaiser score：把徵象變成決定",b:[
`<p>Kaiser score 用四個條件走流程圖，得到 1–11 分：毛刺（spiculation）、曲線、邊緣與內部顯影、水腫。Mass 與 NME 都適用。 [[29616496]]</p>`,
{c:"29616496",th:["分數","對應","處置"],tr:[["1–4","BI-RADS 2／3","通常不切片，仍要看臨床"],["5–7","BI-RADS 4","切片"],["8–11","BI-RADS 5","切片；良性結果要懷疑沒打到"]]},
`<h3>原文的示範案例 [[29616496]]</h3>`,
{c:"29616496",th:["徵象","分數","病理"],tr:[
["無毛刺、persistent、circumscribed","1","Fibroadenoma"],["無毛刺、plateau、circumscribed","2","Papilloma"],["無毛刺、persistent、irregular","3","慢性乳管周圍乳腺炎"],["無毛刺、washout、homogeneous","4","Adenosis"],["無毛刺、plateau、irregular","5","侵襲癌合併 DCIS"],["有毛刺、persistent","6","復發的侵襲癌"],["無毛刺、washout、heterogeneous","8","退化的 fibroadenoma（ADC 1.9，降為 4）"],["有毛刺、washout、有水腫","11","Grade 3 侵襲癌"]]},
`<p class="sm">完整流程圖請看原文 Fig. 7，全文免費。 [[29616496]]</p>`,
{f:`<p>兩個加減分，作者說明尚未用 Kaiser score 驗證：乳房攝影有可疑鈣化加 2 分；ADC 高於 1.4 減 4 分。Mucinous carcinoma 的 ADC 可以很高，是降級的陷阱。 [[29616496]]</p>`},
{v:`<p>分數不能取代臨床。血性分泌物的病人，乳暈後方 2 分的病灶仍應切片，因為可能是有症狀的 papilloma。 [[29616496]]</p>`}]},
{g:"處置",id:"cat",t:"分類與下一步",b:[
`<p>可疑病灶的順序：先回看乳房攝影與做 second-look ultrasound；找得到就用最簡單的方式切片，找不到就做 MRI-guided biopsy。 [[42301480 29616496]]</p>`,
{th:["情況","建議"],tr:[
["Mass，尤其大於 10 mm","先做超音波。惡性的有 88.5% 找得到 [[39510956]]"],
["NME","先回看乳房攝影找鈣化。惡性的，超音波只找到 22%，乳房攝影 38% [[39510956]]"],
["超音波找不到","不能當作良性，要做 MRI-guided biopsy [[25119022]]"],
["超音波切片後","放標記夾，確認位置和 MRI 病灶一致 [[42301480 x]]"]]},
`<p>MRI 的 BI-RADS 3 在一個大型資料庫中，惡性率是 1.9%。 [[27955878]]</p>`,
{v:`<h3>切片日病灶不亮了</h3><p>約 8–13% 的 MRI-guided biopsy 因此取消。先確認顯影劑真的打進去、放鬆壓迫、再掃 delayed phase。仍然不亮就取消，但要安排追蹤 MRI，因為後續約 3.5% 是癌症。 [[36010334]]</p>
<h3>MRI-guided biopsy 的可靠度</h3><p>487 次真空輔助切片中，和最後診斷一致的有 95.5%。判為良性的有 3.4% 是偽陰性，高風險病灶有 14.3% 後來證實是惡性。 [[26984430]] 每一例都要做影像與病理對照。 [[35119965]]</p>`}]},
{id:"stage",t:"術前分期要寫什麼",b:[
`<ul><li>主腫瘤最大徑，三個方向；mass 與 NME 的總範圍分開寫。[[x]]</li><li>到乳頭、皮膚、胸壁的最短距離，以及是否侵犯。 [[29616496]]</li><li>其他病灶：同一象限（multifocal）或不同象限（multicentric），各自的位置與大小。[[x]]</li><li>對側乳房、腋下與內乳淋巴結。[[x]]</li></ul>`,
{f:`<p><b>胸肌</b>：腫瘤貼近、脂肪層消失，不等於侵犯；要看到肌肉本身顯影才支持侵犯。[[x]]</p><p><b>ILC</b>：MRI 敏感度多數研究超過 95%，但仍可能高估或低估範圍。約三分之一的病人會多找到病灶。 [[36900751]]</p>`},
{v:`<p>臨床醫師只想知道三件事：能不能保乳、要切多大、另一邊有沒有。把這三個答案寫在 impression 第一行。[[x]]</p>`}]},
{id:"nac",t:"術前化療反應",b:[
`<p>MRI 是評估殘餘腫瘤最常用的方法。向心性縮小時準確；呈巢狀或樹枝狀殘留時較不準。 [[35669440]]</p><ul><li>化療前先做基準 MRI，並放標記夾。 [[42301480]]</li><li>治療後的顯影通常變慢變弱，要看 delayed phase，不要只看 early phase。[[x]]</li></ul>`,
{v:`<p>鈣化減少代表侵襲癌有反應，不代表 DCIS 已消失。殘留鈣化的範圍要在報告提醒外科。 [[40562631]]</p><p>影像完全緩解不等於病理完全緩解，報告用 radiologic complete response，不要寫「無腫瘤」。[[x]]</p>`}]},
{id:"mimic",t:"常見良性與陷阱",b:[
{th:["看到","可能是","怎麼確認"],tr:[
["腺體外、靠近血管、腎形、T2WI 亮、顯影快又 washout","Intramammary lymph node","找脂肪門；做超音波 [[29616496 x]]"],
["長條、連續數張","血管","看 MIP [[x]]"],
["雙側對稱的小亮點","BPE","比較兩側與 early phase [[31004391]]"],
["薄壁環狀顯影、中間是水","發炎的囊腫","T2WI 對照 [[29616496]]"],
["中間是脂肪訊號","Fat necrosis","看沒有 fat suppression 的 T1WI，問手術史 [[x]]"],
["術後疤痕顯影","前幾個月正常；晚期新出現要小心","和舊片比 [[26576116 x]]"],
["乳頭顯影","多為正常","比較兩側 [[19197974]]"]]},
{f:`<p>False-negative 最常見的原因：漏看很小的顯影、BPE 蓋住病灶、把可疑顯影解讀成良性。 [[22128131]]</p>`}]},
{id:"imp",t:"植入物（implant）",b:[
{c:"41711626",th:["情況","首選"],tr:[["矽膠，沒有症狀","術後 5–6 年開始，每 2–3 年做超音波或不顯影 MRI（FDA）"],["矽膠，懷疑破裂","不顯影 MRI"],["生理食鹽水，懷疑破裂","超音波"],["懷疑植入物相關惡性腫瘤","超音波，或 pre- and post-contrast MRI"]]},
`<p>要找癌症一定要打顯影劑；只看破裂則不用。申請單沒有寫清楚時，先打電話問。[[x]]</p>`]},
{id:"rep",en:1,t:"Report template",b:[
`<div class="rep">Clinical: Biopsy-proven left breast cancer, preoperative staging.
Technique: Bilateral axial T2WI, DWI (b = 0, 800), and dynamic contrast-enhanced T1WI, 0.1 mmol/kg. Adequate quality.
Composition: Heterogeneous fibroglandular tissue. BPE: mild, symmetric.

Left breast, 2 o'clock, 5 cm from the nipple: 22 × 18 × 20 mm irregular mass, spiculated margin, heterogeneous enhancement, early fast and delayed washout. T2 not hyperintense, with peritumoral edema. ADC 0.8 × 10⁻³ mm²/s.
Segmental clumped NME extends 25 mm anteriorly from the mass. Total extent 47 mm. Distance to the nipple 20 mm. No skin or pectoralis enhancement.
Right breast: no suspicious enhancement.
Nodes: one left level I node with 6 mm cortex.

Assessment: Left BI-RADS 6 (mass) and BI-RADS 4 (NME). Right BI-RADS 1.
Recommendation: If breast conservation is planned, sample the anterior end of the NME. Axillary US with node biopsy.</div>`,`<p>Order: clinical information, technique, composition and BPE, findings by breast, nodes, assessment, recommendation. [[x]]</p>`]},
{g:"練習",id:"quiz",t:"案例練習",b:[`<p>影像是電腦模擬的示意圖。左為 early-phase subtraction image，右為 T2WI 或 delayed phase，只畫出單側乳房。<span id="score"></span></p>`,{quiz:[
{h:"27 歲，摸到腫塊",s:"邊緣清楚、有 dark internal septations、persistent、T2WI 亮、ADC 2.1。最可能？",im:[{c:"Early-phase subtraction",kind:"sub",t:1.5,internal:"septa",curve:"persistent",shape:"lobulated",seed:5},{c:"T2WI",kind:"t2",internal:"septa",t2:"high",shape:"lobulated",seed:5}],o:["Fibroadenoma","侵襲癌","膿瘍","Fat necrosis"],a:0,x:"邊緣清楚、無毛刺、persistent，Kaiser score 是 1。 [[29616496 19197974]]"},
{h:"48 歲，乳癌分期",s:"Spiculated、thick rim、washout、周圍水腫。下一步？",im:[{c:"Early-phase subtraction",kind:"sub",t:1.5,shape:"irregular",margin:"spiculated",internal:"rim",curve:"washout",a:20,b:18,seed:8},{c:"T2WI",kind:"t2",shape:"irregular",margin:"spiculated",t2:"iso",edema:true,a:20,b:18,seed:8}],o:["BI-RADS 3，6 個月後追蹤","ADC 偏高就降級","切片；若病理是良性，視為 discordant","先等下次月經週期重做"],a:2,x:"有毛刺、washout、有水腫，Kaiser score 11。這種影像不能接受良性切片結果。 [[29616496]]"},
{h:"52 歲，乳房攝影有節段性鈣化",s:"這個 NME 的分布與內部型態？",im:[{c:"Early-phase subtraction",kind:"sub",t:1.8,type:"nme",dist:"segmental",internal:"clustered",curve:"plateau",bpe:"minimal",seed:14},{c:"Delayed-phase subtraction",kind:"sub",t:5,type:"nme",dist:"segmental",internal:"clustered",curve:"plateau",bpe:"minimal",seed:14}],o:["Linear、homogeneous","Segmental、clustered ring","Regional、homogeneous","Focal、heterogeneous"],a:1,x:"尖端朝乳頭的三角形是 segmental，許多小環聚在一起是 clustered ring。這組合最該懷疑 DCIS。 [[36801992]]"},
{h:"38 歲，高風險篩檢",s:"兩側都有斑點狀顯影，對稱，越晚越亮。怎麼判斷？",im:[{c:"Early-phase subtraction",kind:"sub",t:1.5,type:"none",bpe:"moderate",seed:20},{c:"Delayed-phase subtraction",kind:"sub",t:5.5,type:"none",bpe:"moderate",seed:20}],o:["Diffuse NME，切片","BPE，記錄程度，回到 early phase 找病灶","BI-RADS 5","改做 PET"],a:1,x:"對稱、逐漸增強，是 BPE。它在 early phase 最不干擾，所以病灶要在 early phase 找。 [[31004391]]"},
{h:"66 歲，新病灶",s:"T2WI 很亮、ADC 2.0，但邊緣不規則、厚環狀顯影。可以放心嗎？",im:[{c:"Early-phase subtraction",kind:"sub",t:1.5,shape:"irregular",margin:"indistinct",internal:"rim",curve:"plateau",a:21,b:19,seed:25},{c:"T2WI",kind:"t2",shape:"irregular",margin:"indistinct",t2:"high",a:21,b:19,seed:25}],o:["可以，T2WI 亮就是良性","可以，ADC 高就是良性","不行，要想到 mucinous carcinoma，切片","不行，直接手術"],a:2,x:"Mucinous carcinoma 的 T2WI 與 ADC 都可以很高。停經後新出現的腫塊，要用病理證實。 [[29616496 40536116]]"},
{h:"術前 MRI 多一個病灶",s:"對側有 8 mm 可疑腫塊，second-look ultrasound 找不到。怎麼做？",im:[{c:"Early-phase subtraction",kind:"sub",t:1.5,shape:"irregular",margin:"indistinct",internal:"heterogeneous",curve:"washout",a:9,b:8,seed:31},{c:"T2WI",kind:"t2",shape:"irregular",margin:"indistinct",t2:"iso",a:9,b:8,seed:31}],o:["找不到就是良性","MRI-guided biopsy","直接擴大手術","一年後追蹤"],a:1,x:"超音波找不到不能排除惡性。改變手術前要有病理。 [[25119022 42301480]]"},
{h:"圓形病灶，薄環顯影",s:"T2WI 中間像水，薄而均勻的環，中間始終不亮。最可能？",im:[{c:"Early-phase subtraction",kind:"sub",t:1.8,type:"cyst",a:17,b:16,shape:"round",curve:"persistent",seed:33},{c:"T2WI",kind:"t2",type:"cyst",a:17,b:16,shape:"round",seed:33}],o:["發炎的囊腫","Triple-negative 乳癌","Fibroadenoma","正常淋巴結"],a:0,x:"薄、均勻、慢慢亮的壁，中間是液體，支持發炎或破裂的囊腫。厚而不規則、快速顯影就要懷疑癌。 [[29616496 20868895]]"},
{h:"MRI-guided biopsy 當天",s:"已確認顯影劑有打進去，也放鬆了壓迫，病灶仍然不亮。怎麼做？",im:[{c:"當天的 Early-phase subtraction",kind:"sub",t:1.5,type:"none",bpe:"minimal",seed:40}],o:["依舊片位置盲目切片","取消，安排追蹤 MRI","取消，不必追蹤","改手術切除"],a:1,x:"多半是 BPE 的變動，但後續仍約 3.5% 是癌症，所以要追蹤。 [[36010334]]"}]}]}
],
labs:{
bpe:{t:"BPE 會不會蓋住病灶",d:"畫面裡有一顆會 washout 的小癌。拉動時間，看哪一期最清楚。",view:`<canvas></canvas><div class="cap">Subtraction image，電腦模擬。前方朝上。</div>`,ct:u=>u.sel("bpe","BPE",[["minimal","極少（minimal）"],["mild","輕度（mild）"],["moderate","中度（moderate）"],["marked","明顯（marked）"]],"marked")+u.rng("t","注射後時間",0,6,.25,1.5),fmt:{t:v=>v+" 分鐘"},refs:["31004391"],
 run(el,s){SIM.mr(el.querySelector("canvas"),{kind:"sub",...s,shape:"irregular",margin:"indistinct",curve:"washout",a:11,b:10,seed:17});return{out:(s.t<.5?"還沒有顯影。":s.t<=2?"<b class='big ok'>Early phase：對比最好</b>癌已經亮，腺體還沒跟上。":s.t<=3.5?"腺體逐漸變亮，和病灶的差距縮小。":"<b class='big bad'>Delayed phase：病灶被蓋住</b>癌在 washout，腺體還在變亮。")+" [[31004391]]"}}},
mass:{t:"腫塊模擬器",d:"改變徵象，同時看 early phase、delayed phase、T2WI 與曲線。",view:`<div class="im"><figure><canvas data-c="e"></canvas><figcaption>Early-phase subtraction，1.5 分鐘</figcaption></figure><figure><canvas data-c="l"></canvas><figcaption>Delayed-phase subtraction，5.5 分鐘</figcaption></figure><figure><canvas data-c="t2"></canvas><figcaption>T2WI，fat-suppressed</figcaption></figure><figure><div data-c="g"></div><figcaption>實線病灶，虛線 BPE</figcaption></figure></div>`,
 pre:[["Fibroadenoma",{shape:"lobulated",margin:"circumscribed",internal:"septa",curve:"persistent",t2:"high",edema:false}],["侵襲癌",{shape:"irregular",margin:"spiculated",internal:"rim",curve:"washout",t2:"iso",edema:true}],["Mucinous carcinoma",{shape:"irregular",margin:"indistinct",internal:"rim",curve:"persistent",t2:"high",edema:false}]],
 ct:u=>u.sel("shape","形狀（Shape）",[["oval","卵圓形（oval）"],["lobulated","分葉（lobulated）"],["round","圓形（round）"],["irregular","不規則（irregular）"]],"oval")+u.sel("margin","邊緣（Margin）",[["circumscribed","清楚（circumscribed）"],["indistinct","不清楚（non-circumscribed）"],["spiculated","毛刺（spiculated）"]],"circumscribed")+u.sel("internal","內部（Internal enhancement）",[["homogeneous","均勻（homogeneous）"],["septa","內部暗隔（dark internal septations）"],["centrifugal","中心先亮（centrifugal）"],["heterogeneous","不均勻（heterogeneous）"],["rim","厚環（thick rim）"]],"homogeneous")+u.sel("curve","Delayed phase",[["persistent","持續上升（persistent）"],["plateau","平台（plateau）"],["washout","流失（washout）"]],"persistent")+u.sel("t2","T2WI 訊號",[["high","高訊號（hyperintense）"],["iso","和腺體相近"],["low","低"]],"high")+u.chk("edema","周圍水腫",false),refs:["29616496","40536116"],
 run(el,s){const c=k=>el.querySelector(`[data-c=${k}]`),b={...s,seed:8,a:23,b:s.shape==="round"?23:18};SIM.mr(c("e"),{...b,kind:"sub",t:1.5});SIM.mr(c("l"),{...b,kind:"sub",t:5.5});SIM.mr(c("t2"),{...b,kind:"t2"});c("g").innerHTML=SIM.curveSVG(s.curve,"mild",1.5);
 const k=KS(s),bad=[];if(s.margin!=="circumscribed")bad.push(s.margin==="spiculated"?"spiculated margin":"non-circumscribed margin");if(["heterogeneous","rim"].includes(s.internal))bad.push(s.internal==="rim"?"thick rim":"heterogeneous");if(s.curve==="washout")bad.push("washout");if(s.edema)bad.push("edema");
 return{out:(k?`<b class="big ${k>=5?"bad":s.t2==="high"&&bad.length?"":"ok"}">Kaiser score ${k}：${k>=8?"相當於 BI-RADS 5，切片":k>=5?"相當於 BI-RADS 4，切片":"相當於 BI-RADS 2／3"}</b>`:`<b class="big bad">有毛刺或水腫，傾向惡性</b>這個組合的分數請查原文流程圖。`)+(bad.length?`可疑徵象：${bad.join("、")}。`:"沒有可疑徵象。")+(s.t2==="high"&&bad.length?" 不要因為 T2WI 亮就放心，也不要只看分數：停經後新出現的腫塊要想到 mucinous carcinoma，用切片證實。 [[29616496 40536116]]":" [[29616496]]")}}},
nme:{t:"NME 的分布與內部型態",d:"乳頭在上方。注意三角形的尖端指向哪裡。",view:`<div class="im"><figure><canvas data-c="e"></canvas><figcaption>Early-phase subtraction</figcaption></figure><figure><canvas data-c="l"></canvas><figcaption>Delayed-phase subtraction</figcaption></figure></div>`,ct:u=>u.sel("dist","分布（Distribution）",[["segmental","節段（segmental）"],["linear","線狀（linear）"],["focal","局部（focal）"],["regional","區域（regional）"]],"segmental")+u.sel("internal","內部（Internal enhancement）",[["clumped","團塊（clumped）"],["clustered","群聚小環（clustered ring）"],["heterogeneous","不均勻（heterogeneous）"],["homogeneous","均勻（homogeneous）"]],"clumped")+u.sel("bpe","BPE",[["minimal","極少（minimal）"],["mild","輕度（mild）"],["moderate","中度（moderate）"]],"minimal"),refs:["36801992"],
 run(el,s){for(const[k,t]of[["e",1.7],["l",5]])SIM.mr(el.querySelector(`[data-c=${k}]`),{...s,type:"nme",kind:"sub",t,curve:"plateau",seed:14});
 const d={segmental:"三角形，尖端朝乳頭，代表一整個乳管系統。五篇研究的 PPV 都在六成以上。",linear:"細線狀。PPV 5.4–43.8%，多數是良性。",focal:"小於一個象限的四分之一。",regional:"範圍大，但不沿著乳管分布。PPV 18.2–50%，個案數少。"}[s.dist],i={clumped:"像鵝卵石，大小不一。",clustered:"小環聚在一起，環中間暗。",heterogeneous:"亮暗不均。",homogeneous:"均勻，偏良性。"}[s.internal];
 return{out:`<b class="big ${s.dist==="segmental"||s.internal==="clustered"?"bad":""}">${s.dist==="segmental"||s.internal==="clustered"?"建議切片":"對照乳房攝影與舊片再決定"}</b>${d}${i} [[36801992 19197974]]`}}},
dwi:{t:"DWI 與 ADC 要一起看",d:"調整 ADC，看兩張圖怎麼變。",view:`<div class="im"><figure><canvas data-c="d"></canvas><figcaption>DWI，b800</figcaption></figure><figure><canvas data-c="a"></canvas><figcaption>ADC map</figcaption></figure></div>`,ct:u=>u.rng("adc","病灶 ADC",.6,2.4,.1,.8),fmt:{adc:v=>v.toFixed(1)},refs:["31786616"],
 run(el,s){for(const[k,kind]of[["d","dwi"],["a","adc"]])SIM.mr(el.querySelector(`[data-c=${k}]`),{kind,adc:s.adc,shape:"irregular",margin:"indistinct",a:20,b:17,seed:9});const v=s.adc,l=v<=.9?"Very low":v<=1.3?"Low":v<=1.7?"Intermediate":v<=2.1?"High":"Very high";
 return{out:`<b class="big ${v<=1.3?"bad":""}">${l} ADC</b>${v<=1.3?"擴散受限，支持惡性。確認 ROI 放在有顯影的實質部分。":v<=1.7?"良性與惡性重疊，回到形態判斷。":"偏良性，但 mucinous carcinoma 也可以這麼高。"} [[31786616 29616496]]`}}}
}};
