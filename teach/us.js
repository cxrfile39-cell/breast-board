const usOut=s=>{ /* 描述詞 → 討論分類；只教原則 */
 const sus=[],ben=[];
 if(s.shape==="irregular")sus.push("irregular shape（PPV 62%）");else if(s.shape==="oval")ben.push("oval shape（NPV 84%）");
 if(s.ori==="non")sus.push("nonparallel orientation（PPV 69%）");else ben.push("parallel orientation（NPV 78%）");
 if(s.margin==="spiculated")sus.push("spiculated margin（PPV 86%）");else if(s.margin==="circumscribed")ben.push("circumscribed margin（NPV 90%）");else sus.push(s.margin+" margin");
 if(s.post==="shadow")sus.push("posterior shadowing");
 let t,c="";
 if(s.echo==="anechoic"&&!sus.length)t=s.post==="enh"?"符合 simple cyst：BI-RADS 2":"像 simple cyst，但沒有 posterior enhancement。先確認 gain、dynamic range、focal zone，再看 Doppler 有沒有血流",c="ok";
 else if(s.echo==="mixed")t="Mixed solid and cystic（舊稱 complex cystic and solid）：BI-RADS 4，建議切片",c="bad";
 else if(!sus.length&&s.shape==="oval")t="Circumscribed、oval、parallel 的實質腫塊：完成診斷性檢查後可考慮 BI-RADS 3",c="ok";
 else if(!sus.length)t="Round 腫塊不符合典型 BI-RADS 3 的 oval 條件，要對照舊片與其他影像再決定";
 else if(s.margin==="spiculated"&&s.shape==="irregular"&&sus.length>=3)t="多個典型惡性徵象同時出現：4C 到 5，切片結果若是良性要當作 discordant",c="bad";
 else t=`有 ${sus.length} 項可疑徵象：至少 BI-RADS 4，建議切片`,c="bad";
 return`<b class="big ${c}">${t}</b>${sus.length?`可疑：${sus.join("、")}。`:""}${ben.length?`偏良性：${ben.join("、")}。`:""}<br><span class="sm">括號內的 PPV、NPV 來自 403 個實質腫塊的研究，惡性占 35%，不能直接套用在篩檢族群。</span> [[15788607]]`};
const PAGE={mod:"us",ch:[
{g:"掃描基礎",id:"probe",t:"選探頭與設定深度",b:[
`<p>乳房是淺層器官，用高解析度的線性探頭（linear-array transducer）。美國放射學院（American College of Radiology，ACR）建議中心頻率（center frequency）至少 12 MHz，能更高更好。 [[39534581]]</p>
<ul><li>頻率高，解析度好，但穿透差；頻率低則相反。 [[39534581]]</li>
<li>仰臥時組織厚度超過 3 cm、深部病灶、泌乳期、乳腺炎或發炎性乳癌，可以改用較低頻率。 [[39534581]]</li>
<li>檢查範圍要看到胸壁（chest wall）。 [[26675358]]</li>
<li>病灶放在畫面中間。深度調到剛好就好，深度越淺，畫面更新率（frame rate）越高。 [[39534581]]</li>
<li>至少留一張包含胸大肌（pectoralis muscle）的影像，才能說明病灶在前、中或後三分之一，也方便和乳房攝影對照。 [[39534581]]</li></ul>`,
{f:`<p>皮膚或極淺的病灶，墊厚一點的凝膠（gel）或 standoff pad，讓病灶落在聚焦區。近場的體積平均（volume averaging）會讓深度 10 mm 以內的病灶看不到，或讓有 echogenic halo 的小癌症只剩一個低回音結節。 [[39534581 26675358]]</p><p>懷疑表皮囊腫（epidermal inclusion cyst）時，18–24 MHz 的探頭較容易看到通往皮膚的管道。 [[39534581]]</p>`}]},
{id:"knob",t:"調機：每個旋鈕改變什麼",b:[
`<p>先把脂肪調對。腺體前、腺體內與腺體後的脂肪，回音（echogenicity）應該一致，因為腫塊的回音是和脂肪比較。脂肪亮度不一致時，病灶的回音就會判錯。 [[26675358]]</p>`,
{lab:"knob"},
{th:["旋鈕","作用","什麼時候動它"],tr:[
["聚焦區（Focal zone）","聚焦處的側向解析度（lateral resolution）最好","放在病灶深度。焦點越多，frame rate 越低 [[39534581]]"],
["增益（Gain／TGC）","放大收到的訊號，不增加輸出能量","Gain 太低會把實質病灶看成無回音（anechoic） [[39534581]]"],
["諧波（Harmonic imaging）","減少散射造成的雜訊，邊緣較清楚；frame rate 變慢","囊腫內有假回音、邊緣不清、找深部腋下淋巴結 [[39534581]]"],
["空間複合（Spatial compounding）","多角度合成，斑點（speckle）變少、邊緣較清楚","平時開著。要評估後方陰影或後方增強時可以關掉再看一次 [[39534581]]"],
["動態範圍（Dynamic range）","窄則對比高，寬則柔和","太窄會讓低回音實質腫塊看起來像囊腫 [[20868895]]"],
["波束偏轉（Beam steering）","改變入射角度","細針抽吸深部腋下淋巴結時找針尖 [[39534581]]"]]},
{v:`<p>診斷有疑問時，把同一個病灶用 harmonic 開與關、compounding 開與關各存一張。這會決定它是 complicated cyst、實質腫塊，或只是假影。[[x]]</p>`}]},
{id:"scan",t:"掃描手法與標註",b:[
`<p>先看病史、理學檢查與舊片，再拿探頭。 [[26675358]]</p>
<ul><li>姿勢：仰臥、同側手舉高；外側乳房加斜躺，讓乳房攤平。[[x]]</li>
<li>路徑：用固定順序掃完整個乳房，相鄰路徑要重疊，最後掃乳頭後方與腋下。[[x]]</li>
<li>放射狀（radial）掃描可以沿著乳管看，正常乳管是由乳頭往外的低回音管狀構造；轉 90 度就變成規則排列的斑點。 [[38238012]]</li>
<li>每個病灶都要在兩個互相垂直的切面看到，並各留一張沒有游標（caliper）的影像，邊緣才看得清楚。 [[20868895]]</li>
<li>術前評估要掃完整個患側乳房，腫瘤至少記錄兩個切面。 [[42301480]]</li></ul>
<h3>標註的寫法</h3><p>側別、鐘點方向、距乳頭幾公分、探頭方向，四項都要有。例如：右乳 10 點，距乳頭 4 cm，radial。[[x]]</p>`,
{f:`<p>和乳房攝影對位時，要核對四件事：大小、形狀、周圍組織（在脂肪裡或在腺體裡）、深度。四項有一項對不上，就不要假設是同一顆。[[x]]</p>`},
{v:`<p>掃不到乳房攝影上的可疑病灶，不代表它是良性。下一步依乳房攝影的分類走，考慮立體定位（stereotactic）或斷層（tomosynthesis）導引切片。[[x]]</p>`}]},
{id:"anat",t:"正常層次與常見假病灶",b:[
`<p>由淺到深：皮膚、皮下脂肪、腺體、腺體後脂肪、胸大肌、肋骨與胸膜。先認出每一層，再找不屬於那一層的東西。[[x]]</p>`,
{lab:"anat"},
`<h3>三個最常騙人的正常構造</h3>
<ul><li><b>脂肪小葉（fat lobule）</b>：夾在腺體裡時像低回音腫塊，常被誤認為 fibroadenoma。轉探頭，看它是否和周圍脂肪相連。 [[26675358]]</li>
<li><b>Cooper's ligament 的陰影</b>：探頭壓緊一點，或換角度，陰影會消失。 [[39534581]]</li>
<li><b>肋骨</b>：在胸肌深側，後方有陰影；轉成縱切面就會拉長。[[x]]</li></ul>`,
{f:`<p>腺體的低回音區多寡，每個人差很多。雙側都有、樣子相似的低回音區，傾向正常或良性變化，不要當成 non-mass lesion。 [[38238012]]</p>`}]},
{g:"判讀",id:"lex",t:"腫塊描述詞（BI-RADS）",b:[
`<p>腫塊（mass）要在兩個切面都看得到。依序描述形狀（shape）、方向（orientation）、邊緣（margin）、回音（echo pattern）與後方特徵（posterior features）。回音一律和皮下脂肪比。 [[38238012]]</p>`,
{lab:"mass"},
{c:"15788607 20868895",th:["項目","偏良性","可疑"],tr:[["形狀（Shape）","卵圓形（oval）","不規則（irregular）"],["方向（Orientation）","平行（parallel）：長軸和皮膚平行","不平行（nonparallel）：高大於寬"],["邊緣（Margin）","清楚（circumscribed）：整圈都清楚","模糊（indistinct）、有稜角（angular）、毛刺（spiculated）"],["後方特徵（Posterior features）","無變化或增強（enhancement）","陰影（shadowing）"]]},
`<p class="sm">上表依 2005 年研究中良性與惡性腫塊的差異整理；angular margin 另依囊性與實質腫塊的綜述。 [[15788607 20868895]]</p>
<h3>規則：看最差的那一項</h3><p>只要有一項可疑，就不能放進 BI-RADS 3。 [[29399419]] 1995 年 Stavros 的經典研究要求實質結節「完全沒有惡性特徵」才算良性，陰性預測值達 99.5%。 [[7784555]]</p>`,
{f:`<h3>BI-RADS v2025 改了什麼</h3><ul><li>新增 non-mass lesion。 [[W_birads]]</li><li>Complex cystic and solid 改稱 mixed solid and cystic。 [[W_birads]]</li><li>Posterior features 不再有 combined pattern，只要有陰影就算 shadowing。 [[W_birads]]</li><li>新增 echogenic pseudocapsule 與 echogenic rind。 [[W_birads]]</li><li>淋巴結成為獨立的 finding。 [[W_birads]]</li></ul>`},
{v:`<p>Triple-negative 乳癌約三分之二是 parallel，約三分之一有 posterior enhancement，看起來像良性。年輕病人、快速變大或新出現的「fibroadenoma」，要特別檢查邊緣有沒有 angular 或 microlobulated 的地方。 [[32033821]]</p>`}]},
{id:"cyst",t:"囊性病灶：四種要分清楚",b:[
{th:["類型","影像","處置"],tr:[
["單純囊腫（Simple cyst）","無回音、壁看不出厚度、無血流、後方增強","BI-RADS 2 [[20868895]]"],
["複雜性囊腫（Complicated cyst）","其他都像 simple cyst，但裡面有回音","內容物會動或有液面（fluid-debris level）：BI-RADS 2。單一、均勻低回音：BI-RADS 3 [[20868895]]"],
["群聚微囊（Clustered microcysts）","多個 1–7 mm 小囊，中間隔膜薄於 0.5 mm","典型者 BI-RADS 2；太小、太深看不清楚：BI-RADS 3 [[20868895]]"],
["囊實混合（Mixed solid and cystic）","厚壁或厚隔膜（≥0.5 mm）、囊內腫塊、實質中有囊","BI-RADS 4，切片 [[20868895]]"]]},
{lab:"cyst"},
`<p>四類的惡性比例差很多：文獻中 complicated cyst 約 0.23%（2/868），mixed solid and cystic 約 36%（97/270）。 [[20868895]]</p>
<ul><li>雙側共三個以上囊腫、兩邊至少各一個，其中的 complicated cyst 通常可判 BI-RADS 2。 [[20868895]]</li>
<li>囊腫裡面不會有血流。有血流就切片。 [[20868895]]</li></ul>`,
{f:`<p>懷疑囊內有東西時，讓病人從仰臥轉成斜躺，再看一次。碎屑（debris）會移動，腫塊不會；碎屑很稠時可能要等 5 分鐘。 [[20868895]]</p><p>小於 8 mm 的囊腫常被誤認為實質：4 mm 以下有 21%，4.1–6 mm 有 13%，6.1–8 mm 有 8%。先用 harmonic imaging 消除假回音。 [[20868895]]</p>`},
{v:`<p>文獻中被判為 complicated cyst 的病灶，有 12% 其實是實質。抽吸（aspiration）抽不出東西，就要改做切片。 [[20868895]]</p><p>停經後、沒有用荷爾蒙，新出現的 clustered microcysts，即使外觀典型，也可以用 BI-RADS 3 追蹤。 [[20868895]]</p>`}]},
{id:"nonmass",t:"非腫塊病灶（non-mass lesion）",b:[
`<p>和正常組織明顯不同，但沒有腫塊的邊緣，也說不出形狀，常常只在一個切面比較明顯。注意這裡的「低回音」是和周圍腺體比，不是和脂肪比。 [[38238012]]</p>`,
{lab:"nm"},
`<p>日本乳腺甲狀腺超音波學會（Japan Association of Breast and Thyroid Sonology，JABTS）把 non-mass abnormality 分成五型： [[38238012]]</p>
<ol><li>乳管異常（abnormalities of the ducts） [[38238012]]</li><li>腺體內低回音區（hypoechoic area） [[38238012]]</li><li>結構扭曲（architectural distortion） [[38238012]]</li><li>多發小囊（multiple small cysts） [[38238012]]</li><li>沒有低回音區的高回音點（echogenic foci） [[38238012]]</li></ol>
<p><b>分布最重要。</b>雙側、多處、相似，偏良性；focal 或 segmental，要懷疑惡性。再看有沒有鈣化與血流增加。 [[38238012]]</p>`,
{f:`<p>多中心的 705 個乳管原位癌（ductal carcinoma in situ，DCIS），有 61% 是 non-mass 表現。 [[38238012]]</p><p>乳管內的實質：和管壁夾角陡、回音高而均勻，偏 papilloma；夾角平緩、多發或連續、管徑不規則、有鈣化，偏惡性。 [[38238012]]</p>`},
{v:`<p>Architectural distortion 先問手術、外傷與切片史。沒有這些原因就要切片，鑑別包括 radial scar、sclerosing adenosis、DCIS 與侵襲癌。 [[38238012]]</p><p>Non-mass lesion 用 14-gauge 粗針切片，和手術病理的一致性比腫塊差，可以考慮真空輔助切片（vacuum-assisted biopsy）。 [[29169231]]</p>`}]},
{id:"dop",t:"都卜勒（Doppler）與彈性超音波（elastography）",b:[
`<p>先用 B-mode 決定，Doppler 和彈性超音波（elastography）只是加分或扣分。[[x]]</p>
<ul><li>Doppler 可以分辨稠的囊腫與實質；囊內腫塊的血管蒂（vascular stalk），良性與惡性乳突病灶（papillary lesion）都可能有。 [[20868895]]</li>
<li>沒有血流不能排除癌症：傳統 Doppler 對直徑小於 0.1 mm 的微血管不敏感。 [[33569931]]</li>
<li>探頭輕放。做彈性超音波時，探頭垂直皮膚、多用凝膠，框內不要包含皮膚與胸壁。 [[24936489]]</li></ul>`,
{c:"24936489",th:["結果","Strain：5 分法","Shear-wave：最大彈性"],tr:[["偏軟（陰性）","1 分","深藍、淺藍"],["中間","2–3 分","綠到橘"],["偏硬（陽性）","4–5 分","紅"]]},
`<p class="sm">依韓國乳房彈性超音波研究群的建議。中間值時，以 B-mode 為準。 [[24936489]]</p>`,
{f:`<ul><li>4A 且很軟，可以考慮降為 3。保守的標準是 strain 1 分，加上 shear-wave 深藍或 ≤30 kPa。 [[24936489]]</li><li>Shear-wave 沒有顏色有兩種可能：囊腫，或非常硬的腫塊。不要直接當成囊腫。 [[24936489]]</li><li>壓太緊會讓結果不準。 [[24936489]]</li></ul>`},
{v:`<p>有明確可疑徵象（例如 spiculated margin）時，不要因為彈性偏軟就降級。[[x]] DCIS 可以和周圍組織一樣軟。 [[38238012]]</p>`}]},
{id:"mimic",t:"像癌的良性，像良性的癌",b:[
`<p>Irregular、hypoechoic 的腫塊不一定是癌。病史常常就是答案。 [[26576116]]</p>`,
{th:["診斷","線索"],tr:[
["脂肪壞死（Fat necrosis）","手術、放療或外傷史。外觀變化大，從囊腫到有毛刺的腫塊都可能；配合乳房攝影找 oil cyst [[26576116]]"],
["手術疤痕（Scar）","低回音線一路連到皮膚切口 [[26576116]]"],
["膿瘍（Abscess）","紅腫熱痛；厚的 echogenic rim，周圍有積液 [[26576116]]"],
["肉芽腫性乳腺炎（Granulomatous mastitis）","近期懷孕或哺乳；像手指一樣相連的管狀低回音 [[26576116]]"],
["糖尿病乳腺病變（Diabetic mastopathy）","長期糖尿病；硬、不痛、可多發；很深的後方陰影 [[26576116]]"],
["硬化性腺病（Sclerosing adenosis）","可以有 distortion 與鈣化，病理也可能和癌混淆 [[26576116]]"]]},
{f:`<h3>邊緣清楚的癌</h3><p>Triple-negative 或高惡性度的侵襲癌、mucinous、medullary、papillary、metaplastic carcinoma，以及轉移與 lymphoma，都可以長得很圓滑。 [[29169231]]</p>`},
{v:`<p>侵襲性小葉癌（invasive lobular carcinoma，ILC）在超音波的敏感度為 68–92%，18–53% 的病例腫瘤大小被低估。切片證實 ILC 後，不要只用超音波決定範圍。 [[36900751]]</p>`}]},
{g:"處置",id:"node",t:"腋下淋巴結",b:[
`<p>看形態，不要只量大小。正常淋巴結像腎臟，皮質（cortex）最厚不超過 3 mm、沒有局部突出，中間有脂肪門（fatty hilum）。 [[32043792]]</p>`,
{lab:"node"},
`<p>可疑的樣子：皮質超過 2.5–3 mm、局部突出、脂肪門消失、變圓、血流不從門部進入。 [[32043792]]</p>
<p>用胸小肌（pectoralis minor）分三區：外下方是 level I，後方是 level II，內上方是 level III。 [[32043792]]</p>`,
{f:`<p>用形態判斷轉移，特異度 88–98%，敏感度只有 26–76%。所以超音波正常不能排除轉移。 [[32043792]]</p>`},
{v:`<p>T1–T2 乳癌要做腋下超音波，最可疑的那顆做細針抽吸（fine-needle aspiration，FNA）或粗針切片。術前化療前若證實轉移，且可疑淋巴結少於三顆，先放標記夾，手術時取出。 [[42301480]]</p>
<p>COVID-19 疫苗接種 12 週內、同側淋巴結變大，沒有乳癌病史也沒有可疑乳房病灶：BI-RADS 2，不需進一步檢查。 [[37466753]]</p>`}]},
{id:"cat",t:"分類與下一步",b:[
{c:"29169231",th:["BI-RADS","惡性機率","下一步"],tr:[["2","0%","回到例行檢查 [[x]]"],["3",">0% 到 ≤2%","短期追蹤，通常從 6 個月開始 [[29169231 29399419]]"],["4A",">2% 到 ≤10%","切片；良性結果通常算 concordant"],["4B",">10% 到 ≤50%","切片；要仔細對照影像與病理"],["4C",">50% 到 <95%","切片；良性結果多半算 discordant"],["5","≥95%","切片；良性結果一律算 discordant"]]},
`<p class="sm">惡性機率與切片後的判斷。 [[29169231]]</p>
<p><b>BI-RADS 3 的條件很窄。</b>適用於 circumscribed、oval、parallel 的實質腫塊，單一 complicated cyst，以及部分 clustered microcysts。 [[29169231]] 要做完診斷性檢查才能給，不能直接由篩檢給 3。 [[29399419]]</p>`,
{v:`<p>可以不追蹤而直接切片的情況：病人很焦慮或無法回診、即將懷孕或接受治療、已知同側有癌症。這是臨床判斷，要在報告寫明理由。[[x]]</p><p>已證實的癌症旁邊 2 cm 內，另有可疑病灶，總範圍增加不超過 2 cm，而且不改變處置，v2025 允許一起放在 category 6。 [[W_birads]]</p>`}]},
{id:"second",t:"回頭超音波（second-look US）：找 MRI 上的病灶",b:[
`<p>MRI 先發現、其他影像沒看到的病灶，先回頭做超音波。整合 17 篇研究，找得到的比例約 57.5%，各研究從 22.6% 到 82.1% 不等。腫塊比 non-mass 容易找到，惡性比良性容易找到。 [[25119022]]</p>
<p>MRI 是趴著做，超音波是躺著做，病灶位置會移動。用鐘點方向、和乳頭的距離、周圍構造（囊腫、脂肪與腺體交界）三個線索一起找。[[x]]</p>`,
{v:`<p><b>找不到不等於良性。</b>可疑病灶找不到對應，就要做 MRI-guided biopsy。 [[25119022 42301480]]</p><p>另一篇研究中，大於 10 mm 的惡性腫塊有 88.5% 找得到；惡性 non-mass 只有 22%，乳房攝影回看反而有 38%。 [[39510956]]</p>`}]},
{id:"bx",t:"超音波導引切片與結果對照",b:[
`<ol><li>選最好走的路徑，針要和胸壁平行，避免氣胸。[[x]]</li><li>瞄準最可疑的部分，不是最好打的部分。 [[29169231]]</li><li>擊發後存一張看得到整支針穿過病灶的影像；小病灶再加一張垂直切面。 [[29169231]]</li><li>14-gauge 粗針至少取 4–5 條。樣本完整、長於 1 cm、放進生理食鹽水會沉，代表取樣較好。 [[29169231]]</li><li>有鈣化就要做檢體攝影（specimen radiograph）。 [[29169231]]</li><li>病灶可能被取光、會被血腫蓋住時，放標記夾，之後做兩方向乳房攝影確認位置。 [[42301480]]</li></ol>`,
{c:"29169231",th:["病理與影像","怎麼做"],tr:[["惡性，影像也可疑","儘快轉介治療"],["惡性，影像像良性","處置相同；回頭檢查影像，並請病理科確認"],["良性，影像也像良性","追蹤；間隔依各院規定"],["良性，影像可疑（discordant）","先和病理科討論，再做真空輔助切片或手術切片"],["高風險病灶（high-risk）","多專科討論"]]},
{v:`<p>Discordant 的病灶重新取樣後，約 4–30.9% 是癌症。最後的責任在做切片的放射科醫師：收到病理報告時，自己看一次影像，把「concordant」或「discordant」寫進附加報告。 [[29169231]]</p>
<p>實質腫塊的病理只寫 fibrocystic change，或說不出具體診斷，要考慮沒有打到。 [[29169231]]</p>
<p>真空輔助切片低估 ADH 與 DCIS 的機會比粗針低，相對風險分別是 0.63 與 0.47。 [[41553473]]</p>`}]},
{id:"sp",t:"特殊情境",b:[
{th:["情境","重點"],tr:[
["摸得到腫塊","小於 30 歲先做超音波；30–39 歲超音波或乳房攝影都可以先做；40 歲以上先做乳房攝影 [[37236740]]"],
["懷孕","先做超音波；臨床懷疑癌症就加乳房攝影 [[33062467]]"],
["哺乳","不要因為哺乳延後檢查，切片也可以做 [[41885663]]"],
["乳頭分泌物","自發、單側、單孔、血性或清水樣，屬於可疑 [[29307929]]"],
["男性","多半是男性女乳症（gynecomastia）；有乳頭分泌物一定要做影像 [[32072386 40412845]]"]]}]},
{id:"rep",en:1,t:"Report template",b:[
`<p>A suspicious mass. Report in this order: location, size, descriptors, associated findings, axilla, assessment, recommendation.[[x]]</p>`,
`<div class="rep">Right breast, 10 o'clock, 4 cm from the nipple: 14 × 11 × 12 mm irregular, hypoechoic mass, nonparallel orientation, spiculated margin, posterior shadowing. Internal vascularity is present. The finding corresponds to the mass on mammography.
Right axilla: one level I lymph node with focal cortical thickening of 5 mm and partial loss of the fatty hilum.

Assessment: BI-RADS 5, highly suggestive of malignancy.
Recommendation: US-guided core needle biopsy of the mass, and FNA or core biopsy of the axillary node.</div>`,
{v:`<p>Before a patient with BI-RADS 4 or 5 leaves, confirm that the biopsy is scheduled or that the referring physician has been notified directly. Record the time and the person notified in the report.[[x]]</p>`}]},
{g:"練習",id:"quiz",t:"案例練習",b:[`<p>影像是電腦模擬的示意圖，用來練習描述與決定下一步。<span id="score"></span></p>`,{quiz:[
{h:"45 歲，篩檢發現",s:"最合適的判斷是什麼？",im:[{c:"B-mode",scene:"mass",echo:"anechoic",post:"enh",a:6,b:4.6,seed:3}],o:["Simple cyst，BI-RADS 2","Complicated cyst，BI-RADS 3","實質腫塊，BI-RADS 4A","需要 MRI"],a:0,x:"無回音、邊緣清楚、看不出壁厚、後方增強，是 simple cyst。不痛就不需要處理。 [[20868895]]"},
{h:"52 歲，新摸到腫塊",s:"這顆腫塊的描述，哪一組正確？",im:[{c:"B-mode",scene:"mass",echo:"hypo",shape:"irregular",margin:"spiculated",post:"shadow",a:4.6,b:6.2,cy:16,seed:9}],o:["Oval、parallel、circumscribed","Irregular、nonparallel、spiculated、posterior shadowing","Round、parallel、indistinct","Irregular、parallel、posterior enhancement"],a:1,x:"高大於寬是 nonparallel，邊緣有放射狀的線，後方變暗。這些都是可疑徵象，切片若是良性也要當作 discordant。 [[15788607 29169231]]"},
{h:"28 歲，第一次檢查",s:"Circumscribed、oval、parallel，診斷性檢查已完成。下一步？",im:[{c:"B-mode",scene:"mass",echo:"hypo",a:8,b:4.2,seed:12}],o:["BI-RADS 2，不用追蹤","BI-RADS 3，短期追蹤","BI-RADS 4C，切片","直接手術"],a:1,x:"典型 fibroadenoma 的外觀，惡性機率不超過 2%。病人希望確定診斷時，切片也合理。 [[29169231]]"},
{h:"61 歲，血性分泌物",s:"囊內有實質成分，Doppler 可見血流。下一步？",im:[{c:"B-mode",scene:"mixed",a:7.5,b:5.4,seed:4,post:"enh"}],o:["BI-RADS 2","6 個月後追蹤","抽掉液體就好","BI-RADS 4，對實質部分切片"],a:3,x:"Mixed solid and cystic 過去的惡性比例約 36%。只抽液體會讓目標消失，要對實質部分取樣。 [[20868895]]"},
{h:"47 歲，乳房攝影有鈣化",s:"腺體內有扇形分布的低回音區，內有高回音點，沒有腫塊邊緣。最該懷疑？",im:[{c:"B-mode",scene:"nonmass",calc:1,seed:6,cy:16}],o:["正常腺體","DCIS","單純囊腫","脂肪小葉"],a:1,x:"Segmental 分布的 non-mass lesion 加上鈣化，要懷疑 DCIS 並切片。取樣後做檢體攝影，確認有取到鈣化。 [[38238012 29169231]]"},
{h:"乳癌病人，同側腋下",s:"最可疑的發現是什麼？",im:[{c:"腋下",scene:"node",cortex:4.6,hilum:false,seed:8,cy:16}],o:["淋巴結太長","脂肪門消失、整顆低回音","位置太淺","後方增強"],a:1,x:"皮質增厚加上脂肪門消失，支持轉移。做 FNA 或粗針切片。 [[32043792 37950089]]"},
{h:"切片結果",s:"影像是 4C 的 spiculated mass，粗針病理寫 fibrocystic change。怎麼做？",im:[{c:"B-mode",scene:"mass",echo:"hypo",shape:"irregular",margin:"spiculated",post:"shadow",a:5,b:5.4,cy:15,seed:21}],o:["放心，一年後追蹤","改報 BI-RADS 2","當作 discordant，重新取樣","改做彈性超音波，偏軟就結束"],a:2,x:"病理無法解釋影像，就是 discordant。先和病理科討論，再安排真空輔助切片或手術切片。 [[29169231]]"},
{h:"腺體內的低回音「腫塊」",s:"轉動探頭後，它和皮下脂肪連在一起，回音也一樣。這是？",im:[{c:"B-mode",scene:"fatlob",cy:15,seed:15}],o:["Fibroadenoma","脂肪小葉","Mucinous carcinoma","Complicated cyst"],a:1,x:"和脂肪相連、回音相同，是脂肪小葉。壓一下會變形，彈性超音波也是軟的。 [[26675358]]"}]}]}
],
labs:{
knob:{t:"調機練習",d:"淺處是一顆小囊腫，右側較深處是一顆低回音腫塊。試著讓兩顆都看得清楚。",view:`<canvas></canvas><div class="cap">電腦模擬影像。黃色三角形是聚焦深度。</div>`,
 pre:[["建議設定",{freq:12,focus:12,gain:0,dr:62,harm:true,comp:true}],["Gain 太低",{freq:12,focus:12,gain:-20,dr:62,harm:true,comp:true}],["頻率太高",{freq:18,focus:12,gain:0,dr:62,harm:true,comp:true}],["囊內假回音",{freq:12,focus:12,gain:8,dr:75,harm:false,comp:false}]],
 ct:u=>u.rng("freq","頻率",5,18,1,12)+u.rng("focus","聚焦深度",4,32,1,12)+u.rng("gain","增益（Gain）",-24,20,2,0)+u.rng("dr","動態範圍（Dynamic range）",34,90,2,62)+u.chk("harm","諧波（Harmonic imaging）",true)+u.chk("comp","空間複合（Spatial compounding）",true),
 fmt:{freq:v=>v+" MHz",focus:v=>v+" mm",gain:v=>(v>0?"+":"")+v+" dB",dr:v=>v+" dB"},refs:["39534581","26675358","20868895"],
 run(el,s){SIM.us(el.querySelector("canvas"),{...s,foc:1,deep:1,scene:"mass",echo:"anechoic",post:"enh",cx:17,cy:13.5,a:5,b:3.7,seed:3});const m=[];
  if(s.gain<=-14)m.push("Gain 太低：連脂肪都變黑，實質腫塊會像囊腫。");if(s.gain>=12)m.push("Gain 太高：囊腫裡出現假回音。");
  if(s.freq>=16)m.push("頻率太高：淺層很細緻，但深部的胸肌與胸壁變暗，穿透不足。");if(s.freq<=7)m.push("頻率太低：穿透好，但斑點變粗，小病灶的邊緣看不清楚。");
  if(Math.abs(s.focus-13.5)>7)m.push("聚焦不在病灶深度：病灶兩側邊緣變模糊。");if(s.dr<=44)m.push("Dynamic range 太窄：低回音與無回音分不開。");if(s.dr>=82)m.push("Dynamic range 太寬：整張偏灰，組織層次變平。");
  if(!s.harm)m.push("沒開 harmonic：囊腫近側壁附近出現 reverberation。");if(!s.comp)m.push("沒開 compounding：斑點較粗，但後方增強更明顯。");
  return{out:m.length?m.join("<br>")+" [[39534581 20868895]]":"<b class='big ok'>設定合適</b>囊腫無回音、邊緣清楚、後方增強看得到，胸壁也在畫面裡。"}}},
anat:{t:"正常乳房的層次",d:"打開標示，對照每一層的回音。",view:`<canvas></canvas><div class="cap">電腦模擬影像。</div>`,ct:u=>u.chk("lab","顯示標示",true)+u.sel("sc","內容",[["none","正常乳房"],["fatlob","腺體內的脂肪小葉"]],"none"),
 run(el,s){SIM.us(el.querySelector("canvas"),{scene:s.sc,cy:15,seed:7,lab:s.lab?[["皮膚（skin）",1.1],["皮下脂肪（subcutaneous fat）",4.6],["腺體（fibroglandular tissue）",17],["腺體後脂肪（retromammary fat）",26.7],["胸大肌（pectoralis major）",31],["胸膜與肋骨（pleura and ribs）",34.2]]:null});return{out:s.sc==="fatlob"?"腺體中央的低回音區，回音和皮下脂肪一樣，外圍有細的亮線。轉探頭找它和脂肪相連的地方。 [[26675358]]":"脂肪是低回音，腺體比脂肪亮；胸大肌有平行的條紋；胸膜是一條很亮的線。[[x]]"}},refs:["26675358"]},
mass:{t:"描述詞組合",d:"改變描述詞，看影像和分類怎麼變。",view:`<canvas></canvas><div class="cap">電腦模擬影像。</div>`,
 pre:[["像 Fibroadenoma",{shape:"oval",ori:"par",margin:"circumscribed",echo:"hypo",post:"none"}],["典型侵襲癌",{shape:"irregular",ori:"non",margin:"spiculated",echo:"hypo",post:"shadow"}],["像良性的 TNBC",{shape:"irregular",ori:"par",margin:"angular",echo:"hypo",post:"enh"}],["Simple cyst",{shape:"oval",ori:"par",margin:"circumscribed",echo:"anechoic",post:"enh"}]],
 ct:u=>u.sel("shape","形狀（Shape）",[["oval","卵圓形（oval）"],["round","圓形（round）"],["irregular","不規則（irregular）"]],"oval")+u.sel("ori","方向（Orientation）",[["par","平行（parallel）"],["non","不平行（nonparallel）"]],"par")+u.sel("margin","邊緣（Margin）",[["circumscribed","清楚（circumscribed）"],["indistinct","模糊（indistinct）"],["angular","有稜角（angular）"],["spiculated","毛刺（spiculated）"]],"circumscribed")+u.sel("echo","回音（Echo pattern）",[["anechoic","無回音（anechoic）"],["hypo","低回音（hypoechoic）"],["iso","等回音（isoechoic）"],["hyper","高回音（hyperechoic）"],["mixed","囊實混合（mixed solid and cystic）"]],"hypo")+u.sel("post","後方特徵（Posterior features）",[["none","無變化"],["enh","後方增強（enhancement）"],["shadow","後方陰影（shadowing）"]],"none"),refs:["15788607"],
 run(el,s){let a=7.4,b=4.4;if(s.shape==="round"){a=b=5.3}if(s.ori==="non"){a=4.4;b=6.4}SIM.us(el.querySelector("canvas"),{...s,scene:s.echo==="mixed"?"mixed":"mass",echo:s.echo==="mixed"?"hypo":s.echo,a,b,cy:16,seed:9});return{out:usOut(s)}}},
cyst:{t:"四種囊性病灶",d:"切換類型，注意壁、隔膜與內部回音。",view:`<canvas></canvas><div class="cap">電腦模擬影像。</div>`,ct:u=>u.sel("k","類型",[["simple","單純囊腫（Simple cyst）"],["debris","複雜性囊腫（complicated cyst）：有液面"],["low","複雜性囊腫（complicated cyst）：均勻低回音"],["cluster","群聚微囊（Clustered microcysts）"],["mixed","囊實混合（Mixed solid and cystic）"]],"simple")+u.chk("harm","諧波（Harmonic imaging）",true),refs:["20868895"],
 run(el,s){const o={simple:{scene:"mass",echo:"anechoic",post:"enh"},debris:{scene:"debris",post:"enh"},low:{scene:"mass",echo:"comp",post:"enh"},cluster:{scene:"cluster"},mixed:{scene:"mixed",post:"enh"}}[s.k];SIM.us(el.querySelector("canvas"),{...o,harm:s.harm,a:7,b:5,cy:15.5,seed:4});
 return{out:({simple:"<b class='big ok'>BI-RADS 2</b>全部條件都符合才算 simple cyst。",debris:"<b class='big ok'>BI-RADS 2</b>液面在換姿勢後會移動。",low:"<b class='big'>單一時 BI-RADS 3</b>最難和實質腫塊分開。確認沒有血流，再關掉 compounding 看後方增強。",cluster:"<b class='big ok'>典型者 BI-RADS 2</b>隔膜要薄，不能有明顯的實質成分。",mixed:"<b class='big bad'>BI-RADS 4，切片</b>對準實質部分取樣。"})[s.k]+" [[20868895]]"}}},
nm:{t:"Non-mass 的樣子",d:"和上一張正常乳房比較，哪裡不一樣？",view:`<canvas></canvas><div class="cap">電腦模擬影像。</div>`,ct:u=>u.sel("k","類型",[["nonmass","節段性低回音區（Segmental hypoechoic area）"],["calc","加上鈣化"],["duct","乳管內實質"],["distort","結構扭曲（Architectural distortion）"],["none","正常腺體"]],"nonmass"),refs:["38238012"],
 run(el,s){SIM.us(el.querySelector("canvas"),{scene:s.k==="calc"?"nonmass":s.k,calc:s.k==="calc",seed:6,cy:16});return{out:({nonmass:"低回音區沿著一個節段分布，沒有邊緣。掃對側同一位置比較。",calc:"低回音區內有高回音點。懷疑惡性的程度上升，切片後要做檢體攝影。",duct:"擴張乳管內有實質。看它和管壁的夾角、是否多發，再用 Doppler 找血流。",distort:"組織往一點集中，沒有明顯腫塊。先問手術與外傷史。",none:"正常腺體亮度不完全均勻，但沒有集中在一個節段。"})[s.k]+" [[38238012]]"}}},
node:{t:"淋巴結皮質厚度",d:"調整皮質厚度與脂肪門。",view:`<canvas></canvas><div class="cap">電腦模擬影像。</div>`,ct:u=>u.rng("cortex","皮質厚度",1,5,.5,2)+u.chk("hilum","看得到脂肪門",true)+u.chk("bulge","局部突出",false),fmt:{cortex:v=>v.toFixed(1)+" mm"},refs:["32043792","37950089"],
 run(el,s){SIM.us(el.querySelector("canvas"),{scene:"node",...s,cy:16,seed:8});const p=s.cortex>=4.25?"74%":s.cortex>=4?"67%":s.cortex>=3.5?"63%":s.cortex>=3?"62%":"";const bad=p||!s.hilum||s.bulge;
 return{out:(bad?"<b class='big bad'>可疑</b>":"<b class='big ok'>形態正常</b>")+(p?`一篇新診斷乳癌病人的研究中，皮質達到這個厚度時，轉移的 PPV 約 ${p}（取樣的都是已懷疑的淋巴結）。 [[37950089]]<br>`:"皮質不超過 3 mm。 [[32043792]]<br>")+(!s.hilum?"脂肪門異常的勝算比（odds ratio）是 3.44。 [[37950089]]":"")+(s.bulge?" 局部突出是可疑徵象，FNA 就瞄準突出的皮質。 [[32043792]]":"")}}}
}};
