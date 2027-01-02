/* 乳房攝影教學內容。引用 [[PMID]]，編者整理 [[x]]；整張表同一來源用 c:"PMID"。 */
const MGV=(c,t)=>`<div><canvas data-c="${c}"></canvas><div class="cap">${t}</div></div>`;
const cvs=(el,c)=>el.querySelector(`[data-c="${c}"]`);
const MORPH={coarse:["粗而不均（coarse heterogeneous）",13,"大於 0.5 mm、形狀不一，但還沒大到典型良性。"],amorphous:["無定形（amorphous）",27,"太小或太淡，說不出單顆的形狀。"],fine:["細小多形（fine pleomorphic）",50,"小於 0.5 mm、每顆形狀和密度都不同，像碎玻璃。"],linear:["細線狀或分枝（fine linear／branching）",78,"細、斷續、會轉彎或分叉，像是填在乳管裡。"]};
const DIST={diffuse:["瀰漫（diffuse）","整個乳房都有，尤其雙側，幾乎都是良性。 [[30681901]]"],regional:["區域（regional）","範圍超過 2 cm，和乳管走向不符。PPV 31.5%。 [[W_iarcdist 31063419]]"],grouped:["群聚（grouped）","幾顆集中在一小塊。PPV 31.3%。 [[31063419]]"],linear:["線狀（linear）","排成一條線，像是在一條乳管裡。PPV 50%。 [[W_iarcdist 31063419]]"],segmental:["節段（segmental）","三角形，尖端朝乳頭，像一條乳管和它的分枝。PPV 77.9%。 [[20956833 31063419]]"]};
const PAGE={mod:"mg",terms:{"切面":"slice","密度":"density"},ch:[
{g:"基礎",id:"ind",t:"先分清楚：篩檢還是診斷",b:[
`<p>用途不同，做法和「陽性」的定義都不同。是哪一種，看的是適應症，不是照了幾張。 [[42388095]]</p>`,
{c:"42388095",th:["比較項目","篩檢（screening）","診斷（diagnostic）"],tr:[["對象","沒有症狀、沒有可疑影像","有症狀、前次影像異常、BI-RADS 3 追蹤，或已知乳癌治療中"],["陽性的定義","BI-RADS 0、3、4、5","BI-RADS 4、5"],["陽性後做什麼","再加照或做超音波","切片"]]},
`<p>台灣的公費篩檢：40 到 74 歲女性，每 2 年一次（2025 年起擴大）。 [[W_hpa]]</p>`,
{f:`<p>台灣 2004–2020 年共 817 萬次篩檢：後期（2010–2020 年）召回率 8.15%，每千次找到 4.08 個癌症。 [[38102671]]</p>`},
{v:`<p>病人說「摸到硬塊」卻排了篩檢，要改成診斷性檢查，並安排超音波。只看篩檢的四張片子就報陰性，是常見的漏診原因。 [[12853663 x]]</p>`}]},
{id:"pos",t:"標準攝影與擺位",b:[
`<p>每側兩張：頭尾向（craniocaudal，CC）與內外斜位（mediolateral oblique，MLO）。MLO 看得到最多乳房組織，尤其是外上象限。 [[36230625]]</p>`,
{lab:"pos"},
{c:"36230625",th:["投照","合格的樣子"],tr:[["MLO","胸大肌下緣到達乳頭水平或更低，角度大於 10°；乳頭在側面（in profile）；看得到腺體後脂肪；乳房下皺襞（inframammary fold）打開，沒有皮膚皺摺"],["CC","乳頭在側面並大致置中，偏斜不超過 20°；內側與外側組織都在片內；看得到腺體後脂肪"]]},
`<p>後乳頭線（posterior nipple line，PNL）是從乳頭往胸大肌畫的垂直線。同一側 CC 和 MLO 的長度相差應在 1 cm 以內，差太多代表 CC 後方組織沒拉進來。 [[29125335]]</p>`,
{f:`<p>CC 不一定看得到胸大肌，各文獻的目標大約是 20–40% 的片子看得到。所以不能只因為沒看到胸肌就退片，要一起看 PNL。 [[29125335]]</p><p>一項分析裡，MLO 最常不合格的是胸大肌高度（47%），CC 最常見的是乳頭位置（19%）。 [[36230625]]</p>`},
{v:`<p>後方組織沒照到，報告不要直接給 BI-RADS 1。先問技術師能不能重照；照不到（例如肩膀抬不起來），就在報告寫明限制，並考慮加做超音波。 [[41491375 x]]</p>`}]},
{id:"qual",t:"影像品質與假影",b:[
`<p>壓迫讓組織厚度一致：對比變好、劑量降低、比較不會模糊，也減少組織重疊。 [[32420700]]</p>`,
{th:["問題","看起來","怎麼辦"],tr:[["移動模糊（motion blur）","鈣化和細紋變糊；在合成影像上不容易發現","加強壓迫、說明閉氣後重照 [[36451953 x]]"],["皮膚皺摺（skin fold）","一條亮帶或暗帶，可能蓋住病灶","重新擺位 [[36451953 41491375]]"],["拉鍊狀假影（zipper artifact）","金屬或粗鈣化在其他切面重複出現","看它真正清楚的那一張 [[36451953 30681901]]"],["光暈（halo artifact）","金屬或粗鈣化旁邊一圈暗影","旁邊的組織要看另一個投照 [[36451953 x]]"],["假鈣化（pseudocalcification）","合成影像上有亮點，斷層切面找不到","回到斷層切面確認；找不到就多半不是鈣化 [[36451953 30681901]]"]]},
{f:`<p>合成影像（synthetic mammogram）是由斷層切面算出來的 2D 影像。它會把亮的東西再加強，所以會多出假鈣化；很淡的無定形鈣化卻可能消失。乳房密度看起來也會比較低。 [[36451953]]</p>`},
{v:`<p>只有斷層加合成影像、沒有傳統 2D 時，鈣化要多花時間看厚切面（slab）。有懷疑就做放大攝影。 [[36451953 30681901]]</p>`}]},
{id:"dens",t:"乳房密度與遮蔽",b:[
`<p>密度分四級，寫在每一份報告裡。看的是會不會遮住病灶，不是單純的白色百分比：只要有一區夠緻密、能蓋住小腫塊，就算 C。 [[30255244]]</p>`,
{lab:"dens"},
{c:"30255244 35258677",th:["Category","Description"],tr:[["A","The breasts are almost entirely fatty."],["B","There are scattered areas of fibroglandular density."],["C","The breasts are heterogeneously dense, which may obscure small masses."],["D","The breasts are extremely dense, which lowers the sensitivity of mammography."]]},
`<p>敏感度從 A 的 85.7–88.8%，降到 D 的 62.2–68.1%。 [[30255244]]</p>`,
{f:`<p>緻密乳房本身也是風險因子。大型世代研究中，C、D 級相對於 A、B 級，診斷乳癌的相對風險是 1.80；扣掉遮蔽的影響後仍有 1.73。 [[39098823]]</p>`},
{v:`<p>極度緻密的女性，歐洲乳房影像學會（European Society of Breast Imaging，EUSOBI）建議提供 MRI 篩檢。超音波可以多找到癌症，但假陽性也會增加。告訴病人時，把好處和假陽性一起講。 [[35258677 x]]</p>`}]},
{g:"判讀",id:"read",t:"判讀順序與盲點",b:[
`<ol><li><b>品質</b>：擺位、移動、皺摺。不合格先處理。[[x]]</li><li><b>左右對照</b>：兩側 CC 並排、兩側 MLO 並排，找不對稱。[[x]]</li><li><b>和舊片比</b>：要比好幾年前的，不要只比上一次。 [[41491375]]</li><li><b>放大看鈣化</b>：逐區掃過，包含邊緣。 [[41491375]]</li><li><b>看斷層</b>：從頭捲到尾，找結構扭曲與腫塊邊緣。[[x]]</li><li><b>找到一個之後再找一次</b>：同側、對側、腋下。 [[41491375]]</li></ol>`,
`<h3>四個最常漏看的地方 [[41491375]]</h3><ul><li>CC 的腺體後方脂肪區（retroglandular clear space）。 [[41491375]]</li><li>MLO 上緊貼胸大肌前緣的長條。 [[41491375]]</li><li>CC 的內側半邊。 [[41491375]]</li><li>乳頭後方（retroareolar region）。 [[41491375]]</li></ul>`,
{f:`<p>約 10–30% 的乳癌在乳房攝影被漏掉，原因包括緻密組織遮蔽、擺位不良、沒看到，以及看到但判錯。 [[12853663]]</p><p>漏掉的乳癌中，約 12–45% 是以結構扭曲表現；另有 9–38% 的乳癌只在一個投照看得到。 [[41491375]]</p>`},
{v:`<p>「和去年一樣」不等於良性。低惡性度的原位癌和侵襲性小葉癌可以好幾年看不出變化。形態可疑時，以形態決定，不以穩定決定。 [[41491375]]</p>`}]},
{id:"mass",t:"腫塊：形狀、邊緣、密度",b:[
`<p>腫塊（mass）是占空間的東西，有向外凸的邊緣。描述三件事：形狀、邊緣、密度。最重要的是邊緣，而且以最差的那一段為準。 [[12853663 x]]</p>`,
{lab:"mass"},
{th:["項目","偏良性","可疑"],tr:[["形狀（shape）","卵圓形（oval）、圓形（round）、分葉（lobulated） [[W_birads x]]","不規則（irregular）：PPV 73% [[9648759]]"],["邊緣（margin）","清楚（circumscribed） [[x]]","模糊（indistinct） [[W_iarcmass]]；毛刺（spiculated）：PPV 81% [[9648759]]"],["密度（density）","含脂肪（fat-containing） [[36873302 x]]","比同體積腺體更高（high density） [[x]]"]]},
`<p>PPV 來自 492 個摸不到、且做了手術切片的病灶，其中 46% 是癌，不能直接套用在篩檢族群。 [[9648759]]</p>`,
`<p>邊緣被腺體蓋住叫被遮蔽（obscured），這時不能當作清楚。用局部壓迫、斷層或超音波把邊緣看完整。 [[41491375 x]]</p>`,
{f:`<h3>BI-RADS v2025 的變動 [[W_birads]]</h3><ul><li>微分葉（microlobulated）取消，改寫成 indistinct。 [[W_birads]]</li><li>分葉的用字改回 lobulated。 [[W_birads]]</li><li>用斷層時，腫塊不必在兩個投照都看到。 [[W_birads]]</li></ul><p>多發、雙側、部分邊緣清楚的相似腫塊：1,440 位女性沒有召回，一年內只有 2 個間隔癌（0.14%），不比一般族群高。前提是沒有哪一顆長得不一樣。 [[10882241 x]]</p>`},
{v:`<p>停經後新出現的圓滑腫塊，要先想到癌，不要因為邊緣清楚就給 BI-RADS 3。高惡性度、長得快的癌，邊緣可以很圓滑。 [[41491375]]</p>`}]},
{id:"cben",t:"鈣化：先排除典型良性",b:[
`<p>約八成的乳房攝影有鈣化，大多是良性。典型良性的鈣化通常比較大、比較圓滑、容易看見；認得出來就給 BI-RADS 2，不必加照。 [[35251632]]</p>`,
{lab:"cben"},
{th:["類型","線索"],tr:[["皮膚（skin）","中心透亮、一小群；在斷層的最前或最後幾張 [[30681901]]"],["血管（vascular）","兩條平行線，沿著管狀構造 [[30681901]]"],["粗大（coarse）","多半大於 3 mm，來自退化的 fibroadenoma [[30681901]]。v2025 把 popcorn-like 和 dystrophic 都併進來 [[W_birads]]"],["粗棒狀（large rodlike）","粗、邊緣平滑、朝向乳頭，常雙側 [[x]]"],["環狀（rim）","薄殼包著透亮的中心，就是 oil cyst [[30681901 36873302]]"],["沉積（layering）","舊稱 milk of calcium。CC 上是模糊的圓點，90° 側位上沉在囊底變成橫線或新月形 [[W_birads W_iarc90 30681901]]"]]},
{f:`<p>皮膚鈣化最怕被當成可疑鈣化去做切片。看斷層的第一張和最後三張；還不確定就照切線位（tangential view）。 [[30681901 W_dart]]</p><p>Oil cyst 剛開始鈣化時，只有壁上幾個小點，會像可疑的細鈣化。找透亮的中心。 [[36873302]]</p>`},
{v:`<p>血管鈣化和心血管疾病風險有關，v2025 也加註這一點。目前沒有專業學會規定怎麼報告；寫進報告前，先和院內決定一致的寫法。 [[W_birads 40163666 x]]</p>`}]},
{id:"csus",t:"可疑鈣化：形態乘上分布",b:[
`<p>先看單顆長什麼樣（形態，morphology），再看一群怎麼排（分布，distribution）。兩個一起決定要不要切片。 [[31063419]]</p>`,
{lab:"csus"},
{th:["形態","合併惡性率（40 篇，10,665 個）","另一篇 469 例的 PPV"],c:"22923222 31063419",tr:[["粗而不均（coarse heterogeneous）","13%","31.7%"],["無定形（amorphous）","27%","15.9%"],["細小多形（fine pleomorphic）","50%","58.2%"],["細線狀或分枝（fine linear／branching）","78%","90.6%"]]},
`<p>同一種形態，各研究差很多，因為收案條件不同。順序大致一致：越細、越像線、越沿著乳管排，越要擔心 DCIS。 [[22923222 20956833 x]]</p>`,
{f:`<p>圓形或點狀鈣化：追蹤的族群惡性率 0.5%，做了切片的族群是 14%。單一群、沒有其他可疑徵象可以追蹤；排成線狀或節段就要當成可疑。 [[22923222 30681901]]</p><p>瀰漫的無定形鈣化 PPV 只有 2.6%。50 歲以上、沒有乳癌病史的女性更低（0–1.9%），但作者認為還需要前瞻性研究才能改成追蹤。 [[32960330]]</p>`},
{v:`<p>超音波看不到鈣化，不能排除惡性，也不能取消切片。超音波若找到對應的腫塊，優先從腫塊取樣，因為那裡較可能有侵襲癌。 [[35251632 x]]</p><p>術前化療後鈣化變少，代表侵襲癌有反應，不代表 DCIS 已經消失。 [[40562631]]</p>`}]},
{id:"ad",t:"結構扭曲",b:[
`<p>結構扭曲（architectural distortion，AD）是組織往一點收，出現放射狀的線，中間沒有明確腫塊。先問這個位置有沒有手術或切片過。 [[21782125 x]]</p>`,
{lab:"ad"},
`<p>沒有手術史可以解釋的 AD，就要切片。斷層看到的 AD，合併 PPV 是 34.6%。 [[32966111]]</p>`,
{th:["情況","惡性率"],tr:[["斷層看到，超音波有對應","56.8% [[42190471]]"],["斷層看到，超音波沒有對應","20.3% [[42190471]]"],["只有斷層看得到","37% [[40935774]]"]]},
{f:`<p>放射狀疤痕（radial scar）常被形容為「中間透亮、毛刺細長」，但這個徵象不能排除癌：事前依影像判斷是 radial scar 的，有 17–59% 判錯。 [[33743143]]</p><p>粗針切片證實 radial scar：沒有合併 atypia、且不超過 1 cm，手術後升級成癌的比例低於 3%，可以考慮追蹤；合併 atypia 則有 16–29%，要切除。 [[39209731]]</p>`},
{v:`<p>超音波找不到，惡性率仍有兩成，不能當成沒事。用斷層導引做真空輔助切片。病理只寫正常乳腺或纖維囊性變化，要當作不一致（discordant）。 [[42190471 32966111 x]]</p>`}]},
{id:"asym",t:"不對稱",b:[
`<p>不對稱（asymmetry）沒有腫塊那種凸出的邊緣，裡面常夾著脂肪。第一個問題永遠是：真的有東西，還是組織疊在一起？ [[25019432 W_radasym]]</p>`,
{th:["名稱","定義"],c:"W_radasym",tr:[["不對稱（asymmetry）","只在一個投照看到"],["局部不對稱（focal asymmetry）","兩個投照都看到，小於一個象限"],["廣泛不對稱（global asymmetry）","兩個投照都看到，超過一個象限"]]},
`<p>只在一個投照看到，多半是組織重疊（summation）。加照局部壓迫或滾動位，或看斷層，散開了就是重疊。 [[25019432 26963449]]</p>`,
{f:`<p>BI-RADS v2025 取消「developing asymmetry」這個名稱。但「新出現或變大」仍然重要：篩檢發現的這類病灶，召回後 12.8% 是癌；建議切片者 42.9% 是癌。 [[W_birads 17312052]]</p><p>同一篇有超音波資料的 21 個癌中，5 個（23.8%）超音波看不到。 [[17312052]]</p>`},
{v:`<p>247 個送切片的不對稱，16.2% 是惡性。最有份量的是合併結構扭曲（勝算比 14.8）和合併鈣化（9.9），其次是本人有乳癌病史（2.7）。 [[40171945]]</p><p>新出現、加照後仍在、超音波找不到的不對稱，仍然要切片，不要改成半年追蹤。 [[26963449 17312052]]</p>`}]},
{id:"dbt",t:"斷層攝影（DBT）怎麼看",b:[
`<p>數位乳房斷層攝影（digital breast tomosynthesis，DBT）：球管沿著弧線拍很多張低劑量影像，再重組成一疊切面。好處是把重疊的組織分開。 [[38656711]]</p>`,
{lab:"dbt"},
`<ul><li>和 2D 相比，每千次篩檢最多可多找到約 4 個癌。 [[38656711]]</li><li>召回率在美國多半下降；歐洲研究多半沒有差別，甚至略高。 [[38656711]]</li><li>最能幫上忙的是結構扭曲和腫塊邊緣。 [[41491375 36873302]]</li><li>鈣化沒有明顯變好，有些惡性鈣化在斷層上會漏掉。 [[30681901]]</li></ul>`,
{f:`<p>判讀斷層仍需要同一投照的 2D 影像，用來和舊片比較、看鈣化。合成影像可以取代另外再照一張 2D。 [[38656711]]</p><p>極度緻密的乳房，斷層的好處有限，因為病灶旁邊要有脂肪才襯得出來。 [[38656711 41491375]]</p>`},
{v:`<p>隨機試驗 TOSYMA-2 中，斷層加合成影像的 24 個月侵襲性間隔癌沒有顯著下降（勝算比 0.76，95% 信賴區間 0.55–1.06）。和病人說明時，不要講成「做斷層就不會漏」。 [[42854706 x]]</p>`}]},
{g:"對比攝影",id:"cem",t:"對比攝影（CEM）：什麼時候做、怎麼做",b:[
`<p>對比攝影（contrast-enhanced mammography，CEM）是打了含碘顯影劑（iodinated contrast）的乳房攝影，用來看哪裡血流增加。每個投照幾乎同時照兩張，得到兩種影像。 [[38332410]]</p>`,
{c:"38332410",th:["影像","用途"],tr:[["低能量影像（low-energy image，LE）","約 30 kVp，等同一般 2D 乳房攝影。看密度、腫塊、鈣化與結構扭曲"],["重組影像（recombined image，RC）","由低能量和高能量（約 45 kVp）兩張相減，看顯影"]]},
`<h3>適合的情況</h3>`,
{th:["情況","證據"],tr:[["篩檢召回後的檢查、緻密乳房","歐洲乳房影像學會 2026 年建議中，證據等級最高的兩項 [[43137774]]"],["該做 MRI 但不能做","幽閉恐懼、不相容的植入物、對 gadolinium 過敏 [[41146388]]"],["術前評估範圍","比乳房攝影、斷層和超音波更接近病理大小，DCIS 除外 [[42975301]]"],["術前化療的反應、治療後追蹤","歐洲建議有列入討論 [[43137774]]"]]},
`<h3>做法</h3><ol><li>先問顯影劑過敏史與腎功能；腎功能異常就不打。 [[33650905]]</li><li>含碘顯影劑 1.5 mL/kg，每秒 2–3 mL，打的時候不要壓迫乳房。 [[33650905 41669454]]</li><li>注射後約 2 分鐘開始照，10 分鐘內照完。 [[33650905]]</li><li>兩側 CC 與 MLO；需要時再加延遲影像或局部壓迫。 [[33650905 41146388]]</li></ol>`,
{f:`<p>和 MRI 比（6 篇研究，775 個病灶）：合併敏感度 96% 對 97%，特異度都是 77%，但 MRI 的整體診斷表現仍較高。 [[36605487]]</p><p>篩檢與追蹤族群中，CEM 比低能量影像每千人多找到 9.3 個癌。 [[42479629]]</p><p>英國 BRAID 試驗，乳房攝影陰性的緻密乳房，每千次多找到的癌：CEM 19.2、縮短協定 MRI 17.4、自動乳房超音波（ABUS）4.2。 [[40412427]]</p>`},
{v:`<p>代價要先講清楚。BRAID 的 2,035 次 CEM 有 24 次顯影劑反應：17 次輕度、6 次中度、1 次嚴重。檢查室要有處理過敏反應的人員與藥物。 [[40412427 x]]</p><p>劑量比一般乳房攝影高約 20–80%，隨機型與厚度而定。 [[33650905]]</p><p>術前加做 CEM 的隨機試驗（PROCEM）：8.4% 的人改變治療，但全切除率和再手術率沒有差別。不要對外科保證「做了就不會再開一次」。 [[42975301 x]]</p>`}]},
{id:"cemr",t:"CEM 判讀與陷阱",b:[
`<p>兩組影像要分開讀。先把低能量影像當成一般乳房攝影讀完，再看重組影像。 [[41146388]]</p>`,
{lab:"cem"},
{th:["看到","怎麼辦"],tr:[["低能量可疑，重組沒有顯影","仍然可疑。可疑形態的鈣化照樣切片 [[38332410]]"],["低能量不確定，重組有顯影","往可疑的方向判；鈣化有顯影就切片 [[38332410]]"],["只有重組影像看得到（RC-only）","先做超音波與斷層找對應，找不到就做 CEM 導引切片或 MRI [[41284217]]"],["兩組都沒有可疑","背景顯影低時，陰性的可信度高 [[41146388]]"]]},
`<p>重組影像用 MRI 的詞：腫塊（mass）、非腫塊強化（non-mass enhancement，NME），以及背景實質強化（background parenchymal enhancement，BPE）的四級。CEM 的詞彙沒有 clustered ring。 [[38332410]]</p>`,
`<h3>常見假影與陷阱</h3>`,
{lab:"cemart"},
{th:["看到","原因","怎麼辦"],tr:[["沿乳房輪廓的白線（halo／rim artifact）","厚度不均造成的散射，幾乎每張都有","認得就好 [[41669454 41146388]]"],["平行的黑白細紋（ripple artifact）","兩次曝光之間移動，也可能是心跳","請病人不動，必要時重照 [[41669454]]"],["亮點或亮線（contrast splatter）","顯影劑沾到皮膚或壓迫板，會像鈣化","擦乾淨重照，並對照低能量影像 [[41669454 x]]"],["中間黑、外圍細亮環","單純囊腫，叫 eclipse sign；環厚時也可能是發炎的囊腫","超音波確認 [[41146388 x]]"]]},
{f:`<p>假陰性：黏液癌與侵襲性小葉癌顯影可以很淡，DCIS 可以完全不顯影。假陽性：fibroadenoma、papilloma、增生都會顯影。 [[33650905 41146388]]</p><p>顯影明顯程度（lesion conspicuity）是 BI-RADS 的描述詞，但能不能預測惡性，研究結果不一致。563 個顯影病灶中，低、中、高的 PPV 是 9%、11%、10%，沒有差別。淡淡的顯影不能因此降級。 [[42287363]]</p>`},
{v:`<p>照不到的地方，陰性就沒有意義：貼近胸壁、最內側、腋尾部。內乳淋巴結和腋下也不能靠 CEM 評估。懷疑侵犯胸壁時改做 MRI。 [[33650905 41669454 42371243]]</p><p>CEM 陰性後仍有間隔癌：每千次 2.29 個，其中 71% 回頭看也看不到。侵襲性的間隔癌多半出現在中度以上的 BPE，所以報告要寫 BPE。 [[42065648]]</p><p>切片當天病灶可能不再顯影。可疑程度低，安排短期 CEM 或 MRI 追蹤；可疑程度高，改做 MRI 與 MRI-guided biopsy。切到的話一定要放標記夾，因為之後可能再也看不到。 [[41284217]]</p>`}]},
{g:"處置",id:"add",t:"加照：每一張要回答一個問題",b:[
{th:["加照","用來回答"],tr:[["局部壓迫（spot compression）","是真的還是重疊？腫塊邊緣清不清楚？ [[26963449 41491375]]"],["放大攝影（magnification view）","鈣化的形態、數目與範圍；小腫塊的邊緣 [[W_dart 30681901]]"],["90° 側位（true lateral）","在內側還是外側？鈣化會不會沉積？ [[W_iarc90]]"],["滾動位（rolled view）","只在 CC 看到時，把組織錯開，並判斷在上半或下半 [[W_dart]]"],["外側延伸 CC（exaggerated CC）","外側太後面、CC 沒照到的組織 [[W_dart]]"],["乳溝位（cleavage view）","最內側的病灶 [[W_dart]]"],["切線位（tangential view）","鈣化是不是在皮膚上 [[W_dart]]"]]},
`<p>腫塊和不對稱：局部壓迫或斷層，再做超音波。鈣化：CC 與 90° 側位的放大攝影。 [[26963449 W_iarc90 x]]</p>`,
{v:`<p>加照前先寫下這張要回答什麼。答案已經有了（例如明顯的毛刺腫塊），就直接做超音波和切片，不必照滿。 [[x]]</p>`}]},
{id:"loc",t:"定位：從兩張片子推到鐘點",b:[
`<p>CC 告訴你內側或外側。MLO 是斜的，所以 MLO 上「在乳頭上方」的病灶，不一定真的在上半部：外側的病灶會被投影得比較高，內側的比較低。 [[W_iarc90 x]]</p>`,
{lab:"loc"},
`<p>只在 MLO 看到時，加照 90° 側位。從 MLO 到側位，病灶往上移，在內側；往下移，在外側；幾乎不動，在中央。口訣是 muffins rise, lead falls（medial 上升，lateral 下降）。 [[W_iarc90]]</p>`,
{f:`<p>斷層可以省去這一步：病灶在第幾張切面，就知道它靠近哪一側的皮膚。MLO 的切面由內上往外下排，CC 的由上往下排；切面編號從哪一側開始，要看機器設定。 [[26963449 x]]</p><p>只在一個投照反覆看到時，逐步改變角度（每次 15°）的斜位攝影，在 69 位女性中分出 50 個真病灶和 19 個重疊假影。 [[10701619]]</p>`},
{v:`<p>做超音波前，先把預測的鐘點、距乳頭距離與深度寫下來，再下探頭。超音波找到的東西和預測不符時，放標記夾後補照兩張乳房攝影，確認是同一顆。 [[x]]</p>`}]},
{id:"cat",t:"分類與下一步",b:[
{th:["BI-RADS","什麼時候用","下一步"],tr:[["0","篩檢要加照，或等舊片比對。v2025 分成這兩種，要寫清楚是哪一種 [[W_birads]]","診斷性檢查，或調舊片 [[W_birads]]"],["1、2","陰性，或典型良性","回到例行篩檢 [[42388095]]"],["3","做完診斷性檢查，惡性機率 ≤2% [[29399419]]","先 6 個月追蹤 [[29399419]]"],["4A／4B／4C",">2–10%／>10–50%／>50–<95% [[29169231]]","切片 [[29169231]]"],["5","≥95% [[29169231]]","切片；良性結果視為不一致 [[29169231]]"],["6","已有病理證實的癌","臨床追蹤與確定性治療 [[W_birads]]"]]},
`<p>篩檢片不要直接給 3。先召回，做完加照和超音波，再決定是不是 3。 [[29399419]]</p>`,
{f:`<p>可以考慮 BI-RADS 3 的乳房攝影病灶：單一、邊緣清楚的實質腫塊；沒有可疑特徵的局部不對稱；單一群圓形鈣化。前提是第一次檢查，或沒有舊片可比。 [[29399419 x]]</p>`},
{v:`<p>追蹤期間只要形態變可疑、變大或增多，就升到 4 切片，不要再給一次 3。 [[42388095 x]]</p>`}]},
{id:"bx",t:"乳房攝影導引切片",b:[
`<p>超音波看得到，就用超音波切。只有乳房攝影看得到的鈣化或結構扭曲，才用立體定位（stereotactic）或斷層導引的真空輔助切片。 [[35251632 x]]</p>`,
`<ol><li>重看放大攝影，選最可疑的一群，選針路最短的方向。[[x]]</li><li>確認壓迫後的厚度夠放針。太薄就改方向或換針。[[x]]</li><li>取樣後照檢體攝影（specimen radiograph），看到鈣化才算取到。 [[29169231 35251632]]</li><li>放標記夾，拔針後照 CC 與 90° 側位，確認夾子位置。 [[30681901 x]]</li><li>病理回來，自己對一次影像，寫下一致或不一致。 [[29169231]]</li></ol>`,
{f:`<p>鈣化切片的單中心比較：斷層導引的成功率 97.7%，立體定位 95.6%，差不多；整個流程平均由 66.6 分鐘縮短到 54.5 分鐘。 [[36604648]]</p><p>很淡的鈣化在斷層上可能看不清楚，這時仍需要立體定位。 [[30681901]]</p>`},
{v:`<p>檢體裡沒有鈣化，就是沒打到，病理再良性也不能結案。相隔較遠的兩群可疑鈣化，要保乳的話，兩端各切一處，確定範圍。 [[29169231 x]]</p>`}]},
{id:"sp",t:"術後、植入物與男性",b:[
{th:["情況","重點"],tr:[["保乳術後","每年追蹤乳房攝影 [[36873302]]。疤痕應該慢慢變淡，變大或變密要再檢查 [[x]]"],["脂肪壞死（fat necrosis）","從 oil cyst、粗鈣化到毛刺腫塊都可能；找裡面的脂肪 [[36873302]]"],["植入物（implant）","加照植入物推移位（implant-displaced view，Eklund），把自己的組織拉到前面 [[41491375]]"],["注射填充物","異物會遮住病灶，乳房攝影價值有限；改用超音波與 MRI [[41491375]]"],["男性","男性女乳症（gynecomastia）最常見，多在乳頭後方；偏離乳頭的腫塊要小心 [[32072386 x]]"]]},
{f:`<p>保乳術後新出現的鈣化，時間可以參考：良性的中位數約 23–27 個月，惡性的約 39–52 個月。位置離手術處越遠，越不像脂肪壞死。 [[36873302]]</p>`},
{v:`<p>時間只能當參考。形態是細小多形或細線狀，不管術後多久都要切片。 [[36873302 x]]</p>`}]},
{id:"audit",t:"檢查自己的成績",b:[
`<p>篩檢的好壞看三個數字：召回率、每千次找到幾個癌、召回後多少是癌（PPV1）。 [[27918707]]</p>`,
{c:"27918707 38102671",th:["指標","美國 BCSC（2007–2013 年）","台灣（2010–2020 年）"],tr:[["召回率","11.6%","8.15%"],["癌症偵測率，每千次","5.1","4.08"],["PPV1","4.4%","5.01%"],["建議切片後的 PPV（PPV2）","25.6%","27.19%"]]},
`<p>兩邊的年齡、篩檢間隔和設備都不同，只能參考，不能直接比高低。 [[x]]</p>`,
{f:`<p>BCSC 的篩檢敏感度 86.9%、特異度 88.9%；診斷性檢查每千次找到 34.7 個癌，PPV2 是 27.5%。 [[27918707 28244803]]</p>`},
{v:`<p>召回率太低可能是漏看，太高是不敢放。兩個數字要一起看：召回率高、偵測率沒有跟著高，就回頭看自己最常召回什麼，多半是單一投照的不對稱。 [[x]]</p><p>每個月抽時間看自己召回的最後結果，以及漏掉的間隔癌舊片。v2025 也加入 BI-RADS 3 的結果追蹤。 [[42388095 x]]</p>`}]},
{id:"rep",en:1,t:"Report template",b:[
`<p>Diagnostic work-up after screening recall. Report in this order: exam, indication, comparison, density, findings, assessment, recommendation.[[x]]</p>`,
`<div class="rep">Exam: Diagnostic mammography with DBT, left breast. Spot magnification CC and true lateral views.
Indication: Recall from screening for calcifications.
Comparison: Screening mammograms 2024 and 2022.
Breast density: C, heterogeneously dense, which may obscure small masses.

Left breast, upper outer quadrant, 2 o'clock, 5 cm from the nipple: fine pleomorphic calcifications in a segmental distribution, extending 32 mm anteroposteriorly. New since 2022. No associated mass or architectural distortion on DBT.
Left axilla: no abnormal lymph nodes in the field of view.

Assessment: BI-RADS 4C, high suspicion for malignancy.
Recommendation: Stereotactic or DBT-guided vacuum-assisted biopsy. Targeted ultrasound to look for an invasive component.</div>`,
{v:`<p>Always measure the extent of disease. Surgeons decide on breast conservation from the extent, not from the word "calcifications."[[x]]</p>`}]},
{g:"練習",id:"quiz",t:"案例練習",b:[`<p>影像是電腦模擬的示意圖，用來練習描述與決定下一步。<span id="score"></span></p>`,{quiz:[
{h:"52 歲，篩檢",s:"這顆腫塊怎麼描述最正確？",im:[{c:"左側 CC",tag:"L CC",dens:"b",seed:8,find:[{k:"mass",x:108,y:132,a:15,shape:"irregular",margin:"spiculated",den:"high"}]}],o:["Oval、circumscribed、equal density","Irregular、spiculated、high density","Round、obscured、low density","Focal asymmetry"],a:1,x:"不規則、有毛刺、密度高。篩檢先給 BI-RADS 0 召回；完成檢查後以切片證實。毛刺邊緣的 PPV 約 81%。 [[9648759]]"},
{h:"47 歲，召回做放大攝影",s:"形態與分布最該懷疑什麼？",im:[{c:"放大攝影",fn:"mag",type:"linear",dist:"linear",seed:6}],o:["皮膚鈣化，不用處理","血管鈣化，BI-RADS 2","DCIS，切片","Oil cyst"],a:2,x:"細線狀、有分枝、沿一條線排列，像填在乳管裡。這種形態的合併惡性率是 78%。 [[22923222]]"},
{h:"50 歲，同一群鈣化的兩個投照",s:"左為 CC，右為 90° 側位。下一步？",im:[{c:"CC",fn:"mag",type:"layer",seed:4},{c:"90° 側位",fn:"mag",type:"layer",ml:true,seed:4}],o:["立體定位切片","BI-RADS 2，回到例行篩檢","6 個月後追蹤","MRI"],a:1,x:"CC 上是模糊圓點，側位上沉成新月形，是 layering（舊稱 milk of calcium），典型良性。 [[30681901 W_iarc90]]"},
{h:"44 歲，篩檢",s:"只在 CC 看到一塊不對稱，MLO 找不到。篩檢報告怎麼給？",im:[{c:"右側 CC",tag:"R CC",flip:1,dens:"b",seed:21,find:[{k:"asym",x:118,y:118,a:22}]}],o:["BI-RADS 1，一定是重疊","BI-RADS 0，召回加照或看斷層","BI-RADS 3，6 個月後追蹤","BI-RADS 5"],a:1,x:"單一投照多半是重疊，但有 9–38% 的乳癌只在一個投照看得到。先用局部壓迫、滾動位或斷層分清楚。篩檢不要直接給 3。 [[25019432 41491375 29399419]]"},
{h:"58 歲，沒有手術史",s:"斷層看到放射狀的線往中間收，中心透亮；超音波找不到。怎麼做？",im:[{c:"斷層切面",tag:"L CC",dens:"b",seed:14,slice:1,find:[{k:"ad",x:112,y:150,r:44,lucent:1}]}],o:["中心透亮就是 radial scar，不用處理","6 個月後追蹤","斷層導引切片","先吃抗生素"],a:2,x:"中心透亮不能排除癌。超音波沒有對應時，惡性率仍約 20%。 [[33743143 42190471]]"},
{h:"63 歲，保乳術後 18 個月",s:"手術處出現這些。怎麼判斷？",im:[{c:"放大攝影",fn:"mag",type:"rim",seed:9}],o:["復發，立刻切片","Oil cyst，BI-RADS 2","DCIS","感染"],a:1,x:"薄殼包著透亮的脂肪，是脂肪壞死形成的 oil cyst，乳房攝影就能確診。 [[36873302]]"},
{h:"49 歲，MLO 看到腫塊",s:"病灶在 90° 側位上，比 MLO 更高。它在哪裡？",im:[{c:"MLO",tag:"L MLO",view:"mlo",dens:"b",seed:5,find:[{k:"mass",x:110,y:214,a:11}],seg:[[0,232,224,232]]},{c:"90° 側位",tag:"L ML",view:"ml",dens:"b",seed:5,pec:90,find:[{k:"mass",x:110,y:166,a:11}],seg:[[0,225,220,225]]}],o:["外側","內側","正中央","無法判斷"],a:1,x:"從 MLO 到側位往上移，代表在內側（muffins rise）。虛線是乳頭水平。 [[W_iarc90]]"},
{h:"55 歲，篩檢片",s:"判讀前，這張 MLO 最大的問題是什麼？",im:[{c:"左側 MLO",tag:"L MLO",view:"mlo",dens:"b",seed:5,pec:130,nip:false}],o:["曝光不足","胸大肌沒到乳頭水平，乳頭也沒在側面","乳房太緻密","沒有問題"],a:1,x:"後方組織可能沒照到，乳頭後方也可能被遮住。能重照就重照，不要直接給 BI-RADS 1。 [[36230625 41491375]]"},
{h:"46 歲，緻密乳房，召回後做 CEM",s:"左為低能量，右為重組影像。超音波找不到對應。下一步？",im:[{c:"低能量影像",tag:"R CC LE",flip:1,dens:"d",seed:23},{c:"重組影像",fn:"rc",tag:"R CC RC",flip:1,seed:23,bpe:"mild",find:[{k:"enh",x:98,y:136,a:12,b:10,shape:"irregular",margin:"spiculated",int:"heterogeneous",con:"high"}]}],o:["低能量影像正常，BI-RADS 1","6 個月後再做乳房攝影","再用斷層找對應，找不到就做 CEM 或 MRI 導引切片","抽吸"],a:2,x:"只有重組影像看得到的病灶，惡性比例在各研究是 17.4–54.3%。沒有對應不能當作良性。 [[41284217]]"},
{h:"57 歲，可疑鈣化，做 CEM 想避免切片",s:"低能量影像有一群細小多形鈣化，重組影像沒有顯影。怎麼做？",im:[{c:"低能量影像",tag:"L CC LE",dens:"b",seed:17,find:[{k:"calc",dist:"grouped",x:112,y:140,n:14,amp:.42}]},{c:"重組影像",fn:"rc",tag:"L CC RC",seed:17}],o:["沒有顯影就是良性，不用切","還是要切片","改成 BI-RADS 3","一年後再做 CEM"],a:1,x:"DCIS 可以不顯影。鈣化的可疑程度由低能量影像上的形態決定。 [[38332410 33650905]]"}]}]}],
labs:{
cem:{t:"低能量與重組影像對照",d:"左邊是低能量影像，右邊是同一側的重組影像。換案例，再把背景顯影調高。",view:`<div class="im">${MGV("le","低能量影像（LE）")}${MGV("rc","重組影像（RC）")}</div><div class="cap">電腦模擬影像，左側 CC。</div>`,
 ct:u=>u.sel("k","案例",[["idc","緻密乳房，LE 看不到的腫塊"],["nme","非腫塊強化（NME）"],["calc","可疑鈣化，沒有顯影"],["cyst","單純囊腫"],["none","沒有病灶"]],"idc")+u.sel("bpe","背景顯影（BPE）",[["minimal","極少（minimal）"],["mild","輕度（mild）"],["moderate","中度（moderate）"],["marked","明顯（marked）"]],"minimal")+u.chk("m","標出位置",false),refs:["38332410"],
 run(el,s){const P={x:104,y:196},k=s.k,mk=s.m&&k!=="none"?[k==="nme"?[134,154,46]:k==="calc"?[112,140,20]:[P.x,P.y,25]]:null,L=k==="idc"?[{k:"mass",...P,a:10,b:9,margin:"indistinct",den:"low"}]:k==="calc"?[{k:"calc",dist:"grouped",x:112,y:140,n:14,amp:.42}]:k==="cyst"?[{k:"mass",...P,a:16,b:13,den:"equal"}]:[],F=k==="idc"?[{k:"enh",...P,a:12,b:11,shape:"irregular",margin:"spiculated",int:"heterogeneous",con:"high"}]:k==="nme"?[{k:"nme",ang:.3,con:"moderate"}]:k==="cyst"?[{k:"cyst",...P,a:16,b:13}]:[];
  SIM.mg(cvs(el,"le"),{tag:"L CC LE",dens:k==="calc"||k==="cyst"?"b":"d",seed:5,find:L,mark:mk});SIM.rc(cvs(el,"rc"),{tag:"L CC RC",seed:5,bpe:s.bpe,find:F,mark:mk});const hi=s.bpe==="moderate"||s.bpe==="marked";
  return{out:({idc:"<b class='big bad'>顯影腫塊：切片</b>LE 被緻密組織蓋住，RC 才看得到。先做超音波找對應。 [[41284217]]",nme:"<b class='big bad'>節段分布的顯影：切片</b>LE 沒有對應，是 RC-only。超音波和斷層都找不到，才做 CEM 或 MRI 導引。 [[41284217]]",calc:"<b class='big bad'>還是要切片</b>RC 沒有顯影，不能推翻 LE 上可疑的鈣化形態。 [[38332410]]",cyst:"<b class='big ok'>Eclipse sign，像單純囊腫</b>中間比背景暗，外圍一圈細亮環。用超音波確認。 [[41146388 x]]",none:"沒有超出背景的顯影。[[x]]"})[k]+(hi?"<br>BPE 高：淡的病灶可能被蓋住，診斷準確度可能下降。 [[41146388]]":"")}}},
cemart:{t:"重組影像的假影",d:"切換類型，記住它們的樣子。",view:`<canvas></canvas><div class="cap">電腦模擬的重組影像。</div>`,
 ct:u=>u.sel("k","類型",[["halo","輪廓白線（halo artifact）"],["ripple","波紋（ripple artifact）"],["splat","顯影劑沾染（contrast splatter）"],["skin","皮膚痣"],["ring","切片後的環狀顯影"]],"halo"),refs:["41669454"],
 run(el,s){const k=s.k;SIM.rc(el.querySelector("canvas"),{view:k==="ripple"?"mlo":"cc",tag:k==="ripple"?"L MLO RC":"L CC RC",seed:5,bpe:"minimal",ripple:k==="ripple",halo:k==="halo",find:k==="splat"?[{k:"splat",x:112,y:140}]:k==="skin"?[{k:"skin",x:128,y:226}]:k==="ring"?[{k:"clipring",x:108,y:150}]:[]});
  return{out:({halo:"沿著乳房輪廓的一圈淡白帶，幾乎每張都有。 [[41669454 41146388]]",ripple:"黑白相間的平行細紋，MLO 最容易看到。來自兩次曝光之間的移動。 [[41669454]]",splat:"很亮的點和線，低能量影像上沒有對應的組織。會像鈣化或線狀顯影。 [[41669454]]",skin:"皮膚痣在 CEM 上會變明顯。檢查時看一下皮膚就能解決。 [[38332410]]",ring:"切片處外圍一圈淡淡的顯影，兩週後仍常見，不要當成殘餘腫瘤。CEM 最好排在切片兩週以後。 [[38332410 x]]"})[k]}}},
pos:{t:"MLO 擺位檢查",d:"取消勾選，看少了什麼。虛線是乳頭水平。",view:`<canvas></canvas><div class="cap">電腦模擬影像，左側 MLO。</div>`,
 ct:u=>u.chk("pec","胸大肌拉到乳頭水平",true)+u.chk("nip","乳頭在側面",true)+u.chk("flat","沒有皮膚皺摺",true),refs:["36230625"],
 run(el,s){SIM.mg(el.querySelector("canvas"),{view:"mlo",tag:"L MLO",dens:"b",seed:5,pec:s.pec?252:135,nip:s.nip,fold:!s.flat,seg:[[0,232,224,232]]});const m=[];
  if(!s.pec)m.push("胸大肌太短：後方與腋尾部的組織可能沒照到。");if(!s.nip)m.push("乳頭沒在側面：疊在乳房上會像一顆腫塊，也會遮住乳頭後方。");if(!s.flat)m.push("皮膚皺摺：一條亮帶，可能蓋住病灶。");
  return{out:(m.length?"<b class='big bad'>不合格</b>"+m.join("<br>"):"<b class='big ok'>合格</b>胸大肌到達乳頭水平、乳頭在側面、沒有皺摺。")+" [[36230625 41491375]]"}}},
dens:{t:"同一顆腫塊，不同密度",d:"每張都有一顆 10 mm 左右的腫塊。先自己找，再打開標示。",view:`<canvas></canvas><div class="cap">電腦模擬影像，左側 CC。</div>`,
 ct:u=>u.sel("d","乳房密度",[["a","A: almost entirely fatty"],["b","B: scattered fibroglandular density"],["c","C: heterogeneously dense"],["d","D: extremely dense"]],"b")+u.chk("m","標出腫塊",false),refs:["30255244"],
 run(el,s){const x=106,y=196;SIM.mg(el.querySelector("canvas"),{tag:"L CC",dens:s.d,seed:5,find:[{k:"mass",x,y,a:9,b:8,margin:"indistinct",den:"equal"}],mark:s.m?[[x,y,17]]:null});
  return{out:({a:"<b class='big ok'>很容易看到</b>脂肪是黑的，腫塊是白的。",b:"<b class='big ok'>大致看得到</b>注意和旁邊的腺體島分開。",c:"<b class='big'>容易被遮住</b>部分區域夠白，足以蓋住小腫塊。",d:"<b class='big bad'>幾乎看不到</b>腫塊和腺體一樣白。這時靠結構改變、鈣化，或其他檢查。"})[s.d]+" [[30255244]]"}}},
mass:{t:"腫塊模擬器",d:"改變形狀、邊緣與密度，看判斷怎麼變。",view:`<canvas></canvas><div class="cap">電腦模擬影像，左側 CC。</div>`,
 pre:[["像 Fibroadenoma",{shape:"oval",margin:"circumscribed",den:"equal"}],["典型侵襲癌",{shape:"irregular",margin:"spiculated",den:"high"}],["Oil cyst",{shape:"round",margin:"circumscribed",den:"fat"}]],
 ct:u=>u.sel("shape","形狀（Shape）",[["oval","卵圓形（oval）"],["round","圓形（round）"],["lobulated","分葉（lobulated）"],["irregular","不規則（irregular）"]],"oval")+u.sel("margin","邊緣（Margin）",[["circumscribed","清楚（circumscribed）"],["obscured","被遮蔽（obscured）"],["indistinct","模糊（indistinct）"],["spiculated","毛刺（spiculated）"]],"circumscribed")+u.sel("den","密度（Density）",[["high","高（high）"],["equal","相等（equal）"],["low","低（low）"],["fat","含脂肪（fat-containing）"]],"equal"),refs:["9648759"],
 run(el,s){const r=s.shape==="round";SIM.mg(el.querySelector("canvas"),{tag:"L CC",dens:"b",seed:8,find:[{k:"mass",x:108,y:134,a:r?16:19,b:r?16:14,...s}]});
  const sus=[];if(s.shape==="irregular")sus.push("irregular shape（PPV 73%）");if(s.margin==="spiculated")sus.push("spiculated margin（PPV 81%）");if(s.margin==="indistinct")sus.push("indistinct margin");
  let t,c="",x="";if(s.den==="fat"&&!sus.length&&s.margin==="circumscribed"){t="含脂肪、邊緣清楚：典型良性，BI-RADS 2";c="ok";x="例如 oil cyst、lipoma、hamartoma。 [[36873302 x]]"}
  else if(sus.length){t=sus.length>1?"高度可疑：切片":"可疑：至少 BI-RADS 4，切片";c="bad";x="可疑徵象："+sus.join("、")+"。以最差的那一項決定。 [[9648759 W_iarcmass]]"}
  else if(s.margin==="obscured"){t="還不能下結論";x="有一段邊緣看不到。加照局部壓迫、看斷層，再做超音波。 [[41491375 x]]"}
  else{t="篩檢先召回；完成檢查後可考慮 BI-RADS 3 或 2";c="ok";x="先用超音波分囊腫和實質。停經後新出現的，直接考慮切片。 [[29399419 41491375]]"}
  return{out:`<b class="big ${c}">${t}</b>${x}`}}},
cben:{t:"典型良性鈣化",d:"切換類型，記住一眼就能認出的樣子。",view:`<canvas></canvas><div class="cap">電腦模擬的放大攝影，視野約 3 cm。</div>`,
 ct:u=>u.sel("k","類型",[["skin","皮膚（skin）"],["vasc","血管（vascular）"],["pop","粗大（coarse，含 popcorn-like）"],["rod","粗棒狀（large rodlike）"],["rim","環狀（rim）"],["layer","沉積（layering）：CC"],["ml","沉積（layering）：90° 側位"],["round","圓形（round）"]],"skin"),refs:["30681901"],
 run(el,s){SIM.mag(el.querySelector("canvas"),{type:s.k==="ml"?"layer":s.k,ml:s.k==="ml",seed:4});const B="<b class='big ok'>BI-RADS 2</b>";
  return{out:({skin:B+"小圈圈，中心透亮。不確定時照切線位。 [[30681901 W_dart]]",vasc:B+"兩條平行的斷續線。 [[30681901]]",pop:B+"又大又粗，來自退化的 fibroadenoma。 [[30681901]]",rod:B+"粗而平滑，和細線狀鈣化的差別在粗細與邊緣。 [[x]]",rim:B+"薄殼，中間是脂肪。 [[36873302]]",layer:"<b class='big'>單看這張會像無定形鈣化</b>切換到 90° 側位再看。 [[30681901]]",ml:B+"沉在囊底，變成上緣平、下緣彎的新月形。 [[30681901 W_iarc90]]",round:"<b class='big'>看分布與變化</b>單一群、第一次看到，可以追蹤；排成線狀或節段就當可疑。 [[22923222 30681901]]"})[s.k]}}},
csus:{t:"形態與分布組合",d:"左圖看分布，右圖是同一群的放大攝影。",view:`<div class="im">${MGV("w","全乳房 CC：分布")}${MGV("z","放大攝影：形態")}</div><div class="cap">電腦模擬影像。左圖的鈣化畫得比實際大。</div>`,
 pre:[["典型 DCIS",{m:"linear",d:"segmental"}],["一小群無定形",{m:"amorphous",d:"grouped"}],["瀰漫無定形",{m:"amorphous",d:"diffuse"}]],
 ct:u=>u.sel("m","形態",Object.entries(MORPH).map(([k,v])=>[k,v[0]]),"fine")+u.sel("d","分布",Object.entries(DIST).map(([k,v])=>[k,v[0]]),"grouped"),refs:["22923222","31063419"],
 run(el,s){SIM.mg(cvs(el,"w"),{tag:"L CC",dens:"b",seed:17,find:[{k:"calc",dist:s.d,x:112,y:140,n:{grouped:13,linear:16,segmental:44,regional:46,diffuse:90}[s.d],ang:.3,amp:s.m==="amorphous"?.24:.4,r:s.m==="coarse"?1.1:.85}]});SIM.mag(cvs(el,"z"),{type:s.m,dist:s.d,seed:6});
  const M=MORPH[s.m],hot=s.d==="segmental"||s.d==="linear",low=s.m==="amorphous"&&s.d==="diffuse";
  return{out:`<b class="big ${low?"":"bad"}">${low?"PPV 約 2.6%，仍屬低度可疑":s.m==="linear"||(s.m==="fine"&&hot)?"高度可疑：切片":"可疑：BI-RADS 4，切片"}</b>形態：${M[2]}[[x]] 合併惡性率 ${M[1]}%。 [[22923222]]<br>分布：${DIST[s.d][1]}${low?"<br>50 歲以上、沒有乳癌病史時更低，但改成追蹤還缺前瞻性研究。 [[32960330]]":""}`}}},
ad:{t:"沒有腫塊的異常",d:"比較三種樣子。",view:`<canvas></canvas><div class="cap">電腦模擬影像，左側 CC。</div>`,
 ct:u=>u.sel("k","類型",[["lucent","結構扭曲，中心透亮"],["dense","結構扭曲，中心較密"],["asym","局部不對稱（focal asymmetry）"],["none","正常"]],"lucent")+u.chk("m","標出位置",false),refs:["32966111"],
 run(el,s){const f=s.k==="none"?[]:s.k==="asym"?[{k:"asym",x:112,y:142,a:24}]:[{k:"ad",x:112,y:148,r:46,lucent:s.k==="lucent"}];SIM.mg(el.querySelector("canvas"),{tag:"L CC",dens:"b",seed:14,find:f,mark:s.m&&f.length?[[112,146,50]]:null});
  return{out:({lucent:"<b class='big bad'>切片</b>像 radial scar，但影像分不出良惡性。 [[33743143]]",dense:"<b class='big bad'>切片</b>沒有手術史時，斷層看到的結構扭曲約三分之一是癌。 [[32966111]]",asym:"<b class='big'>先確認是不是重疊</b>沒有向外凸的邊緣，也沒有放射狀的線。加照或看斷層，再做超音波。 [[26963449]]",none:"纖維都朝乳頭走，沒有往別的點集中。[[x]]"})[s.k]}}},
dbt:{t:"2D 與斷層切面",d:"2D 上有一塊可疑的白影，也藏了一顆看不清楚的腫塊。捲動切面，找出哪個是真的。",view:`<canvas></canvas><div class="cap">電腦模擬影像，左側 CC。</div>`,
 ct:u=>u.sel("v","顯示",[["2d","2D 影像"],["dbt","斷層切面"]],"2d")+u.rng("z","切面",1,5,1,1)+u.chk("m","標出兩個位置",false),fmt:{z:v=>`第 ${v} 張（共 5 張）`},refs:["38656711"],
 run(el,s){const d2=s.v==="2d",k=s.z,F=[];if(d2)F.push({k:"asym",x:128,y:112,a:24,amp:.2},{k:"mass",x:92,y:206,a:10,b:9,margin:"indistinct",den:"low"});else if(k===4)F.push({k:"mass",x:92,y:206,a:12,b:11,shape:"irregular",margin:"spiculated",den:"equal"});else if(k===3||k===5)F.push({k:"mass",x:92,y:206,a:11,b:10,margin:"indistinct",den:"low"});
  SIM.mg(el.querySelector("canvas"),{tag:d2?"L CC":"L CC "+k+"/5",dens:"c",seed:9,slice:d2?undefined:k-1,find:F,mark:s.m?[[128,112,30],[92,206,24]]:null});
  return{out:d2?"<b class='big'>2D：兩個地方都說不準</b>切到斷層，逐張捲動。":k===4?"<b class='big bad'>第 4 張：毛刺腫塊</b>只有在這個深度邊緣最清楚。上方那塊白影在每一張都散開，是組織重疊。 [[38656711 25019432]]":"上方的白影散開了。繼續捲，找有沒有邊緣變清楚的東西。 [[38656711]]"}}},
loc:{t:"鐘點與三個投照",d:"改變鐘點與距離，看病灶在三張片子上的位置。虛線是乳頭水平。",view:`<div class="im" style="grid-template-columns:repeat(3,1fr)">${MGV("cc","CC：上方是外側")}${MGV("mlo","MLO")}${MGV("ml","90° 側位")}</div><div class="cap">電腦模擬影像，MLO 以 45° 計算。</div>`,
 pre:[["外上",{side:"L",clk:2,r:5}],["內上",{side:"L",clk:10,r:5}],["外下",{side:"L",clk:4,r:5}],["內下",{side:"L",clk:8,r:5}]],
 ct:u=>u.sel("side","側別",[["R","右側"],["L","左側"]],"L")+u.rng("clk","鐘點",1,12,1,2)+u.rng("r","距乳頭",1,6,1,5),fmt:{clk:v=>v+" 點",r:v=>v+" cm"},refs:["W_iarc90"],
 run(el,s){const t=s.clk*Math.PI/6,vx=Math.sin(t)*s.r,up=Math.cos(t)*s.r,lat=s.side==="L"?vx:-vx,K=17,q=Math.SQRT1_2,vm=(up+lat)*q,fl=s.side==="R",D=(c,view,ny,nx,h,pec)=>SIM.mg(cvs(el,c),{view,tag:s.side+" "+view.toUpperCase(),flip:fl,dens:"a",seed:5,pec,find:[{k:"mass",x:84,y:Math.round(ny-h*K),a:10,b:10,den:"high"}],seg:[[0,ny,nx,ny]]});
  D("cc","cc",180,218,lat);D("mlo","mlo",232,224,vm,252);D("ml","ml",225,220,up,90);const dv=up-vm,quad=(Math.abs(up)<.3?"":up>0?"上":"下"),lr=Math.abs(lat)<.3?"":lat>0?"外":"內";
  return{out:`<b class="big">${s.side==="L"?"左":"右"}側 ${s.clk} 點，${lr||quad?(lr+quad)+(lr&&quad?"象限":"側"):"中央"}</b>從 MLO 到 90° 側位：病灶${Math.abs(dv)<.45?"高度幾乎不變。":dv>0?"往<b>上</b>移，代表在內側。":"往<b>下</b>移，代表在外側。"} [[W_iarc90]]${up<-.3&&vm>.2?"<br>注意：MLO 上它在乳頭上方，但實際在下半部。[[x]]":up>.3&&vm<-.2?"<br>注意：MLO 上它在乳頭下方，但實際在上半部。[[x]]":""}`}}}
}};
