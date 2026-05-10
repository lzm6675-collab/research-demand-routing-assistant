import React, { useMemo, useState } from "react";

// 科研检测需求快速分配助手
// 维护方式：
// 1. 新增负责人：在 expertDatabase 中增加一个对象即可。
// 2. 新增关键词：追加到 keywords 数组。
// 3. 核心项目关键词会额外加权，可在 coreKeywords 中维护。

const coreKeywords = [
  "SEM",
  "TEM",
  "HRTEM",
  "ICP",
  "ICP-MS",
  "ICP-OES",
  "XRD",
  "XPS",
  "NTA",
  "MRI",
  "GPC",
  "HPLC",
  "GCMS",
  "FIB",
  "EBSD",
  "AFM",
  "BET",
  "DLS",
  "FTIR",
  "NMR",
  "CLSM",
  "BioTEM",
  "Micro-CT",
  "SIMS",
  "NanoSIMS",
];

const categoryScripts = {
  微观形貌:
    "老师这个需求主要涉及微观形貌表征，建议先对接张路老师确认样品状态、制样方式和测试倍率要求。",
  结构与元素:
    "老师这个需求主要涉及结构、物相或元素分析，建议先对接张静老师确认样品类型、目标元素、测试方法和是否需要消解。",
  理化性能:
    "老师这个需求主要涉及材料理化性能测试，建议先对接付瑞鹏老师确认样品形态、测试条件和目标参数。",
  成分分析:
    "老师这个需求主要涉及有机成分、粒径、谱图或色谱分析，建议先对接杨蕊老师确认样品溶解性、目标组分和图谱解析需求。",
  模拟计算:
    "老师这个需求主要涉及理论模拟、单晶解析或科研图文支持，建议先对接周鹏飞老师确认计算体系、目标参数和文献依据。",
  生物:
    "老师这个需求涉及生物评价或动物/细胞实验，建议先对接张婉霞老师确认样品类型、实验模型、检测指标和周期。",
  环境领域:
    "老师这个需求主要涉及环境、土壤、水质或污染物检测，建议先对接李春兰老师确认样品来源、检测指标和方法标准。",
  金属:
    "老师这个需求主要涉及金属材料加工、组织结构或力学失效分析，建议先对接白文芳老师确认材料牌号、加工状态和测试目的。",
  高能物理:
    "老师这个需求主要涉及高能物理、同步辐射或表面深度分析，建议先对接陆颖老师确认样品体系、测试线站或目标信号。",
};

const questionBank = {
  微观形貌: ["样品是粉末、薄膜、块体、液体还是生物样？", "是否需要喷金、冷冻、临界点干燥等特殊制样？", "希望观察的尺度、倍率或颗粒尺寸范围是多少？"],
  结构与元素: ["样品类型和预计元素范围是什么？", "是否需要定量，目标元素检出限要求是多少？", "XRD 是否需要物相检索、结晶度或精修分析？"],
  理化性能: ["样品形态和尺寸是否满足仪器要求？", "目标测试参数是什么，是否有温度、气氛或频率条件？", "是否需要数据分析或只需要原始结果？"],
  成分分析: ["样品能否溶解，溶剂体系是什么？", "是定性、定量、分子量还是图谱解析？", "是否已有标准品、目标组分或参考谱图？"],
  模拟计算: ["研究体系和目标性质是什么？", "是否已有结构文件、文献模型或实验数据？", "需要计算、作图、论文润色还是单晶解析？"],
  生物: ["样品是否无菌，能否用于细胞或动物实验？", "计划使用什么细胞、动物模型或检测指标？", "是否有实验周期、分组和重复数要求？"],
  环境领域: ["样品来源、基质和采样方式是什么？", "需要检测哪些污染物或环境指标？", "是否需要按国标、行标或客户指定方法执行？"],
  金属: ["材料牌号、热处理或加工状态是什么？", "测试力学、组织、断口还是残余应力？", "样品尺寸和数量是否满足制样要求？"],
  高能物理: ["目标信号、元素或界面深度范围是什么？", "是否已有同步辐射线站或测试方法要求？", "样品是否对真空、束流或制样条件敏感？"],
};

const expertDatabase = [
  {
    category: "微观形貌",
    owner: "张路",
    keywords: ["SEM", "扫描电镜", "场发射扫描", "电镜", "HRTEM", "高分辨透射", "TEM", "透射电镜", "EPMA", "电子探针", "低电压TEM", "AFM", "原子力显微镜", "冷冻透射", "冷冻扫描", "Cryo-TEM", "Cryo-SEM", "环境扫描", "环境SEM", "临界点干燥", "冷冻干燥", "形貌", "微观形貌", "颗粒形貌", "粒径统计", "纳米颗粒", "微球", "纤维", "膜材料", "粉末形貌"],
    projects: ["SEM", "HRTEM", "EPMA", "低电压TEM", "AFM", "冷冻透射", "冷冻扫描", "环境扫描", "临界点干燥制样", "冷冻干燥制样"],
  },
  {
    category: "结构与元素",
    owner: "张静",
    keywords: ["ICP", "ICP-MS", "ICP-OES", "XRF", "有机元素分析", "CS", "ONH", "离子色谱", "XRD", "XRD数据分析", "TG", "DSC", "拉曼", "Raman", "全岩分析", "摇摆曲线", "XRD织构", "IRMS", "GDMS", "XRR", "DEMS", "电子舌", "电子鼻", "COF", "MOF", "结构精修", "小角散射", "SAXS", "元素", "成分", "晶型", "物相", "结晶度", "热重", "差示扫描量热", "热分析", "重金属", "铅", "砷", "汞", "离子", "无机元素"],
    projects: ["ICP", "XRF", "有机元素分析", "CS/ONH", "离子色谱", "XRD", "XRD数据分析", "TG", "DSC", "拉曼", "全岩分析", "摇摆曲线", "XRD织构测试", "IRMS", "GDMS", "XRR", "DEMS", "电子舌/电子鼻", "拉曼图谱解析", "COF/MOF结构精修", "小角散射测试"],
  },
  {
    category: "理化性能",
    owner: "付瑞鹏",
    keywords: ["XPS", "UPS", "BET", "比表面积", "孔径", "压汞", "DMA", "EPR", "VSM", "磁性", "比热容", "导热系数", "电导率", "电阻率", "四探针", "化学吸附", "霍尔效应", "接触角", "流变", "密度", "热释质谱", "热重红外", "TMA", "表面元素价态", "价态分析", "孔结构", "吸附脱附", "力学性能", "模量", "储能模量", "损耗模量", "磁滞回线", "润湿性", "疏水", "亲水", "粘弹性"],
    projects: ["XPS", "UPS", "BET", "压汞测试", "DMA", "EPR", "DEMS", "VSM", "比热容", "导热系数仪", "电导率", "电阻率测试", "化学吸附", "霍尔效应测试", "接触角测试", "流变仪", "密度测试", "热释质谱", "热重红外", "TMA", "XPS数据分析"],
  },
  {
    category: "成分分析",
    owner: "杨蕊",
    keywords: ["DLS", "粒径", "电位", "Zeta", "红外", "FTIR", "红外图谱", "核磁", "NMR", "GPC", "质谱", "HPLC", "GCMS", "紫外", "UV", "荧光", "圆二色谱", "CD", "薄膜气体透过率", "水蒸气透过率", "相似性测试", "综合图谱解析", "未知成分分析", "分子量", "纯度", "官能团", "聚合物", "色谱", "谱图解析", "有机物分析"],
    projects: ["DLS", "红外", "红外图谱解析", "核磁谱解析", "吡啶红外", "原位红外", "核磁", "GPC", "质谱", "HPLC", "GCMS", "紫外", "质谱图谱解析", "圆二色谱", "薄膜气体透过率", "水蒸气透过率", "相似性测试", "综合图谱解析", "未知成分分析"],
  },
  {
    category: "模拟计算",
    owner: "周鹏飞",
    keywords: ["模拟计算", "分子动力学", "DFT", "第一性原理", "单晶衍射", "科研绘图", "论文润色", "表面电压谱", "单晶数据解析", "理论计算", "计算模拟", "分子对接", "能带", "态密度", "吸附能", "结合能"],
    projects: ["模拟计算", "单晶衍射", "科研绘图", "飞秒", "表面电压谱", "单晶数据解析", "论文润色"],
  },
  {
    category: "生物",
    owner: "张婉霞",
    keywords: ["生物测试", "NTA", "外泌体", "光热成像", "MRI", "动物影像", "活体成像", "激光共聚焦", "共聚焦", "CLSM", "免疫电镜", "BioTEM", "生物组织切片", "水凝胶方案", "超薄切片", "病理平台检测", "病理实验切片", "小动物B超", "显微CT", "Micro-CT", "细胞毒性", "细胞活性", "CCK8", "活死染", "动物实验", "生物相容性", "组织学", "HE染色", "Masson", "免疫荧光", "免疫组化", "qPCR", "WB", "ELISA", "细胞摄取", "抗菌", "抑菌", "微生物", "细菌", "真菌", "细胞", "动物", "组织", "器官", "药效", "帕金森", "肿瘤模型"],
    projects: ["生物测试", "NTA", "光热成像", "MRI", "动物影像", "活体成像", "激光共聚焦", "免疫电镜", "BioTEM", "生物组织切片", "水凝胶方案解决方案", "超薄切片制样", "病理平台检测", "病理实验切片", "小动物B超", "显微CT"],
  },
  {
    category: "环境领域",
    owner: "李春兰",
    keywords: ["工业分析", "TOC", "热值", "土壤", "水质", "动物检测", "植物检测", "沥青性能测试", "碳材料吸附性能", "地膜测试", "环境检测", "有机污染物", "重金属污染", "废水", "废气", "固废", "土壤修复", "总有机碳", "燃烧热", "热值分析"],
    projects: ["工业分析", "TOC", "热值", "土壤", "水质", "动物/植物检测", "沥青性能测试", "碳材料吸附性能测试", "地膜测试"],
  },
  {
    category: "金属",
    owner: "白文芳",
    keywords: ["力学性能", "机械加工", "光镜", "OM", "球差", "FIB", "三维形貌轮廓", "工业CT", "摩擦磨损", "纳米压痕", "微米划痕", "EBSD", "金相", "残余应力", "断口分析", "台阶仪", "Gleeble", "质构仪", "金属材料", "合金", "钢铁", "断裂", "硬度", "拉伸", "压缩", "疲劳", "磨损", "腐蚀"],
    projects: ["力学性能", "机械加工", "光镜", "球差", "FIB", "三维形貌轮廓", "工业CT", "摩擦磨损", "纳米压痕", "微米划痕", "EBSD", "金相", "残余应力分析", "台阶仪测试", "Gleeble", "质构仪"],
  },
  {
    category: "高能物理",
    owner: "陆颖",
    keywords: ["同步辐射", "PALS", "D-SIMS", "SIMS", "NanoSIMS", "穆斯堡尔谱仪", "矢量网络测试", "压电常数", "D33", "SFG", "高能物理", "同位素", "表面深度剖析", "正电子湮没", "界面分析", "压电材料"],
    projects: ["同步辐射", "PALS", "D-SIMS", "SIMS", "NanoSIMS", "穆斯堡尔谱仪", "矢量网络测试", "压电常数测试", "SFG"],
  },
];

const examples = [
  "水凝胶想做SEM、TEM、细胞毒性和生物相容性",
  "老师想测ICP-MS里面的铅砷汞元素",
  "高分子材料想做GPC、红外和核磁",
  "金属样品想做EBSD、FIB和残余应力",
  "外泌体样品想做NTA、BioTEM和细胞摄取",
];

const defaultQuestions = [
  "样品类型是什么？",
  "想解决什么问题？",
  "需要形貌、成分、结构、性能还是生物评价？",
  "是否已有文献方法或目标指标？",
];

const multiDirectionScript =
  "老师这个需求涉及多个测试方向，建议由销售先收集样品类型、研究目的、测试项目清单和交付要求，再由主负责人牵头，其余负责人协同确认方案。";

function normalizeText(text) {
  return text
    .toLowerCase()
    .replace(/[‐‑‒–—－]/g, "-")
    .replace(/\s+/g, "");
}

function isAsciiKeyword(keyword) {
  return /^[a-z0-9+./-]+$/i.test(keyword);
}

function hasKeyword(text, keyword) {
  const normalizedKeyword = normalizeText(keyword);
  if (!normalizedKeyword) return false;

  if (!isAsciiKeyword(keyword)) {
    return text.includes(normalizedKeyword);
  }

  // 英文缩写要求左右不是字母数字，避免 OM 误命中 customer 这类片段。
  const escaped = normalizedKeyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const boundaryRegex = new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`, "i");
  return boundaryRegex.test(text);
}

function getRecommendationLevel(score, maxScore) {
  if (score === maxScore && score >= 4) return "高";
  if (score >= 2) return "中";
  return "低";
}

function matchDemand(input) {
  const normalizedInput = normalizeText(input);
  if (!normalizedInput) return [];

  const coreSet = new Set(coreKeywords.map((item) => normalizeText(item)));

  return expertDatabase
    .map((expert) => {
      const matchedKeywords = expert.keywords.filter((keyword) => hasKeyword(normalizedInput, keyword));
      const score = matchedKeywords.reduce((total, keyword) => {
        const isCore = coreSet.has(normalizeText(keyword));
        return total + (isCore ? 2 : 1);
      }, 0);

      const matchedProjects = expert.projects.filter((project) =>
        matchedKeywords.some((keyword) => normalizeText(project).includes(normalizeText(keyword)) || normalizeText(keyword).includes(normalizeText(project)))
      );

      return {
        ...expert,
        score,
        matchedKeywords,
        matchedProjects: matchedProjects.length ? matchedProjects : matchedKeywords.slice(0, 6),
      };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);
}

function App() {
  const [input, setInput] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const results = useMemo(() => matchDemand(input), [input]);
  const topScore = results[0]?.score ?? 0;
  const secondScore = results[1]?.score ?? 0;
  const isMultiDirection = results.length > 1 && topScore - secondScore <= 2;
  const primaryCategory = results[0]?.category;

  const handleSearch = () => setHasSearched(true);
  const handleClear = () => {
    setInput("");
    setHasSearched(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="border-b border-blue-100 bg-white/90">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-8 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
              Internal Sales Routing Tool
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-950 md:text-4xl">科研检测需求快速分配助手</h1>
            <p className="mt-3 text-sm text-slate-600 md:text-base">输入客户需求，快速识别检测方向与对应负责人</p>
          </div>
          <div className="rounded-2xl border border-blue-100 bg-blue-50 px-4 py-3 text-sm text-blue-800">
            本地规则匹配 · 可扩展关键词库 · 适合后续接入大模型 API
          </div>
        </div>
      </div>

      <main className="mx-auto grid max-w-7xl gap-6 px-5 py-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)]">
        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-950">客户原始需求</h2>
              <p className="mt-1 text-sm text-slate-500">直接复制老师或客户发来的原话即可。</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">{input.length} 字</span>
          </div>

          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            className="min-h-56 w-full resize-y rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm leading-7 text-slate-800 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-100"
            placeholder="请粘贴客户原始需求，例如：老师想做水凝胶SEM、TEM、细胞毒性、ICP-MS重金属检测……"
          />

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              onClick={handleSearch}
              className="rounded-2xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-100"
            >
              开始识别
            </button>
            <button
              onClick={handleClear}
              className="rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50"
            >
              清空内容
            </button>
          </div>

          <div className="mt-6">
            <h3 className="mb-3 text-sm font-semibold text-slate-700">示例需求</h3>
            <div className="flex flex-wrap gap-2">
              {examples.map((example) => (
                <button
                  key={example}
                  onClick={() => {
                    setInput(example);
                    setHasSearched(true);
                  }}
                  className="rounded-full border border-blue-100 bg-blue-50 px-3 py-2 text-xs text-blue-700 transition hover:border-blue-300 hover:bg-blue-100"
                >
                  {example}
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="space-y-4">
          {!hasSearched && (
            <div className="flex min-h-80 items-center justify-center rounded-3xl border border-dashed border-blue-200 bg-white p-8 text-center shadow-sm">
              <div>
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-2xl font-semibold text-blue-600">AI</div>
                <h2 className="text-lg font-semibold text-slate-900">等待识别客户需求</h2>
                <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">粘贴需求后点击开始识别，系统会按关键词得分推荐负责人、检测分类、转接话术和追问问题。</p>
              </div>
            </div>
          )}

          {hasSearched && results.length === 0 && (
            <div className="rounded-3xl border border-amber-200 bg-amber-50 p-6 shadow-sm">
              <div className="mb-2 inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800">人工判断</div>
              <h2 className="text-xl font-semibold text-slate-950">暂未识别到明确负责人，建议联系产品总监统一判断。</h2>
              <div className="mt-5 rounded-2xl bg-white p-4">
                <h3 className="mb-3 text-sm font-semibold text-slate-700">建议销售进一步追问</h3>
                <ul className="space-y-2 text-sm text-slate-600">
                  {defaultQuestions.map((question) => (
                    <li key={question} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-500" />
                      <span>{question}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {hasSearched && results.length > 0 && (
            <>
              {isMultiDirection && (
                <div className="rounded-2xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-800">
                  <span className="font-semibold">多负责人提醒：</span>
                  该需求涉及多个产品方向，建议由主负责人牵头，其余负责人协同。
                </div>
              )}

              {results.map((result, index) => {
                const isPrimary = index === 0;
                const level = getRecommendationLevel(result.score, topScore);
                const roleLabel = isPrimary && !isMultiDirection ? "主推荐负责人" : isPrimary ? "主负责人牵头" : "协同负责人";

                return (
                  <article
                    key={result.category}
                    className={`rounded-3xl border bg-white p-5 shadow-sm transition ${
                      isPrimary ? "border-blue-400 ring-4 ring-blue-50" : "border-slate-200"
                    }`}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="mb-3 flex flex-wrap items-center gap-2">
                          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${level === "高" ? "bg-blue-600 text-white" : level === "中" ? "bg-cyan-100 text-cyan-800" : "bg-slate-100 text-slate-600"}`}>
                            推荐等级：{level}
                          </span>
                          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">{roleLabel}</span>
                          <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">得分 {result.score}</span>
                        </div>
                        <h2 className="text-2xl font-semibold text-slate-950">{result.owner}</h2>
                        <p className="mt-1 text-sm text-slate-500">负责分类：{result.category}</p>
                      </div>
                      <div className="rounded-2xl bg-slate-50 px-4 py-3 text-right">
                        <div className="text-xs text-slate-500">命中关键词</div>
                        <div className="mt-1 text-xl font-semibold text-blue-700">{result.matchedKeywords.length}</div>
                      </div>
                    </div>

                    <div className="mt-5 grid gap-4 xl:grid-cols-2">
                      <InfoBlock title="命中项目">
                        <TagList items={result.matchedProjects} color="slate" />
                      </InfoBlock>
                      <InfoBlock title="命中关键词">
                        <TagList items={result.matchedKeywords} color="blue" />
                      </InfoBlock>
                    </div>

                    <div className="mt-4 grid gap-4">
                      <InfoBlock title="判断理由">
                        <p className="text-sm leading-6 text-slate-600">
                          客户需求中命中了 {result.matchedKeywords.length} 个与「{result.category}」相关的关键词，系统按普通关键词 +1、核心项目 +2 的规则计算，该方向当前得分为 {result.score}。
                        </p>
                      </InfoBlock>
                      <InfoBlock title="建议销售转接话术">
                        <p className="text-sm leading-6 text-slate-700">{isMultiDirection && isPrimary ? multiDirectionScript : categoryScripts[result.category]}</p>
                      </InfoBlock>
                      <InfoBlock title="需要补充询问客户的问题">
                        <ul className="grid gap-2 text-sm text-slate-600 md:grid-cols-3">
                          {(questionBank[result.category] || defaultQuestions).map((question) => (
                            <li key={question} className="rounded-2xl bg-slate-50 px-3 py-2">
                              {question}
                            </li>
                          ))}
                        </ul>
                      </InfoBlock>
                    </div>
                  </article>
                );
              })}
            </>
          )}
        </section>
      </main>

      <footer className="mx-auto max-w-7xl px-5 pb-8">
        <div className="rounded-3xl border border-slate-200 bg-white p-5 text-sm leading-7 text-slate-600 shadow-sm">
          <span className="font-semibold text-slate-900">使用提示：</span>
          本工具适合销售初步分流使用。复杂需求建议先补齐样品类型、研究目的、测试项目清单、目标指标和交付要求，再由主负责人确认最终测试方案。
        </div>
      </footer>
    </div>
  );
}

function InfoBlock({ title, children }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4">
      <h3 className="mb-3 text-sm font-semibold text-slate-800">{title}</h3>
      {children}
    </div>
  );
}

function TagList({ items, color = "blue" }) {
  const theme =
    color === "blue"
      ? "border-blue-100 bg-blue-50 text-blue-700"
      : "border-slate-200 bg-slate-50 text-slate-600";

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <span key={item} className={`rounded-full border px-3 py-1 text-xs font-medium ${theme}`}>
          {item}
        </span>
      ))}
    </div>
  );
}

export default App;
