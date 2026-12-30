// id | label (EN/ZH) | detail (EN/ZH) | level (1–4) | experience
const inventory=[
['Microscopy','显微成像',`
exm|ExM|ExM|Expansion microscopy|扩增显微成像|4|exm
afm|AFM|AFM|Atomic force microscopy|原子力显微镜|4|afm
tirf|TIRF|TIRF|Total internal reflection fluorescence|全内反射荧光显微成像|4|tirf
confocal|Confocal|共聚焦|Confocal laser scanning microscopy|激光扫描共聚焦显微成像|4|confocal
storm|STORM|STORM|Stochastic optical reconstruction microscopy|随机光学重构显微成像|2|storm
srs|SRS|SRS|Stimulated Raman scattering microscopy|受激拉曼散射显微成像|1|srs
live|Live cell|活细胞|Live-cell fluorescence imaging|活细胞荧光成像|3|quant
hydrogel|Hydrogels|水凝胶|Hydrogels for expansion microscopy|扩增显微成像水凝胶|2|expansion`],
['Image analysis','图像分析',`
track|Tracking|颗粒追踪|Cellulose synthase dynamics|纤维素合酶动态追踪|3|quant
time|Time series|时间序列|Time-lapse image analysis|延时图像序列分析|3|quant
stack|Z-stacks|Z 轴图像|Confocal optical sections|共聚焦光学切片分析|2|image
fiji|Fiji|Fiji|Fiji / ImageJ|Fiji / ImageJ 图像处理|3|cv
cellpose|Cellpose|Cellpose|Cell segmentation|细胞分割|1|image
imaris|Imaris|Imaris|3D image visualization|三维图像可视化|1|image
topography|Topography|表面形貌|Nanoscale surface profiling|纳米表面形貌分析|3|afm
force|Mechanics|力学表征|Nanoscale mechanical characterization|纳米尺度力学表征|3|afm`],
['Molecular biology','分子生物学',`
crispr|CRISPR|CRISPR|CRISPR–Cas9 cloning strategies|CRISPR–Cas9 相关克隆设计|3|plant
gibson|Gibson|Gibson|Gibson assembly|Gibson 组装|2|cv
cloning|Cloning|分子克隆|Molecular cloning|分子克隆|3|plant
plasmid|Plasmids|质粒设计|Plasmid design|质粒设计|3|cv
primer|Primers|引物设计|Primer design|引物设计|3|cv
pcr|PCR|PCR|Polymerase chain reaction|聚合酶链式反应|3|cv
miniprep|Miniprep|质粒小提|Plasmid DNA isolation|质粒 DNA 提取|2|molecular
gel|DNA gels|核酸电泳|Agarose gel electrophoresis|琼脂糖凝胶电泳|2|molecular`],
['Cells & plants','细胞与植物',`
triparental|Conjugation|三亲本接合|Triparental mating|三亲本接合|3|plant
agro|Agrobacterium|农杆菌|Agrobacterium transformation|农杆菌转化|3|plant
dip|Floral dip|浸花法|Floral dip in Arabidopsis|拟南芥浸花法|2|plant
electro|Electroporation|电转|Electroporation|电穿孔转化|2|culture
arab|Arabidopsis|拟南芥|Arabidopsis growth and phenotyping|拟南芥培养与表型观察|3|plant
culture|Cell culture|细胞培养|Bacterial cell culture|细菌细胞培养|3|culture
screen|Screening|菌落筛选|Bacterial screening|细菌筛选|3|culture
tag|Labeling|荧光标记|Fluorescent protein tagging|荧光蛋白标记|3|plant`],
['Protein science','蛋白质生化',`
imac|Ni-IMAC|镍亲和|Immobilized metal affinity chromatography|固定化金属离子亲和层析|2|biochem
iex|Ion exchange|离子交换|Cation-exchange chromatography|阳离子交换层析|2|exchange
page|SDS-PAGE|SDS-PAGE|Protein gel electrophoresis|蛋白质凝胶电泳|3|page
wb|WB|WB|Western blotting|蛋白质免疫印迹|2|named
salt|Salting out|盐析|Ammonium sulfate fractionation|硫酸铵分级沉淀|2|salt
dialysis|Dialysis|透析|Protein dialysis|蛋白透析|2|salt
bradford|Bradford|Bradford|Bradford protein assay|Bradford 蛋白定量|2|biochem
lowry|Lowry|Lowry|Lowry protein assay|Lowry 蛋白定量|2|lowry`],
['Quantitative assays','定量分析',`
kinetics|Kinetics|酶动力学|Michaelis–Menten kinetics|米氏动力学分析|2|kinetics
inhib|Inhibition|抑制分析|Enzyme inhibition kinetics|酶抑制动力学|2|kinetics
activity|Activity|酶活测定|Enzyme activity assays|酶活性测定|3|aat
qc|Yield|回收率|Purification yield and specific activity|纯化回收率与比活性|2|aat
uv|UV–Vis|紫外可见|UV–visible spectrophotometry|紫外可见分光光度法|2|kinetics
od|OD₆₀₀|OD₆₀₀|Optical density measurements|光密度测定|2|culture
fit|Curve fitting|曲线拟合|Enzyme kinetics and calibration curves|动力学与标准曲线拟合|2|kinetics
standard|Calibration|标准曲线|Concentration calibration curves|浓度标准曲线|2|lowry`],
['Materials & data','材料与数据',`
pressure|High pressure|高压合成|High-pressure synthesis|高压合成|3|geo
geo|Geopolymers|地聚物|Geopolymer materials|地聚物材料|3|geo
ceramics|Ceramics|多孔陶瓷|Porous ceramics in device design|多孔陶瓷器件设计|2|device
cool|Cooling|相变制冷|Phase-change cooling|相变制冷技术|2|device
design|Device design|装置设计|Portable refrigeration device design|便携式冷藏装置设计|3|device
surface|Wetting|润湿性|Superhydrophobic surfaces|超疏水表面|2|surface
python|Python|Python|Python for scientific computing|科学计算与数据处理|2|cv
excel|Excel|Excel|Spreadsheets and scientific plots|数据表与科研绘图|2|cv`]
];
const basisText={
  "cv": [
    "Technical training and research at Michigan State University.",
    "密歇根州立大学的实验训练与科研工作。"
  ],
  "quant": [
    "Time-lapse imaging and analysis of cellulose synthase in Arabidopsis.",
    "拟南芥纤维素合酶的延时成像与定量分析。"
  ],
  "image": [
    "Microscopy image processing and visualization.",
    "显微图像处理与可视化。"
  ],
  "biochem": [
    "Biochemistry laboratory work at Michigan State University.",
    "密歇根州立大学生物化学实验。"
  ],
  "aat": [
    "Aspartate aminotransferase purification and activity measurements.",
    "天冬氨酸氨基转移酶的分离纯化与活性测定。"
  ],
  "salt": [
    "BMB 471 · Fractionation and dialysis of aspartate aminotransferase.",
    "BMB 471 · 天冬氨酸氨基转移酶的分级与透析。"
  ],
  "exchange": [
    "BMB 471 · CM-Sephadex chromatography of protein fractions.",
    "BMB 471 · 蛋白组分的 CM-Sephadex 层析。"
  ],
  "page": [
    "BMB 471 · Comparing protein bands across purification fractions.",
    "BMB 471 · 比较不同纯化组分中的蛋白条带。"
  ],
  "lowry": [
    "BMB 471 · Protein concentration measurements across purification fractions.",
    "BMB 471 · 不同纯化组分的蛋白浓度测定。"
  ],
  "kinetics": [
    "BMB 471 · Yeast alcohol dehydrogenase kinetics and inhibition.",
    "BMB 471 · 酵母乙醇脱氢酶的动力学与抑制分析。"
  ],
  "molecular": [
    "Molecular biology laboratory work with plasmid DNA.",
    "质粒 DNA 相关的分子生物学实验。"
  ],
  "plant": [
    "Ding Lab at MSU · Cellulose synthase and fluorescently labeled plant lines.",
    "密歇根州立大学丁世友课题组 · 纤维素合酶与荧光标记植物株系。"
  ],
  "culture": [
    "Bacterial culture and screening in plant molecular biology.",
    "植物分子生物学研究中的细菌培养与筛选。"
  ],
  "named": [
    "Protein detection by immunoblotting.",
    "通过免疫印迹检测蛋白质。"
  ],
  "afm": [
    "Nanoscale surface profiling and mechanical measurements on plant material.",
    "植物材料的纳米表面形貌与力学测量。"
  ],
  "tirf": [
    "Imaging the movement of cellulose synthase at the plasma membrane.",
    "观察质膜上纤维素合酶的运动。"
  ],
  "confocal": [
    "Fluorescence imaging of cellulose synthase in Arabidopsis.",
    "拟南芥纤维素合酶的荧光定位与成像。"
  ],
  "exm": [
    "Expansion microscopy of centriole architecture.",
    "中心粒结构的扩增显微成像。"
  ],
  "expansion": [
    "Polymer gels in expansion microscopy.",
    "扩增显微成像中的聚合物凝胶。"
  ],
  "storm": [
    "Hands-on experience with STORM imaging.",
    "有 STORM 成像实操经历。"
  ],
  "srs": [
    "Instrument training in stimulated Raman scattering microscopy.",
    "受过受激拉曼散射显微镜仪器培训。"
  ],
  "surface": [
    "A personal project on superhydrophobic surfaces.",
    "超疏水表面制作项目。"
  ],
  "geo": [
    "High-pressure synthesis and process development for high-strength geopolymers.",
    "高强度地聚物的高压合成与制备工艺改进。"
  ],
  "device": [
    "Portable refrigeration using porous ceramics. Chinese utility model ZL 2020 2 1012787.0.",
    "多孔陶瓷便携式冷藏装置。中国实用新型专利 ZL 2020 2 1012787.0。"
  ]
};
