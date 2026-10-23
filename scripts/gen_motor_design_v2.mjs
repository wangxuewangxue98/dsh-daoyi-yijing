// 生成器：motor-design 384 → 1296 四连卦剧本（路径 A-β，X2 方面轴）
//
// 结构：6 域 × 6 分域 × 6 检查 = 216 基格，× 6 方面 = 1296
// id 形态：域(2) + 分域位(2) + 检查位(2) + 方面位(2) = 8 位 → structureModeOf() 判为 'v2'
//
// 设计要点（三条不可妥协）：
// 1) xi=01「达标性」阈值与 legacy 完全一致 → 基格保真，零语义漂移。
// 2) is_strong 仅 xi=01 保留 → 防止强关联否决权被放大 6 倍。
// 3) 六方面必须有不同判据，否则 domain 粒度输入下卦④恒阳（坍缩）。
//    双轨实现：threshold（工程量纲，checkpoint 粒度）+ norm_threshold（0~1，domain 粒度）。
//    且各域 tighten 序列刻意错位（非单调），使卦④不是简单的 111000 阶梯。
//
// 用法：node scripts/gen_motor_design_v2.mjs [--out <path>] [--stats]

import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import legacy from '../lib/yijing/scripts/motor-design.mjs'

const __dirname = dirname(fileURLToPath(import.meta.url))

// ── 1. 六域 × 六分域归并表 ───────────────────────────────────────────────────
// 用户裁决：EF 效率能耗并入 EM（损耗分域）；RELIAB 并入 CM；EC 电气控制新著。
const DOMAIN_PLAN = [
  {
    code: 'EM', name: '电磁性能', bagua: '乾',
    note: '吸收原 EF 效率能耗（用户裁决：EF 不再独立成域，效率/能耗归入电磁的损耗与能效）',
    subs: [
      { name: '磁路绕组', from: [['EM', '磁路设计'], ['EM', '绕组配置']] },
      { name: '槽形极槽', from: [['EM', '槽形几何'], ['EM', '极槽配合']] },
      { name: '转矩启动', from: [['EM', '转矩特性'], ['EM', '启动性能']] },
      { name: '损耗效率', from: [['EM', '损耗分布'], ['EF', '额定效率'], ['EF', '启动效率']] },
      { name: '能效密度', from: [['EF', '部分负载效率'], ['EF', '能效等级'], ['EF', '能耗指标'], ['EF', '功率密度'], ['EF', '扭矩密度']] },
      { name: '功率因数与兼容', from: [['EF', '功率因数'], ['EM', '电磁兼容']] },
    ],
  },
  {
    code: 'TH', name: '热管理', bagua: '坤',
    subs: [
      { name: '温升分布', from: [['TH', '温升分布']] },
      { name: '冷却效率', from: [['TH', '冷却效率']] },
      { name: '热点热应力', from: [['TH', '热点控制'], ['TH', '热应力']] },
      { name: '绝缘耐热', from: [['TH', '绝缘耐热']] },
      { name: '热阻抗平衡', from: [['TH', '热阻抗'], ['TH', '热平衡']] },
      { name: '热失控防护', from: [['TH', '热失控防护']] },
    ],
  },
  {
    code: 'ME', name: '机械结构', bagua: '震',
    subs: [
      { name: '转子结构', from: [['ME', '转子结构']] },
      { name: '定子铁心', from: [['ME', '定子铁心']] },
      { name: '轴承轴系', from: [['ME', '轴承系统'], ['ME', '轴系强度']] },
      { name: '振动噪声', from: [['ME', '振动模态'], ['ME', '噪声控制']] },
      { name: '密封结构', from: [['ME', '密封结构']] },
      { name: '安装接口', from: [['ME', '安装接口']] },
    ],
  },
  {
    code: 'MT', name: '材料选型', bagua: '巽',
    subs: [
      { name: '永磁材料', from: [['MT', '永磁材料']] },
      { name: '导磁材料', from: [['MT', '导磁材料']] },
      { name: '导电与绝缘材料', from: [['MT', '导电材料'], ['MT', '绝缘材料']] },
      { name: '结构材料', from: [['MT', '结构材料']] },
      { name: '冷却与润滑材料', from: [['MT', '冷却介质'], ['MT', '润滑材料']] },
      { name: '粘接材料', from: [['MT', '粘接材料']] },
    ],
  },
  {
    code: 'EC', name: '电气控制', bagua: '坎',
    note: 'v0.9.7 新著（用户裁决 B）：原 384 无此域，36 项全部新著，工程量纲与 legacy 一致',
    subs: [
      { name: '驱动拓扑', authored: 'EC01' },
      { name: '控制策略', authored: 'EC02' },
      { name: '保护与安全', authored: 'EC03' },
      { name: '电气裕度', authored: 'EC04' },
      { name: '电磁兼容与接地', authored: 'EC05' },
      { name: '传感与诊断', authored: 'EC06' },
    ],
  },
  {
    code: 'CM', name: '成本·制造·可靠', bagua: '离',
    note: 'COST+MANU+RELIAB 三域归并；COST/MANU 原整域 NA 下沉到检查点粒度，避免 RELIAB 活跃项被株连',
    subs: [
      { name: '成本结构', from: [['COST', '材料成本'], ['COST', '制造成本'], ['COST', '维护成本'], ['COST', '全生命周期成本']] },
      { name: '价值与供应链', from: [['COST', '性价比指数'], ['COST', '规模化潜力'], ['COST', '供应链风险'], ['COST', '替代方案成本']] },
      { name: '制造工艺', from: [['MANU', '冲片工艺'], ['MANU', '绕组工艺'], ['MANU', '装配工艺'], ['MANU', '焊接工艺']] },
      { name: '质量与容差', from: [['MANU', '测试验证'], ['MANU', '质量控制'], ['MANU', '生产节拍'], ['MANU', '工艺容差']] },
      { name: '寿命耐久', from: [['RELIAB', '绝缘寿命'], ['RELIAB', '磁体寿命'], ['RELIAB', '轴承寿命'], ['RELIAB', '疲劳强度']] },
      { name: '可靠安全', from: [['RELIAB', '腐蚀防护'], ['RELIAB', '环境适应'], ['RELIAB', '故障模式'], ['RELIAB', '安全裕度']] },
    ],
  },
]

// ── 2. EC 电气控制新著 36 项 ─────────────────────────────────────────────────
// 阈值用工程量纲，与 legacy 同风格：boolean[1,1] / min[下限,null] / max[null,上限] / range[lo,hi]
const EC_AUTHORED = {
  EC01: [
    { name: '逆变器拓扑适配', threshold: [1, 1], threshold_type: 'boolean', is_strong: true, weight: 0.15, desc: '逆变器拓扑（两电平/三电平）与电机相数、母线电压匹配' },
    { name: '功率器件电压裕度', threshold: [1.5, null], threshold_type: 'min', is_strong: true, weight: 0.2, desc: '器件耐压 / 母线电压，≥1.5 为安全' },
    { name: '功率器件电流裕度', threshold: [1.8, null], threshold_type: 'min', is_strong: true, weight: 0.2, desc: '器件额定电流 / 电机峰值电流' },
    { name: '母线电容容量裕度', threshold: [1.2, null], threshold_type: 'min', is_strong: false, weight: 0.15, desc: '母线电容容量相对纹波需求的裕度倍数' },
    { name: 'PWM 调制策略适配', threshold: [1, 1], threshold_type: 'boolean', is_strong: false, weight: 0.15, desc: 'SVPWM/DPWM 等调制方式与工况匹配' },
    { name: '死区时间合理性', threshold: [0.5, 3.0], threshold_type: 'range', is_strong: false, weight: 0.15, desc: '死区时间 μs，过短直通、过长畸变' },
  ],
  EC02: [
    { name: '矢量控制实现完整度', threshold: [1, 1], threshold_type: 'boolean', is_strong: true, weight: 0.2, desc: 'FOC/矢量控制链路完整（坐标变换+电流环+解耦）' },
    { name: '弱磁扩速倍数', threshold: [1.5, null], threshold_type: 'min', is_strong: false, weight: 0.2, desc: '最高转速 / 基速，反映弱磁控制能力' },
    { name: '转矩响应带宽', threshold: [50, null], threshold_type: 'min', is_strong: false, weight: 0.15, desc: '转矩环闭环带宽 Hz' },
    { name: '速度环相位裕度', threshold: [6, 20], threshold_type: 'range', is_strong: false, weight: 0.15, desc: '速度环相位裕度 dB，过小小振荡、过大响应迟钝' },
    { name: '无位置传感器低速性能', threshold: [0.05, null], threshold_type: 'min', is_strong: false, weight: 0.1, desc: '无传感可靠运行的最低转速 / 额定转速' },
    { name: '参数自整定能力', threshold: [1, 1], threshold_type: 'boolean', is_strong: false, weight: 0.1, desc: '支持电阻/电感/磁链在线或离线自整定' },
  ],
  EC03: [
    { name: '过流保护响应', threshold: [null, 10], threshold_type: 'max', is_strong: true, weight: 0.2, desc: '过流保护动作时间 μs' },
    { name: '过压欠压保护', threshold: [1, 1], threshold_type: 'boolean', is_strong: true, weight: 0.15, desc: '母线过压/欠压保护齐备' },
    { name: '过温保护阈值合理性', threshold: [120, 180], threshold_type: 'range', is_strong: true, weight: 0.2, desc: '过温保护动作阈值 ℃，须低于绝缘等级极限' },
    { name: '短路保护能力', threshold: [1, 1], threshold_type: 'boolean', is_strong: true, weight: 0.15, desc: '相间/对地短路保护可靠动作' },
    { name: '堵转保护', threshold: [1, 1], threshold_type: 'boolean', is_strong: false, weight: 0.15, desc: '堵转工况下的限流与停机保护' },
    { name: '绝缘监测覆盖', threshold: [1, 1], threshold_type: 'boolean', is_strong: false, weight: 0.15, desc: '绕组对地/相间绝缘状态可监测' },
  ],
  EC04: [
    { name: '母线电压纹波', threshold: [null, 0.05], threshold_type: 'max', is_strong: false, weight: 0.2, desc: '母线电压纹波标幺值' },
    { name: '器件结温裕度', threshold: [null, 0.8], threshold_type: 'max', is_strong: true, weight: 0.2, desc: 'Tj / Tjmax，≤0.8 留足热循环余量' },
    { name: '绝缘配合裕度', threshold: [1.5, null], threshold_type: 'min', is_strong: true, weight: 0.2, desc: '绝缘系统耐受电压 / 实际峰值电压' },
    { name: '爬电距离裕度', threshold: [1.2, null], threshold_type: 'min', is_strong: false, weight: 0.15, desc: '实际爬电距离 / 标准要求最小值' },
    { name: '浪涌耐受裕度', threshold: [1.3, null], threshold_type: 'min', is_strong: false, weight: 0.15, desc: '浪涌耐受电压 / 额定工作电压' },
    { name: '接地阻抗', threshold: [null, 0.1], threshold_type: 'max', is_strong: false, weight: 0.1, desc: '保护接地阻抗 Ω' },
  ],
  EC05: [
    { name: '传导发射余量', threshold: [6, null], threshold_type: 'min', is_strong: false, weight: 0.2, desc: '传导发射相对标准限值的余量 dB' },
    { name: '辐射发射余量', threshold: [6, null], threshold_type: 'min', is_strong: false, weight: 0.15, desc: '辐射发射相对标准限值的余量 dB' },
    { name: '抗扰度等级', threshold: [3, null], threshold_type: 'min', is_strong: false, weight: 0.2, desc: 'IEC 抗扰度测试通过等级' },
    { name: '接地方案合理性', threshold: [1, 1], threshold_type: 'boolean', is_strong: false, weight: 0.15, desc: '单点/多点接地与屏蔽层处理正确' },
    { name: '屏蔽措施完备', threshold: [1, 1], threshold_type: 'boolean', is_strong: false, weight: 0.15, desc: '电缆屏蔽、机壳屏蔽措施到位' },
    { name: '轴电流抑制', threshold: [null, 0.3], threshold_type: 'max', is_strong: false, weight: 0.15, desc: '轴电流 A，过大导致轴承电蚀' },
  ],
  EC06: [
    { name: '电流采样精度', threshold: [null, 0.02], threshold_type: 'max', is_strong: true, weight: 0.2, desc: '电流采样相对误差标幺' },
    { name: '位置传感精度', threshold: [null, 0.5], threshold_type: 'max', is_strong: false, weight: 0.2, desc: '位置/角度检测误差 电角度 °' },
    { name: '温度监测点数', threshold: [3, null], threshold_type: 'min', is_strong: false, weight: 0.15, desc: '关键部位温度监测点数量' },
    { name: '故障诊断覆盖率', threshold: [0.9, null], threshold_type: 'min', is_strong: false, weight: 0.2, desc: '可诊断故障模式 / 已识别故障模式' },
    { name: '通信接口适配', threshold: [1, 1], threshold_type: 'boolean', is_strong: false, weight: 0.1, desc: 'CAN/RS485/以太网等接口与上位机匹配' },
    { name: '状态上报时延', threshold: [null, 100], threshold_type: 'max', is_strong: false, weight: 0.15, desc: '关键状态上报时延 ms' },
  ],
}

// ── 3. X2 六方面 + 双轨阈值矩阵 ──────────────────────────────────────────────
// tighten = 窗口收窄比例。0 = 与 legacy 一致（保真），越大越严。
const ASPECTS = [
  { xi: 1, key: '达标性', meaning: '是否落在设计窗口（基准，阈值与 legacy 完全一致）' },
  { xi: 2, key: '裕度', meaning: '窗口收窄后是否仍达标，衡量设计余量' },
  { xi: 3, key: '趋势', meaning: '是否稳定处于窗口有利侧（方向性代理，非真实时序趋势）' },
  { xi: 4, key: '确定性', meaning: '证据是否充分、是否骑墙于边界' },
  { xi: 5, key: '安全边际', meaning: '距失效边界是否留有足够距离' },
  { xi: 6, key: '代价', meaning: '是否以可接受代价达成（最严苛一级拷问）' },
]

// 按域定制 tighten 序列。刻意错位（非单调）→ 卦④不是 111000 阶梯，六爻组合被真正利用。
// 每行的非单调点都有工程语义，不是随机扰动：
// ⚠ 关键：非单调点必须「强」且「位置错开」，否则聚合（阳率≥0.5）后卦④仍退化为 111000 阶梯。
// 实测教训：最初仅 2 域在 k5→k6 放宽，混合输入下卦④仍是 111111（单调）。
// 修正：让 5 个域的「代价(k6)」比「安全边际(k5)」宽松，使 k6 阳数显著回升 → 卦④出现 0→1 反弹。
const TIGHTEN_BY_DOMAIN = {
  //               达标  裕度   趋势  确定性 安全边际 代价
  EM: [0.00, 0.10, 0.22, 0.30, 0.45, 0.60], // 基准参照，单调加严（保留一个单调域作对照）
  TH: [0.00, 0.12, 0.20, 0.32, 0.48, 0.42], // 安全边际最严（热失控不可逆）；代价放宽（热余量可用成本换）
  ME: [0.00, 0.09, 0.25, 0.22, 0.46, 0.38], // 确定性比趋势宽（机械量可实测）；代价放宽（可维护性好）
  MT: [0.00, 0.15, 0.13, 0.30, 0.44, 0.36], // 裕度比趋势严（选型窗口刚性，换代慢）；代价放宽
  EC: [0.00, 0.11, 0.22, 0.30, 0.47, 0.40], // 安全边际紧（器件失效快）；代价放宽
  CM: [0.00, 0.16, 0.14, 0.34, 0.40, 0.32], // 裕度最严（超支直接否决）；安全边际与代价均宽（成本非安全项）
}

// ── 4. 阈值变换（工程量纲，checkpoint 粒度用） ────────────────────────────────
function transformThreshold(t, type, tighten) {
  if (tighten === 0) return t.slice()
  switch (type) {
    case 'min': {
      // 越大越好 → 下限抬高
      const lo = t[0]
      return [lo == null ? null : round(lo * (1 + tighten)), t[1] ?? null]
    }
    case 'max': {
      // 越小越好 → 上限压低
      const hi = t[1]
      return [t[0] ?? null, hi == null ? null : round(hi * (1 - tighten))]
    }
    case 'range': {
      const [lo, hi] = t
      if (lo == null || hi == null) return t.slice()
      const w = hi - lo
      return [round(lo + (w * tighten) / 2), round(hi - (w * tighten) / 2)]
    }
    case 'boolean':
      // 布尔无窗口可收窄 → 六方面同值；分化由 norm_threshold 轨道承担
      return t.slice()
    default:
      return t.slice()
  }
}

function round(x) {
  if (!Number.isFinite(x)) return x
  return Math.round(x * 1e6) / 1e6
}

// norm_threshold：domain 粒度（0~1 归一化）用。与 tighten 同构，保证两轨语义一致。
function normThresholdOf(tighten) {
  return round(Math.min(0.95, 0.5 + tighten * 0.5))
}

// ── 5. 从 legacy 抽取检查点 ──────────────────────────────────────────────────
const legacyIndex = new Map() // `${domain}::${subName}` → checks[]
for (const d of legacy.domains || []) {
  for (const sd of d.subdomains || []) {
    legacyIndex.set(`${d.code}::${sd.name}`, sd.checks || [])
  }
}
const legacyNaDomains = new Set((legacy.na && legacy.na.domains) || [])
const legacyNaChecks = new Set((legacy.na && legacy.na.checkpoints) || [])

// 取源：按 (is_strong desc, weight desc, 原序) 排序后取前 6
function pickChecks(sources, n = 6) {
  const pool = []
  for (const [dom, subName] of sources) {
    const arr = legacyIndex.get(`${dom}::${subName}`) || []
    arr.forEach((c, i) => pool.push({ c, i, dom, subName }))
  }
  pool.sort((a, b) => {
    const sa = a.c.is_strong ? 1 : 0
    const sb = b.c.is_strong ? 1 : 0
    if (sa !== sb) return sb - sa
    const wa = a.c.weight ?? 0
    const wb = b.c.weight ?? 0
    if (wa !== wb) return wb - wa
    return a.i - b.i
  })
  return pool.slice(0, n)
}

// ── 6. 生成 ──────────────────────────────────────────────────────────────────
const outDomains = []
const naCheckpointIds = []
const stats = { base: 0, total: 0, na: 0, strong: 0, authored: 0, dropped: 0 }

for (const dp of DOMAIN_PLAN) {
  const outSubs = []
  dp.subs.forEach((sp, si) => {
    const siNo = si + 1
    let bases = []
    if (sp.authored) {
      bases = (EC_AUTHORED[sp.authored] || []).map((c, i) => ({ ...c, id: `${dp.code}${pad(sp.authored.slice(2))}${pad(i + 1)}`, _na: false, _authored: true }))
      stats.authored += bases.length
    } else {
      const picked = pickChecks(sp.from, 6)
      stats.dropped += picked.__dropped || 0
      bases = picked.map((p, i) => ({
        id: `${dp.code}${pad(siNo)}${pad(i + 1)}`,
        name: p.c.name,
        threshold: p.c.threshold,
        threshold_type: p.c.threshold_type,
        is_strong: !!p.c.is_strong,
        weight: p.c.weight,
        desc: p.c.desc,
        _na: legacyNaDomains.has(p.dom) || legacyNaChecks.has(p.c.id),
        _authored: false,
        _src: p.c.id,
      }))
    }
    stats.base += bases.length

    const checks = []
    bases.forEach((b, ci) => {
      const ciNo = ci + 1
      ASPECTS.forEach((asp) => {
        const tighten = (TIGHTEN_BY_DOMAIN[dp.code] || TIGHTEN_BY_DOMAIN.EM)[asp.xi - 1]
        const threshold = transformThreshold(b.threshold || [], b.threshold_type, tighten)
        const id = `${dp.code}${pad(siNo)}${pad(ciNo)}${pad(asp.xi)}`
        const cp = {
          id,
          name: `${b.name}·${asp.key}`,
          threshold,
          threshold_type: b.threshold_type,
          // 双轨之 A：domain 粒度（0~1 归一化）判据 —— 缺省 0.5 会坍缩，必须按方面分化
          norm_threshold: normThresholdOf(tighten),
          domain: dp.code,
          aspect: asp.key,
          aspect_xi: asp.xi,
          weight: b.weight,
          // is_strong 仅 xi=01 保留，防否决权被放大 6 倍
          is_strong: asp.xi === 1 ? !!b.is_strong : false,
          desc: `${b.desc}`,
        }
        if (asp.xi !== 1) cp.base_check = `${dp.code}${pad(siNo)}${pad(ciNo)}01`
        if (b._src) cp.derived_from = b._src
        if (b._authored) cp.authored = 'v0.9.7'
        cp.na = b._na
        checks.push(cp)
        stats.total++
        if (b._na) {
          naCheckpointIds.push(id)
          stats.na++
        }
        if (cp.is_strong) stats.strong++
      })
    })
    outSubs.push({ name: sp.name, checks })
  })
  outDomains.push({ code: dp.code, name: dp.name, bagua: dp.bagua, subdomains: outSubs })
}

function pad(n) {
  return String(n).padStart(2, '0')
}

const script = {
  script_id: 'motor-design-v2',
  name: 'Y 系列三相异步电机设计推演·1296 四层（v2）',
  description:
    '6 域(EM/TH/ME/MT/EC/CM) × 6 分域 × 6 检查 × 6 方面 = 1296 检查点四连卦剧本。' +
    '四卦为 域卦/分域卦/子域卦/爻位卦(六方面：达标性·裕度·趋势·确定性·安全边际·代价)。' +
    '免费档可见前三维(216)，收费/plus 档解锁第四维(1296)。',
  generated_from: 'motor-design@384 六域归并 + X2 六方面充实（EC 电气控制为 v0.9.7 新著）',
  hex_order: ['EM', 'TH', 'ME', 'MT', 'EC', 'CM'],
  sancai_mapping: {
    tian: ['EM', 'EC'], // 天：驱动与能量
    di: ['ME', 'MT'], // 地：形体与材料
    ren: ['TH', 'CM'], // 人：运行与寿命
  },
  na: { domains: [], checkpoints: naCheckpointIds },
  aspect_plan: {
    axis: 'X2-aspect',
    aspects: ASPECTS,
    tighten_by_domain: TIGHTEN_BY_DOMAIN,
    notes: [
      'xi=01 达标性：阈值与 legacy 384 完全一致（保真，零语义漂移）。',
      'xi=02..06：同一基格的阈值收窄变体，tighten 越大越严。',
      'is_strong 仅 xi=01 保留，避免强关联否决权被放大 6 倍。',
      'norm_threshold = 0.5 + tighten*0.5，供 domain 粒度(0~1 自评)判定，与工程量纲阈值同构。',
      '趋势/代价两方面为机器建议口径：当前以阈值严格度代理，真实时序趋势与成本代价需工程著写后替换。',
    ],
  },
  domains: outDomains,
}

// ── 7. 输出 ──────────────────────────────────────────────────────────────────
const outPath = process.argv.includes('--out')
  ? process.argv[process.argv.indexOf('--out') + 1]
  : resolve(__dirname, '../lib/yijing/scripts/motor-design-v2.mjs')

const banner = `// motor-design-v2.mjs — 1296 四连卦剧本（路径 A-β，X2 方面轴）
//
// ⚠ 本文件由 scripts/gen_motor_design_v2.mjs 生成，请勿手工编辑。
//   修改归并表 / 方面矩阵 / EC 新著内容请改生成器后重新生成。
//
// 结构：6 域 × 6 分域 × 6 检查 × 6 方面 = 1296（id 8 位 → structureModeOf() = 'v2'）
// 来源：motor-design@384 归并；EC 电气控制 36 项为 v0.9.7 新著。
`

writeFileSync(outPath, banner + '\nexport default ' + JSON.stringify(script, null, 2) + '\n', 'utf8')

console.log('written:', outPath)
console.log('基格:', stats.base, '总数:', stats.total, 'NA:', stats.na, '活跃:', stats.total - stats.na)
console.log('is_strong:', stats.strong, '新著:', stats.authored)
if (process.argv.includes('--stats')) {
  for (const d of outDomains) {
    const n = d.subdomains.reduce((a, s) => a + s.checks.length, 0)
    const na = d.subdomains.reduce((a, s) => a + s.checks.filter((c) => c.na).length, 0)
    console.log(`  ${d.code} ${d.name}: ${n} (NA ${na}, 活跃 ${n - na})`)
  }
}
