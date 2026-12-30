# 內容來源檔（上半：重點更新＋乳房放射）：每一條 = (文字, "來源代號 來源代號")；純數字為 PMID，W_ 開頭為網頁
CH = []
def chap(id, name, note, secs): CH.append(dict(id=id, name=name, note=note, secs=secs))
def T(head, rows, refs, cap=""): return dict(t="table", head=head, rows=rows, refs=refs.split(), cap=cap)

chap("upd", "先看這裡 What changed 2025–2026", "Updates most likely to change daily practice; details in each chapter", [
 ("Imaging and radiotherapy", [
  T(["Topic", "What is new"], [
   ["BI-RADS v2025", "CEM is a full section; US non-mass lesion added; MRI focus and mammographic developing asymmetry removed"],
   ["Dense breasts", "Guidelines disagree: ACP 2026 advises against supplemental MRI or US; CSBI 2026 and EUSOBI recommend supplemental imaging"],
   ["DBT screening", "TOSYMA-2: fewer invasive interval cancers at 12 months, but the 24-month primary endpoint was not significant"],
   ["CEM", "First EUSOBI recommendations (2026) and a dedicated CAR guideline"],
   ["Breast RT", "26 Gy in 5 fractions confirmed at 10 years (FAST-Forward)"],
   ["PMRT, intermediate risk", "SUPREMO: no overall survival gain at 10 years"]],
   "W_birads 41996183 41665986 38656711 42854706 43137774 42198829 42134381 41191939", "Radiology and radiotherapy"),
 ]),
 ("Surgery and systemic therapy", [
  T(["Topic", "What is new"], [
   ["Axilla, upfront surgery", "ASCO 2025: no routine SLNB in selected low-risk patients aged ≥50"],
   ["Axilla, after neoadjuvant therapy", "TAD is the preferred technique for cN+ converting to ycN0"],
   ["Atypia and LCIS", "ASBrS/SBI/CAP 2026: observe concordant ALH and classic LCIS; excise most ADH, pleomorphic and florid LCIS"],
   ["HER2+ residual disease, high risk", "T-DXd instead of T-DM1 (DESTINY-Breast05)"],
   ["TNBC, first line, no immunotherapy", "TROP2-directed ADC; Dato-DXd improved overall survival (TROPION-Breast02)"],
   ["Oligometastatic disease", "NRG-BR002: adding ablation did not improve PFS or OS"],
   ["Metastatic breast cancer", "ESMO living guideline v2.0 (August 2026): TROP2 ADCs for TNBC and T-DXd + pertuzumab for HER2+ are first-line options; inavolisib for early relapse with PIK3CA mutation"],
   ["Early breast cancer", "New ESMO guideline (November 2026) replaces the 2024 version: no routine SLNB in selected low-risk patients; adjuvant giredestrant added as an option"],
   ["Breast cancer in pregnancy", "RCOG third edition (2025): surgery in any trimester, chemotherapy from the second trimester, HER2 and endocrine drugs after birth"]],
   "43085660 40855616 W_esmo_mbc 40209128 42259722 42173036 42616513 42041719 42893682 41937088 42842849", "Surgery and medical oncology"),
 ]),
])

chap("scr", "乳房放射｜篩檢與乳房密度 Screening", "", [
 ("Average-risk screening: who recommends what", [
  T(["Organization", "Age and interval", "Dense breasts"], [
   ["USPSTF 2024", "Biennial, 40–74 y (grade B); ≥75 y insufficient evidence", "Supplemental US or MRI: insufficient evidence"],
   ["ACP 2026", "Biennial, 50–74 y; 40–49 y shared decision; ≥75 y discuss stopping", "Consider DBT for C/D; do not use supplemental MRI or US"],
   ["ACR", "Annual from age 40", "MRI recommended if supplemental screening is desired"],
   ["EUSOBI 2024", "Regular mammography is the mainstay; DBT is an alternative", "MRI for extremely dense breasts; US if MRI is unavailable"],
   ["CSBI 2026", "—", "Supplemental screening for C/D: MRI, then CEM, then US"],
   ["ESMO 2026", "Every 2–3 years, 50–69 y; can also be offered at 40–49 y and 70–74 y (limited evidence)", "—"]],
   "43085660 38687503 41996183 37150275 38656711 41665986", "Recommendations differ, so state which guideline you follow"),
  ("Taiwan: screening since 2004, currently biennial mammography for women aged 40–74.", "40736408"),
  ("USPSTF modeling: biennial DBT from 40 to 74 years averts a median of 8.2 breast cancer deaths per 1000 women screened, at the cost of 1376 false-positive recalls and 14 overdiagnosed cases.", "38687505"),
  ("Clinical breast examination (CNGOF, France 2026): not advised in the general population under 30; advised as part of screening visits, and annually from age 20 in high- and very-high-risk women.", "42988166"),
 ]),
 ("Risk categories and high-risk women", [
  T(["Risk (EUSOBI)", "Lifetime risk", "Examples"], [["Average", "<15%", "—"], ["Intermediate", "15–20%", "Prior ADH or LCIS, personal history of breast cancer"], ["High", ">20%", "Strong family history; CHEK2 or BARD1; BRCA1/2 (very high)"]], "38656711", "Risk groups used by EUSOBI 2024"),
  ("High risk (EUSOBI): annual breast MRI from as early as 25 years, plus mammography from 35–40 years.", "38656711"),
  ("High risk (ACR): MRI from 25–30 years; annual mammography from 25–40 years depending on the type of risk. Mutation carriers may delay mammography until 40 if annual MRI is done.", "37150275"),
  ("Cancer before age 50, or a personal history with dense breasts: annual supplemental MRI (ACR).", "37150275"),
  ("Risk assessment for all women by age 25 (ACR).", "37150275"),
  ("Men: annual mammography is usually appropriate at higher-than-average risk; imaging is not usually appropriate at average risk.", "41193045"),
  ("BRCA1, BRCA2 or PALB2 carriers (ESMO 2022): MRI from age 30, or 5 years before the youngest affected relative. Intervals and other genes are in the Hereditary chapter.", "36307055"),
 ]),
 ("Dense breasts: trial evidence", [
  ("About 40–50% of women have dense breasts. Program sensitivity falls from 86–89% in largely fatty breasts to 62–68% in dense breasts.", "38656711"),
  ("DENSE trial (extremely dense, normal mammogram): interval cancers 2.5 vs 5.0 per 1000 screenings with an MRI invitation. MRI detected 16.5 cancers per 1000, with 79.8 false positives per 1000.", "31774954"),
  ("DENSE round 2: detection fell to 5.8 per 1000 and false positives to 26.3 per 1000; all cancers were stage 0–I and node negative.", "33724062"),
  ("EUSOBI: offer screening MRI every 2–4 years to women aged 50–70 with extremely dense breasts, and inform all women of their density.", "35258677"),
  T(["BRAID: supplemental test", "Cancers per 1000", "Invasive per 1000"], [["Abbreviated MRI", "17.4", "15.0"], ["CEM", "19.2", "15.7"], ["ABUS", "4.2", "4.2"]], "40412427", "Dense breasts, negative mammogram; CEM arm had 24 iodinated contrast reactions, one severe"),
  ("ACR Appropriateness Criteria 2024: in intermediate-risk women with dense tissue, MRI or abbreviated MRI is usually appropriate; US and CEM may be appropriate.", "40409891"),
 ]),
 ("Digital breast tomosynthesis", [
  ("TOSYMA-2 (DBT plus synthetic 2D vs digital mammography): 24-month invasive interval cancers were not significantly lower (OR 0.76, 95% CI 0.55–1.06). At 12 months OR was 0.71 (95% CI 0.52–0.97).", "42854706"),
  ("Italian guideline 2026: either DBT or digital mammography is acceptable; prioritize DBT for density C/D, first for D. DBT in addition to digital mammography is not recommended.", "41784888"),
  ("DBT lowers recall and raises cancer detection, but calcification-only lesions may look less suspicious or be missed.", "30681901"),
 ]),
])

chap("bir", "乳房放射｜BI-RADS v2025 與判讀 Lexicon", "Changes are from the 5th edition (2013) to v2025", [
 ("Structure and categories", [
  ("“Atlas” is now “Manual”, versions are named by year, and CEM is an intrinsic section instead of a supplement.", "W_birads"),
  ("Report order is standardized: indication, comparison, technique, density (or tissue/BPE), findings, assessment, management.", "W_birads"),
  T(["Category", "v2025"], [
   ["0", "Split: need additional imaging evaluation, or need prior imaging for comparison"],
   ["3", "≤2% likelihood of malignancy; routine auditing of its use is now recommended"],
   ["4 (MRI)", "Subclassification introduced for MRI, mirroring the other modalities"],
   ["6", "Management wording covers definitive local therapy, not only surgical excision"]],
   "W_birads 42388095 42233890", "What changed by category"),
  ("Category 6 may also cover a suspicious additional close finding when it lies within 2 cm of the proven cancer, does not extend total disease by more than 2 cm, and would not change management.", "W_birads"),
 ]),
 ("Mammography lexicon", [
  T(["Item", "5th edition", "v2025"], [
   ["Mass on DBT", "Seen on two views", "All requirements may be met on one projection"],
   ["Shape", "Lobular", "Lobulated"],
   ["Margin", "Microlobulated", "Removed; use indistinct"],
   ["Popcorn-like, dystrophic", "Separate terms", "Merged into coarse"],
   ["Milk of calcium", "Milk of calcium", "Layering"],
   ["Developing asymmetry", "Separate finding", "Discontinued"],
   ["Solitary dilated duct", "Suspicious unless proven benign", "Benign if asymptomatic and without suspicious features"],
   ["Axillary adenopathy", "Associated feature", "Part of the lymph node finding"]],
   "W_birads", "Main wording changes"),
  ("A dilated duct still needs evaluation on a baseline examination, in a symptomatic woman, or with suspicious features.", "W_birads"),
  ("Vascular calcifications are now noted as associated with increased cardiovascular risk.", "W_birads"),
 ]),
 ("Density and calcifications", [
  T(["Density", "Description"], [["A", "Almost entirely fatty"], ["B", "Scattered fibroglandular"], ["C", "Heterogeneously dense, may obscure small masses"], ["D", "Extremely dense, lowers sensitivity"]], "30255244", "C and D = dense breasts"),
  T(["Suspicious morphology", "Probability of malignancy"], [["Coarse heterogeneous", "~13%"], ["Amorphous", "~27%"], ["Fine pleomorphic", "~50%"], ["Fine linear or branching", "~78%"]], "35251632"),
  ("Distribution terms: diffuse, regional, grouped, linear, segmental.", "35251632"),
 ]),
 ("Ultrasound lexicon", [
  T(["Item", "v2025"], [
   ["Non-mass lesion", "New: a discrete 3D finding without a mass margin or specific shape"],
   ["Echo pattern", "Complex cystic and solid becomes mixed solid and cystic"],
   ["Posterior features", "Combined pattern removed; any shadowing counts as shadowing"],
   ["Surrounding tissue", "Echogenic pseudocapsule and echogenic rind added"],
   ["Vascularity", "Absent becomes avascular; vessels in rim becomes peripheral"],
   ["Lymph nodes", "Now a finding: intramammary, axillary, internal mammary, supraclavicular"]],
   "W_birads", "Ultrasound changes"),
 ]),
 ("MRI and CEM lexicon", [
  T(["Item", "v2025"], [
   ["Focus", "Removed as a finding"],
   ["Mass margin", "Irregular replaced by non-circumscribed/indistinct"],
   ["Mass enhancement", "Rim becomes thick rim"],
   ["T2 signal", "New sub-finding: hyperintense or not hyperintense"],
   ["NME distribution", "Multiple regions removed (MRI and CEM)"],
   ["Kinetics", "Initial phase becomes early phase"],
   ["Associated features", "Invasion becomes involvement; peritumoral edema added (MRI)"]],
   "W_birads", "MRI and CEM changes"),
 ]),
 ("BI-RADS 3 and auditing", [
  ("BI-RADS 3 is assigned only after a diagnostic work-up, never directly from screening.", "29399419"),
  ("Eligible: circumscribed round or oval noncalcified solid mass with at least 75% of the margin visible and no suspicious feature.", "29399419"),
  ("Auditing now counts pleomorphic and florid LCIS as cancer, together with DCIS and invasive carcinoma.", "W_birads"),
  ("Method of detection: assign it prospectively when giving a final category 4 or 5, before biopsy. Do not assign it to categories 0, 1, 2, 3 or 6.", "41183368"),
  ("Preoperative staging MRI has its own audit framework, with examination-level and finding-level metrics.", "42388095"),
 ]),
])

chap("cem", "乳房放射｜對比增強乳房攝影 CEM", "", [
 ("Technique", [
  ("Iodinated contrast 1.5 mL/kg IV, with imaging starting about 2 minutes after injection.", "38332410"),
  ("Low energy 26–32 kVp and high energy 45–49 kVp in each view; the high-energy exposure exploits the iodine K-edge.", "38332410"),
  ("Always image both breasts in CC and MLO, ideally 2–8 minutes after injection, and read low-energy and recombined images together.", "42301480"),
 ]),
 ("When to use it", [
  ("EUSOBI 2026: the best evidence is for women recalled from screening and women with dense breasts. Other uses include preoperative staging and problem-solving.", "43137774"),
  ("CAR 2026: diagnostic problem-solving, preoperative staging, and selected screening when MRI is unavailable or contraindicated.", "42198829"),
  ("European consensus: CEM can replace mammography or DBT in preoperative imaging, but not MRI. Use it when MRI is contraindicated.", "42301480"),
  ("Screening and surveillance: 9.3 more cancers per 1000 women than low-energy mammography. Comparison with MRI is limited by few studies.", "42479629"),
 ]),
 ("Interpretation pitfalls", [
  ("Suspicious calcifications on the low-energy image need biopsy even without enhancement.", "38332410"),
  ("Lesion conspicuity: do not call an enhancing lesion benign because it is faint. In a 2026 study PPV was 9%, 11% and 10% for low, moderate and high conspicuity.", "42287363"),
  ("That result conflicts with earlier reports linking conspicuity to malignancy, so treat it as a descriptor, not a decision rule.", "42287363 38332410"),
  ("Preoperative CEM estimated tumor extent better than mammography/DBT and US, except for DCIS. It changed treatment in 8.4% and did not alter mastectomy or reoperation rates (PROCEM).", "42975301"),
 ]),
 ("Risks and CEM-guided biopsy", [
  ("In BRAID the CEM arm had 24 contrast reactions: 17 minor, 6 moderate and 1 severe.", "40412427"),
  ("CEM-guided biopsy targets enhancing lesions with no correlate on conventional imaging and may reduce reliance on MRI guidance; protocols are not yet standardized.", "41284217"),
  ("Single-center series of 53 CEM-guided biopsies: 28.3% malignant and 7.5% high-risk.", "42925627"),
 ]),
])

chap("mri", "乳房放射｜乳房 MRI", "", [
 ("Protocol", [
  ("Premenopausal women: schedule MRI on days 5–12 of the menstrual cycle.", "18389253"),
  T(["Sequence", "Minimum (European preoperative consensus 2026)"], [["T1 before and after contrast", "≤1 × 1 mm in-plane and through-plane; fat suppression optional; subtraction and MIP"], ["Post-contrast phases", "At least two early phases and one delayed phase"], ["T2", "With or without fat suppression"], ["DWI", "Meets EUSOBI requirements"]], "42301480", "Preoperative staging"),
  T(["DWI parameter", "EUSOBI minimum"], [["b values", "Two: 0 (not above 50) and 800 s/mm²"], ["Resolution", "≤2 × 2 mm in-plane, slice ≤4 mm"], ["Fat saturation", "Required, SPAIR recommended"], ["TR / TE", "≥3000 ms / minimum possible"], ["Output", "ADC map required"]], "31786616", "Diffusion-weighted imaging"),
 ]),
 ("Interpretation", [
  T(["Diffusion level", "ADC (×10⁻³ mm²/s)"], [["Very low", "≤0.9"], ["Low", "0.9–1.3"], ["Intermediate", "1.3–1.7"], ["High (normal)", "1.7–2.1"], ["Very high", ">2.1"]], "31786616", "Descriptive only; do not classify a lesion on ADC alone"),
  ("Measure ADC with a small ROI on the darkest part of the lesion, avoiding necrotic, noisy or non-enhancing voxels.", "31786616"),
  ("Read b800 images and the ADC map together, because high b800 signal can be T2 shine-through.", "31786616"),
  ("Scars, fibrotic tissue and some invasive lobular cancers have little water and may be hard to see on DWI.", "31786616"),
  ("Kaiser score: a flowchart of up to three steps using T2w and dynamic T1w criteria that converts to a probability of malignancy and a BI-RADS category.", "35613905"),
  ("BPE varies with age, menopausal status, hormone use and prior treatment. It is associated with breast cancer risk and affects lesion detection.", "42986265"),
 ]),
 ("Abbreviated and ultrafast MRI", [
  ("DENSE reader study: abbreviated and full protocols had similar sensitivity (84.3% vs 85.9%) and specificity (73.9% vs 75.8%). Reading time was almost halved.", "40392091"),
  ("Meta-analysis: the FAST protocol keeps high sensitivity; adding ultrafast and T2w improved specificity in diagnostic settings. Many subgroups had only 3–4 studies.", "42574771"),
  ("Ultrafast MRI captures wash-in kinetics within the first minute after injection.", "40278321"),
 ]),
 ("Implants", [
  ("Saline implants, asymptomatic: no imaging. Suspected saline rupture: ultrasound is usually appropriate.", "41711626"),
  ("Silicone implants, asymptomatic: FDA advises ultrasound or non-contrast MRI 5–6 years after surgery, then every 2–3 years.", "41711626"),
  ("Silicone implants, suspected complication: MRI without contrast is usually appropriate.", "41711626"),
  ("Suspected implant-associated malignancy: ultrasound, or MRI without and with contrast, first.", "41711626"),
 ]),
])

chap("us", "乳房放射｜超音波與特殊情境 Ultrasound & special situations", "", [
 ("Ultrasound", [
  ("CAR 2026 covers both handheld and automated whole-breast ultrasound, axillary assessment and structured BI-RADS reporting.", "42198835"),
  ("Before surgery, scan the whole affected breast with a high-frequency linear probe and record the tumor in at least two planes.", "42301480"),
  ("Contrast-enhanced ultrasound: a 2026 Chinese consensus standardizes indications, acquisition, enhancement patterns and reporting lexicon.", "41562214"),
 ]),
 ("Palpable mass: first test (ACR 2022)", [
  T(["Age", "Start with"], [["<30", "Ultrasound"], ["30–39", "Ultrasound, or diagnostic mammography/DBT"], ["≥40", "Diagnostic mammography/DBT"]], "37236740"),
  ("Under 30 with BI-RADS 4 or 5 on ultrasound: add mammography or DBT, with image-guided biopsy.", "37236740"),
  ("Under 30 with a benign or negative ultrasound: no further imaging.", "37236740"),
 ]),
 ("Lactation and pregnancy", [
  ("Do not postpone imaging because of lactation. Mammography with DBT, targeted ultrasound and contrast-enhanced MRI are used much as in non-lactating patients.", "41885663"),
  ("Gadolinium and most nuclear medicine studies do not require interrupting breastfeeding.", "41885663"),
  ("Core biopsy and aspiration are safe during lactation; discuss the rare lactation-specific risks at consent.", "41885663"),
  ("Breastfeed or pump just before MRI to reduce background enhancement.", "42301480"),
  ("Pregnancy: ultrasound first, and mammography when cancer is clinically suspected. Gadolinium crosses the placenta, so contrast MRI is not routine.", "33062467"),
  ("RCOG 2025: refer any suspicious lump lasting more than 7 days, including a presumed blocked duct. Start with ultrasound and image-guided core biopsy; use mammography to map a proven cancer or when ultrasound is suspicious or may be falsely negative.", "40855616"),
  T(["Examination", "Approximate fetal dose"], [["Two-view mammography", "0.001–0.01 mGy"], ["Chest CT", "0.001–0.66 mGy"], ["Abdominal and pelvic CT", "8–25 mGy"], ["FDG PET-CT (250 MBq)", "10–20 mGy"], ["Sentinel node radiocolloid", "About 4.3 mGy"]], "40855616", "RCOG 2025; it takes 50 mGy as the limit of acceptable fetal exposure for mammography and sentinel node mapping"),
  ("MRI in pregnancy (RCOG): non-contrast and diffusion-weighted MRI are safe. Avoid gadolinium unless benefit clearly outweighs risk.", "40855616"),
  ("PET-CT in pregnancy (RCOG): only if it may change management and non-ionizing tests cannot answer the question. Hydrate and void early to lower fetal dose.", "40855616"),
 ]),
 ("Nipple discharge", [
  ("Suspicious: spontaneous, unilateral, uniductal, persistent, bloody or serous, or with a mass.", "29307929"),
  ("If mammography and ultrasound are negative, MRI finds the cause in 56–61% and has a negative predictive value of 87–98.2% for malignancy.", "33544650"),
 ]),
 ("Lymph nodes", [
  ("Suspicious node: thick hypoechoic cortex, blurred or absent hilum, rounded shape.", "27103998"),
  ("COVID-19 vaccine within 12 weeks, same-side adenopathy, no cancer history and no suspicious breast finding: BI-RADS 2, no further work-up (EUSOBI 2023).", "37466753"),
  ("Do not delay breast examinations because of COVID-19 vaccination.", "37466753"),
 ]),
 ("Male breast", [
  ("Most male breast masses are benign, chiefly gynecomastia: nodular, dendritic (>1 year, irreversible) or diffuse glandular.", "32072386"),
  ("Risk factors for male breast cancer: BRCA2 mutation, Klinefelter syndrome, liver disease, prior radiation.", "32072386"),
  ("Male nipple discharge is uncommon but strongly associated with malignancy: always image with mammography and/or ultrasound.", "40412845"),
 ]),
])

chap("pre", "乳房放射｜術前分期與化療反應 Staging & response", "European consensus = EUSOBI/ESSO/ESP/ESTRO 2026", [
 ("Who should have preoperative MRI", [
  T(["Situation", "Panel agreement for MRI"], [
   ["Suspected multifocal or multicentric disease", "100%"],
   ["High-grade DCIS on stereotactic biopsy", "100%"],
   ["Invasive lobular cancer", "90%"],
   ["HER2-positive or triple-negative", "90%"],
   ["Discordant conventional imaging or extensive intraductal component", "90%"],
   ["Neoadjuvant therapy (before and at the end)", "90%"]],
   "42301480", "Most panelists (60%) agreed that not every patient needs preoperative MRI"),
  ("MRI-only findings: do second-look ultrasound first. If there is no correlate, MRI-guided vacuum-assisted biopsy is required.", "42301480"),
  ("Biopsy additional findings before changing the surgical plan. A center should not offer preoperative MRI without access to MRI-guided biopsy.", "42301480"),
  ("Counterpoint: routine MRI in unselected patients has not consistently improved survival or local control, and tends to increase surgical extent.", "42192921"),
 ]),
 ("Axilla and markers", [
  ("Axillary ultrasound for T1–T2 cancer, with FNA or core biopsy of the most suspicious node.", "42301480"),
  ("Positive node before neoadjuvant therapy: mark it (fewer than three nodes) and remove it at surgery.", "42301480"),
  ("Place a clip when the lesion may be removed by biopsy, when a hematoma may hide it, or after MRI-guided biopsy.", "42301480"),
  ("Obtain two-view mammography after clip placement, and a specimen radiograph to prove the marker was removed.", "42301480"),
  ("Suggested timelines: imaging work-up complete within 4 weeks of diagnosis.", "42301480"),
 ]),
 ("Response to neoadjuvant therapy", [
  ("MRI is the most widely used accurate method for residual tumor. It is reliable for concentric shrinkage and less so for nested or dendritic shrinkage.", "35669440"),
  ("A decrease in calcifications predicts invasive tumor response, not complete eradication of DCIS.", "40562631"),
 ]),
 ("Systemic staging (ESMO 2026)", [
  ("Chest and abdominal CT or MRI for clinically positive nodes, tumor ≥5 cm, aggressive biology, or signs of metastasis.", "43085660"),
  ("Bone scan mainly for high-risk patients or inconclusive imaging. FDG PET-CT can replace CT plus bone scan.", "43085660"),
  ("Breast MRI for inconclusive findings or specific indications: BRCA1/2 variant, lobular cancer, suspected multifocality, implants, dense breasts. CEM only in selected cases.", "43085660"),
  ("Occult primary with nodal disease only: breast MRI plus systemic staging, preferably PET-CT.", "43085660"),
 ]),
])

chap("bx", "乳房放射｜切片、高風險病灶與消融 Biopsy & ablation", "", [
 ("Biopsy", [
  ("Image-guided minimally invasive biopsy is the standard for palpable and nonpalpable lesions (CAR 2026).", "42198851"),
  T(["Vacuum-assisted vs core needle", "Relative risk (95% CI)"], [["ADH underestimation", "0.63 (0.55–0.72)"], ["DCIS underestimation", "0.47 (0.39–0.58)"], ["Repeat biopsy", "0.78 (0.69–0.88)"], ["Calcification retrieval", "1.09 (1.04–1.14)"]], "41553473", "Meta-analysis of 60 studies"),
  ("Radiologic–pathologic correlation is mandatory after MRI-guided biopsy.", "35119965"),
 ]),
 ("High-risk (B3) lesions on core biopsy", [
  T(["Lesion", "ASBrS/SBI/CAP 2026"], [
   ["ADH", "Excise most; selected cases may be observed after multidisciplinary review; second pathology review; negative margin not required"],
   ["Pleomorphic or florid LCIS", "Excise with a negative margin"],
   ["ALH, classic LCIS", "Observe if imaging and pathology agree"],
   ["Flat epithelial atypia alone", "Excision generally not indicated if concordant"]],
   "42616513", "All depend on radiologic–pathologic concordance"),
  ("European B3 guideline: decide between vacuum-assisted and surgical excision in a multidisciplinary team, by atypia, lesion size, sampling and patient preference. Vacuum-assisted excision reduces the need for surgery.", "38061151"),
  T(["Lesion on core biopsy", "2023 international panel preference"], [["Phyllodes tumor, benign or borderline", "Open excision (94%)"], ["Papilloma without atypia", "Vacuum-assisted (55%) or open excision"], ["Radial scar", "Vacuum-assisted excision (58%)"]], "37330436", "Lesions not covered by the ASBrS table"),
 ]),
 ("Localization of nonpalpable lesions", [
  T(["Technique", "Compared with wire"], [["Radioactive seed (randomized)", "Negative margins similar (80% vs 85%); better patient and clinician satisfaction"], ["Magnetic seed (meta-analysis)", "Fewer re-excisions (OR 0.77); similar complications"], ["RFID tag (meta-analysis)", "Fewer positive margins; same re-excision rate; no randomized data"]], "41220063 42320423 41428254", "Wire-free options are acceptable alternatives"),
  ("Magnetic seed was noninferior to radioguided localization for negative margins (93.1% vs 97.7%), but hematoma was more frequent (17% vs 7%).", "41936682"),
 ]),
 ("Cryoablation", [
  ("FROST (phase II, small early cancers): 5-year ipsilateral recurrence 3.64% at a median follow-up of 6.1 years, with no serious adverse events. More than 85% received endocrine therapy.", "41538117"),
  ("FIRST (phase II, resected after ablation): invasive cancer fully ablated in 97.9%, and in 100% when ≤2.0 cm. The authors do not support it as stand-alone or standard treatment yet.", "42157305"),
  ("Aim for an ice-ball margin of at least 1 cm beyond the tumor. MRI had the best negative predictive value for complete response (93.0%).", "42157305"),
 ]),
])

chap("ai", "乳房放射｜人工智慧 AI", "", [
 ("What the evidence supports", [
  ("MASAI (randomized): AI-supported screening raised cancer detection (ratio 1.29) and cut reading workload by 44.2%, without a significant rise in recalls or false positives.", "39904652"),
  ("AI triage plus decision support (paired trial): exams called low risk by AI were not read by humans. Workload fell 63.6% and detection rose from 6.3 to 7.3 per 1000, but recall rose 14.8% and missed noninferiority.", "41857202"),
  ("Network meta-analysis: AI-assisted reading detected most, AI triage recalled fewest without cancer, and stand-alone AI had the lowest specificity (93.0%).", "43102378"),
  ("Cleared products on digital mammography, stand-alone: AUC 0.89, sensitivity 76.3%, specificity 89.6%.", "42561891"),
 ]),
 ("How to use it", [
  ("EUSOBI: treat AI as an aid. The radiologist may accept or overrule it without explaining this in the report.", "40856739"),
  ("Post-market surveillance is mandatory for any implementation, and long-term outcome data are still lacking.", "40856739"),
 ]),
])

chap("nm", "乳房放射｜核醫 PET", "", [
 ("FDG PET/CT and PET/MRI", [
  ("Locally advanced invasive lobular cancer: PET-CT found all metastases in a 41-patient cohort and 13.2% were upstaged. The primary showed no FDG uptake in 15.8%.", "41772273"),
  ("Early breast cancer: FDG PET/MRI changed management in 30.7%, mostly surgery. Sensitivity for multifocal disease was only 61.7%, so confirm before extending treatment.", "42967455"),
 ]),
 ("Other tracers", [
  ("FES PET/CT in ER+ metastatic disease: sensitivity 87.9% vs 83.4% for FDG PET/CT or CT. Higher FES uptake was linked to longer progression-free survival.", "41186678"),
  ("FAPI PET: high uptake across subtypes, with pooled SUVmax 6.19 higher than FDG. It may help in low-FDG-avid tumors.", "42951722"),
 ]),
])

chap("rt", "乳房放射｜放射治療 Radiotherapy", "", [
 ("After breast-conserving surgery", [
  T(["FAST-Forward, 10 years", "Moderate or marked tissue effects"], [["40 Gy / 15 fractions", "13.1%"], ["27 Gy / 5 fractions", "19.3%"], ["26 Gy / 5 fractions", "14.4%"]], "42134381", "26 Gy in 5 fractions over 1 week is supported as standard for breast or chest wall"),
  ("Low-risk invasive cancer: 5-year local recurrence was 1.0% after partial-breast and 0.8% after whole-breast irradiation. Formal noninferiority was not shown, but the absolute difference was under 0.2%.", "43044095"),
  ("Boost: concurrent was noninferior to sequential in high-risk disease (NRG/RTOG 1005), with no added toxicity and a shorter course.", "42114027"),
  ("Omitting RT, age ≥65, low-risk HR+ on endocrine therapy (PRIME II): 10-year local recurrence was 9.5% vs 0.9% with RT. Overall survival was the same (80.8% vs 80.7%).", "36791159"),
  ("RT alone vs endocrine therapy alone, age ≥70 (EUROPA interim): RT preserved quality of life better at 24 months. Disease control data are pending.", "39675376"),
  ("DCIS: a boost raised grade ≥2 fibrosis (7.0% vs 2.8%) and breast symptoms. Local control results are pending (BONBIS).", "40752655"),
  ("Partial-breast criteria (ESMO, citing ESTRO-ACROP): age ≥50, unifocal, nonlobular, luminal, ≤3 cm, grade 1–2, node negative, no LVI, margins >2 mm, no primary systemic therapy. Low- or intermediate-grade DCIS up to 2.5 cm also fits.", "43085660"),
  ("Fractionation (ESMO): 26 Gy in 5 fractions is standard for the breast and for the chest wall without reconstruction. Use moderate hypofractionation (such as 40 Gy in 15) for nodes and after reconstruction.", "43085660"),
  ("Boost (ESMO): at 20 years it cut ipsilateral recurrence from 16.4% to 12.0% without a survival gain, and severe fibrosis rose from 1.8% to 5.2%. Reserve it mainly for younger patients, high grade or extensive intraductal component.", "43085660"),
 ]),
 ("After mastectomy", [
  ("SUPREMO (pT1–2N1, pT3N0, or high-risk pT2N0): chest-wall irradiation did not improve 10-year overall survival (81.4% vs 81.9%). Chest-wall recurrence was 1.1% vs 2.5%.", "41191939"),
  ("With reconstruction, 16-fraction PMRT was noninferior to conventional fractionation for reconstruction complications (12.3% vs 10.2%). Implant-only reconstruction had more complications than autologous (OR 1.65).", "42863096"),
  ("PMRT including internal mammary nodes: 16 fractions were noninferior for locoregional recurrence, with less grade 3 skin toxicity (1.7% vs 12.2%).", "42896129"),
 ]),
 ("Regional nodes", [
  ("EORTC 22922 at 20 years: internal mammary and medial supraclavicular irradiation lowered breast cancer mortality (18.6% vs 22.4%) but not overall survival, because other deaths increased.", "42141924"),
  ("Late effects in the same trial: lung fibrosis 6.3% vs 3.2% and cardiac disease 15.2% vs 11.7%.", "42141924"),
  ("DEGRO 2026 separates indications for upfront surgery from those after neoadjuvant therapy, including de-escalation when nodes become negative.", "42289007"),
  ("ESMO 2026: do not routinely irradiate regional nodes when cT1–3 cN1 disease becomes ypN0 after neoadjuvant chemotherapy.", "43085660"),
 ]),
])
