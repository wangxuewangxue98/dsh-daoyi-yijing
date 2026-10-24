// 生成器：电机评审剧本按电机类型细分（路径：参考 PMSM / 异步电动机两附件）
//
// 结构（与 v2 一致，保证引擎 quad-hexagram 零改动兼容）：
//   6 域(EM/TH/ME/MT/EC/CM) × 6 分域 × 6 检查 × 6 方面 = 1296
//   id 形态：域(2) + 分域(2) + 检查(2) + 方面(2) = 8 位 → structureModeOf()='v2'
//
// 本次目标（用户："对电机方案评审剧本进行细分 → 异步 / 永磁 两套"）：
//   - motor-design-async：真·异步电动机。去永磁/退磁/磁钢内容；补转子导条、转子参数、转差率。
//   - motor-design-pmsm ：永磁同步电动机。永磁体(Br/Hc/温度系数)、磁钢工作点、不可逆退磁裕度。
//   - 仅 EM06 / MT01 / CM05 三处分域按类型替换，其余 33 分域与 v2 共用（含 EC 新著 36 项）。
//
// 注：轴4 仍沿用 v2 的"六方面"（达标性/裕度/趋势/确定性/安全边际/代价）。
//     参考附件的"参数专属 6 工程检查因数(L4-min)"作为后续优化项（用户："后续可继续细分补充"），
//     本版先把最关键的"电机类型口径错配"修掉。
//
// 用法：node scripts/gen_motor_design_types.mjs            （生成 async + pmsm）
//       node scripts/gen_motor_design_types.mjs --type async
//       node scripts/gen_motor_design_types.mjs --stats

import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import legacy from '../lib/yijing/scripts/motor-design.mjs'

const __dirname = dirname(fileURLToPath(import.meta.url))

// ── 1. 六域 × 六分域归并表（与 v2 共用；EM06/MT01/CM05 由覆盖层替换） ────────
const DOMAIN_PLAN = [
  {
    code: 'EM', name: '电磁性能', bagua: '乾',
    note: '吸收原 EF 效率能耗（效率/能耗归入电磁的损耗与能效）',
    subs: [
      { name: '磁路绕组', from: [['EM', '磁路设计'], ['EM', '绕组配置']] },
      { name: '槽形极槽', from: [['EM', '槽形几何'], ['EM', '极槽配合']] },
      { name: '转矩启动', from: [['EM', '转矩特性'], ['EM', '启动性能']] },
      { name: '损耗效率', from: [['EM', '损耗分布'], ['EF', '额定效率'], ['EF', '启动效率']] },
      { name: '能效密度', from: [['EF', '部分负载效率'], ['EF', '能效等级'], ['EF', '能耗指标'], ['EF', '功率密度'], ['EF', '扭矩密度']] },
      // EM06 = 类型覆盖层（异步：转子参数与功率因数；永磁：磁钢工作点与功率因数）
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
      // MT01 = 类型覆盖层（异步：转子导条；永磁：永磁体）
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
    note: 'v0.9.7 新著 36 项，异步/永磁通用',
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
    note: 'COST+MANU+RELIAB 三域归并；COST/MANU 原整域 NA 下沉到检查点粒度',
    subs: [
      { name: '成本结构', from: [['COST', '材料成本'], ['COST', '制造成本'], ['COST', '维护成本'], ['COST', '全生命周期成本']] },
      { name: '价值与供应链', from: [['COST', '性价比指数'], ['COST', '规模化潜力'], ['COST', '供应链风险'], ['COST', '替代方案成本']] },
      { name: '制造工艺', from: [['MANU', '冲片工艺'], ['MANU', '绕组工艺'], ['MANU', '装配工艺'], ['MANU', '焊接工艺']] },
      { name: '质量与容差', from: [['MANU', '测试验证'], ['MANU', '质量控制'], ['MANU', '生产节拍'], ['MANU', '工艺容差']] },
      // CM05 = 类型覆盖层（异步：去磁体寿命；永磁：含磁体寿命）
      { name: '寿命耐久', from: [['RELIAB', '绝缘寿命'], ['RELIAB', '磁体寿命'], ['RELIAB', '轴承寿命'], ['RELIAB', '疲劳强度']] },
      { name: '可靠安全', from: [['RELIAB', '腐蚀防护'], ['RELIAB', '环境适应'], ['RELIAB', '故障模式'], ['RELIAB', '安全裕度']] },
    ],
  },
]

// ── 2. EC 电气控制新著 36 项（与 v2 同，异步/永磁通用） ──────────────────────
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

// ── 3. X2 六方面 + 双轨阈值矩阵（与 v2 同，保坍缩治理机制） ───────────────────
const ASPECTS = [
  { xi: 1, key: '达标性', meaning: '是否落在设计窗口（基准，阈值与 legacy 完全一致）' },
  { xi: 2, key: '裕度', meaning: '窗口收窄后是否仍达标，衡量设计余量' },
  { xi: 3, key: '趋势', meaning: '是否稳定处于窗口有利侧（方向性代理，非真实时序趋势）' },
  { xi: 4, key: '确定性', meaning: '证据是否充分、是否骑墙于边界' },
  { xi: 5, key: '安全边际', meaning: '距失效边界是否留有足够距离' },
  { xi: 6, key: '代价', meaning: '是否以可接受代价达成（最严苛一级拷问）' },
]

const TIGHTEN_BY_DOMAIN = {
  EM: [0.00, 0.10, 0.22, 0.30, 0.45, 0.60],
  TH: [0.00, 0.12, 0.20, 0.32, 0.48, 0.42],
  ME: [0.00, 0.09, 0.25, 0.22, 0.46, 0.38],
  MT: [0.00, 0.15, 0.13, 0.30, 0.44, 0.36],
  EC: [0.00, 0.11, 0.22, 0.30, 0.47, 0.40],
  CM: [0.00, 0.16, 0.14, 0.34, 0.40, 0.32],
}

function transformThreshold(t, type, tighten) {
  if (tighten === 0) return t.slice()
  switch (type) {
    case 'min': {
      const lo = t[0]
      return [lo == null ? null : round(lo * (1 + tighten)), t[1] ?? null]
    }
    case 'max': {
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
      return t.slice()
    default:
      return t.slice()
  }
}

function round(x) {
  if (!Number.isFinite(x)) return x
  return Math.round(x * 1e6) / 1e6
}

function normThresholdOf(tighten) {
  return round(Math.min(0.95, 0.5 + tighten * 0.5))
}

// ── 4. 类型覆盖层：EM06 / MT01 / CM05 三处分域按电机类型替换 ─────────────────
// 阈值均为工程参考默认（authored），可按具体机型调参；非相关性猜测。
const TYPE_OVERRIDES = {
  // ── 异步电动机（鼠笼/绕线，无永磁体、无退磁） ──
  async: {
    EM: {
      6: {
        name: '转子参数与功率因数',
        note: '异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比',
        checks: [
          { name: '额定转差率', threshold: [null, 0.03], threshold_type: 'max', is_strong: true, weight: 0.2, desc: '额定转差率 ≤ 3%（设计目标，效率敏感）' },
          { name: '转子电阻折算值', threshold: [0.005, 0.5], threshold_type: 'range', is_strong: false, weight: 0.15, desc: '转子电阻折算到定子 Ω，与导条材料/截面积一致' },
          { name: '转子导条电流密度', threshold: [null, 6.5], threshold_type: 'max', is_strong: false, weight: 0.15, desc: '转子导条电流密度 A/mm²，过高温升超标' },
          { name: '转子温升', threshold: [null, 80], threshold_type: 'max', is_strong: true, weight: 0.2, desc: '转子导条温升 K（B 级绝缘限值内）' },
          { name: '功率因数 cosφ', threshold: [0.80, null], threshold_type: 'min', is_strong: true, weight: 0.15, desc: '额定功率因数 ≥ 0.80（异步天然偏低，需设计补偿）' },
          { name: '励磁电流占比', threshold: [null, 0.40], threshold_type: 'max', is_strong: false, weight: 0.15, desc: '空载励磁电流 / 额定电流 ≤ 40%，占比过高拉低功率因数' },
        ],
      },
    },
    MT: {
      1: {
        name: '转子导条',
        note: '异步专属：铜/铝导条材料与端环',
        checks: [
          { name: '导条材料匹配', threshold: [1, 1], threshold_type: 'boolean', is_strong: true, weight: 0.2, desc: '导条材料（铜/铝/铜合金）与设计选型一致' },
          { name: '电阻率', threshold: [1.5e-8, 3.0e-8], threshold_type: 'range', is_strong: true, weight: 0.2, desc: '20℃ 电阻率 Ω·m，铝≈2.8e-8 / 铜≈1.7e-8' },
          { name: '导条截面积', threshold: [10, null], threshold_type: 'min', is_strong: false, weight: 0.15, desc: '单根导条截面积 mm²，决定转子电阻' },
          { name: '导条数量', threshold: [1, null], threshold_type: 'min', is_strong: false, weight: 0.1, desc: '转子导条根数（或铸铝槽数）' },
          { name: '端环材料匹配', threshold: [1, 1], threshold_type: 'boolean', is_strong: false, weight: 0.15, desc: '端环材料与导条匹配（同材质或可靠焊接）' },
          { name: '端环截面积', threshold: [20, null], threshold_type: 'min', is_strong: false, weight: 0.2, desc: '端环截面积 mm²，影响端部电阻与温升' },
        ],
      },
    },
    CM: {
      5: {
        name: '寿命耐久',
        note: '异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀',
        checks: [
          { name: '绝缘寿命', threshold: [10, null], threshold_type: 'min', is_strong: true, weight: 0.2, desc: '绝缘系统预期寿命 年（基于热老化模型）' },
          { name: '轴承寿命', threshold: [20000, null], threshold_type: 'min', is_strong: true, weight: 0.2, desc: '轴承额定寿命 小时（L10）' },
          { name: '疲劳强度', threshold: [1.5, null], threshold_type: 'min', is_strong: false, weight: 0.15, desc: '转轴/端环疲劳安全系数' },
          { name: '热循环寿命', threshold: [5000, null], threshold_type: 'min', is_strong: false, weight: 0.15, desc: '可承受热循环次数（启停/负载谱）' },
          { name: '绝缘老化裕度', threshold: [1.2, null], threshold_type: 'min', is_strong: false, weight: 0.15, desc: '绝缘老化余量倍数' },
          { name: '电蚀寿命', threshold: [1, 1], threshold_type: 'boolean', is_strong: false, weight: 0.15, desc: '轴电流抑制措施到位（防轴承电蚀）' },
        ],
      },
    },
  },
  // ── 永磁同步电动机（有永磁体、有退磁风险） ──
  pmsm: {
    EM: {
      6: {
        name: '磁钢工作点与功率因数',
        note: '永磁专属：磁钢工作点（负载线/去磁）/不可逆退磁裕度 + 功率因数',
        checks: [
          { name: '空载工作点', threshold: [0.70, 0.95], threshold_type: 'range', is_strong: true, weight: 0.15, desc: '空载负载线与 Br 交点 / Br（磁钢利用率）' },
          { name: '负载工作点', threshold: [0.50, 0.88], threshold_type: 'range', is_strong: true, weight: 0.15, desc: '额定负载工作点 / Br（防过载去磁）' },
          { name: '最大去磁工作点', threshold: [0.20, null], threshold_type: 'min', is_strong: true, weight: 0.2, desc: '最恶劣工况工作点高于膝点 ≥0.20（安全）' },
          { name: '不可逆退磁裕度', threshold: [0.10, null], threshold_type: 'min', is_strong: true, weight: 0.2, desc: '距不可逆退磁边界的裕度（温度+电枢反应）' },
          { name: '功率因数 cosφ', threshold: [0.90, null], threshold_type: 'min', is_strong: false, weight: 0.15, desc: '额定功率因数 ≥ 0.90（永磁机天然较高）' },
          { name: '无功占比', threshold: [null, 0.30], threshold_type: 'max', is_strong: false, weight: 0.15, desc: '无功 / 视在功率 ≤ 0.30' },
        ],
      },
    },
    MT: {
      1: {
        name: '永磁体',
        note: '永磁专属：牌号/Br/Hc/温度系数',
        checks: [
          { name: '牌号匹配', threshold: [1, 1], threshold_type: 'boolean', is_strong: true, weight: 0.2, desc: '永磁体牌号（如 N35SH/N42UH）与设计一致' },
          { name: '剩磁 Br', threshold: [1.05, 1.45], threshold_type: 'range', is_strong: true, weight: 0.2, desc: '室温剩磁 T（钕铁硼典型 1.1~1.4）' },
          { name: '矫顽力 Hc', threshold: [800, null], threshold_type: 'min', is_strong: true, weight: 0.2, desc: '内禀矫顽力 kA/m，决定抗退磁能力' },
          { name: '最大磁能积', threshold: [200, null], threshold_type: 'min', is_strong: false, weight: 0.15, desc: '(BH)max kJ/m³' },
          { name: '耐温等级', threshold: [150, null], threshold_type: 'min', is_strong: true, weight: 0.15, desc: '磁体工作温度上限 ℃（SH/UH 牌号）' },
          { name: '温度系数 αBr', threshold: [null, 0.0012], threshold_type: 'max', is_strong: false, weight: 0.1, desc: '剩磁温度系数 /℃（绝对值越小越稳）' },
        ],
      },
    },
    CM: {
      5: {
        name: '寿命耐久',
        note: '永磁：含磁体寿命（热/电枢反应退磁老化）',
        checks: [
          { name: '绝缘寿命', threshold: [10, null], threshold_type: 'min', is_strong: true, weight: 0.18, desc: '绝缘系统预期寿命 年' },
          { name: '磁体寿命', threshold: [10, null], threshold_type: 'min', is_strong: true, weight: 0.2, desc: '永磁体预期可用寿命 年（退磁老化模型）' },
          { name: '轴承寿命', threshold: [20000, null], threshold_type: 'min', is_strong: true, weight: 0.18, desc: '轴承额定寿命 小时（L10）' },
          { name: '疲劳强度', threshold: [1.5, null], threshold_type: 'min', is_strong: false, weight: 0.14, desc: '护套/磁钢固定疲劳安全系数' },
          { name: '热循环寿命', threshold: [5000, null], threshold_type: 'min', is_strong: false, weight: 0.15, desc: '可承受热循环次数' },
          { name: '不可逆退磁老化', threshold: [1, 1], threshold_type: 'boolean', is_strong: false, weight: 0.15, desc: '全寿命周期无不可逆退磁（温升+负载谱校核）' },
        ],
      },
    },
  },
}

const TYPE_META = {
  async: {
    script_id: 'motor-design-async',
    name: '异步电动机方案评审·1296 四层',
    desc:
      '三相异步电动机（鼠笼/绕线式）方案评审：6 域(EM/TH/ME/MT/EC/CM) × 6 分域 × 6 检查 × 6 方面 = 1296。' +
      '修正 v2 口径：无永磁体/退磁，材料选型首项=转子导条，EM06=转子参数与功率因数（含转差率/转子电阻/转子温升）。' +
      '免费档可见前三维(216)，收费/plus 档解锁第四维(1296)。',
    motor_type: 'async',
    generated_from: 'motor-design@384 归并 + X2 六方面；EM06/MT01/CM05 按异步类型著写（v0.9.8）',
  },
  pmsm: {
    script_id: 'motor-design-pmsm',
    name: '永磁同步电动机方案评审·1296 四层',
    desc:
      '永磁同步电动机（PMSM）方案评审：6 域(EM/TH/ME/MT/EC/CM) × 6 分域 × 6 检查 × 6 方面 = 1296。' +
      '材料选型首项=永磁体(Br/Hc/温度系数)，EM06=磁钢工作点与功率因数（含不可逆退磁裕度）。' +
      '免费档可见前三维(216)，收费/plus 档解锁第四维(1296)。',
    motor_type: 'pmsm',
    generated_from: 'motor-design@384 归并 + X2 六方面；EM06/MT01/CM05 按永磁类型著写（v0.9.8）',
  },
}

// ── 5. 从 legacy 抽取检查点 ──────────────────────────────────────────────────
const legacyIndex = new Map()
for (const d of legacy.domains || []) {
  for (const sd of d.subdomains || []) {
    legacyIndex.set(`${d.code}::${sd.name}`, sd.checks || [])
  }
}
const legacyNaDomains = new Set((legacy.na && legacy.na.domains) || [])
const legacyNaChecks = new Set((legacy.na && legacy.na.checkpoints) || [])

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

function pad(n) {
  return String(n).padStart(2, '0')
}

// ── 6. 生成 ──────────────────────────────────────────────────────────────────
function buildFor(type) {
  const overrides = TYPE_OVERRIDES[type]
  const meta = TYPE_META[type]
  const outDomains = []
  const naCheckpointIds = []
  const stats = { base: 0, total: 0, na: 0, strong: 0, authored: 0 }

  for (const dp of DOMAIN_PLAN) {
    const outSubs = []
    dp.subs.forEach((sp, si) => {
      const siNo = si + 1
      let bases = []
      const ov = overrides[dp.code] && overrides[dp.code][siNo]
      if (ov) {
        bases = ov.checks.map((c, i) => ({
          ...c,
          id: `${dp.code}${pad(siNo)}${pad(i + 1)}`,
          _na: false,
          _authored: true,
          _authoredNote: ov.note,
        }))
        stats.authored += bases.length
      } else if (sp.authored) {
        bases = (EC_AUTHORED[sp.authored] || []).map((c, i) => ({
          ...c,
          id: `${dp.code}${pad(siNo)}${pad(i + 1)}`,
          _na: false,
          _authored: true,
        }))
        stats.authored += bases.length
      } else {
        const picked = pickChecks(sp.from, 6)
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
            norm_threshold: normThresholdOf(tighten),
            domain: dp.code,
            aspect: asp.key,
            aspect_xi: asp.xi,
            weight: b.weight,
            is_strong: asp.xi === 1 ? !!b.is_strong : false,
            desc: `${b.desc}`,
          }
          if (asp.xi !== 1) cp.base_check = `${dp.code}${pad(siNo)}${pad(ciNo)}01`
          if (b._src) cp.derived_from = b._src
          if (b._authored) {
            cp.authored = 'v0.9.8'
            if (b._authoredNote) cp.authored_note = b._authoredNote
          }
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
      const subOut = { name: ov ? ov.name : sp.name, checks }
      if (ov) subOut.authored_note = ov.note
      outSubs.push(subOut)
    })
    outDomains.push({ code: dp.code, name: dp.name, bagua: dp.bagua, subdomains: outSubs })
  }

  return {
    script: {
      script_id: meta.script_id,
      name: meta.name,
      description: meta.desc,
      motor_type: meta.motor_type,
      generated_from: meta.generated_from,
      hex_order: ['EM', 'TH', 'ME', 'MT', 'EC', 'CM'],
      sancai_mapping: {
        tian: ['EM', 'EC'],
        di: ['ME', 'MT'],
        ren: ['TH', 'CM'],
      },
      na: { domains: [], checkpoints: naCheckpointIds },
      aspect_plan: {
        axis: 'X2-aspect',
        aspects: ASPECTS,
        tighten_by_domain: TIGHTEN_BY_DOMAIN,
        notes: [
          'xi=01 达标性：阈值与 legacy 384 一致（保真）。',
          'xi=02..06：同一基格的阈值收窄变体。',
          'is_strong 仅 xi=01 保留。',
          'norm_threshold = 0.5 + tighten*0.5，供 domain 粒度判定。',
          'EM06/MT01/CM05 按电机类型著写（v0.9.8），修正 v2 异步/永磁口径错配。',
        ],
      },
      domains: outDomains,
    },
    stats,
  }
}

// ── 7. 输出 ──────────────────────────────────────────────────────────────────
const onlyType = process.argv.includes('--type')
  ? process.argv[process.argv.indexOf('--type') + 1]
  : null
const types = onlyType ? [onlyType] : ['async', 'pmsm']

for (const type of types) {
  if (!TYPE_META[type]) {
    console.error('未知类型:', type, '（可选 async / pmsm）')
    process.exit(1)
  }
  const { script, stats } = buildFor(type)
  const outPath = resolve(__dirname, `../lib/yijing/scripts/motor-design-${type}.mjs`)
  const banner = `// motor-design-${type}.mjs — 1296 四连卦剧本（电机类型细分，v0.9.8）
//
// ⚠ 本文件由 scripts/gen_motor_design_types.mjs 生成，请勿手工编辑。
//   修改归并表 / 方面矩阵 / 类型覆盖层请改生成器后重新生成。
//
// 结构：6 域 × 6 分域 × 6 检查 × 6 方面 = 1296（id 8 位 → structureModeOf() = 'v2'）
// 电机类型：${type}（EM06/MT01/CM05 按类型著写）
`
  writeFileSync(outPath, banner + '\nexport default ' + JSON.stringify(script, null, 2) + '\n', 'utf8')
  console.log(`written: ${outPath}`)
  console.log(`  基格:${stats.base} 总数:${stats.total} NA:${stats.na} 活跃:${stats.total - stats.na} is_strong:${stats.strong} 新著:${stats.authored}`)
  if (process.argv.includes('--stats')) {
    for (const d of script.domains) {
      const n = d.subdomains.reduce((a, s) => a + s.checks.length, 0)
      const na = d.subdomains.reduce((a, s) => a + s.checks.filter((c) => c.na).length, 0)
      console.log(`    ${d.code} ${d.name}: ${n} (NA ${na}, 活跃 ${n - na})`)
    }
  }
}
