// motor-design-async.mjs — 1296 四连卦剧本（电机类型细分，v0.9.8）
//
// ⚠ 本文件由 scripts/gen_motor_design_types.mjs 生成，请勿手工编辑。
//   修改归并表 / 方面矩阵 / 类型覆盖层请改生成器后重新生成。
//
// 结构：6 域 × 6 分域 × 6 检查 × 6 方面 = 1296（id 8 位 → structureModeOf() = 'v2'）
// 电机类型：async（EM06/MT01/CM05 按类型著写）

export default {
  "script_id": "motor-design-async",
  "name": "异步电动机方案评审·1296 四层",
  "description": "三相异步电动机（鼠笼/绕线式）方案评审：6 域(EM/TH/ME/MT/EC/CM) × 6 分域 × 6 检查 × 6 方面 = 1296。修正 v2 口径：无永磁体/退磁，材料选型首项=转子导条，EM06=转子参数与功率因数（含转差率/转子电阻/转子温升）。免费档可见前三维(216)，收费/plus 档解锁第四维(1296)。",
  "motor_type": "async",
  "generated_from": "motor-design@384 归并 + X2 六方面；EM06/MT01/CM05 按异步类型著写（v0.9.8）",
  "hex_order": [
    "EM",
    "TH",
    "ME",
    "MT",
    "EC",
    "CM"
  ],
  "sancai_mapping": {
    "tian": [
      "EM",
      "EC"
    ],
    "di": [
      "ME",
      "MT"
    ],
    "ren": [
      "TH",
      "CM"
    ]
  },
  "na": {
    "domains": [],
    "checkpoints": [
      "EM020101",
      "EM020102",
      "EM020103",
      "EM020104",
      "EM020105",
      "EM020106",
      "EM020301",
      "EM020302",
      "EM020303",
      "EM020304",
      "EM020305",
      "EM020306",
      "EM020501",
      "EM020502",
      "EM020503",
      "EM020504",
      "EM020505",
      "EM020506",
      "EM020601",
      "EM020602",
      "EM020603",
      "EM020604",
      "EM020605",
      "EM020606",
      "EM030201",
      "EM030202",
      "EM030203",
      "EM030204",
      "EM030205",
      "EM030206",
      "EM030301",
      "EM030302",
      "EM030303",
      "EM030304",
      "EM030305",
      "EM030306",
      "EM030401",
      "EM030402",
      "EM030403",
      "EM030404",
      "EM030405",
      "EM030406",
      "EM030501",
      "EM030502",
      "EM030503",
      "EM030504",
      "EM030505",
      "EM030506",
      "EM030601",
      "EM030602",
      "EM030603",
      "EM030604",
      "EM030605",
      "EM030606",
      "EM050201",
      "EM050202",
      "EM050203",
      "EM050204",
      "EM050205",
      "EM050206",
      "ME040101",
      "ME040102",
      "ME040103",
      "ME040104",
      "ME040105",
      "ME040106",
      "ME040201",
      "ME040202",
      "ME040203",
      "ME040204",
      "ME040205",
      "ME040206",
      "ME040301",
      "ME040302",
      "ME040303",
      "ME040304",
      "ME040305",
      "ME040306",
      "ME040401",
      "ME040402",
      "ME040403",
      "ME040404",
      "ME040405",
      "ME040406",
      "ME040501",
      "ME040502",
      "ME040503",
      "ME040504",
      "ME040505",
      "ME040506",
      "ME040601",
      "ME040602",
      "ME040603",
      "ME040604",
      "ME040605",
      "ME040606",
      "CM010101",
      "CM010102",
      "CM010103",
      "CM010104",
      "CM010105",
      "CM010106",
      "CM010201",
      "CM010202",
      "CM010203",
      "CM010204",
      "CM010205",
      "CM010206",
      "CM010301",
      "CM010302",
      "CM010303",
      "CM010304",
      "CM010305",
      "CM010306",
      "CM010401",
      "CM010402",
      "CM010403",
      "CM010404",
      "CM010405",
      "CM010406",
      "CM010501",
      "CM010502",
      "CM010503",
      "CM010504",
      "CM010505",
      "CM010506",
      "CM010601",
      "CM010602",
      "CM010603",
      "CM010604",
      "CM010605",
      "CM010606",
      "CM020101",
      "CM020102",
      "CM020103",
      "CM020104",
      "CM020105",
      "CM020106",
      "CM020201",
      "CM020202",
      "CM020203",
      "CM020204",
      "CM020205",
      "CM020206",
      "CM020301",
      "CM020302",
      "CM020303",
      "CM020304",
      "CM020305",
      "CM020306",
      "CM020401",
      "CM020402",
      "CM020403",
      "CM020404",
      "CM020405",
      "CM020406",
      "CM020501",
      "CM020502",
      "CM020503",
      "CM020504",
      "CM020505",
      "CM020506",
      "CM020601",
      "CM020602",
      "CM020603",
      "CM020604",
      "CM020605",
      "CM020606",
      "CM030101",
      "CM030102",
      "CM030103",
      "CM030104",
      "CM030105",
      "CM030106",
      "CM030201",
      "CM030202",
      "CM030203",
      "CM030204",
      "CM030205",
      "CM030206",
      "CM030301",
      "CM030302",
      "CM030303",
      "CM030304",
      "CM030305",
      "CM030306",
      "CM030401",
      "CM030402",
      "CM030403",
      "CM030404",
      "CM030405",
      "CM030406",
      "CM030501",
      "CM030502",
      "CM030503",
      "CM030504",
      "CM030505",
      "CM030506",
      "CM030601",
      "CM030602",
      "CM030603",
      "CM030604",
      "CM030605",
      "CM030606",
      "CM040101",
      "CM040102",
      "CM040103",
      "CM040104",
      "CM040105",
      "CM040106",
      "CM040201",
      "CM040202",
      "CM040203",
      "CM040204",
      "CM040205",
      "CM040206",
      "CM040301",
      "CM040302",
      "CM040303",
      "CM040304",
      "CM040305",
      "CM040306",
      "CM040401",
      "CM040402",
      "CM040403",
      "CM040404",
      "CM040405",
      "CM040406",
      "CM040501",
      "CM040502",
      "CM040503",
      "CM040504",
      "CM040505",
      "CM040506",
      "CM040601",
      "CM040602",
      "CM040603",
      "CM040604",
      "CM040605",
      "CM040606"
    ]
  },
  "aspect_plan": {
    "axis": "X2-aspect",
    "aspects": [
      {
        "xi": 1,
        "key": "达标性",
        "meaning": "是否落在设计窗口（基准，阈值与 legacy 完全一致）"
      },
      {
        "xi": 2,
        "key": "裕度",
        "meaning": "窗口收窄后是否仍达标，衡量设计余量"
      },
      {
        "xi": 3,
        "key": "趋势",
        "meaning": "是否稳定处于窗口有利侧（方向性代理，非真实时序趋势）"
      },
      {
        "xi": 4,
        "key": "确定性",
        "meaning": "证据是否充分、是否骑墙于边界"
      },
      {
        "xi": 5,
        "key": "安全边际",
        "meaning": "距失效边界是否留有足够距离"
      },
      {
        "xi": 6,
        "key": "代价",
        "meaning": "是否以可接受代价达成（最严苛一级拷问）"
      }
    ],
    "tighten_by_domain": {
      "EM": [
        0,
        0.1,
        0.22,
        0.3,
        0.45,
        0.6
      ],
      "TH": [
        0,
        0.12,
        0.2,
        0.32,
        0.48,
        0.42
      ],
      "ME": [
        0,
        0.09,
        0.25,
        0.22,
        0.46,
        0.38
      ],
      "MT": [
        0,
        0.15,
        0.13,
        0.3,
        0.44,
        0.36
      ],
      "EC": [
        0,
        0.11,
        0.22,
        0.3,
        0.47,
        0.4
      ],
      "CM": [
        0,
        0.16,
        0.14,
        0.34,
        0.4,
        0.32
      ]
    },
    "notes": [
      "xi=01 达标性：阈值与 legacy 384 一致（保真）。",
      "xi=02..06：同一基格的阈值收窄变体。",
      "is_strong 仅 xi=01 保留。",
      "norm_threshold = 0.5 + tighten*0.5，供 domain 粒度判定。",
      "EM06/MT01/CM05 按电机类型著写（v0.9.8），修正 v2 异步/永磁口径错配。"
    ]
  },
  "domains": [
    {
      "code": "EM",
      "name": "电磁性能",
      "bagua": "乾",
      "subdomains": [
        {
          "name": "磁路绕组",
          "checks": [
            {
              "id": "EM010101",
              "name": "气隙磁密 Bg·达标性",
              "threshold": [
                0.55,
                0.85
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "气隙磁密是否在合理范围 0.55~0.85T",
              "derived_from": "EM01C01",
              "na": false
            },
            {
              "id": "EM010102",
              "name": "气隙磁密 Bg·裕度",
              "threshold": [
                0.565,
                0.835
              ],
              "threshold_type": "range",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "气隙磁密是否在合理范围 0.55~0.85T",
              "base_check": "EM010101",
              "derived_from": "EM01C01",
              "na": false
            },
            {
              "id": "EM010103",
              "name": "气隙磁密 Bg·趋势",
              "threshold": [
                0.583,
                0.817
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "气隙磁密是否在合理范围 0.55~0.85T",
              "base_check": "EM010101",
              "derived_from": "EM01C01",
              "na": false
            },
            {
              "id": "EM010104",
              "name": "气隙磁密 Bg·确定性",
              "threshold": [
                0.595,
                0.805
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "气隙磁密是否在合理范围 0.55~0.85T",
              "base_check": "EM010101",
              "derived_from": "EM01C01",
              "na": false
            },
            {
              "id": "EM010105",
              "name": "气隙磁密 Bg·安全边际",
              "threshold": [
                0.6175,
                0.7825
              ],
              "threshold_type": "range",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "气隙磁密是否在合理范围 0.55~0.85T",
              "base_check": "EM010101",
              "derived_from": "EM01C01",
              "na": false
            },
            {
              "id": "EM010106",
              "name": "气隙磁密 Bg·代价",
              "threshold": [
                0.64,
                0.76
              ],
              "threshold_type": "range",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "气隙磁密是否在合理范围 0.55~0.85T",
              "base_check": "EM010101",
              "derived_from": "EM01C01",
              "na": false
            },
            {
              "id": "EM010201",
              "name": "匝数合理性·达标性",
              "threshold": [
                10,
                50
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "每相串联匝数是否合适",
              "derived_from": "EM02C01",
              "na": false
            },
            {
              "id": "EM010202",
              "name": "匝数合理性·裕度",
              "threshold": [
                12,
                48
              ],
              "threshold_type": "range",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "每相串联匝数是否合适",
              "base_check": "EM010201",
              "derived_from": "EM02C01",
              "na": false
            },
            {
              "id": "EM010203",
              "name": "匝数合理性·趋势",
              "threshold": [
                14.4,
                45.6
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "每相串联匝数是否合适",
              "base_check": "EM010201",
              "derived_from": "EM02C01",
              "na": false
            },
            {
              "id": "EM010204",
              "name": "匝数合理性·确定性",
              "threshold": [
                16,
                44
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "每相串联匝数是否合适",
              "base_check": "EM010201",
              "derived_from": "EM02C01",
              "na": false
            },
            {
              "id": "EM010205",
              "name": "匝数合理性·安全边际",
              "threshold": [
                19,
                41
              ],
              "threshold_type": "range",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "每相串联匝数是否合适",
              "base_check": "EM010201",
              "derived_from": "EM02C01",
              "na": false
            },
            {
              "id": "EM010206",
              "name": "匝数合理性·代价",
              "threshold": [
                22,
                38
              ],
              "threshold_type": "range",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "每相串联匝数是否合适",
              "base_check": "EM010201",
              "derived_from": "EM02C01",
              "na": false
            },
            {
              "id": "EM010301",
              "name": "齿磁密 Bt·达标性",
              "threshold": [
                1.4,
                1.7
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "定子齿磁密是否在合理范围 1.4~1.7T",
              "derived_from": "EM01C02",
              "na": false
            },
            {
              "id": "EM010302",
              "name": "齿磁密 Bt·裕度",
              "threshold": [
                1.415,
                1.685
              ],
              "threshold_type": "range",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子齿磁密是否在合理范围 1.4~1.7T",
              "base_check": "EM010301",
              "derived_from": "EM01C02",
              "na": false
            },
            {
              "id": "EM010303",
              "name": "齿磁密 Bt·趋势",
              "threshold": [
                1.433,
                1.667
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子齿磁密是否在合理范围 1.4~1.7T",
              "base_check": "EM010301",
              "derived_from": "EM01C02",
              "na": false
            },
            {
              "id": "EM010304",
              "name": "齿磁密 Bt·确定性",
              "threshold": [
                1.445,
                1.655
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子齿磁密是否在合理范围 1.4~1.7T",
              "base_check": "EM010301",
              "derived_from": "EM01C02",
              "na": false
            },
            {
              "id": "EM010305",
              "name": "齿磁密 Bt·安全边际",
              "threshold": [
                1.4675,
                1.6325
              ],
              "threshold_type": "range",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子齿磁密是否在合理范围 1.4~1.7T",
              "base_check": "EM010301",
              "derived_from": "EM01C02",
              "na": false
            },
            {
              "id": "EM010306",
              "name": "齿磁密 Bt·代价",
              "threshold": [
                1.49,
                1.61
              ],
              "threshold_type": "range",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子齿磁密是否在合理范围 1.4~1.7T",
              "base_check": "EM010301",
              "derived_from": "EM01C02",
              "na": false
            },
            {
              "id": "EM010401",
              "name": "线规选择·达标性",
              "threshold": [
                0.5,
                4
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "导线截面积是否合理",
              "derived_from": "EM02C02",
              "na": false
            },
            {
              "id": "EM010402",
              "name": "线规选择·裕度",
              "threshold": [
                0.675,
                3.825
              ],
              "threshold_type": "range",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导线截面积是否合理",
              "base_check": "EM010401",
              "derived_from": "EM02C02",
              "na": false
            },
            {
              "id": "EM010403",
              "name": "线规选择·趋势",
              "threshold": [
                0.885,
                3.615
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导线截面积是否合理",
              "base_check": "EM010401",
              "derived_from": "EM02C02",
              "na": false
            },
            {
              "id": "EM010404",
              "name": "线规选择·确定性",
              "threshold": [
                1.025,
                3.475
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导线截面积是否合理",
              "base_check": "EM010401",
              "derived_from": "EM02C02",
              "na": false
            },
            {
              "id": "EM010405",
              "name": "线规选择·安全边际",
              "threshold": [
                1.2875,
                3.2125
              ],
              "threshold_type": "range",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导线截面积是否合理",
              "base_check": "EM010401",
              "derived_from": "EM02C02",
              "na": false
            },
            {
              "id": "EM010406",
              "name": "线规选择·代价",
              "threshold": [
                1.55,
                2.95
              ],
              "threshold_type": "range",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导线截面积是否合理",
              "base_check": "EM010401",
              "derived_from": "EM02C02",
              "na": false
            },
            {
              "id": "EM010501",
              "name": "轭磁密 By·达标性",
              "threshold": [
                0.8,
                1.2
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "定子轭磁密是否在合理范围 0.8~1.2T",
              "derived_from": "EM01C03",
              "na": false
            },
            {
              "id": "EM010502",
              "name": "轭磁密 By·裕度",
              "threshold": [
                0.82,
                1.18
              ],
              "threshold_type": "range",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子轭磁密是否在合理范围 0.8~1.2T",
              "base_check": "EM010501",
              "derived_from": "EM01C03",
              "na": false
            },
            {
              "id": "EM010503",
              "name": "轭磁密 By·趋势",
              "threshold": [
                0.844,
                1.156
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子轭磁密是否在合理范围 0.8~1.2T",
              "base_check": "EM010501",
              "derived_from": "EM01C03",
              "na": false
            },
            {
              "id": "EM010504",
              "name": "轭磁密 By·确定性",
              "threshold": [
                0.86,
                1.14
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子轭磁密是否在合理范围 0.8~1.2T",
              "base_check": "EM010501",
              "derived_from": "EM01C03",
              "na": false
            },
            {
              "id": "EM010505",
              "name": "轭磁密 By·安全边际",
              "threshold": [
                0.89,
                1.11
              ],
              "threshold_type": "range",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子轭磁密是否在合理范围 0.8~1.2T",
              "base_check": "EM010501",
              "derived_from": "EM01C03",
              "na": false
            },
            {
              "id": "EM010506",
              "name": "轭磁密 By·代价",
              "threshold": [
                0.92,
                1.08
              ],
              "threshold_type": "range",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子轭磁密是否在合理范围 0.8~1.2T",
              "base_check": "EM010501",
              "derived_from": "EM01C03",
              "na": false
            },
            {
              "id": "EM010601",
              "name": "槽满率·达标性",
              "threshold": [
                0.4,
                0.8
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "槽内导线填充率",
              "derived_from": "EM02C03",
              "na": false
            },
            {
              "id": "EM010602",
              "name": "槽满率·裕度",
              "threshold": [
                0.42,
                0.78
              ],
              "threshold_type": "range",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "槽内导线填充率",
              "base_check": "EM010601",
              "derived_from": "EM02C03",
              "na": false
            },
            {
              "id": "EM010603",
              "name": "槽满率·趋势",
              "threshold": [
                0.444,
                0.756
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "槽内导线填充率",
              "base_check": "EM010601",
              "derived_from": "EM02C03",
              "na": false
            },
            {
              "id": "EM010604",
              "name": "槽满率·确定性",
              "threshold": [
                0.46,
                0.74
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "槽内导线填充率",
              "base_check": "EM010601",
              "derived_from": "EM02C03",
              "na": false
            },
            {
              "id": "EM010605",
              "name": "槽满率·安全边际",
              "threshold": [
                0.49,
                0.71
              ],
              "threshold_type": "range",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "槽内导线填充率",
              "base_check": "EM010601",
              "derived_from": "EM02C03",
              "na": false
            },
            {
              "id": "EM010606",
              "name": "槽满率·代价",
              "threshold": [
                0.52,
                0.68
              ],
              "threshold_type": "range",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "槽内导线填充率",
              "base_check": "EM010601",
              "derived_from": "EM02C03",
              "na": false
            }
          ]
        },
        {
          "name": "槽形极槽",
          "checks": [
            {
              "id": "EM020101",
              "name": "槽深 Hs2·达标性",
              "threshold": [
                8,
                25
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "定子槽深度是否合理",
              "derived_from": "EM03C01",
              "na": true
            },
            {
              "id": "EM020102",
              "name": "槽深 Hs2·裕度",
              "threshold": [
                8.85,
                24.15
              ],
              "threshold_type": "range",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子槽深度是否合理",
              "base_check": "EM020101",
              "derived_from": "EM03C01",
              "na": true
            },
            {
              "id": "EM020103",
              "name": "槽深 Hs2·趋势",
              "threshold": [
                9.87,
                23.13
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子槽深度是否合理",
              "base_check": "EM020101",
              "derived_from": "EM03C01",
              "na": true
            },
            {
              "id": "EM020104",
              "name": "槽深 Hs2·确定性",
              "threshold": [
                10.55,
                22.45
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子槽深度是否合理",
              "base_check": "EM020101",
              "derived_from": "EM03C01",
              "na": true
            },
            {
              "id": "EM020105",
              "name": "槽深 Hs2·安全边际",
              "threshold": [
                11.825,
                21.175
              ],
              "threshold_type": "range",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子槽深度是否合理",
              "base_check": "EM020101",
              "derived_from": "EM03C01",
              "na": true
            },
            {
              "id": "EM020106",
              "name": "槽深 Hs2·代价",
              "threshold": [
                13.1,
                19.9
              ],
              "threshold_type": "range",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子槽深度是否合理",
              "base_check": "EM020101",
              "derived_from": "EM03C01",
              "na": true
            },
            {
              "id": "EM020201",
              "name": "极数 p·达标性",
              "threshold": [
                2,
                12
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "电机极数是否合适",
              "derived_from": "EM04C01",
              "na": false
            },
            {
              "id": "EM020202",
              "name": "极数 p·裕度",
              "threshold": [
                2.5,
                11.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "电机极数是否合适",
              "base_check": "EM020201",
              "derived_from": "EM04C01",
              "na": false
            },
            {
              "id": "EM020203",
              "name": "极数 p·趋势",
              "threshold": [
                3.1,
                10.9
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "电机极数是否合适",
              "base_check": "EM020201",
              "derived_from": "EM04C01",
              "na": false
            },
            {
              "id": "EM020204",
              "name": "极数 p·确定性",
              "threshold": [
                3.5,
                10.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "电机极数是否合适",
              "base_check": "EM020201",
              "derived_from": "EM04C01",
              "na": false
            },
            {
              "id": "EM020205",
              "name": "极数 p·安全边际",
              "threshold": [
                4.25,
                9.75
              ],
              "threshold_type": "range",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "电机极数是否合适",
              "base_check": "EM020201",
              "derived_from": "EM04C01",
              "na": false
            },
            {
              "id": "EM020206",
              "name": "极数 p·代价",
              "threshold": [
                5,
                9
              ],
              "threshold_type": "range",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "电机极数是否合适",
              "base_check": "EM020201",
              "derived_from": "EM04C01",
              "na": false
            },
            {
              "id": "EM020301",
              "name": "槽宽 Bs2·达标性",
              "threshold": [
                5,
                15
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "定子槽宽度是否合理",
              "derived_from": "EM03C02",
              "na": true
            },
            {
              "id": "EM020302",
              "name": "槽宽 Bs2·裕度",
              "threshold": [
                5.5,
                14.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子槽宽度是否合理",
              "base_check": "EM020301",
              "derived_from": "EM03C02",
              "na": true
            },
            {
              "id": "EM020303",
              "name": "槽宽 Bs2·趋势",
              "threshold": [
                6.1,
                13.9
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子槽宽度是否合理",
              "base_check": "EM020301",
              "derived_from": "EM03C02",
              "na": true
            },
            {
              "id": "EM020304",
              "name": "槽宽 Bs2·确定性",
              "threshold": [
                6.5,
                13.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子槽宽度是否合理",
              "base_check": "EM020301",
              "derived_from": "EM03C02",
              "na": true
            },
            {
              "id": "EM020305",
              "name": "槽宽 Bs2·安全边际",
              "threshold": [
                7.25,
                12.75
              ],
              "threshold_type": "range",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子槽宽度是否合理",
              "base_check": "EM020301",
              "derived_from": "EM03C02",
              "na": true
            },
            {
              "id": "EM020306",
              "name": "槽宽 Bs2·代价",
              "threshold": [
                8,
                12
              ],
              "threshold_type": "range",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子槽宽度是否合理",
              "base_check": "EM020301",
              "derived_from": "EM03C02",
              "na": true
            },
            {
              "id": "EM020401",
              "name": "槽数 Qs·达标性",
              "threshold": [
                12,
                48
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "定子槽数是否合适",
              "derived_from": "EM04C02",
              "na": false
            },
            {
              "id": "EM020402",
              "name": "槽数 Qs·裕度",
              "threshold": [
                13.8,
                46.2
              ],
              "threshold_type": "range",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子槽数是否合适",
              "base_check": "EM020401",
              "derived_from": "EM04C02",
              "na": false
            },
            {
              "id": "EM020403",
              "name": "槽数 Qs·趋势",
              "threshold": [
                15.96,
                44.04
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子槽数是否合适",
              "base_check": "EM020401",
              "derived_from": "EM04C02",
              "na": false
            },
            {
              "id": "EM020404",
              "name": "槽数 Qs·确定性",
              "threshold": [
                17.4,
                42.6
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子槽数是否合适",
              "base_check": "EM020401",
              "derived_from": "EM04C02",
              "na": false
            },
            {
              "id": "EM020405",
              "name": "槽数 Qs·安全边际",
              "threshold": [
                20.1,
                39.9
              ],
              "threshold_type": "range",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子槽数是否合适",
              "base_check": "EM020401",
              "derived_from": "EM04C02",
              "na": false
            },
            {
              "id": "EM020406",
              "name": "槽数 Qs·代价",
              "threshold": [
                22.8,
                37.2
              ],
              "threshold_type": "range",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子槽数是否合适",
              "base_check": "EM020401",
              "derived_from": "EM04C02",
              "na": false
            },
            {
              "id": "EM020501",
              "name": "齿宽 bt·达标性",
              "threshold": [
                3,
                8
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "定子齿宽度是否合理",
              "derived_from": "EM03C03",
              "na": true
            },
            {
              "id": "EM020502",
              "name": "齿宽 bt·裕度",
              "threshold": [
                3.25,
                7.75
              ],
              "threshold_type": "range",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子齿宽度是否合理",
              "base_check": "EM020501",
              "derived_from": "EM03C03",
              "na": true
            },
            {
              "id": "EM020503",
              "name": "齿宽 bt·趋势",
              "threshold": [
                3.55,
                7.45
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子齿宽度是否合理",
              "base_check": "EM020501",
              "derived_from": "EM03C03",
              "na": true
            },
            {
              "id": "EM020504",
              "name": "齿宽 bt·确定性",
              "threshold": [
                3.75,
                7.25
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子齿宽度是否合理",
              "base_check": "EM020501",
              "derived_from": "EM03C03",
              "na": true
            },
            {
              "id": "EM020505",
              "name": "齿宽 bt·安全边际",
              "threshold": [
                4.125,
                6.875
              ],
              "threshold_type": "range",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子齿宽度是否合理",
              "base_check": "EM020501",
              "derived_from": "EM03C03",
              "na": true
            },
            {
              "id": "EM020506",
              "name": "齿宽 bt·代价",
              "threshold": [
                4.5,
                6.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子齿宽度是否合理",
              "base_check": "EM020501",
              "derived_from": "EM03C03",
              "na": true
            },
            {
              "id": "EM020601",
              "name": "极距 τp·达标性",
              "threshold": [
                50,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "极距计算是否正确",
              "derived_from": "EM04C03",
              "na": true
            },
            {
              "id": "EM020602",
              "name": "极距 τp·裕度",
              "threshold": [
                55,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "极距计算是否正确",
              "base_check": "EM020601",
              "derived_from": "EM04C03",
              "na": true
            },
            {
              "id": "EM020603",
              "name": "极距 τp·趋势",
              "threshold": [
                61,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "极距计算是否正确",
              "base_check": "EM020601",
              "derived_from": "EM04C03",
              "na": true
            },
            {
              "id": "EM020604",
              "name": "极距 τp·确定性",
              "threshold": [
                65,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "极距计算是否正确",
              "base_check": "EM020601",
              "derived_from": "EM04C03",
              "na": true
            },
            {
              "id": "EM020605",
              "name": "极距 τp·安全边际",
              "threshold": [
                72.5,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "极距计算是否正确",
              "base_check": "EM020601",
              "derived_from": "EM04C03",
              "na": true
            },
            {
              "id": "EM020606",
              "name": "极距 τp·代价",
              "threshold": [
                80,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "极距计算是否正确",
              "base_check": "EM020601",
              "derived_from": "EM04C03",
              "na": true
            }
          ]
        },
        {
          "name": "转矩启动",
          "checks": [
            {
              "id": "EM030101",
              "name": "额定转矩·达标性",
              "threshold": [
                null,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "额定转矩是否达标",
              "derived_from": "EM05C01",
              "na": false
            },
            {
              "id": "EM030102",
              "name": "额定转矩·裕度",
              "threshold": [
                null,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "额定转矩是否达标",
              "base_check": "EM030101",
              "derived_from": "EM05C01",
              "na": false
            },
            {
              "id": "EM030103",
              "name": "额定转矩·趋势",
              "threshold": [
                null,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "额定转矩是否达标",
              "base_check": "EM030101",
              "derived_from": "EM05C01",
              "na": false
            },
            {
              "id": "EM030104",
              "name": "额定转矩·确定性",
              "threshold": [
                null,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "额定转矩是否达标",
              "base_check": "EM030101",
              "derived_from": "EM05C01",
              "na": false
            },
            {
              "id": "EM030105",
              "name": "额定转矩·安全边际",
              "threshold": [
                null,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "额定转矩是否达标",
              "base_check": "EM030101",
              "derived_from": "EM05C01",
              "na": false
            },
            {
              "id": "EM030106",
              "name": "额定转矩·代价",
              "threshold": [
                null,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "额定转矩是否达标",
              "base_check": "EM030101",
              "derived_from": "EM05C01",
              "na": false
            },
            {
              "id": "EM030201",
              "name": "起动电流·达标性",
              "threshold": [
                null,
                7
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "起动电流倍数",
              "derived_from": "EM08C01",
              "na": true
            },
            {
              "id": "EM030202",
              "name": "起动电流·裕度",
              "threshold": [
                null,
                6.3
              ],
              "threshold_type": "max",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动电流倍数",
              "base_check": "EM030201",
              "derived_from": "EM08C01",
              "na": true
            },
            {
              "id": "EM030203",
              "name": "起动电流·趋势",
              "threshold": [
                null,
                5.46
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动电流倍数",
              "base_check": "EM030201",
              "derived_from": "EM08C01",
              "na": true
            },
            {
              "id": "EM030204",
              "name": "起动电流·确定性",
              "threshold": [
                null,
                4.9
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动电流倍数",
              "base_check": "EM030201",
              "derived_from": "EM08C01",
              "na": true
            },
            {
              "id": "EM030205",
              "name": "起动电流·安全边际",
              "threshold": [
                null,
                3.85
              ],
              "threshold_type": "max",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动电流倍数",
              "base_check": "EM030201",
              "derived_from": "EM08C01",
              "na": true
            },
            {
              "id": "EM030206",
              "name": "起动电流·代价",
              "threshold": [
                null,
                2.8
              ],
              "threshold_type": "max",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动电流倍数",
              "base_check": "EM030201",
              "derived_from": "EM08C01",
              "na": true
            },
            {
              "id": "EM030301",
              "name": "起动转矩·达标性",
              "threshold": [
                1.5,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "起动转矩倍数是否足够",
              "derived_from": "EM05C02",
              "na": true
            },
            {
              "id": "EM030302",
              "name": "起动转矩·裕度",
              "threshold": [
                1.65,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动转矩倍数是否足够",
              "base_check": "EM030301",
              "derived_from": "EM05C02",
              "na": true
            },
            {
              "id": "EM030303",
              "name": "起动转矩·趋势",
              "threshold": [
                1.83,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动转矩倍数是否足够",
              "base_check": "EM030301",
              "derived_from": "EM05C02",
              "na": true
            },
            {
              "id": "EM030304",
              "name": "起动转矩·确定性",
              "threshold": [
                1.95,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动转矩倍数是否足够",
              "base_check": "EM030301",
              "derived_from": "EM05C02",
              "na": true
            },
            {
              "id": "EM030305",
              "name": "起动转矩·安全边际",
              "threshold": [
                2.175,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动转矩倍数是否足够",
              "base_check": "EM030301",
              "derived_from": "EM05C02",
              "na": true
            },
            {
              "id": "EM030306",
              "name": "起动转矩·代价",
              "threshold": [
                2.4,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动转矩倍数是否足够",
              "base_check": "EM030301",
              "derived_from": "EM05C02",
              "na": true
            },
            {
              "id": "EM030401",
              "name": "起动转矩·达标性",
              "threshold": [
                1.5,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "起动转矩大小",
              "derived_from": "EM08C02",
              "na": true
            },
            {
              "id": "EM030402",
              "name": "起动转矩·裕度",
              "threshold": [
                1.65,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动转矩大小",
              "base_check": "EM030401",
              "derived_from": "EM08C02",
              "na": true
            },
            {
              "id": "EM030403",
              "name": "起动转矩·趋势",
              "threshold": [
                1.83,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动转矩大小",
              "base_check": "EM030401",
              "derived_from": "EM08C02",
              "na": true
            },
            {
              "id": "EM030404",
              "name": "起动转矩·确定性",
              "threshold": [
                1.95,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动转矩大小",
              "base_check": "EM030401",
              "derived_from": "EM08C02",
              "na": true
            },
            {
              "id": "EM030405",
              "name": "起动转矩·安全边际",
              "threshold": [
                2.175,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动转矩大小",
              "base_check": "EM030401",
              "derived_from": "EM08C02",
              "na": true
            },
            {
              "id": "EM030406",
              "name": "起动转矩·代价",
              "threshold": [
                2.4,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动转矩大小",
              "base_check": "EM030401",
              "derived_from": "EM08C02",
              "na": true
            },
            {
              "id": "EM030501",
              "name": "最大转矩·达标性",
              "threshold": [
                2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "最大转矩倍数是否足够",
              "derived_from": "EM05C03",
              "na": true
            },
            {
              "id": "EM030502",
              "name": "最大转矩·裕度",
              "threshold": [
                2.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "最大转矩倍数是否足够",
              "base_check": "EM030501",
              "derived_from": "EM05C03",
              "na": true
            },
            {
              "id": "EM030503",
              "name": "最大转矩·趋势",
              "threshold": [
                2.44,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "最大转矩倍数是否足够",
              "base_check": "EM030501",
              "derived_from": "EM05C03",
              "na": true
            },
            {
              "id": "EM030504",
              "name": "最大转矩·确定性",
              "threshold": [
                2.6,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "最大转矩倍数是否足够",
              "base_check": "EM030501",
              "derived_from": "EM05C03",
              "na": true
            },
            {
              "id": "EM030505",
              "name": "最大转矩·安全边际",
              "threshold": [
                2.9,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "最大转矩倍数是否足够",
              "base_check": "EM030501",
              "derived_from": "EM05C03",
              "na": true
            },
            {
              "id": "EM030506",
              "name": "最大转矩·代价",
              "threshold": [
                3.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "最大转矩倍数是否足够",
              "base_check": "EM030501",
              "derived_from": "EM05C03",
              "na": true
            },
            {
              "id": "EM030601",
              "name": "加速时间·达标性",
              "threshold": [
                null,
                5
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "从静止到额定转速时间",
              "derived_from": "EM08C03",
              "na": true
            },
            {
              "id": "EM030602",
              "name": "加速时间·裕度",
              "threshold": [
                null,
                4.5
              ],
              "threshold_type": "max",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "从静止到额定转速时间",
              "base_check": "EM030601",
              "derived_from": "EM08C03",
              "na": true
            },
            {
              "id": "EM030603",
              "name": "加速时间·趋势",
              "threshold": [
                null,
                3.9
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "从静止到额定转速时间",
              "base_check": "EM030601",
              "derived_from": "EM08C03",
              "na": true
            },
            {
              "id": "EM030604",
              "name": "加速时间·确定性",
              "threshold": [
                null,
                3.5
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "从静止到额定转速时间",
              "base_check": "EM030601",
              "derived_from": "EM08C03",
              "na": true
            },
            {
              "id": "EM030605",
              "name": "加速时间·安全边际",
              "threshold": [
                null,
                2.75
              ],
              "threshold_type": "max",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "从静止到额定转速时间",
              "base_check": "EM030601",
              "derived_from": "EM08C03",
              "na": true
            },
            {
              "id": "EM030606",
              "name": "加速时间·代价",
              "threshold": [
                null,
                2
              ],
              "threshold_type": "max",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "从静止到额定转速时间",
              "base_check": "EM030601",
              "derived_from": "EM08C03",
              "na": true
            }
          ]
        },
        {
          "name": "损耗效率",
          "checks": [
            {
              "id": "EM040101",
              "name": "铜耗 Pc·达标性",
              "threshold": [
                null,
                1500
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "定子铜耗是否在合理范围",
              "derived_from": "EM06C01",
              "na": false
            },
            {
              "id": "EM040102",
              "name": "铜耗 Pc·裕度",
              "threshold": [
                null,
                1350
              ],
              "threshold_type": "max",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子铜耗是否在合理范围",
              "base_check": "EM040101",
              "derived_from": "EM06C01",
              "na": false
            },
            {
              "id": "EM040103",
              "name": "铜耗 Pc·趋势",
              "threshold": [
                null,
                1170
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子铜耗是否在合理范围",
              "base_check": "EM040101",
              "derived_from": "EM06C01",
              "na": false
            },
            {
              "id": "EM040104",
              "name": "铜耗 Pc·确定性",
              "threshold": [
                null,
                1050
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子铜耗是否在合理范围",
              "base_check": "EM040101",
              "derived_from": "EM06C01",
              "na": false
            },
            {
              "id": "EM040105",
              "name": "铜耗 Pc·安全边际",
              "threshold": [
                null,
                825
              ],
              "threshold_type": "max",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子铜耗是否在合理范围",
              "base_check": "EM040101",
              "derived_from": "EM06C01",
              "na": false
            },
            {
              "id": "EM040106",
              "name": "铜耗 Pc·代价",
              "threshold": [
                null,
                600
              ],
              "threshold_type": "max",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子铜耗是否在合理范围",
              "base_check": "EM040101",
              "derived_from": "EM06C01",
              "na": false
            },
            {
              "id": "EM040201",
              "name": "效率 η·达标性",
              "threshold": [
                0.92,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "额定效率值",
              "derived_from": "EF01C01",
              "na": false
            },
            {
              "id": "EM040202",
              "name": "效率 η·裕度",
              "threshold": [
                1.012,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "额定效率值",
              "base_check": "EM040201",
              "derived_from": "EF01C01",
              "na": false
            },
            {
              "id": "EM040203",
              "name": "效率 η·趋势",
              "threshold": [
                1.1224,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "额定效率值",
              "base_check": "EM040201",
              "derived_from": "EF01C01",
              "na": false
            },
            {
              "id": "EM040204",
              "name": "效率 η·确定性",
              "threshold": [
                1.196,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "额定效率值",
              "base_check": "EM040201",
              "derived_from": "EF01C01",
              "na": false
            },
            {
              "id": "EM040205",
              "name": "效率 η·安全边际",
              "threshold": [
                1.334,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "额定效率值",
              "base_check": "EM040201",
              "derived_from": "EF01C01",
              "na": false
            },
            {
              "id": "EM040206",
              "name": "效率 η·代价",
              "threshold": [
                1.472,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "额定效率值",
              "base_check": "EM040201",
              "derived_from": "EF01C01",
              "na": false
            },
            {
              "id": "EM040301",
              "name": "起动效率 η_start·达标性",
              "threshold": [
                0.6,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "起动过程效率",
              "derived_from": "EF04C01",
              "na": false
            },
            {
              "id": "EM040302",
              "name": "起动效率 η_start·裕度",
              "threshold": [
                0.66,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动过程效率",
              "base_check": "EM040301",
              "derived_from": "EF04C01",
              "na": false
            },
            {
              "id": "EM040303",
              "name": "起动效率 η_start·趋势",
              "threshold": [
                0.732,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动过程效率",
              "base_check": "EM040301",
              "derived_from": "EF04C01",
              "na": false
            },
            {
              "id": "EM040304",
              "name": "起动效率 η_start·确定性",
              "threshold": [
                0.78,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动过程效率",
              "base_check": "EM040301",
              "derived_from": "EF04C01",
              "na": false
            },
            {
              "id": "EM040305",
              "name": "起动效率 η_start·安全边际",
              "threshold": [
                0.87,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动过程效率",
              "base_check": "EM040301",
              "derived_from": "EF04C01",
              "na": false
            },
            {
              "id": "EM040306",
              "name": "起动效率 η_start·代价",
              "threshold": [
                0.96,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "起动过程效率",
              "base_check": "EM040301",
              "derived_from": "EF04C01",
              "na": false
            },
            {
              "id": "EM040401",
              "name": "铁耗 PFe·达标性",
              "threshold": [
                null,
                800
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "铁心损耗是否在合理范围",
              "derived_from": "EM06C02",
              "na": false
            },
            {
              "id": "EM040402",
              "name": "铁耗 PFe·裕度",
              "threshold": [
                null,
                720
              ],
              "threshold_type": "max",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "铁心损耗是否在合理范围",
              "base_check": "EM040401",
              "derived_from": "EM06C02",
              "na": false
            },
            {
              "id": "EM040403",
              "name": "铁耗 PFe·趋势",
              "threshold": [
                null,
                624
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "铁心损耗是否在合理范围",
              "base_check": "EM040401",
              "derived_from": "EM06C02",
              "na": false
            },
            {
              "id": "EM040404",
              "name": "铁耗 PFe·确定性",
              "threshold": [
                null,
                560
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "铁心损耗是否在合理范围",
              "base_check": "EM040401",
              "derived_from": "EM06C02",
              "na": false
            },
            {
              "id": "EM040405",
              "name": "铁耗 PFe·安全边际",
              "threshold": [
                null,
                440
              ],
              "threshold_type": "max",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "铁心损耗是否在合理范围",
              "base_check": "EM040401",
              "derived_from": "EM06C02",
              "na": false
            },
            {
              "id": "EM040406",
              "name": "铁耗 PFe·代价",
              "threshold": [
                null,
                320
              ],
              "threshold_type": "max",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "铁心损耗是否在合理范围",
              "base_check": "EM040401",
              "derived_from": "EM06C02",
              "na": false
            },
            {
              "id": "EM040501",
              "name": "效率等级·达标性",
              "threshold": [
                3,
                5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "IE 标准等级",
              "derived_from": "EF01C02",
              "na": false
            },
            {
              "id": "EM040502",
              "name": "效率等级·裕度",
              "threshold": [
                3.1,
                4.9
              ],
              "threshold_type": "range",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "IE 标准等级",
              "base_check": "EM040501",
              "derived_from": "EF01C02",
              "na": false
            },
            {
              "id": "EM040503",
              "name": "效率等级·趋势",
              "threshold": [
                3.22,
                4.78
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "IE 标准等级",
              "base_check": "EM040501",
              "derived_from": "EF01C02",
              "na": false
            },
            {
              "id": "EM040504",
              "name": "效率等级·确定性",
              "threshold": [
                3.3,
                4.7
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "IE 标准等级",
              "base_check": "EM040501",
              "derived_from": "EF01C02",
              "na": false
            },
            {
              "id": "EM040505",
              "name": "效率等级·安全边际",
              "threshold": [
                3.45,
                4.55
              ],
              "threshold_type": "range",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "IE 标准等级",
              "base_check": "EM040501",
              "derived_from": "EF01C02",
              "na": false
            },
            {
              "id": "EM040506",
              "name": "效率等级·代价",
              "threshold": [
                3.6,
                4.4
              ],
              "threshold_type": "range",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "IE 标准等级",
              "base_check": "EM040501",
              "derived_from": "EF01C02",
              "na": false
            },
            {
              "id": "EM040601",
              "name": "起动电流 I_start·达标性",
              "threshold": [
                null,
                7
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "起动电流倍数",
              "derived_from": "EF04C02",
              "na": false
            },
            {
              "id": "EM040602",
              "name": "起动电流 I_start·裕度",
              "threshold": [
                null,
                6.3
              ],
              "threshold_type": "max",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "起动电流倍数",
              "base_check": "EM040601",
              "derived_from": "EF04C02",
              "na": false
            },
            {
              "id": "EM040603",
              "name": "起动电流 I_start·趋势",
              "threshold": [
                null,
                5.46
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "起动电流倍数",
              "base_check": "EM040601",
              "derived_from": "EF04C02",
              "na": false
            },
            {
              "id": "EM040604",
              "name": "起动电流 I_start·确定性",
              "threshold": [
                null,
                4.9
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "起动电流倍数",
              "base_check": "EM040601",
              "derived_from": "EF04C02",
              "na": false
            },
            {
              "id": "EM040605",
              "name": "起动电流 I_start·安全边际",
              "threshold": [
                null,
                3.85
              ],
              "threshold_type": "max",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "起动电流倍数",
              "base_check": "EM040601",
              "derived_from": "EF04C02",
              "na": false
            },
            {
              "id": "EM040606",
              "name": "起动电流 I_start·代价",
              "threshold": [
                null,
                2.8
              ],
              "threshold_type": "max",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "起动电流倍数",
              "base_check": "EM040601",
              "derived_from": "EF04C02",
              "na": false
            }
          ]
        },
        {
          "name": "能效密度",
          "checks": [
            {
              "id": "EM050101",
              "name": "25% 负载效率·达标性",
              "threshold": [
                0.85,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "低负载效率",
              "derived_from": "EF02C01",
              "na": false
            },
            {
              "id": "EM050102",
              "name": "25% 负载效率·裕度",
              "threshold": [
                0.935,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "低负载效率",
              "base_check": "EM050101",
              "derived_from": "EF02C01",
              "na": false
            },
            {
              "id": "EM050103",
              "name": "25% 负载效率·趋势",
              "threshold": [
                1.037,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "低负载效率",
              "base_check": "EM050101",
              "derived_from": "EF02C01",
              "na": false
            },
            {
              "id": "EM050104",
              "name": "25% 负载效率·确定性",
              "threshold": [
                1.105,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "低负载效率",
              "base_check": "EM050101",
              "derived_from": "EF02C01",
              "na": false
            },
            {
              "id": "EM050105",
              "name": "25% 负载效率·安全边际",
              "threshold": [
                1.2325,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "低负载效率",
              "base_check": "EM050101",
              "derived_from": "EF02C01",
              "na": false
            },
            {
              "id": "EM050106",
              "name": "25% 负载效率·代价",
              "threshold": [
                1.36,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "低负载效率",
              "base_check": "EM050101",
              "derived_from": "EF02C01",
              "na": false
            },
            {
              "id": "EM050201",
              "name": "IE 标准符合·达标性",
              "threshold": [
                3,
                5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "是否达到 IE3/IE4/IE5",
              "derived_from": "EF05C01",
              "na": true
            },
            {
              "id": "EM050202",
              "name": "IE 标准符合·裕度",
              "threshold": [
                3.1,
                4.9
              ],
              "threshold_type": "range",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "是否达到 IE3/IE4/IE5",
              "base_check": "EM050201",
              "derived_from": "EF05C01",
              "na": true
            },
            {
              "id": "EM050203",
              "name": "IE 标准符合·趋势",
              "threshold": [
                3.22,
                4.78
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "是否达到 IE3/IE4/IE5",
              "base_check": "EM050201",
              "derived_from": "EF05C01",
              "na": true
            },
            {
              "id": "EM050204",
              "name": "IE 标准符合·确定性",
              "threshold": [
                3.3,
                4.7
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "是否达到 IE3/IE4/IE5",
              "base_check": "EM050201",
              "derived_from": "EF05C01",
              "na": true
            },
            {
              "id": "EM050205",
              "name": "IE 标准符合·安全边际",
              "threshold": [
                3.45,
                4.55
              ],
              "threshold_type": "range",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "是否达到 IE3/IE4/IE5",
              "base_check": "EM050201",
              "derived_from": "EF05C01",
              "na": true
            },
            {
              "id": "EM050206",
              "name": "IE 标准符合·代价",
              "threshold": [
                3.6,
                4.4
              ],
              "threshold_type": "range",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "是否达到 IE3/IE4/IE5",
              "base_check": "EM050201",
              "derived_from": "EF05C01",
              "na": true
            },
            {
              "id": "EM050301",
              "name": "空载损耗 P0·达标性",
              "threshold": [
                null,
                100
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "空载铁耗评估",
              "derived_from": "EF06C01",
              "na": false
            },
            {
              "id": "EM050302",
              "name": "空载损耗 P0·裕度",
              "threshold": [
                null,
                90
              ],
              "threshold_type": "max",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "空载铁耗评估",
              "base_check": "EM050301",
              "derived_from": "EF06C01",
              "na": false
            },
            {
              "id": "EM050303",
              "name": "空载损耗 P0·趋势",
              "threshold": [
                null,
                78
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "空载铁耗评估",
              "base_check": "EM050301",
              "derived_from": "EF06C01",
              "na": false
            },
            {
              "id": "EM050304",
              "name": "空载损耗 P0·确定性",
              "threshold": [
                null,
                70
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "空载铁耗评估",
              "base_check": "EM050301",
              "derived_from": "EF06C01",
              "na": false
            },
            {
              "id": "EM050305",
              "name": "空载损耗 P0·安全边际",
              "threshold": [
                null,
                55
              ],
              "threshold_type": "max",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "空载铁耗评估",
              "base_check": "EM050301",
              "derived_from": "EF06C01",
              "na": false
            },
            {
              "id": "EM050306",
              "name": "空载损耗 P0·代价",
              "threshold": [
                null,
                40
              ],
              "threshold_type": "max",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "空载铁耗评估",
              "base_check": "EM050301",
              "derived_from": "EF06C01",
              "na": false
            },
            {
              "id": "EM050401",
              "name": "功率密度 Pd·达标性",
              "threshold": [
                0.005,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "单位归一功率（H30 按 4D normal 带 91 真解点 P5 标定 0.005；原 2.0 为 450kW 大型机口径）",
              "derived_from": "EF07C01",
              "na": false
            },
            {
              "id": "EM050402",
              "name": "功率密度 Pd·裕度",
              "threshold": [
                0.0055,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "单位归一功率（H30 按 4D normal 带 91 真解点 P5 标定 0.005；原 2.0 为 450kW 大型机口径）",
              "base_check": "EM050401",
              "derived_from": "EF07C01",
              "na": false
            },
            {
              "id": "EM050403",
              "name": "功率密度 Pd·趋势",
              "threshold": [
                0.0061,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "单位归一功率（H30 按 4D normal 带 91 真解点 P5 标定 0.005；原 2.0 为 450kW 大型机口径）",
              "base_check": "EM050401",
              "derived_from": "EF07C01",
              "na": false
            },
            {
              "id": "EM050404",
              "name": "功率密度 Pd·确定性",
              "threshold": [
                0.0065,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "单位归一功率（H30 按 4D normal 带 91 真解点 P5 标定 0.005；原 2.0 为 450kW 大型机口径）",
              "base_check": "EM050401",
              "derived_from": "EF07C01",
              "na": false
            },
            {
              "id": "EM050405",
              "name": "功率密度 Pd·安全边际",
              "threshold": [
                0.00725,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "单位归一功率（H30 按 4D normal 带 91 真解点 P5 标定 0.005；原 2.0 为 450kW 大型机口径）",
              "base_check": "EM050401",
              "derived_from": "EF07C01",
              "na": false
            },
            {
              "id": "EM050406",
              "name": "功率密度 Pd·代价",
              "threshold": [
                0.008,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "单位归一功率（H30 按 4D normal 带 91 真解点 P5 标定 0.005；原 2.0 为 450kW 大型机口径）",
              "base_check": "EM050401",
              "derived_from": "EF07C01",
              "na": false
            },
            {
              "id": "EM050501",
              "name": "峰值扭矩密度·达标性",
              "threshold": [
                0.0005,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "峰值转矩/体积（H30 按 4D normal 带 91 真解点 P5 标定 0.0005；原 8000 为 Nm/mm³ 绝对值口径）",
              "derived_from": "EF08C01",
              "na": false
            },
            {
              "id": "EM050502",
              "name": "峰值扭矩密度·裕度",
              "threshold": [
                0.00055,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "峰值转矩/体积（H30 按 4D normal 带 91 真解点 P5 标定 0.0005；原 8000 为 Nm/mm³ 绝对值口径）",
              "base_check": "EM050501",
              "derived_from": "EF08C01",
              "na": false
            },
            {
              "id": "EM050503",
              "name": "峰值扭矩密度·趋势",
              "threshold": [
                0.00061,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "峰值转矩/体积（H30 按 4D normal 带 91 真解点 P5 标定 0.0005；原 8000 为 Nm/mm³ 绝对值口径）",
              "base_check": "EM050501",
              "derived_from": "EF08C01",
              "na": false
            },
            {
              "id": "EM050504",
              "name": "峰值扭矩密度·确定性",
              "threshold": [
                0.00065,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "峰值转矩/体积（H30 按 4D normal 带 91 真解点 P5 标定 0.0005；原 8000 为 Nm/mm³ 绝对值口径）",
              "base_check": "EM050501",
              "derived_from": "EF08C01",
              "na": false
            },
            {
              "id": "EM050505",
              "name": "峰值扭矩密度·安全边际",
              "threshold": [
                0.000725,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "峰值转矩/体积（H30 按 4D normal 带 91 真解点 P5 标定 0.0005；原 8000 为 Nm/mm³ 绝对值口径）",
              "base_check": "EM050501",
              "derived_from": "EF08C01",
              "na": false
            },
            {
              "id": "EM050506",
              "name": "峰值扭矩密度·代价",
              "threshold": [
                0.0008,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "峰值转矩/体积（H30 按 4D normal 带 91 真解点 P5 标定 0.0005；原 8000 为 Nm/mm³ 绝对值口径）",
              "base_check": "EM050501",
              "derived_from": "EF08C01",
              "na": false
            },
            {
              "id": "EM050601",
              "name": "50% 负载效率·达标性",
              "threshold": [
                0.9,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "半载效率",
              "derived_from": "EF02C02",
              "na": false
            },
            {
              "id": "EM050602",
              "name": "50% 负载效率·裕度",
              "threshold": [
                0.99,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "半载效率",
              "base_check": "EM050601",
              "derived_from": "EF02C02",
              "na": false
            },
            {
              "id": "EM050603",
              "name": "50% 负载效率·趋势",
              "threshold": [
                1.098,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "半载效率",
              "base_check": "EM050601",
              "derived_from": "EF02C02",
              "na": false
            },
            {
              "id": "EM050604",
              "name": "50% 负载效率·确定性",
              "threshold": [
                1.17,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "半载效率",
              "base_check": "EM050601",
              "derived_from": "EF02C02",
              "na": false
            },
            {
              "id": "EM050605",
              "name": "50% 负载效率·安全边际",
              "threshold": [
                1.305,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "半载效率",
              "base_check": "EM050601",
              "derived_from": "EF02C02",
              "na": false
            },
            {
              "id": "EM050606",
              "name": "50% 负载效率·代价",
              "threshold": [
                1.44,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "半载效率",
              "base_check": "EM050601",
              "derived_from": "EF02C02",
              "na": false
            }
          ]
        },
        {
          "name": "转子参数与功率因数",
          "checks": [
            {
              "id": "EM060101",
              "name": "额定转差率·达标性",
              "threshold": [
                null,
                0.03
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "额定转差率 ≤ 3%（设计目标，效率敏感）",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060102",
              "name": "额定转差率·裕度",
              "threshold": [
                null,
                0.027
              ],
              "threshold_type": "max",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "额定转差率 ≤ 3%（设计目标，效率敏感）",
              "base_check": "EM060101",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060103",
              "name": "额定转差率·趋势",
              "threshold": [
                null,
                0.0234
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "额定转差率 ≤ 3%（设计目标，效率敏感）",
              "base_check": "EM060101",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060104",
              "name": "额定转差率·确定性",
              "threshold": [
                null,
                0.021
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "额定转差率 ≤ 3%（设计目标，效率敏感）",
              "base_check": "EM060101",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060105",
              "name": "额定转差率·安全边际",
              "threshold": [
                null,
                0.0165
              ],
              "threshold_type": "max",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "额定转差率 ≤ 3%（设计目标，效率敏感）",
              "base_check": "EM060101",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060106",
              "name": "额定转差率·代价",
              "threshold": [
                null,
                0.012
              ],
              "threshold_type": "max",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "额定转差率 ≤ 3%（设计目标，效率敏感）",
              "base_check": "EM060101",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060201",
              "name": "转子电阻折算值·达标性",
              "threshold": [
                0.005,
                0.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转子电阻折算到定子 Ω，与导条材料/截面积一致",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060202",
              "name": "转子电阻折算值·裕度",
              "threshold": [
                0.02975,
                0.47525
              ],
              "threshold_type": "range",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转子电阻折算到定子 Ω，与导条材料/截面积一致",
              "base_check": "EM060201",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060203",
              "name": "转子电阻折算值·趋势",
              "threshold": [
                0.05945,
                0.44555
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转子电阻折算到定子 Ω，与导条材料/截面积一致",
              "base_check": "EM060201",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060204",
              "name": "转子电阻折算值·确定性",
              "threshold": [
                0.07925,
                0.42575
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转子电阻折算到定子 Ω，与导条材料/截面积一致",
              "base_check": "EM060201",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060205",
              "name": "转子电阻折算值·安全边际",
              "threshold": [
                0.116375,
                0.388625
              ],
              "threshold_type": "range",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转子电阻折算到定子 Ω，与导条材料/截面积一致",
              "base_check": "EM060201",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060206",
              "name": "转子电阻折算值·代价",
              "threshold": [
                0.1535,
                0.3515
              ],
              "threshold_type": "range",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转子电阻折算到定子 Ω，与导条材料/截面积一致",
              "base_check": "EM060201",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060301",
              "name": "转子导条电流密度·达标性",
              "threshold": [
                null,
                6.5
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转子导条电流密度 A/mm²，过高温升超标",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060302",
              "name": "转子导条电流密度·裕度",
              "threshold": [
                null,
                5.85
              ],
              "threshold_type": "max",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转子导条电流密度 A/mm²，过高温升超标",
              "base_check": "EM060301",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060303",
              "name": "转子导条电流密度·趋势",
              "threshold": [
                null,
                5.07
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转子导条电流密度 A/mm²，过高温升超标",
              "base_check": "EM060301",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060304",
              "name": "转子导条电流密度·确定性",
              "threshold": [
                null,
                4.55
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转子导条电流密度 A/mm²，过高温升超标",
              "base_check": "EM060301",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060305",
              "name": "转子导条电流密度·安全边际",
              "threshold": [
                null,
                3.575
              ],
              "threshold_type": "max",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转子导条电流密度 A/mm²，过高温升超标",
              "base_check": "EM060301",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060306",
              "name": "转子导条电流密度·代价",
              "threshold": [
                null,
                2.6
              ],
              "threshold_type": "max",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转子导条电流密度 A/mm²，过高温升超标",
              "base_check": "EM060301",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060401",
              "name": "转子温升·达标性",
              "threshold": [
                null,
                80
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "转子导条温升 K（B 级绝缘限值内）",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060402",
              "name": "转子温升·裕度",
              "threshold": [
                null,
                72
              ],
              "threshold_type": "max",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子导条温升 K（B 级绝缘限值内）",
              "base_check": "EM060401",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060403",
              "name": "转子温升·趋势",
              "threshold": [
                null,
                62.4
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子导条温升 K（B 级绝缘限值内）",
              "base_check": "EM060401",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060404",
              "name": "转子温升·确定性",
              "threshold": [
                null,
                56
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子导条温升 K（B 级绝缘限值内）",
              "base_check": "EM060401",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060405",
              "name": "转子温升·安全边际",
              "threshold": [
                null,
                44
              ],
              "threshold_type": "max",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子导条温升 K（B 级绝缘限值内）",
              "base_check": "EM060401",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060406",
              "name": "转子温升·代价",
              "threshold": [
                null,
                32
              ],
              "threshold_type": "max",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子导条温升 K（B 级绝缘限值内）",
              "base_check": "EM060401",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060501",
              "name": "功率因数 cosφ·达标性",
              "threshold": [
                0.8,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": true,
              "desc": "额定功率因数 ≥ 0.80（异步天然偏低，需设计补偿）",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060502",
              "name": "功率因数 cosφ·裕度",
              "threshold": [
                0.88,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "额定功率因数 ≥ 0.80（异步天然偏低，需设计补偿）",
              "base_check": "EM060501",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060503",
              "name": "功率因数 cosφ·趋势",
              "threshold": [
                0.976,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "额定功率因数 ≥ 0.80（异步天然偏低，需设计补偿）",
              "base_check": "EM060501",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060504",
              "name": "功率因数 cosφ·确定性",
              "threshold": [
                1.04,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "额定功率因数 ≥ 0.80（异步天然偏低，需设计补偿）",
              "base_check": "EM060501",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060505",
              "name": "功率因数 cosφ·安全边际",
              "threshold": [
                1.16,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "额定功率因数 ≥ 0.80（异步天然偏低，需设计补偿）",
              "base_check": "EM060501",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060506",
              "name": "功率因数 cosφ·代价",
              "threshold": [
                1.28,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "额定功率因数 ≥ 0.80（异步天然偏低，需设计补偿）",
              "base_check": "EM060501",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060601",
              "name": "励磁电流占比·达标性",
              "threshold": [
                null,
                0.4
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "EM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "空载励磁电流 / 额定电流 ≤ 40%，占比过高拉低功率因数",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060602",
              "name": "励磁电流占比·裕度",
              "threshold": [
                null,
                0.36
              ],
              "threshold_type": "max",
              "norm_threshold": 0.55,
              "domain": "EM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "空载励磁电流 / 额定电流 ≤ 40%，占比过高拉低功率因数",
              "base_check": "EM060601",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060603",
              "name": "励磁电流占比·趋势",
              "threshold": [
                null,
                0.312
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "EM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "空载励磁电流 / 额定电流 ≤ 40%，占比过高拉低功率因数",
              "base_check": "EM060601",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060604",
              "name": "励磁电流占比·确定性",
              "threshold": [
                null,
                0.28
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "EM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "空载励磁电流 / 额定电流 ≤ 40%，占比过高拉低功率因数",
              "base_check": "EM060601",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060605",
              "name": "励磁电流占比·安全边际",
              "threshold": [
                null,
                0.22
              ],
              "threshold_type": "max",
              "norm_threshold": 0.725,
              "domain": "EM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "空载励磁电流 / 额定电流 ≤ 40%，占比过高拉低功率因数",
              "base_check": "EM060601",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            },
            {
              "id": "EM060606",
              "name": "励磁电流占比·代价",
              "threshold": [
                null,
                0.16
              ],
              "threshold_type": "max",
              "norm_threshold": 0.8,
              "domain": "EM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "空载励磁电流 / 额定电流 ≤ 40%，占比过高拉低功率因数",
              "base_check": "EM060601",
              "authored": "v0.9.8",
              "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比",
              "na": false
            }
          ],
          "authored_note": "异步专属：转差率/转子电阻/转子导条电流密度/转子温升 + 功率因数/励磁电流占比"
        }
      ]
    },
    {
      "code": "TH",
      "name": "热管理",
      "bagua": "坤",
      "subdomains": [
        {
          "name": "温升分布",
          "checks": [
            {
              "id": "TH010101",
              "name": "绕组温升 ΔT_w·达标性",
              "threshold": [
                null,
                125
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "定子绕组温升",
              "derived_from": "TH01C01",
              "na": false
            },
            {
              "id": "TH010102",
              "name": "绕组温升 ΔT_w·裕度",
              "threshold": [
                null,
                110
              ],
              "threshold_type": "max",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子绕组温升",
              "base_check": "TH010101",
              "derived_from": "TH01C01",
              "na": false
            },
            {
              "id": "TH010103",
              "name": "绕组温升 ΔT_w·趋势",
              "threshold": [
                null,
                100
              ],
              "threshold_type": "max",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子绕组温升",
              "base_check": "TH010101",
              "derived_from": "TH01C01",
              "na": false
            },
            {
              "id": "TH010104",
              "name": "绕组温升 ΔT_w·确定性",
              "threshold": [
                null,
                85
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子绕组温升",
              "base_check": "TH010101",
              "derived_from": "TH01C01",
              "na": false
            },
            {
              "id": "TH010105",
              "name": "绕组温升 ΔT_w·安全边际",
              "threshold": [
                null,
                65
              ],
              "threshold_type": "max",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子绕组温升",
              "base_check": "TH010101",
              "derived_from": "TH01C01",
              "na": false
            },
            {
              "id": "TH010106",
              "name": "绕组温升 ΔT_w·代价",
              "threshold": [
                null,
                72.5
              ],
              "threshold_type": "max",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子绕组温升",
              "base_check": "TH010101",
              "derived_from": "TH01C01",
              "na": false
            },
            {
              "id": "TH010201",
              "name": "铁心温升 ΔT_fe·达标性",
              "threshold": [
                null,
                100
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "定子铁心温升",
              "derived_from": "TH01C02",
              "na": false
            },
            {
              "id": "TH010202",
              "name": "铁心温升 ΔT_fe·裕度",
              "threshold": [
                null,
                88
              ],
              "threshold_type": "max",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子铁心温升",
              "base_check": "TH010201",
              "derived_from": "TH01C02",
              "na": false
            },
            {
              "id": "TH010203",
              "name": "铁心温升 ΔT_fe·趋势",
              "threshold": [
                null,
                80
              ],
              "threshold_type": "max",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子铁心温升",
              "base_check": "TH010201",
              "derived_from": "TH01C02",
              "na": false
            },
            {
              "id": "TH010204",
              "name": "铁心温升 ΔT_fe·确定性",
              "threshold": [
                null,
                68
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子铁心温升",
              "base_check": "TH010201",
              "derived_from": "TH01C02",
              "na": false
            },
            {
              "id": "TH010205",
              "name": "铁心温升 ΔT_fe·安全边际",
              "threshold": [
                null,
                52
              ],
              "threshold_type": "max",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子铁心温升",
              "base_check": "TH010201",
              "derived_from": "TH01C02",
              "na": false
            },
            {
              "id": "TH010206",
              "name": "铁心温升 ΔT_fe·代价",
              "threshold": [
                null,
                58
              ],
              "threshold_type": "max",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子铁心温升",
              "base_check": "TH010201",
              "derived_from": "TH01C02",
              "na": false
            },
            {
              "id": "TH010301",
              "name": "转子温升 ΔT_r·达标性",
              "threshold": [
                null,
                150
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "转子温升",
              "derived_from": "TH01C03",
              "na": false
            },
            {
              "id": "TH010302",
              "name": "转子温升 ΔT_r·裕度",
              "threshold": [
                null,
                132
              ],
              "threshold_type": "max",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子温升",
              "base_check": "TH010301",
              "derived_from": "TH01C03",
              "na": false
            },
            {
              "id": "TH010303",
              "name": "转子温升 ΔT_r·趋势",
              "threshold": [
                null,
                120
              ],
              "threshold_type": "max",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子温升",
              "base_check": "TH010301",
              "derived_from": "TH01C03",
              "na": false
            },
            {
              "id": "TH010304",
              "name": "转子温升 ΔT_r·确定性",
              "threshold": [
                null,
                102
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子温升",
              "base_check": "TH010301",
              "derived_from": "TH01C03",
              "na": false
            },
            {
              "id": "TH010305",
              "name": "转子温升 ΔT_r·安全边际",
              "threshold": [
                null,
                78
              ],
              "threshold_type": "max",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子温升",
              "base_check": "TH010301",
              "derived_from": "TH01C03",
              "na": false
            },
            {
              "id": "TH010306",
              "name": "转子温升 ΔT_r·代价",
              "threshold": [
                null,
                87
              ],
              "threshold_type": "max",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子温升",
              "base_check": "TH010301",
              "derived_from": "TH01C03",
              "na": false
            },
            {
              "id": "TH010401",
              "name": "温升均匀性·达标性",
              "threshold": [
                null,
                30
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "各部件温差",
              "derived_from": "TH01C04",
              "na": false
            },
            {
              "id": "TH010402",
              "name": "温升均匀性·裕度",
              "threshold": [
                null,
                26.4
              ],
              "threshold_type": "max",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "各部件温差",
              "base_check": "TH010401",
              "derived_from": "TH01C04",
              "na": false
            },
            {
              "id": "TH010403",
              "name": "温升均匀性·趋势",
              "threshold": [
                null,
                24
              ],
              "threshold_type": "max",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "各部件温差",
              "base_check": "TH010401",
              "derived_from": "TH01C04",
              "na": false
            },
            {
              "id": "TH010404",
              "name": "温升均匀性·确定性",
              "threshold": [
                null,
                20.4
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "各部件温差",
              "base_check": "TH010401",
              "derived_from": "TH01C04",
              "na": false
            },
            {
              "id": "TH010405",
              "name": "温升均匀性·安全边际",
              "threshold": [
                null,
                15.6
              ],
              "threshold_type": "max",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "各部件温差",
              "base_check": "TH010401",
              "derived_from": "TH01C04",
              "na": false
            },
            {
              "id": "TH010406",
              "name": "温升均匀性·代价",
              "threshold": [
                null,
                17.4
              ],
              "threshold_type": "max",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "各部件温差",
              "base_check": "TH010401",
              "derived_from": "TH01C04",
              "na": false
            },
            {
              "id": "TH010501",
              "name": "热点位置·达标性",
              "threshold": [
                0,
                1
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "最高温度点定位",
              "derived_from": "TH01C05",
              "na": false
            },
            {
              "id": "TH010502",
              "name": "热点位置·裕度",
              "threshold": [
                0.06,
                0.94
              ],
              "threshold_type": "range",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "最高温度点定位",
              "base_check": "TH010501",
              "derived_from": "TH01C05",
              "na": false
            },
            {
              "id": "TH010503",
              "name": "热点位置·趋势",
              "threshold": [
                0.1,
                0.9
              ],
              "threshold_type": "range",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "最高温度点定位",
              "base_check": "TH010501",
              "derived_from": "TH01C05",
              "na": false
            },
            {
              "id": "TH010504",
              "name": "热点位置·确定性",
              "threshold": [
                0.16,
                0.84
              ],
              "threshold_type": "range",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "最高温度点定位",
              "base_check": "TH010501",
              "derived_from": "TH01C05",
              "na": false
            },
            {
              "id": "TH010505",
              "name": "热点位置·安全边际",
              "threshold": [
                0.24,
                0.76
              ],
              "threshold_type": "range",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "最高温度点定位",
              "base_check": "TH010501",
              "derived_from": "TH01C05",
              "na": false
            },
            {
              "id": "TH010506",
              "name": "热点位置·代价",
              "threshold": [
                0.21,
                0.79
              ],
              "threshold_type": "range",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "最高温度点定位",
              "base_check": "TH010501",
              "derived_from": "TH01C05",
              "na": false
            },
            {
              "id": "TH010601",
              "name": "热耦合系数·达标性",
              "threshold": [
                null,
                0.5
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热-电耦合强度",
              "derived_from": "TH01C06",
              "na": false
            },
            {
              "id": "TH010602",
              "name": "热耦合系数·裕度",
              "threshold": [
                null,
                0.44
              ],
              "threshold_type": "max",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热-电耦合强度",
              "base_check": "TH010601",
              "derived_from": "TH01C06",
              "na": false
            },
            {
              "id": "TH010603",
              "name": "热耦合系数·趋势",
              "threshold": [
                null,
                0.4
              ],
              "threshold_type": "max",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热-电耦合强度",
              "base_check": "TH010601",
              "derived_from": "TH01C06",
              "na": false
            },
            {
              "id": "TH010604",
              "name": "热耦合系数·确定性",
              "threshold": [
                null,
                0.34
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热-电耦合强度",
              "base_check": "TH010601",
              "derived_from": "TH01C06",
              "na": false
            },
            {
              "id": "TH010605",
              "name": "热耦合系数·安全边际",
              "threshold": [
                null,
                0.26
              ],
              "threshold_type": "max",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热-电耦合强度",
              "base_check": "TH010601",
              "derived_from": "TH01C06",
              "na": false
            },
            {
              "id": "TH010606",
              "name": "热耦合系数·代价",
              "threshold": [
                null,
                0.29
              ],
              "threshold_type": "max",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热-电耦合强度",
              "base_check": "TH010601",
              "derived_from": "TH01C06",
              "na": false
            }
          ]
        },
        {
          "name": "冷却效率",
          "checks": [
            {
              "id": "TH020101",
              "name": "冷却方式适配·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "冷却方式是否合适",
              "derived_from": "TH02C01",
              "na": false
            },
            {
              "id": "TH020102",
              "name": "冷却方式适配·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冷却方式是否合适",
              "base_check": "TH020101",
              "derived_from": "TH02C01",
              "na": false
            },
            {
              "id": "TH020103",
              "name": "冷却方式适配·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冷却方式是否合适",
              "base_check": "TH020101",
              "derived_from": "TH02C01",
              "na": false
            },
            {
              "id": "TH020104",
              "name": "冷却方式适配·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冷却方式是否合适",
              "base_check": "TH020101",
              "derived_from": "TH02C01",
              "na": false
            },
            {
              "id": "TH020105",
              "name": "冷却方式适配·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冷却方式是否合适",
              "base_check": "TH020101",
              "derived_from": "TH02C01",
              "na": false
            },
            {
              "id": "TH020106",
              "name": "冷却方式适配·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冷却方式是否合适",
              "base_check": "TH020101",
              "derived_from": "TH02C01",
              "na": false
            },
            {
              "id": "TH020201",
              "name": "传热系数 h·达标性",
              "threshold": [
                50,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "对流换热系数",
              "derived_from": "TH02C02",
              "na": false
            },
            {
              "id": "TH020202",
              "name": "传热系数 h·裕度",
              "threshold": [
                56,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "对流换热系数",
              "base_check": "TH020201",
              "derived_from": "TH02C02",
              "na": false
            },
            {
              "id": "TH020203",
              "name": "传热系数 h·趋势",
              "threshold": [
                60,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "对流换热系数",
              "base_check": "TH020201",
              "derived_from": "TH02C02",
              "na": false
            },
            {
              "id": "TH020204",
              "name": "传热系数 h·确定性",
              "threshold": [
                66,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "对流换热系数",
              "base_check": "TH020201",
              "derived_from": "TH02C02",
              "na": false
            },
            {
              "id": "TH020205",
              "name": "传热系数 h·安全边际",
              "threshold": [
                74,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "对流换热系数",
              "base_check": "TH020201",
              "derived_from": "TH02C02",
              "na": false
            },
            {
              "id": "TH020206",
              "name": "传热系数 h·代价",
              "threshold": [
                71,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "对流换热系数",
              "base_check": "TH020201",
              "derived_from": "TH02C02",
              "na": false
            },
            {
              "id": "TH020301",
              "name": "冷却风速·达标性",
              "threshold": [
                10,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "空气流速是否足够",
              "derived_from": "TH02C03",
              "na": false
            },
            {
              "id": "TH020302",
              "name": "冷却风速·裕度",
              "threshold": [
                11.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "空气流速是否足够",
              "base_check": "TH020301",
              "derived_from": "TH02C03",
              "na": false
            },
            {
              "id": "TH020303",
              "name": "冷却风速·趋势",
              "threshold": [
                12,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "空气流速是否足够",
              "base_check": "TH020301",
              "derived_from": "TH02C03",
              "na": false
            },
            {
              "id": "TH020304",
              "name": "冷却风速·确定性",
              "threshold": [
                13.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "空气流速是否足够",
              "base_check": "TH020301",
              "derived_from": "TH02C03",
              "na": false
            },
            {
              "id": "TH020305",
              "name": "冷却风速·安全边际",
              "threshold": [
                14.8,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "空气流速是否足够",
              "base_check": "TH020301",
              "derived_from": "TH02C03",
              "na": false
            },
            {
              "id": "TH020306",
              "name": "冷却风速·代价",
              "threshold": [
                14.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "空气流速是否足够",
              "base_check": "TH020301",
              "derived_from": "TH02C03",
              "na": false
            },
            {
              "id": "TH020401",
              "name": "散热面积·达标性",
              "threshold": [
                0.5,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "有效散热面积",
              "derived_from": "TH02C04",
              "na": false
            },
            {
              "id": "TH020402",
              "name": "散热面积·裕度",
              "threshold": [
                0.56,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "有效散热面积",
              "base_check": "TH020401",
              "derived_from": "TH02C04",
              "na": false
            },
            {
              "id": "TH020403",
              "name": "散热面积·趋势",
              "threshold": [
                0.6,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "有效散热面积",
              "base_check": "TH020401",
              "derived_from": "TH02C04",
              "na": false
            },
            {
              "id": "TH020404",
              "name": "散热面积·确定性",
              "threshold": [
                0.66,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "有效散热面积",
              "base_check": "TH020401",
              "derived_from": "TH02C04",
              "na": false
            },
            {
              "id": "TH020405",
              "name": "散热面积·安全边际",
              "threshold": [
                0.74,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "有效散热面积",
              "base_check": "TH020401",
              "derived_from": "TH02C04",
              "na": false
            },
            {
              "id": "TH020406",
              "name": "散热面积·代价",
              "threshold": [
                0.71,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "有效散热面积",
              "base_check": "TH020401",
              "derived_from": "TH02C04",
              "na": false
            },
            {
              "id": "TH020501",
              "name": "冷却通道设计·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "冷却水路/油路设计",
              "derived_from": "TH02C05",
              "na": false
            },
            {
              "id": "TH020502",
              "name": "冷却通道设计·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "冷却水路/油路设计",
              "base_check": "TH020501",
              "derived_from": "TH02C05",
              "na": false
            },
            {
              "id": "TH020503",
              "name": "冷却通道设计·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "冷却水路/油路设计",
              "base_check": "TH020501",
              "derived_from": "TH02C05",
              "na": false
            },
            {
              "id": "TH020504",
              "name": "冷却通道设计·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "冷却水路/油路设计",
              "base_check": "TH020501",
              "derived_from": "TH02C05",
              "na": false
            },
            {
              "id": "TH020505",
              "name": "冷却通道设计·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "冷却水路/油路设计",
              "base_check": "TH020501",
              "derived_from": "TH02C05",
              "na": false
            },
            {
              "id": "TH020506",
              "name": "冷却通道设计·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "冷却水路/油路设计",
              "base_check": "TH020501",
              "derived_from": "TH02C05",
              "na": false
            },
            {
              "id": "TH020601",
              "name": "温差效率·达标性",
              "threshold": [
                5,
                20
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "进出口温差评估",
              "derived_from": "TH02C06",
              "na": false
            },
            {
              "id": "TH020602",
              "name": "温差效率·裕度",
              "threshold": [
                5.9,
                19.1
              ],
              "threshold_type": "range",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "进出口温差评估",
              "base_check": "TH020601",
              "derived_from": "TH02C06",
              "na": false
            },
            {
              "id": "TH020603",
              "name": "温差效率·趋势",
              "threshold": [
                6.5,
                18.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "进出口温差评估",
              "base_check": "TH020601",
              "derived_from": "TH02C06",
              "na": false
            },
            {
              "id": "TH020604",
              "name": "温差效率·确定性",
              "threshold": [
                7.4,
                17.6
              ],
              "threshold_type": "range",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "进出口温差评估",
              "base_check": "TH020601",
              "derived_from": "TH02C06",
              "na": false
            },
            {
              "id": "TH020605",
              "name": "温差效率·安全边际",
              "threshold": [
                8.6,
                16.4
              ],
              "threshold_type": "range",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "进出口温差评估",
              "base_check": "TH020601",
              "derived_from": "TH02C06",
              "na": false
            },
            {
              "id": "TH020606",
              "name": "温差效率·代价",
              "threshold": [
                8.15,
                16.85
              ],
              "threshold_type": "range",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "进出口温差评估",
              "base_check": "TH020601",
              "derived_from": "TH02C06",
              "na": false
            }
          ]
        },
        {
          "name": "热点热应力",
          "checks": [
            {
              "id": "TH030101",
              "name": "热点温度 T_max·达标性",
              "threshold": [
                null,
                150
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "最高温度值",
              "derived_from": "TH03C01",
              "na": false
            },
            {
              "id": "TH030102",
              "name": "热点温度 T_max·裕度",
              "threshold": [
                null,
                132
              ],
              "threshold_type": "max",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "最高温度值",
              "base_check": "TH030101",
              "derived_from": "TH03C01",
              "na": false
            },
            {
              "id": "TH030103",
              "name": "热点温度 T_max·趋势",
              "threshold": [
                null,
                120
              ],
              "threshold_type": "max",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "最高温度值",
              "base_check": "TH030101",
              "derived_from": "TH03C01",
              "na": false
            },
            {
              "id": "TH030104",
              "name": "热点温度 T_max·确定性",
              "threshold": [
                null,
                102
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "最高温度值",
              "base_check": "TH030101",
              "derived_from": "TH03C01",
              "na": false
            },
            {
              "id": "TH030105",
              "name": "热点温度 T_max·安全边际",
              "threshold": [
                null,
                78
              ],
              "threshold_type": "max",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "最高温度值",
              "base_check": "TH030101",
              "derived_from": "TH03C01",
              "na": false
            },
            {
              "id": "TH030106",
              "name": "热点温度 T_max·代价",
              "threshold": [
                null,
                87
              ],
              "threshold_type": "max",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "最高温度值",
              "base_check": "TH030101",
              "derived_from": "TH03C01",
              "na": false
            },
            {
              "id": "TH030201",
              "name": "热应力 σ_th·达标性",
              "threshold": [
                null,
                100
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "热膨胀引起的应力",
              "derived_from": "TH04C01",
              "na": false
            },
            {
              "id": "TH030202",
              "name": "热应力 σ_th·裕度",
              "threshold": [
                null,
                88
              ],
              "threshold_type": "max",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "热膨胀引起的应力",
              "base_check": "TH030201",
              "derived_from": "TH04C01",
              "na": false
            },
            {
              "id": "TH030203",
              "name": "热应力 σ_th·趋势",
              "threshold": [
                null,
                80
              ],
              "threshold_type": "max",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "热膨胀引起的应力",
              "base_check": "TH030201",
              "derived_from": "TH04C01",
              "na": false
            },
            {
              "id": "TH030204",
              "name": "热应力 σ_th·确定性",
              "threshold": [
                null,
                68
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "热膨胀引起的应力",
              "base_check": "TH030201",
              "derived_from": "TH04C01",
              "na": false
            },
            {
              "id": "TH030205",
              "name": "热应力 σ_th·安全边际",
              "threshold": [
                null,
                52
              ],
              "threshold_type": "max",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "热膨胀引起的应力",
              "base_check": "TH030201",
              "derived_from": "TH04C01",
              "na": false
            },
            {
              "id": "TH030206",
              "name": "热应力 σ_th·代价",
              "threshold": [
                null,
                58
              ],
              "threshold_type": "max",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "热膨胀引起的应力",
              "base_check": "TH030201",
              "derived_from": "TH04C01",
              "na": false
            },
            {
              "id": "TH030301",
              "name": "热点位置稳定性·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热点位置是否固定",
              "derived_from": "TH03C02",
              "na": false
            },
            {
              "id": "TH030302",
              "name": "热点位置稳定性·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热点位置是否固定",
              "base_check": "TH030301",
              "derived_from": "TH03C02",
              "na": false
            },
            {
              "id": "TH030303",
              "name": "热点位置稳定性·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热点位置是否固定",
              "base_check": "TH030301",
              "derived_from": "TH03C02",
              "na": false
            },
            {
              "id": "TH030304",
              "name": "热点位置稳定性·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热点位置是否固定",
              "base_check": "TH030301",
              "derived_from": "TH03C02",
              "na": false
            },
            {
              "id": "TH030305",
              "name": "热点位置稳定性·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热点位置是否固定",
              "base_check": "TH030301",
              "derived_from": "TH03C02",
              "na": false
            },
            {
              "id": "TH030306",
              "name": "热点位置稳定性·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热点位置是否固定",
              "base_check": "TH030301",
              "derived_from": "TH03C02",
              "na": false
            },
            {
              "id": "TH030401",
              "name": "热循环寿命·达标性",
              "threshold": [
                10000,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热疲劳寿命评估",
              "derived_from": "TH04C02",
              "na": false
            },
            {
              "id": "TH030402",
              "name": "热循环寿命·裕度",
              "threshold": [
                11200,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热疲劳寿命评估",
              "base_check": "TH030401",
              "derived_from": "TH04C02",
              "na": false
            },
            {
              "id": "TH030403",
              "name": "热循环寿命·趋势",
              "threshold": [
                12000,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热疲劳寿命评估",
              "base_check": "TH030401",
              "derived_from": "TH04C02",
              "na": false
            },
            {
              "id": "TH030404",
              "name": "热循环寿命·确定性",
              "threshold": [
                13200,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热疲劳寿命评估",
              "base_check": "TH030401",
              "derived_from": "TH04C02",
              "na": false
            },
            {
              "id": "TH030405",
              "name": "热循环寿命·安全边际",
              "threshold": [
                14800,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热疲劳寿命评估",
              "base_check": "TH030401",
              "derived_from": "TH04C02",
              "na": false
            },
            {
              "id": "TH030406",
              "name": "热循环寿命·代价",
              "threshold": [
                14200,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热疲劳寿命评估",
              "base_check": "TH030401",
              "derived_from": "TH04C02",
              "na": false
            },
            {
              "id": "TH030501",
              "name": "热点梯度·达标性",
              "threshold": [
                null,
                50
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热点附近温度梯度",
              "derived_from": "TH03C03",
              "na": false
            },
            {
              "id": "TH030502",
              "name": "热点梯度·裕度",
              "threshold": [
                null,
                44
              ],
              "threshold_type": "max",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热点附近温度梯度",
              "base_check": "TH030501",
              "derived_from": "TH03C03",
              "na": false
            },
            {
              "id": "TH030503",
              "name": "热点梯度·趋势",
              "threshold": [
                null,
                40
              ],
              "threshold_type": "max",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热点附近温度梯度",
              "base_check": "TH030501",
              "derived_from": "TH03C03",
              "na": false
            },
            {
              "id": "TH030504",
              "name": "热点梯度·确定性",
              "threshold": [
                null,
                34
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热点附近温度梯度",
              "base_check": "TH030501",
              "derived_from": "TH03C03",
              "na": false
            },
            {
              "id": "TH030505",
              "name": "热点梯度·安全边际",
              "threshold": [
                null,
                26
              ],
              "threshold_type": "max",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热点附近温度梯度",
              "base_check": "TH030501",
              "derived_from": "TH03C03",
              "na": false
            },
            {
              "id": "TH030506",
              "name": "热点梯度·代价",
              "threshold": [
                null,
                29
              ],
              "threshold_type": "max",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热点附近温度梯度",
              "base_check": "TH030501",
              "derived_from": "TH03C03",
              "na": false
            },
            {
              "id": "TH030601",
              "name": "材料热膨胀系数·达标性",
              "threshold": [
                null,
                15
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "CTE 匹配度",
              "derived_from": "TH04C03",
              "na": false
            },
            {
              "id": "TH030602",
              "name": "材料热膨胀系数·裕度",
              "threshold": [
                null,
                13.2
              ],
              "threshold_type": "max",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "CTE 匹配度",
              "base_check": "TH030601",
              "derived_from": "TH04C03",
              "na": false
            },
            {
              "id": "TH030603",
              "name": "材料热膨胀系数·趋势",
              "threshold": [
                null,
                12
              ],
              "threshold_type": "max",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "CTE 匹配度",
              "base_check": "TH030601",
              "derived_from": "TH04C03",
              "na": false
            },
            {
              "id": "TH030604",
              "name": "材料热膨胀系数·确定性",
              "threshold": [
                null,
                10.2
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "CTE 匹配度",
              "base_check": "TH030601",
              "derived_from": "TH04C03",
              "na": false
            },
            {
              "id": "TH030605",
              "name": "材料热膨胀系数·安全边际",
              "threshold": [
                null,
                7.8
              ],
              "threshold_type": "max",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "CTE 匹配度",
              "base_check": "TH030601",
              "derived_from": "TH04C03",
              "na": false
            },
            {
              "id": "TH030606",
              "name": "材料热膨胀系数·代价",
              "threshold": [
                null,
                8.7
              ],
              "threshold_type": "max",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "CTE 匹配度",
              "base_check": "TH030601",
              "derived_from": "TH04C03",
              "na": false
            }
          ]
        },
        {
          "name": "绝缘耐热",
          "checks": [
            {
              "id": "TH040101",
              "name": "绝缘等级·达标性",
              "threshold": [
                1,
                6
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "绝缘材料耐热等级",
              "derived_from": "TH05C01",
              "na": false
            },
            {
              "id": "TH040102",
              "name": "绝缘等级·裕度",
              "threshold": [
                1.3,
                5.7
              ],
              "threshold_type": "range",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘材料耐热等级",
              "base_check": "TH040101",
              "derived_from": "TH05C01",
              "na": false
            },
            {
              "id": "TH040103",
              "name": "绝缘等级·趋势",
              "threshold": [
                1.5,
                5.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘材料耐热等级",
              "base_check": "TH040101",
              "derived_from": "TH05C01",
              "na": false
            },
            {
              "id": "TH040104",
              "name": "绝缘等级·确定性",
              "threshold": [
                1.8,
                5.2
              ],
              "threshold_type": "range",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘材料耐热等级",
              "base_check": "TH040101",
              "derived_from": "TH05C01",
              "na": false
            },
            {
              "id": "TH040105",
              "name": "绝缘等级·安全边际",
              "threshold": [
                2.2,
                4.8
              ],
              "threshold_type": "range",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘材料耐热等级",
              "base_check": "TH040101",
              "derived_from": "TH05C01",
              "na": false
            },
            {
              "id": "TH040106",
              "name": "绝缘等级·代价",
              "threshold": [
                2.05,
                4.95
              ],
              "threshold_type": "range",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘材料耐热等级",
              "base_check": "TH040101",
              "derived_from": "TH05C01",
              "na": false
            },
            {
              "id": "TH040201",
              "name": "温升余量·达标性",
              "threshold": [
                15,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "实际温升 vs 绝缘极限",
              "derived_from": "TH05C02",
              "na": false
            },
            {
              "id": "TH040202",
              "name": "温升余量·裕度",
              "threshold": [
                16.8,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "实际温升 vs 绝缘极限",
              "base_check": "TH040201",
              "derived_from": "TH05C02",
              "na": false
            },
            {
              "id": "TH040203",
              "name": "温升余量·趋势",
              "threshold": [
                18,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "实际温升 vs 绝缘极限",
              "base_check": "TH040201",
              "derived_from": "TH05C02",
              "na": false
            },
            {
              "id": "TH040204",
              "name": "温升余量·确定性",
              "threshold": [
                19.8,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "实际温升 vs 绝缘极限",
              "base_check": "TH040201",
              "derived_from": "TH05C02",
              "na": false
            },
            {
              "id": "TH040205",
              "name": "温升余量·安全边际",
              "threshold": [
                22.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "实际温升 vs 绝缘极限",
              "base_check": "TH040201",
              "derived_from": "TH05C02",
              "na": false
            },
            {
              "id": "TH040206",
              "name": "温升余量·代价",
              "threshold": [
                21.3,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "实际温升 vs 绝缘极限",
              "base_check": "TH040201",
              "derived_from": "TH05C02",
              "na": false
            },
            {
              "id": "TH040301",
              "name": "绝缘老化速率·达标性",
              "threshold": [
                10,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热老化预测寿命",
              "derived_from": "TH05C03",
              "na": false
            },
            {
              "id": "TH040302",
              "name": "绝缘老化速率·裕度",
              "threshold": [
                11.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热老化预测寿命",
              "base_check": "TH040301",
              "derived_from": "TH05C03",
              "na": false
            },
            {
              "id": "TH040303",
              "name": "绝缘老化速率·趋势",
              "threshold": [
                12,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热老化预测寿命",
              "base_check": "TH040301",
              "derived_from": "TH05C03",
              "na": false
            },
            {
              "id": "TH040304",
              "name": "绝缘老化速率·确定性",
              "threshold": [
                13.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热老化预测寿命",
              "base_check": "TH040301",
              "derived_from": "TH05C03",
              "na": false
            },
            {
              "id": "TH040305",
              "name": "绝缘老化速率·安全边际",
              "threshold": [
                14.8,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热老化预测寿命",
              "base_check": "TH040301",
              "derived_from": "TH05C03",
              "na": false
            },
            {
              "id": "TH040306",
              "name": "绝缘老化速率·代价",
              "threshold": [
                14.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热老化预测寿命",
              "base_check": "TH040301",
              "derived_from": "TH05C03",
              "na": false
            },
            {
              "id": "TH040401",
              "name": "绝缘电阻·达标性",
              "threshold": [
                100,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "绝缘电阻值",
              "derived_from": "TH05C04",
              "na": false
            },
            {
              "id": "TH040402",
              "name": "绝缘电阻·裕度",
              "threshold": [
                112,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "绝缘电阻值",
              "base_check": "TH040401",
              "derived_from": "TH05C04",
              "na": false
            },
            {
              "id": "TH040403",
              "name": "绝缘电阻·趋势",
              "threshold": [
                120,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "绝缘电阻值",
              "base_check": "TH040401",
              "derived_from": "TH05C04",
              "na": false
            },
            {
              "id": "TH040404",
              "name": "绝缘电阻·确定性",
              "threshold": [
                132,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "绝缘电阻值",
              "base_check": "TH040401",
              "derived_from": "TH05C04",
              "na": false
            },
            {
              "id": "TH040405",
              "name": "绝缘电阻·安全边际",
              "threshold": [
                148,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "绝缘电阻值",
              "base_check": "TH040401",
              "derived_from": "TH05C04",
              "na": false
            },
            {
              "id": "TH040406",
              "name": "绝缘电阻·代价",
              "threshold": [
                142,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "绝缘电阻值",
              "base_check": "TH040401",
              "derived_from": "TH05C04",
              "na": false
            },
            {
              "id": "TH040501",
              "name": "介电强度·达标性",
              "threshold": [
                500,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "耐压能力",
              "derived_from": "TH05C05",
              "na": false
            },
            {
              "id": "TH040502",
              "name": "介电强度·裕度",
              "threshold": [
                560,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "耐压能力",
              "base_check": "TH040501",
              "derived_from": "TH05C05",
              "na": false
            },
            {
              "id": "TH040503",
              "name": "介电强度·趋势",
              "threshold": [
                600,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "耐压能力",
              "base_check": "TH040501",
              "derived_from": "TH05C05",
              "na": false
            },
            {
              "id": "TH040504",
              "name": "介电强度·确定性",
              "threshold": [
                660,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "耐压能力",
              "base_check": "TH040501",
              "derived_from": "TH05C05",
              "na": false
            },
            {
              "id": "TH040505",
              "name": "介电强度·安全边际",
              "threshold": [
                740,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "耐压能力",
              "base_check": "TH040501",
              "derived_from": "TH05C05",
              "na": false
            },
            {
              "id": "TH040506",
              "name": "介电强度·代价",
              "threshold": [
                710,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "耐压能力",
              "base_check": "TH040501",
              "derived_from": "TH05C05",
              "na": false
            },
            {
              "id": "TH040601",
              "name": "绝缘厚度·达标性",
              "threshold": [
                0.5,
                3
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "绝缘层厚度是否合适",
              "derived_from": "TH05C06",
              "na": false
            },
            {
              "id": "TH040602",
              "name": "绝缘厚度·裕度",
              "threshold": [
                0.65,
                2.85
              ],
              "threshold_type": "range",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "绝缘层厚度是否合适",
              "base_check": "TH040601",
              "derived_from": "TH05C06",
              "na": false
            },
            {
              "id": "TH040603",
              "name": "绝缘厚度·趋势",
              "threshold": [
                0.75,
                2.75
              ],
              "threshold_type": "range",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "绝缘层厚度是否合适",
              "base_check": "TH040601",
              "derived_from": "TH05C06",
              "na": false
            },
            {
              "id": "TH040604",
              "name": "绝缘厚度·确定性",
              "threshold": [
                0.9,
                2.6
              ],
              "threshold_type": "range",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "绝缘层厚度是否合适",
              "base_check": "TH040601",
              "derived_from": "TH05C06",
              "na": false
            },
            {
              "id": "TH040605",
              "name": "绝缘厚度·安全边际",
              "threshold": [
                1.1,
                2.4
              ],
              "threshold_type": "range",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "绝缘层厚度是否合适",
              "base_check": "TH040601",
              "derived_from": "TH05C06",
              "na": false
            },
            {
              "id": "TH040606",
              "name": "绝缘厚度·代价",
              "threshold": [
                1.025,
                2.475
              ],
              "threshold_type": "range",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "绝缘层厚度是否合适",
              "base_check": "TH040601",
              "derived_from": "TH05C06",
              "na": false
            }
          ]
        },
        {
          "name": "热阻抗平衡",
          "checks": [
            {
              "id": "TH050101",
              "name": "结到环境热阻 R_thJA·达标性",
              "threshold": [
                null,
                2
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "总热阻评估",
              "derived_from": "TH06C01",
              "na": false
            },
            {
              "id": "TH050102",
              "name": "结到环境热阻 R_thJA·裕度",
              "threshold": [
                null,
                1.76
              ],
              "threshold_type": "max",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "总热阻评估",
              "base_check": "TH050101",
              "derived_from": "TH06C01",
              "na": false
            },
            {
              "id": "TH050103",
              "name": "结到环境热阻 R_thJA·趋势",
              "threshold": [
                null,
                1.6
              ],
              "threshold_type": "max",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "总热阻评估",
              "base_check": "TH050101",
              "derived_from": "TH06C01",
              "na": false
            },
            {
              "id": "TH050104",
              "name": "结到环境热阻 R_thJA·确定性",
              "threshold": [
                null,
                1.36
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "总热阻评估",
              "base_check": "TH050101",
              "derived_from": "TH06C01",
              "na": false
            },
            {
              "id": "TH050105",
              "name": "结到环境热阻 R_thJA·安全边际",
              "threshold": [
                null,
                1.04
              ],
              "threshold_type": "max",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "总热阻评估",
              "base_check": "TH050101",
              "derived_from": "TH06C01",
              "na": false
            },
            {
              "id": "TH050106",
              "name": "结到环境热阻 R_thJA·代价",
              "threshold": [
                null,
                1.16
              ],
              "threshold_type": "max",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "总热阻评估",
              "base_check": "TH050101",
              "derived_from": "TH06C01",
              "na": false
            },
            {
              "id": "TH050201",
              "name": "产热=散热·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "热平衡方程是否成立",
              "derived_from": "TH07C01",
              "na": false
            },
            {
              "id": "TH050202",
              "name": "产热=散热·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "热平衡方程是否成立",
              "base_check": "TH050201",
              "derived_from": "TH07C01",
              "na": false
            },
            {
              "id": "TH050203",
              "name": "产热=散热·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "热平衡方程是否成立",
              "base_check": "TH050201",
              "derived_from": "TH07C01",
              "na": false
            },
            {
              "id": "TH050204",
              "name": "产热=散热·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "热平衡方程是否成立",
              "base_check": "TH050201",
              "derived_from": "TH07C01",
              "na": false
            },
            {
              "id": "TH050205",
              "name": "产热=散热·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "热平衡方程是否成立",
              "base_check": "TH050201",
              "derived_from": "TH07C01",
              "na": false
            },
            {
              "id": "TH050206",
              "name": "产热=散热·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "热平衡方程是否成立",
              "base_check": "TH050201",
              "derived_from": "TH07C01",
              "na": false
            },
            {
              "id": "TH050301",
              "name": "热通路设计·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热传导路径是否优化",
              "derived_from": "TH06C02",
              "na": false
            },
            {
              "id": "TH050302",
              "name": "热通路设计·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热传导路径是否优化",
              "base_check": "TH050301",
              "derived_from": "TH06C02",
              "na": false
            },
            {
              "id": "TH050303",
              "name": "热通路设计·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热传导路径是否优化",
              "base_check": "TH050301",
              "derived_from": "TH06C02",
              "na": false
            },
            {
              "id": "TH050304",
              "name": "热通路设计·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热传导路径是否优化",
              "base_check": "TH050301",
              "derived_from": "TH06C02",
              "na": false
            },
            {
              "id": "TH050305",
              "name": "热通路设计·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热传导路径是否优化",
              "base_check": "TH050301",
              "derived_from": "TH06C02",
              "na": false
            },
            {
              "id": "TH050306",
              "name": "热通路设计·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热传导路径是否优化",
              "base_check": "TH050301",
              "derived_from": "TH06C02",
              "na": false
            },
            {
              "id": "TH050401",
              "name": "稳态时间·达标性",
              "threshold": [
                null,
                1800
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "达到稳态所需时间",
              "derived_from": "TH07C02",
              "na": false
            },
            {
              "id": "TH050402",
              "name": "稳态时间·裕度",
              "threshold": [
                null,
                1584
              ],
              "threshold_type": "max",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "达到稳态所需时间",
              "base_check": "TH050401",
              "derived_from": "TH07C02",
              "na": false
            },
            {
              "id": "TH050403",
              "name": "稳态时间·趋势",
              "threshold": [
                null,
                1440
              ],
              "threshold_type": "max",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "达到稳态所需时间",
              "base_check": "TH050401",
              "derived_from": "TH07C02",
              "na": false
            },
            {
              "id": "TH050404",
              "name": "稳态时间·确定性",
              "threshold": [
                null,
                1224
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "达到稳态所需时间",
              "base_check": "TH050401",
              "derived_from": "TH07C02",
              "na": false
            },
            {
              "id": "TH050405",
              "name": "稳态时间·安全边际",
              "threshold": [
                null,
                936
              ],
              "threshold_type": "max",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "达到稳态所需时间",
              "base_check": "TH050401",
              "derived_from": "TH07C02",
              "na": false
            },
            {
              "id": "TH050406",
              "name": "稳态时间·代价",
              "threshold": [
                null,
                1044
              ],
              "threshold_type": "max",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "达到稳态所需时间",
              "base_check": "TH050401",
              "derived_from": "TH07C02",
              "na": false
            },
            {
              "id": "TH050501",
              "name": "接触热阻·达标性",
              "threshold": [
                null,
                0.5
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "界面接触热阻",
              "derived_from": "TH06C03",
              "na": false
            },
            {
              "id": "TH050502",
              "name": "接触热阻·裕度",
              "threshold": [
                null,
                0.44
              ],
              "threshold_type": "max",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "界面接触热阻",
              "base_check": "TH050501",
              "derived_from": "TH06C03",
              "na": false
            },
            {
              "id": "TH050503",
              "name": "接触热阻·趋势",
              "threshold": [
                null,
                0.4
              ],
              "threshold_type": "max",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "界面接触热阻",
              "base_check": "TH050501",
              "derived_from": "TH06C03",
              "na": false
            },
            {
              "id": "TH050504",
              "name": "接触热阻·确定性",
              "threshold": [
                null,
                0.34
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "界面接触热阻",
              "base_check": "TH050501",
              "derived_from": "TH06C03",
              "na": false
            },
            {
              "id": "TH050505",
              "name": "接触热阻·安全边际",
              "threshold": [
                null,
                0.26
              ],
              "threshold_type": "max",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "界面接触热阻",
              "base_check": "TH050501",
              "derived_from": "TH06C03",
              "na": false
            },
            {
              "id": "TH050506",
              "name": "接触热阻·代价",
              "threshold": [
                null,
                0.29
              ],
              "threshold_type": "max",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "界面接触热阻",
              "base_check": "TH050501",
              "derived_from": "TH06C03",
              "na": false
            },
            {
              "id": "TH050601",
              "name": "瞬态温升·达标性",
              "threshold": [
                null,
                50
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "短时过载温升响应",
              "derived_from": "TH07C03",
              "na": false
            },
            {
              "id": "TH050602",
              "name": "瞬态温升·裕度",
              "threshold": [
                null,
                44
              ],
              "threshold_type": "max",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "短时过载温升响应",
              "base_check": "TH050601",
              "derived_from": "TH07C03",
              "na": false
            },
            {
              "id": "TH050603",
              "name": "瞬态温升·趋势",
              "threshold": [
                null,
                40
              ],
              "threshold_type": "max",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "短时过载温升响应",
              "base_check": "TH050601",
              "derived_from": "TH07C03",
              "na": false
            },
            {
              "id": "TH050604",
              "name": "瞬态温升·确定性",
              "threshold": [
                null,
                34
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "短时过载温升响应",
              "base_check": "TH050601",
              "derived_from": "TH07C03",
              "na": false
            },
            {
              "id": "TH050605",
              "name": "瞬态温升·安全边际",
              "threshold": [
                null,
                26
              ],
              "threshold_type": "max",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "短时过载温升响应",
              "base_check": "TH050601",
              "derived_from": "TH07C03",
              "na": false
            },
            {
              "id": "TH050606",
              "name": "瞬态温升·代价",
              "threshold": [
                null,
                29
              ],
              "threshold_type": "max",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "短时过载温升响应",
              "base_check": "TH050601",
              "derived_from": "TH07C03",
              "na": false
            }
          ]
        },
        {
          "name": "热失控防护",
          "checks": [
            {
              "id": "TH060101",
              "name": "热失控条件·达标性",
              "threshold": [
                0,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "是否存在热失控风险",
              "derived_from": "TH08C01",
              "na": false
            },
            {
              "id": "TH060102",
              "name": "热失控条件·裕度",
              "threshold": [
                0,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "是否存在热失控风险",
              "base_check": "TH060101",
              "derived_from": "TH08C01",
              "na": false
            },
            {
              "id": "TH060103",
              "name": "热失控条件·趋势",
              "threshold": [
                0,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "是否存在热失控风险",
              "base_check": "TH060101",
              "derived_from": "TH08C01",
              "na": false
            },
            {
              "id": "TH060104",
              "name": "热失控条件·确定性",
              "threshold": [
                0,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "是否存在热失控风险",
              "base_check": "TH060101",
              "derived_from": "TH08C01",
              "na": false
            },
            {
              "id": "TH060105",
              "name": "热失控条件·安全边际",
              "threshold": [
                0,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "是否存在热失控风险",
              "base_check": "TH060101",
              "derived_from": "TH08C01",
              "na": false
            },
            {
              "id": "TH060106",
              "name": "热失控条件·代价",
              "threshold": [
                0,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "是否存在热失控风险",
              "base_check": "TH060101",
              "derived_from": "TH08C01",
              "na": false
            },
            {
              "id": "TH060201",
              "name": "温度反馈控制·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "是否有温度监控",
              "derived_from": "TH08C02",
              "na": false
            },
            {
              "id": "TH060202",
              "name": "温度反馈控制·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "是否有温度监控",
              "base_check": "TH060201",
              "derived_from": "TH08C02",
              "na": false
            },
            {
              "id": "TH060203",
              "name": "温度反馈控制·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "是否有温度监控",
              "base_check": "TH060201",
              "derived_from": "TH08C02",
              "na": false
            },
            {
              "id": "TH060204",
              "name": "温度反馈控制·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "是否有温度监控",
              "base_check": "TH060201",
              "derived_from": "TH08C02",
              "na": false
            },
            {
              "id": "TH060205",
              "name": "温度反馈控制·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "是否有温度监控",
              "base_check": "TH060201",
              "derived_from": "TH08C02",
              "na": false
            },
            {
              "id": "TH060206",
              "name": "温度反馈控制·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "是否有温度监控",
              "base_check": "TH060201",
              "derived_from": "TH08C02",
              "na": false
            },
            {
              "id": "TH060301",
              "name": "过温保护·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "过热保护机制",
              "derived_from": "TH08C03",
              "na": false
            },
            {
              "id": "TH060302",
              "name": "过温保护·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "过热保护机制",
              "base_check": "TH060301",
              "derived_from": "TH08C03",
              "na": false
            },
            {
              "id": "TH060303",
              "name": "过温保护·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "过热保护机制",
              "base_check": "TH060301",
              "derived_from": "TH08C03",
              "na": false
            },
            {
              "id": "TH060304",
              "name": "过温保护·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "过热保护机制",
              "base_check": "TH060301",
              "derived_from": "TH08C03",
              "na": false
            },
            {
              "id": "TH060305",
              "name": "过温保护·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "过热保护机制",
              "base_check": "TH060301",
              "derived_from": "TH08C03",
              "na": false
            },
            {
              "id": "TH060306",
              "name": "过温保护·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "过热保护机制",
              "base_check": "TH060301",
              "derived_from": "TH08C03",
              "na": false
            },
            {
              "id": "TH060401",
              "name": "散热冗余·达标性",
              "threshold": [
                1.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "散热能力余量",
              "derived_from": "TH08C04",
              "na": false
            },
            {
              "id": "TH060402",
              "name": "散热冗余·裕度",
              "threshold": [
                1.344,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "散热能力余量",
              "base_check": "TH060401",
              "derived_from": "TH08C04",
              "na": false
            },
            {
              "id": "TH060403",
              "name": "散热冗余·趋势",
              "threshold": [
                1.44,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "散热能力余量",
              "base_check": "TH060401",
              "derived_from": "TH08C04",
              "na": false
            },
            {
              "id": "TH060404",
              "name": "散热冗余·确定性",
              "threshold": [
                1.584,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "散热能力余量",
              "base_check": "TH060401",
              "derived_from": "TH08C04",
              "na": false
            },
            {
              "id": "TH060405",
              "name": "散热冗余·安全边际",
              "threshold": [
                1.776,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "散热能力余量",
              "base_check": "TH060401",
              "derived_from": "TH08C04",
              "na": false
            },
            {
              "id": "TH060406",
              "name": "散热冗余·代价",
              "threshold": [
                1.704,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "散热能力余量",
              "base_check": "TH060401",
              "derived_from": "TH08C04",
              "na": false
            },
            {
              "id": "TH060501",
              "name": "故障模式分析·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热故障 FMEA",
              "derived_from": "TH08C05",
              "na": false
            },
            {
              "id": "TH060502",
              "name": "故障模式分析·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热故障 FMEA",
              "base_check": "TH060501",
              "derived_from": "TH08C05",
              "na": false
            },
            {
              "id": "TH060503",
              "name": "故障模式分析·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热故障 FMEA",
              "base_check": "TH060501",
              "derived_from": "TH08C05",
              "na": false
            },
            {
              "id": "TH060504",
              "name": "故障模式分析·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热故障 FMEA",
              "base_check": "TH060501",
              "derived_from": "TH08C05",
              "na": false
            },
            {
              "id": "TH060505",
              "name": "故障模式分析·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热故障 FMEA",
              "base_check": "TH060501",
              "derived_from": "TH08C05",
              "na": false
            },
            {
              "id": "TH060506",
              "name": "故障模式分析·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热故障 FMEA",
              "base_check": "TH060501",
              "derived_from": "TH08C05",
              "na": false
            },
            {
              "id": "TH060601",
              "name": "应急措施·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "TH",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热失控应急预案",
              "derived_from": "TH08C06",
              "na": false
            },
            {
              "id": "TH060602",
              "name": "应急措施·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.56,
              "domain": "TH",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热失控应急预案",
              "base_check": "TH060601",
              "derived_from": "TH08C06",
              "na": false
            },
            {
              "id": "TH060603",
              "name": "应急措施·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.6,
              "domain": "TH",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热失控应急预案",
              "base_check": "TH060601",
              "derived_from": "TH08C06",
              "na": false
            },
            {
              "id": "TH060604",
              "name": "应急措施·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.66,
              "domain": "TH",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热失控应急预案",
              "base_check": "TH060601",
              "derived_from": "TH08C06",
              "na": false
            },
            {
              "id": "TH060605",
              "name": "应急措施·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.74,
              "domain": "TH",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热失控应急预案",
              "base_check": "TH060601",
              "derived_from": "TH08C06",
              "na": false
            },
            {
              "id": "TH060606",
              "name": "应急措施·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.71,
              "domain": "TH",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "热失控应急预案",
              "base_check": "TH060601",
              "derived_from": "TH08C06",
              "na": false
            }
          ]
        }
      ]
    },
    {
      "code": "ME",
      "name": "机械结构",
      "bagua": "震",
      "subdomains": [
        {
          "name": "转子结构",
          "checks": [
            {
              "id": "ME010101",
              "name": "转子外径 Dr·达标性",
              "threshold": [
                50,
                200
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "转子外径是否合理",
              "derived_from": "ME01C01",
              "na": false
            },
            {
              "id": "ME010102",
              "name": "转子外径 Dr·裕度",
              "threshold": [
                56.75,
                193.25
              ],
              "threshold_type": "range",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子外径是否合理",
              "base_check": "ME010101",
              "derived_from": "ME01C01",
              "na": false
            },
            {
              "id": "ME010103",
              "name": "转子外径 Dr·趋势",
              "threshold": [
                68.75,
                181.25
              ],
              "threshold_type": "range",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子外径是否合理",
              "base_check": "ME010101",
              "derived_from": "ME01C01",
              "na": false
            },
            {
              "id": "ME010104",
              "name": "转子外径 Dr·确定性",
              "threshold": [
                66.5,
                183.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子外径是否合理",
              "base_check": "ME010101",
              "derived_from": "ME01C01",
              "na": false
            },
            {
              "id": "ME010105",
              "name": "转子外径 Dr·安全边际",
              "threshold": [
                84.5,
                165.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子外径是否合理",
              "base_check": "ME010101",
              "derived_from": "ME01C01",
              "na": false
            },
            {
              "id": "ME010106",
              "name": "转子外径 Dr·代价",
              "threshold": [
                78.5,
                171.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子外径是否合理",
              "base_check": "ME010101",
              "derived_from": "ME01C01",
              "na": false
            },
            {
              "id": "ME010201",
              "name": "转子内径 d_r·达标性",
              "threshold": [
                15,
                60
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "转子轴孔直径",
              "derived_from": "ME01C02",
              "na": false
            },
            {
              "id": "ME010202",
              "name": "转子内径 d_r·裕度",
              "threshold": [
                17.025,
                57.975
              ],
              "threshold_type": "range",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子轴孔直径",
              "base_check": "ME010201",
              "derived_from": "ME01C02",
              "na": false
            },
            {
              "id": "ME010203",
              "name": "转子内径 d_r·趋势",
              "threshold": [
                20.625,
                54.375
              ],
              "threshold_type": "range",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子轴孔直径",
              "base_check": "ME010201",
              "derived_from": "ME01C02",
              "na": false
            },
            {
              "id": "ME010204",
              "name": "转子内径 d_r·确定性",
              "threshold": [
                19.95,
                55.05
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子轴孔直径",
              "base_check": "ME010201",
              "derived_from": "ME01C02",
              "na": false
            },
            {
              "id": "ME010205",
              "name": "转子内径 d_r·安全边际",
              "threshold": [
                25.35,
                49.65
              ],
              "threshold_type": "range",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子轴孔直径",
              "base_check": "ME010201",
              "derived_from": "ME01C02",
              "na": false
            },
            {
              "id": "ME010206",
              "name": "转子内径 d_r·代价",
              "threshold": [
                23.55,
                51.45
              ],
              "threshold_type": "range",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子轴孔直径",
              "base_check": "ME010201",
              "derived_from": "ME01C02",
              "na": false
            },
            {
              "id": "ME010301",
              "name": "转子轭厚 yr·达标性",
              "threshold": [
                5,
                20
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "转子轭部厚度",
              "derived_from": "ME01C03",
              "na": false
            },
            {
              "id": "ME010302",
              "name": "转子轭厚 yr·裕度",
              "threshold": [
                5.675,
                19.325
              ],
              "threshold_type": "range",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子轭部厚度",
              "base_check": "ME010301",
              "derived_from": "ME01C03",
              "na": false
            },
            {
              "id": "ME010303",
              "name": "转子轭厚 yr·趋势",
              "threshold": [
                6.875,
                18.125
              ],
              "threshold_type": "range",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子轭部厚度",
              "base_check": "ME010301",
              "derived_from": "ME01C03",
              "na": false
            },
            {
              "id": "ME010304",
              "name": "转子轭厚 yr·确定性",
              "threshold": [
                6.65,
                18.35
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子轭部厚度",
              "base_check": "ME010301",
              "derived_from": "ME01C03",
              "na": false
            },
            {
              "id": "ME010305",
              "name": "转子轭厚 yr·安全边际",
              "threshold": [
                8.45,
                16.55
              ],
              "threshold_type": "range",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子轭部厚度",
              "base_check": "ME010301",
              "derived_from": "ME01C03",
              "na": false
            },
            {
              "id": "ME010306",
              "name": "转子轭厚 yr·代价",
              "threshold": [
                7.85,
                17.15
              ],
              "threshold_type": "range",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子轭部厚度",
              "base_check": "ME010301",
              "derived_from": "ME01C03",
              "na": false
            },
            {
              "id": "ME010401",
              "name": "转子磁体厚·达标性",
              "threshold": [
                2,
                15
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "永磁体厚度",
              "derived_from": "ME01C04",
              "na": false
            },
            {
              "id": "ME010402",
              "name": "转子磁体厚·裕度",
              "threshold": [
                2.585,
                14.415
              ],
              "threshold_type": "range",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "永磁体厚度",
              "base_check": "ME010401",
              "derived_from": "ME01C04",
              "na": false
            },
            {
              "id": "ME010403",
              "name": "转子磁体厚·趋势",
              "threshold": [
                3.625,
                13.375
              ],
              "threshold_type": "range",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "永磁体厚度",
              "base_check": "ME010401",
              "derived_from": "ME01C04",
              "na": false
            },
            {
              "id": "ME010404",
              "name": "转子磁体厚·确定性",
              "threshold": [
                3.43,
                13.57
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "永磁体厚度",
              "base_check": "ME010401",
              "derived_from": "ME01C04",
              "na": false
            },
            {
              "id": "ME010405",
              "name": "转子磁体厚·安全边际",
              "threshold": [
                4.99,
                12.01
              ],
              "threshold_type": "range",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "永磁体厚度",
              "base_check": "ME010401",
              "derived_from": "ME01C04",
              "na": false
            },
            {
              "id": "ME010406",
              "name": "转子磁体厚·代价",
              "threshold": [
                4.47,
                12.53
              ],
              "threshold_type": "range",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "永磁体厚度",
              "base_check": "ME010401",
              "derived_from": "ME01C04",
              "na": false
            },
            {
              "id": "ME010501",
              "name": "转子结构强度·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "离心力下的强度",
              "derived_from": "ME01C05",
              "na": false
            },
            {
              "id": "ME010502",
              "name": "转子结构强度·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "离心力下的强度",
              "base_check": "ME010501",
              "derived_from": "ME01C05",
              "na": false
            },
            {
              "id": "ME010503",
              "name": "转子结构强度·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "离心力下的强度",
              "base_check": "ME010501",
              "derived_from": "ME01C05",
              "na": false
            },
            {
              "id": "ME010504",
              "name": "转子结构强度·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "离心力下的强度",
              "base_check": "ME010501",
              "derived_from": "ME01C05",
              "na": false
            },
            {
              "id": "ME010505",
              "name": "转子结构强度·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "离心力下的强度",
              "base_check": "ME010501",
              "derived_from": "ME01C05",
              "na": false
            },
            {
              "id": "ME010506",
              "name": "转子结构强度·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "离心力下的强度",
              "base_check": "ME010501",
              "derived_from": "ME01C05",
              "na": false
            },
            {
              "id": "ME010601",
              "name": "转子惯量·达标性",
              "threshold": [
                0.01,
                1
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "转动惯量评估",
              "derived_from": "ME01C06",
              "na": false
            },
            {
              "id": "ME010602",
              "name": "转子惯量·裕度",
              "threshold": [
                0.05455,
                0.95545
              ],
              "threshold_type": "range",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "转动惯量评估",
              "base_check": "ME010601",
              "derived_from": "ME01C06",
              "na": false
            },
            {
              "id": "ME010603",
              "name": "转子惯量·趋势",
              "threshold": [
                0.13375,
                0.87625
              ],
              "threshold_type": "range",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "转动惯量评估",
              "base_check": "ME010601",
              "derived_from": "ME01C06",
              "na": false
            },
            {
              "id": "ME010604",
              "name": "转子惯量·确定性",
              "threshold": [
                0.1189,
                0.8911
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "转动惯量评估",
              "base_check": "ME010601",
              "derived_from": "ME01C06",
              "na": false
            },
            {
              "id": "ME010605",
              "name": "转子惯量·安全边际",
              "threshold": [
                0.2377,
                0.7723
              ],
              "threshold_type": "range",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "转动惯量评估",
              "base_check": "ME010601",
              "derived_from": "ME01C06",
              "na": false
            },
            {
              "id": "ME010606",
              "name": "转子惯量·代价",
              "threshold": [
                0.1981,
                0.8119
              ],
              "threshold_type": "range",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "转动惯量评估",
              "base_check": "ME010601",
              "derived_from": "ME01C06",
              "na": false
            }
          ]
        },
        {
          "name": "定子铁心",
          "checks": [
            {
              "id": "ME020101",
              "name": "定子外径 Ds·达标性",
              "threshold": [
                100,
                300
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "定子外径是否合理",
              "derived_from": "ME02C01",
              "na": false
            },
            {
              "id": "ME020102",
              "name": "定子外径 Ds·裕度",
              "threshold": [
                109,
                291
              ],
              "threshold_type": "range",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子外径是否合理",
              "base_check": "ME020101",
              "derived_from": "ME02C01",
              "na": false
            },
            {
              "id": "ME020103",
              "name": "定子外径 Ds·趋势",
              "threshold": [
                125,
                275
              ],
              "threshold_type": "range",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子外径是否合理",
              "base_check": "ME020101",
              "derived_from": "ME02C01",
              "na": false
            },
            {
              "id": "ME020104",
              "name": "定子外径 Ds·确定性",
              "threshold": [
                122,
                278
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子外径是否合理",
              "base_check": "ME020101",
              "derived_from": "ME02C01",
              "na": false
            },
            {
              "id": "ME020105",
              "name": "定子外径 Ds·安全边际",
              "threshold": [
                146,
                254
              ],
              "threshold_type": "range",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子外径是否合理",
              "base_check": "ME020101",
              "derived_from": "ME02C01",
              "na": false
            },
            {
              "id": "ME020106",
              "name": "定子外径 Ds·代价",
              "threshold": [
                138,
                262
              ],
              "threshold_type": "range",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子外径是否合理",
              "base_check": "ME020101",
              "derived_from": "ME02C01",
              "na": false
            },
            {
              "id": "ME020201",
              "name": "定子内径 Dsi·达标性",
              "threshold": [
                50,
                200
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "定子内径是否合理",
              "derived_from": "ME02C02",
              "na": false
            },
            {
              "id": "ME020202",
              "name": "定子内径 Dsi·裕度",
              "threshold": [
                56.75,
                193.25
              ],
              "threshold_type": "range",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子内径是否合理",
              "base_check": "ME020201",
              "derived_from": "ME02C02",
              "na": false
            },
            {
              "id": "ME020203",
              "name": "定子内径 Dsi·趋势",
              "threshold": [
                68.75,
                181.25
              ],
              "threshold_type": "range",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子内径是否合理",
              "base_check": "ME020201",
              "derived_from": "ME02C02",
              "na": false
            },
            {
              "id": "ME020204",
              "name": "定子内径 Dsi·确定性",
              "threshold": [
                66.5,
                183.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子内径是否合理",
              "base_check": "ME020201",
              "derived_from": "ME02C02",
              "na": false
            },
            {
              "id": "ME020205",
              "name": "定子内径 Dsi·安全边际",
              "threshold": [
                84.5,
                165.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子内径是否合理",
              "base_check": "ME020201",
              "derived_from": "ME02C02",
              "na": false
            },
            {
              "id": "ME020206",
              "name": "定子内径 Dsi·代价",
              "threshold": [
                78.5,
                171.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子内径是否合理",
              "base_check": "ME020201",
              "derived_from": "ME02C02",
              "na": false
            },
            {
              "id": "ME020301",
              "name": "铁心长度 L·达标性",
              "threshold": [
                50,
                300
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "叠压铁心长度",
              "derived_from": "ME02C03",
              "na": false
            },
            {
              "id": "ME020302",
              "name": "铁心长度 L·裕度",
              "threshold": [
                61.25,
                288.75
              ],
              "threshold_type": "range",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "叠压铁心长度",
              "base_check": "ME020301",
              "derived_from": "ME02C03",
              "na": false
            },
            {
              "id": "ME020303",
              "name": "铁心长度 L·趋势",
              "threshold": [
                81.25,
                268.75
              ],
              "threshold_type": "range",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "叠压铁心长度",
              "base_check": "ME020301",
              "derived_from": "ME02C03",
              "na": false
            },
            {
              "id": "ME020304",
              "name": "铁心长度 L·确定性",
              "threshold": [
                77.5,
                272.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "叠压铁心长度",
              "base_check": "ME020301",
              "derived_from": "ME02C03",
              "na": false
            },
            {
              "id": "ME020305",
              "name": "铁心长度 L·安全边际",
              "threshold": [
                107.5,
                242.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "叠压铁心长度",
              "base_check": "ME020301",
              "derived_from": "ME02C03",
              "na": false
            },
            {
              "id": "ME020306",
              "name": "铁心长度 L·代价",
              "threshold": [
                97.5,
                252.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "叠压铁心长度",
              "base_check": "ME020301",
              "derived_from": "ME02C03",
              "na": false
            },
            {
              "id": "ME020401",
              "name": "叠压系数 k_st·达标性",
              "threshold": [
                0.95,
                0.99
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "铁心叠压系数",
              "derived_from": "ME02C04",
              "na": false
            },
            {
              "id": "ME020402",
              "name": "叠压系数 k_st·裕度",
              "threshold": [
                0.9518,
                0.9882
              ],
              "threshold_type": "range",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "铁心叠压系数",
              "base_check": "ME020401",
              "derived_from": "ME02C04",
              "na": false
            },
            {
              "id": "ME020403",
              "name": "叠压系数 k_st·趋势",
              "threshold": [
                0.955,
                0.985
              ],
              "threshold_type": "range",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "铁心叠压系数",
              "base_check": "ME020401",
              "derived_from": "ME02C04",
              "na": false
            },
            {
              "id": "ME020404",
              "name": "叠压系数 k_st·确定性",
              "threshold": [
                0.9544,
                0.9856
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "铁心叠压系数",
              "base_check": "ME020401",
              "derived_from": "ME02C04",
              "na": false
            },
            {
              "id": "ME020405",
              "name": "叠压系数 k_st·安全边际",
              "threshold": [
                0.9592,
                0.9808
              ],
              "threshold_type": "range",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "铁心叠压系数",
              "base_check": "ME020401",
              "derived_from": "ME02C04",
              "na": false
            },
            {
              "id": "ME020406",
              "name": "叠压系数 k_st·代价",
              "threshold": [
                0.9576,
                0.9824
              ],
              "threshold_type": "range",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "铁心叠压系数",
              "base_check": "ME020401",
              "derived_from": "ME02C04",
              "na": false
            },
            {
              "id": "ME020501",
              "name": "铁心夹紧·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "铁心轴向夹紧力",
              "derived_from": "ME02C05",
              "na": false
            },
            {
              "id": "ME020502",
              "name": "铁心夹紧·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "铁心轴向夹紧力",
              "base_check": "ME020501",
              "derived_from": "ME02C05",
              "na": false
            },
            {
              "id": "ME020503",
              "name": "铁心夹紧·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "铁心轴向夹紧力",
              "base_check": "ME020501",
              "derived_from": "ME02C05",
              "na": false
            },
            {
              "id": "ME020504",
              "name": "铁心夹紧·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "铁心轴向夹紧力",
              "base_check": "ME020501",
              "derived_from": "ME02C05",
              "na": false
            },
            {
              "id": "ME020505",
              "name": "铁心夹紧·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "铁心轴向夹紧力",
              "base_check": "ME020501",
              "derived_from": "ME02C05",
              "na": false
            },
            {
              "id": "ME020506",
              "name": "铁心夹紧·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "铁心轴向夹紧力",
              "base_check": "ME020501",
              "derived_from": "ME02C05",
              "na": false
            },
            {
              "id": "ME020601",
              "name": "铁心通风·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "铁心通风道设计",
              "derived_from": "ME02C06",
              "na": false
            },
            {
              "id": "ME020602",
              "name": "铁心通风·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "铁心通风道设计",
              "base_check": "ME020601",
              "derived_from": "ME02C06",
              "na": false
            },
            {
              "id": "ME020603",
              "name": "铁心通风·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "铁心通风道设计",
              "base_check": "ME020601",
              "derived_from": "ME02C06",
              "na": false
            },
            {
              "id": "ME020604",
              "name": "铁心通风·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "铁心通风道设计",
              "base_check": "ME020601",
              "derived_from": "ME02C06",
              "na": false
            },
            {
              "id": "ME020605",
              "name": "铁心通风·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "铁心通风道设计",
              "base_check": "ME020601",
              "derived_from": "ME02C06",
              "na": false
            },
            {
              "id": "ME020606",
              "name": "铁心通风·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "铁心通风道设计",
              "base_check": "ME020601",
              "derived_from": "ME02C06",
              "na": false
            }
          ]
        },
        {
          "name": "轴承轴系",
          "checks": [
            {
              "id": "ME030101",
              "name": "轴承类型·达标性",
              "threshold": [
                1,
                4
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "轴承选型是否合适",
              "derived_from": "ME03C01",
              "na": false
            },
            {
              "id": "ME030102",
              "name": "轴承类型·裕度",
              "threshold": [
                1.135,
                3.865
              ],
              "threshold_type": "range",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "轴承选型是否合适",
              "base_check": "ME030101",
              "derived_from": "ME03C01",
              "na": false
            },
            {
              "id": "ME030103",
              "name": "轴承类型·趋势",
              "threshold": [
                1.375,
                3.625
              ],
              "threshold_type": "range",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "轴承选型是否合适",
              "base_check": "ME030101",
              "derived_from": "ME03C01",
              "na": false
            },
            {
              "id": "ME030104",
              "name": "轴承类型·确定性",
              "threshold": [
                1.33,
                3.67
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "轴承选型是否合适",
              "base_check": "ME030101",
              "derived_from": "ME03C01",
              "na": false
            },
            {
              "id": "ME030105",
              "name": "轴承类型·安全边际",
              "threshold": [
                1.69,
                3.31
              ],
              "threshold_type": "range",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "轴承选型是否合适",
              "base_check": "ME030101",
              "derived_from": "ME03C01",
              "na": false
            },
            {
              "id": "ME030106",
              "name": "轴承类型·代价",
              "threshold": [
                1.57,
                3.43
              ],
              "threshold_type": "range",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "轴承选型是否合适",
              "base_check": "ME030101",
              "derived_from": "ME03C01",
              "na": false
            },
            {
              "id": "ME030201",
              "name": "轴径 d_shaft·达标性",
              "threshold": [
                20,
                80
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "输出轴直径",
              "derived_from": "ME04C01",
              "na": false
            },
            {
              "id": "ME030202",
              "name": "轴径 d_shaft·裕度",
              "threshold": [
                22.7,
                77.3
              ],
              "threshold_type": "range",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "输出轴直径",
              "base_check": "ME030201",
              "derived_from": "ME04C01",
              "na": false
            },
            {
              "id": "ME030203",
              "name": "轴径 d_shaft·趋势",
              "threshold": [
                27.5,
                72.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "输出轴直径",
              "base_check": "ME030201",
              "derived_from": "ME04C01",
              "na": false
            },
            {
              "id": "ME030204",
              "name": "轴径 d_shaft·确定性",
              "threshold": [
                26.6,
                73.4
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "输出轴直径",
              "base_check": "ME030201",
              "derived_from": "ME04C01",
              "na": false
            },
            {
              "id": "ME030205",
              "name": "轴径 d_shaft·安全边际",
              "threshold": [
                33.8,
                66.2
              ],
              "threshold_type": "range",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "输出轴直径",
              "base_check": "ME030201",
              "derived_from": "ME04C01",
              "na": false
            },
            {
              "id": "ME030206",
              "name": "轴径 d_shaft·代价",
              "threshold": [
                31.4,
                68.6
              ],
              "threshold_type": "range",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "输出轴直径",
              "base_check": "ME030201",
              "derived_from": "ME04C01",
              "na": false
            },
            {
              "id": "ME030301",
              "name": "轴承寿命 L10·达标性",
              "threshold": [
                20000,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "轴承额定寿命",
              "derived_from": "ME03C02",
              "na": false
            },
            {
              "id": "ME030302",
              "name": "轴承寿命 L10·裕度",
              "threshold": [
                21800,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "轴承额定寿命",
              "base_check": "ME030301",
              "derived_from": "ME03C02",
              "na": false
            },
            {
              "id": "ME030303",
              "name": "轴承寿命 L10·趋势",
              "threshold": [
                25000,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "轴承额定寿命",
              "base_check": "ME030301",
              "derived_from": "ME03C02",
              "na": false
            },
            {
              "id": "ME030304",
              "name": "轴承寿命 L10·确定性",
              "threshold": [
                24400,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "轴承额定寿命",
              "base_check": "ME030301",
              "derived_from": "ME03C02",
              "na": false
            },
            {
              "id": "ME030305",
              "name": "轴承寿命 L10·安全边际",
              "threshold": [
                29200,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "轴承额定寿命",
              "base_check": "ME030301",
              "derived_from": "ME03C02",
              "na": false
            },
            {
              "id": "ME030306",
              "name": "轴承寿命 L10·代价",
              "threshold": [
                27600,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "轴承额定寿命",
              "base_check": "ME030301",
              "derived_from": "ME03C02",
              "na": false
            },
            {
              "id": "ME030401",
              "name": "轴的扭转强度·达标性",
              "threshold": [
                null,
                150
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "扭转应力是否达标",
              "derived_from": "ME04C02",
              "na": false
            },
            {
              "id": "ME030402",
              "name": "轴的扭转强度·裕度",
              "threshold": [
                null,
                136.5
              ],
              "threshold_type": "max",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "扭转应力是否达标",
              "base_check": "ME030401",
              "derived_from": "ME04C02",
              "na": false
            },
            {
              "id": "ME030403",
              "name": "轴的扭转强度·趋势",
              "threshold": [
                null,
                112.5
              ],
              "threshold_type": "max",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "扭转应力是否达标",
              "base_check": "ME030401",
              "derived_from": "ME04C02",
              "na": false
            },
            {
              "id": "ME030404",
              "name": "轴的扭转强度·确定性",
              "threshold": [
                null,
                117
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "扭转应力是否达标",
              "base_check": "ME030401",
              "derived_from": "ME04C02",
              "na": false
            },
            {
              "id": "ME030405",
              "name": "轴的扭转强度·安全边际",
              "threshold": [
                null,
                81
              ],
              "threshold_type": "max",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "扭转应力是否达标",
              "base_check": "ME030401",
              "derived_from": "ME04C02",
              "na": false
            },
            {
              "id": "ME030406",
              "name": "轴的扭转强度·代价",
              "threshold": [
                null,
                93
              ],
              "threshold_type": "max",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "扭转应力是否达标",
              "base_check": "ME030401",
              "derived_from": "ME04C02",
              "na": false
            },
            {
              "id": "ME030501",
              "name": "轴的弯曲强度·达标性",
              "threshold": [
                null,
                120
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "弯曲应力是否达标",
              "derived_from": "ME04C03",
              "na": false
            },
            {
              "id": "ME030502",
              "name": "轴的弯曲强度·裕度",
              "threshold": [
                null,
                109.2
              ],
              "threshold_type": "max",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "弯曲应力是否达标",
              "base_check": "ME030501",
              "derived_from": "ME04C03",
              "na": false
            },
            {
              "id": "ME030503",
              "name": "轴的弯曲强度·趋势",
              "threshold": [
                null,
                90
              ],
              "threshold_type": "max",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "弯曲应力是否达标",
              "base_check": "ME030501",
              "derived_from": "ME04C03",
              "na": false
            },
            {
              "id": "ME030504",
              "name": "轴的弯曲强度·确定性",
              "threshold": [
                null,
                93.6
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "弯曲应力是否达标",
              "base_check": "ME030501",
              "derived_from": "ME04C03",
              "na": false
            },
            {
              "id": "ME030505",
              "name": "轴的弯曲强度·安全边际",
              "threshold": [
                null,
                64.8
              ],
              "threshold_type": "max",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "弯曲应力是否达标",
              "base_check": "ME030501",
              "derived_from": "ME04C03",
              "na": false
            },
            {
              "id": "ME030506",
              "name": "轴的弯曲强度·代价",
              "threshold": [
                null,
                74.4
              ],
              "threshold_type": "max",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "弯曲应力是否达标",
              "base_check": "ME030501",
              "derived_from": "ME04C03",
              "na": false
            },
            {
              "id": "ME030601",
              "name": "轴承 preload·达标性",
              "threshold": [
                0,
                500
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "轴承预紧力",
              "derived_from": "ME03C03",
              "na": false
            },
            {
              "id": "ME030602",
              "name": "轴承 preload·裕度",
              "threshold": [
                22.5,
                477.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "轴承预紧力",
              "base_check": "ME030601",
              "derived_from": "ME03C03",
              "na": false
            },
            {
              "id": "ME030603",
              "name": "轴承 preload·趋势",
              "threshold": [
                62.5,
                437.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "轴承预紧力",
              "base_check": "ME030601",
              "derived_from": "ME03C03",
              "na": false
            },
            {
              "id": "ME030604",
              "name": "轴承 preload·确定性",
              "threshold": [
                55,
                445
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "轴承预紧力",
              "base_check": "ME030601",
              "derived_from": "ME03C03",
              "na": false
            },
            {
              "id": "ME030605",
              "name": "轴承 preload·安全边际",
              "threshold": [
                115,
                385
              ],
              "threshold_type": "range",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "轴承预紧力",
              "base_check": "ME030601",
              "derived_from": "ME03C03",
              "na": false
            },
            {
              "id": "ME030606",
              "name": "轴承 preload·代价",
              "threshold": [
                95,
                405
              ],
              "threshold_type": "range",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "轴承预紧力",
              "base_check": "ME030601",
              "derived_from": "ME03C03",
              "na": false
            }
          ]
        },
        {
          "name": "振动噪声",
          "checks": [
            {
              "id": "ME040101",
              "name": "一阶固有频率·达标性",
              "threshold": [
                150,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "转子系统固有频率",
              "derived_from": "ME05C01",
              "na": true
            },
            {
              "id": "ME040102",
              "name": "一阶固有频率·裕度",
              "threshold": [
                163.5,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子系统固有频率",
              "base_check": "ME040101",
              "derived_from": "ME05C01",
              "na": true
            },
            {
              "id": "ME040103",
              "name": "一阶固有频率·趋势",
              "threshold": [
                187.5,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子系统固有频率",
              "base_check": "ME040101",
              "derived_from": "ME05C01",
              "na": true
            },
            {
              "id": "ME040104",
              "name": "一阶固有频率·确定性",
              "threshold": [
                183,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子系统固有频率",
              "base_check": "ME040101",
              "derived_from": "ME05C01",
              "na": true
            },
            {
              "id": "ME040105",
              "name": "一阶固有频率·安全边际",
              "threshold": [
                219,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子系统固有频率",
              "base_check": "ME040101",
              "derived_from": "ME05C01",
              "na": true
            },
            {
              "id": "ME040106",
              "name": "一阶固有频率·代价",
              "threshold": [
                207,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "转子系统固有频率",
              "base_check": "ME040101",
              "derived_from": "ME05C01",
              "na": true
            },
            {
              "id": "ME040201",
              "name": "声压级 Lp·达标性",
              "threshold": [
                null,
                85
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "噪声声压级",
              "derived_from": "ME06C01",
              "na": true
            },
            {
              "id": "ME040202",
              "name": "声压级 Lp·裕度",
              "threshold": [
                null,
                77.35
              ],
              "threshold_type": "max",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "噪声声压级",
              "base_check": "ME040201",
              "derived_from": "ME06C01",
              "na": true
            },
            {
              "id": "ME040203",
              "name": "声压级 Lp·趋势",
              "threshold": [
                null,
                63.75
              ],
              "threshold_type": "max",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "噪声声压级",
              "base_check": "ME040201",
              "derived_from": "ME06C01",
              "na": true
            },
            {
              "id": "ME040204",
              "name": "声压级 Lp·确定性",
              "threshold": [
                null,
                66.3
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "噪声声压级",
              "base_check": "ME040201",
              "derived_from": "ME06C01",
              "na": true
            },
            {
              "id": "ME040205",
              "name": "声压级 Lp·安全边际",
              "threshold": [
                null,
                45.9
              ],
              "threshold_type": "max",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "噪声声压级",
              "base_check": "ME040201",
              "derived_from": "ME06C01",
              "na": true
            },
            {
              "id": "ME040206",
              "name": "声压级 Lp·代价",
              "threshold": [
                null,
                52.7
              ],
              "threshold_type": "max",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "噪声声压级",
              "base_check": "ME040201",
              "derived_from": "ME06C01",
              "na": true
            },
            {
              "id": "ME040301",
              "name": "模态振型·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "主要振型分析",
              "derived_from": "ME05C02",
              "na": true
            },
            {
              "id": "ME040302",
              "name": "模态振型·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "主要振型分析",
              "base_check": "ME040301",
              "derived_from": "ME05C02",
              "na": true
            },
            {
              "id": "ME040303",
              "name": "模态振型·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "主要振型分析",
              "base_check": "ME040301",
              "derived_from": "ME05C02",
              "na": true
            },
            {
              "id": "ME040304",
              "name": "模态振型·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "主要振型分析",
              "base_check": "ME040301",
              "derived_from": "ME05C02",
              "na": true
            },
            {
              "id": "ME040305",
              "name": "模态振型·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "主要振型分析",
              "base_check": "ME040301",
              "derived_from": "ME05C02",
              "na": true
            },
            {
              "id": "ME040306",
              "name": "模态振型·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "主要振型分析",
              "base_check": "ME040301",
              "derived_from": "ME05C02",
              "na": true
            },
            {
              "id": "ME040401",
              "name": "电磁噪声·达标性",
              "threshold": [
                null,
                5
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "电磁力波引起的噪声",
              "derived_from": "ME06C02",
              "na": true
            },
            {
              "id": "ME040402",
              "name": "电磁噪声·裕度",
              "threshold": [
                null,
                4.55
              ],
              "threshold_type": "max",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "电磁力波引起的噪声",
              "base_check": "ME040401",
              "derived_from": "ME06C02",
              "na": true
            },
            {
              "id": "ME040403",
              "name": "电磁噪声·趋势",
              "threshold": [
                null,
                3.75
              ],
              "threshold_type": "max",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "电磁力波引起的噪声",
              "base_check": "ME040401",
              "derived_from": "ME06C02",
              "na": true
            },
            {
              "id": "ME040404",
              "name": "电磁噪声·确定性",
              "threshold": [
                null,
                3.9
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "电磁力波引起的噪声",
              "base_check": "ME040401",
              "derived_from": "ME06C02",
              "na": true
            },
            {
              "id": "ME040405",
              "name": "电磁噪声·安全边际",
              "threshold": [
                null,
                2.7
              ],
              "threshold_type": "max",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "电磁力波引起的噪声",
              "base_check": "ME040401",
              "derived_from": "ME06C02",
              "na": true
            },
            {
              "id": "ME040406",
              "name": "电磁噪声·代价",
              "threshold": [
                null,
                3.1
              ],
              "threshold_type": "max",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "电磁力波引起的噪声",
              "base_check": "ME040401",
              "derived_from": "ME06C02",
              "na": true
            },
            {
              "id": "ME040501",
              "name": "振级 Lv·达标性",
              "threshold": [
                null,
                7.1
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "振动速度级",
              "derived_from": "ME05C03",
              "na": true
            },
            {
              "id": "ME040502",
              "name": "振级 Lv·裕度",
              "threshold": [
                null,
                6.461
              ],
              "threshold_type": "max",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "振动速度级",
              "base_check": "ME040501",
              "derived_from": "ME05C03",
              "na": true
            },
            {
              "id": "ME040503",
              "name": "振级 Lv·趋势",
              "threshold": [
                null,
                5.325
              ],
              "threshold_type": "max",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "振动速度级",
              "base_check": "ME040501",
              "derived_from": "ME05C03",
              "na": true
            },
            {
              "id": "ME040504",
              "name": "振级 Lv·确定性",
              "threshold": [
                null,
                5.538
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "振动速度级",
              "base_check": "ME040501",
              "derived_from": "ME05C03",
              "na": true
            },
            {
              "id": "ME040505",
              "name": "振级 Lv·安全边际",
              "threshold": [
                null,
                3.834
              ],
              "threshold_type": "max",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "振动速度级",
              "base_check": "ME040501",
              "derived_from": "ME05C03",
              "na": true
            },
            {
              "id": "ME040506",
              "name": "振级 Lv·代价",
              "threshold": [
                null,
                4.402
              ],
              "threshold_type": "max",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "振动速度级",
              "base_check": "ME040501",
              "derived_from": "ME05C03",
              "na": true
            },
            {
              "id": "ME040601",
              "name": "机械噪声·达标性",
              "threshold": [
                null,
                3
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "轴承/风磨噪声",
              "derived_from": "ME06C03",
              "na": true
            },
            {
              "id": "ME040602",
              "name": "机械噪声·裕度",
              "threshold": [
                null,
                2.73
              ],
              "threshold_type": "max",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "轴承/风磨噪声",
              "base_check": "ME040601",
              "derived_from": "ME06C03",
              "na": true
            },
            {
              "id": "ME040603",
              "name": "机械噪声·趋势",
              "threshold": [
                null,
                2.25
              ],
              "threshold_type": "max",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "轴承/风磨噪声",
              "base_check": "ME040601",
              "derived_from": "ME06C03",
              "na": true
            },
            {
              "id": "ME040604",
              "name": "机械噪声·确定性",
              "threshold": [
                null,
                2.34
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "轴承/风磨噪声",
              "base_check": "ME040601",
              "derived_from": "ME06C03",
              "na": true
            },
            {
              "id": "ME040605",
              "name": "机械噪声·安全边际",
              "threshold": [
                null,
                1.62
              ],
              "threshold_type": "max",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "轴承/风磨噪声",
              "base_check": "ME040601",
              "derived_from": "ME06C03",
              "na": true
            },
            {
              "id": "ME040606",
              "name": "机械噪声·代价",
              "threshold": [
                null,
                1.86
              ],
              "threshold_type": "max",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "轴承/风磨噪声",
              "base_check": "ME040601",
              "derived_from": "ME06C03",
              "na": true
            }
          ]
        },
        {
          "name": "密封结构",
          "checks": [
            {
              "id": "ME050101",
              "name": "密封等级 IP·达标性",
              "threshold": [
                54,
                68
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "防护等级是否达标",
              "derived_from": "ME07C01",
              "na": false
            },
            {
              "id": "ME050102",
              "name": "密封等级 IP·裕度",
              "threshold": [
                54.63,
                67.37
              ],
              "threshold_type": "range",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "防护等级是否达标",
              "base_check": "ME050101",
              "derived_from": "ME07C01",
              "na": false
            },
            {
              "id": "ME050103",
              "name": "密封等级 IP·趋势",
              "threshold": [
                55.75,
                66.25
              ],
              "threshold_type": "range",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "防护等级是否达标",
              "base_check": "ME050101",
              "derived_from": "ME07C01",
              "na": false
            },
            {
              "id": "ME050104",
              "name": "密封等级 IP·确定性",
              "threshold": [
                55.54,
                66.46
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "防护等级是否达标",
              "base_check": "ME050101",
              "derived_from": "ME07C01",
              "na": false
            },
            {
              "id": "ME050105",
              "name": "密封等级 IP·安全边际",
              "threshold": [
                57.22,
                64.78
              ],
              "threshold_type": "range",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "防护等级是否达标",
              "base_check": "ME050101",
              "derived_from": "ME07C01",
              "na": false
            },
            {
              "id": "ME050106",
              "name": "密封等级 IP·代价",
              "threshold": [
                56.66,
                65.34
              ],
              "threshold_type": "range",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "防护等级是否达标",
              "base_check": "ME050101",
              "derived_from": "ME07C01",
              "na": false
            },
            {
              "id": "ME050201",
              "name": "轴封设计·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "旋转轴密封方式",
              "derived_from": "ME07C02",
              "na": false
            },
            {
              "id": "ME050202",
              "name": "轴封设计·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "旋转轴密封方式",
              "base_check": "ME050201",
              "derived_from": "ME07C02",
              "na": false
            },
            {
              "id": "ME050203",
              "name": "轴封设计·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "旋转轴密封方式",
              "base_check": "ME050201",
              "derived_from": "ME07C02",
              "na": false
            },
            {
              "id": "ME050204",
              "name": "轴封设计·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "旋转轴密封方式",
              "base_check": "ME050201",
              "derived_from": "ME07C02",
              "na": false
            },
            {
              "id": "ME050205",
              "name": "轴封设计·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "旋转轴密封方式",
              "base_check": "ME050201",
              "derived_from": "ME07C02",
              "na": false
            },
            {
              "id": "ME050206",
              "name": "轴封设计·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "旋转轴密封方式",
              "base_check": "ME050201",
              "derived_from": "ME07C02",
              "na": false
            },
            {
              "id": "ME050301",
              "name": "端盖密封·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "静止结合面密封",
              "derived_from": "ME07C03",
              "na": false
            },
            {
              "id": "ME050302",
              "name": "端盖密封·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "静止结合面密封",
              "base_check": "ME050301",
              "derived_from": "ME07C03",
              "na": false
            },
            {
              "id": "ME050303",
              "name": "端盖密封·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "静止结合面密封",
              "base_check": "ME050301",
              "derived_from": "ME07C03",
              "na": false
            },
            {
              "id": "ME050304",
              "name": "端盖密封·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "静止结合面密封",
              "base_check": "ME050301",
              "derived_from": "ME07C03",
              "na": false
            },
            {
              "id": "ME050305",
              "name": "端盖密封·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "静止结合面密封",
              "base_check": "ME050301",
              "derived_from": "ME07C03",
              "na": false
            },
            {
              "id": "ME050306",
              "name": "端盖密封·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "静止结合面密封",
              "base_check": "ME050301",
              "derived_from": "ME07C03",
              "na": false
            },
            {
              "id": "ME050401",
              "name": "冷却介质隔离·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "水冷/油冷密封",
              "derived_from": "ME07C04",
              "na": false
            },
            {
              "id": "ME050402",
              "name": "冷却介质隔离·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "水冷/油冷密封",
              "base_check": "ME050401",
              "derived_from": "ME07C04",
              "na": false
            },
            {
              "id": "ME050403",
              "name": "冷却介质隔离·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "水冷/油冷密封",
              "base_check": "ME050401",
              "derived_from": "ME07C04",
              "na": false
            },
            {
              "id": "ME050404",
              "name": "冷却介质隔离·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "水冷/油冷密封",
              "base_check": "ME050401",
              "derived_from": "ME07C04",
              "na": false
            },
            {
              "id": "ME050405",
              "name": "冷却介质隔离·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "水冷/油冷密封",
              "base_check": "ME050401",
              "derived_from": "ME07C04",
              "na": false
            },
            {
              "id": "ME050406",
              "name": "冷却介质隔离·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "水冷/油冷密封",
              "base_check": "ME050401",
              "derived_from": "ME07C04",
              "na": false
            },
            {
              "id": "ME050501",
              "name": "防尘设计·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "粉尘防护能力",
              "derived_from": "ME07C05",
              "na": false
            },
            {
              "id": "ME050502",
              "name": "防尘设计·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "粉尘防护能力",
              "base_check": "ME050501",
              "derived_from": "ME07C05",
              "na": false
            },
            {
              "id": "ME050503",
              "name": "防尘设计·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "粉尘防护能力",
              "base_check": "ME050501",
              "derived_from": "ME07C05",
              "na": false
            },
            {
              "id": "ME050504",
              "name": "防尘设计·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "粉尘防护能力",
              "base_check": "ME050501",
              "derived_from": "ME07C05",
              "na": false
            },
            {
              "id": "ME050505",
              "name": "防尘设计·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "粉尘防护能力",
              "base_check": "ME050501",
              "derived_from": "ME07C05",
              "na": false
            },
            {
              "id": "ME050506",
              "name": "防尘设计·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "粉尘防护能力",
              "base_check": "ME050501",
              "derived_from": "ME07C05",
              "na": false
            },
            {
              "id": "ME050601",
              "name": "密封寿命·达标性",
              "threshold": [
                10000,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "密封件预期寿命",
              "derived_from": "ME07C06",
              "na": false
            },
            {
              "id": "ME050602",
              "name": "密封寿命·裕度",
              "threshold": [
                10900,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "密封件预期寿命",
              "base_check": "ME050601",
              "derived_from": "ME07C06",
              "na": false
            },
            {
              "id": "ME050603",
              "name": "密封寿命·趋势",
              "threshold": [
                12500,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "密封件预期寿命",
              "base_check": "ME050601",
              "derived_from": "ME07C06",
              "na": false
            },
            {
              "id": "ME050604",
              "name": "密封寿命·确定性",
              "threshold": [
                12200,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "密封件预期寿命",
              "base_check": "ME050601",
              "derived_from": "ME07C06",
              "na": false
            },
            {
              "id": "ME050605",
              "name": "密封寿命·安全边际",
              "threshold": [
                14600,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "密封件预期寿命",
              "base_check": "ME050601",
              "derived_from": "ME07C06",
              "na": false
            },
            {
              "id": "ME050606",
              "name": "密封寿命·代价",
              "threshold": [
                13800,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "密封件预期寿命",
              "base_check": "ME050601",
              "derived_from": "ME07C06",
              "na": false
            }
          ]
        },
        {
          "name": "安装接口",
          "checks": [
            {
              "id": "ME060101",
              "name": "机座型号·达标性",
              "threshold": [
                63,
                355
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "机座号是否标准",
              "derived_from": "ME08C01",
              "na": false
            },
            {
              "id": "ME060102",
              "name": "机座型号·裕度",
              "threshold": [
                76.14,
                341.86
              ],
              "threshold_type": "range",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "机座号是否标准",
              "base_check": "ME060101",
              "derived_from": "ME08C01",
              "na": false
            },
            {
              "id": "ME060103",
              "name": "机座型号·趋势",
              "threshold": [
                99.5,
                318.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "机座号是否标准",
              "base_check": "ME060101",
              "derived_from": "ME08C01",
              "na": false
            },
            {
              "id": "ME060104",
              "name": "机座型号·确定性",
              "threshold": [
                95.12,
                322.88
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "机座号是否标准",
              "base_check": "ME060101",
              "derived_from": "ME08C01",
              "na": false
            },
            {
              "id": "ME060105",
              "name": "机座型号·安全边际",
              "threshold": [
                130.16,
                287.84
              ],
              "threshold_type": "range",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "机座号是否标准",
              "base_check": "ME060101",
              "derived_from": "ME08C01",
              "na": false
            },
            {
              "id": "ME060106",
              "name": "机座型号·代价",
              "threshold": [
                118.48,
                299.52
              ],
              "threshold_type": "range",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "机座号是否标准",
              "base_check": "ME060101",
              "derived_from": "ME08C01",
              "na": false
            },
            {
              "id": "ME060201",
              "name": "安装方式·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "IM 安装型式",
              "derived_from": "ME08C02",
              "na": false
            },
            {
              "id": "ME060202",
              "name": "安装方式·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "IM 安装型式",
              "base_check": "ME060201",
              "derived_from": "ME08C02",
              "na": false
            },
            {
              "id": "ME060203",
              "name": "安装方式·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "IM 安装型式",
              "base_check": "ME060201",
              "derived_from": "ME08C02",
              "na": false
            },
            {
              "id": "ME060204",
              "name": "安装方式·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "IM 安装型式",
              "base_check": "ME060201",
              "derived_from": "ME08C02",
              "na": false
            },
            {
              "id": "ME060205",
              "name": "安装方式·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "IM 安装型式",
              "base_check": "ME060201",
              "derived_from": "ME08C02",
              "na": false
            },
            {
              "id": "ME060206",
              "name": "安装方式·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "IM 安装型式",
              "base_check": "ME060201",
              "derived_from": "ME08C02",
              "na": false
            },
            {
              "id": "ME060301",
              "name": "法兰尺寸·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "输出法兰标准",
              "derived_from": "ME08C03",
              "na": false
            },
            {
              "id": "ME060302",
              "name": "法兰尺寸·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "输出法兰标准",
              "base_check": "ME060301",
              "derived_from": "ME08C03",
              "na": false
            },
            {
              "id": "ME060303",
              "name": "法兰尺寸·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "输出法兰标准",
              "base_check": "ME060301",
              "derived_from": "ME08C03",
              "na": false
            },
            {
              "id": "ME060304",
              "name": "法兰尺寸·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "输出法兰标准",
              "base_check": "ME060301",
              "derived_from": "ME08C03",
              "na": false
            },
            {
              "id": "ME060305",
              "name": "法兰尺寸·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "输出法兰标准",
              "base_check": "ME060301",
              "derived_from": "ME08C03",
              "na": false
            },
            {
              "id": "ME060306",
              "name": "法兰尺寸·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "输出法兰标准",
              "base_check": "ME060301",
              "derived_from": "ME08C03",
              "na": false
            },
            {
              "id": "ME060401",
              "name": "接线盒位置·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "接线盒方位",
              "derived_from": "ME08C04",
              "na": false
            },
            {
              "id": "ME060402",
              "name": "接线盒位置·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "接线盒方位",
              "base_check": "ME060401",
              "derived_from": "ME08C04",
              "na": false
            },
            {
              "id": "ME060403",
              "name": "接线盒位置·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "接线盒方位",
              "base_check": "ME060401",
              "derived_from": "ME08C04",
              "na": false
            },
            {
              "id": "ME060404",
              "name": "接线盒位置·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "接线盒方位",
              "base_check": "ME060401",
              "derived_from": "ME08C04",
              "na": false
            },
            {
              "id": "ME060405",
              "name": "接线盒位置·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "接线盒方位",
              "base_check": "ME060401",
              "derived_from": "ME08C04",
              "na": false
            },
            {
              "id": "ME060406",
              "name": "接线盒位置·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "接线盒方位",
              "base_check": "ME060401",
              "derived_from": "ME08C04",
              "na": false
            },
            {
              "id": "ME060501",
              "name": "地脚孔距·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "安装孔距标准",
              "derived_from": "ME08C05",
              "na": false
            },
            {
              "id": "ME060502",
              "name": "地脚孔距·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "安装孔距标准",
              "base_check": "ME060501",
              "derived_from": "ME08C05",
              "na": false
            },
            {
              "id": "ME060503",
              "name": "地脚孔距·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "安装孔距标准",
              "base_check": "ME060501",
              "derived_from": "ME08C05",
              "na": false
            },
            {
              "id": "ME060504",
              "name": "地脚孔距·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "安装孔距标准",
              "base_check": "ME060501",
              "derived_from": "ME08C05",
              "na": false
            },
            {
              "id": "ME060505",
              "name": "地脚孔距·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "安装孔距标准",
              "base_check": "ME060501",
              "derived_from": "ME08C05",
              "na": false
            },
            {
              "id": "ME060506",
              "name": "地脚孔距·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "安装孔距标准",
              "base_check": "ME060501",
              "derived_from": "ME08C05",
              "na": false
            },
            {
              "id": "ME060601",
              "name": "运输吊点·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "ME",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "吊装结构设计",
              "derived_from": "ME08C06",
              "na": false
            },
            {
              "id": "ME060602",
              "name": "运输吊点·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.545,
              "domain": "ME",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "吊装结构设计",
              "base_check": "ME060601",
              "derived_from": "ME08C06",
              "na": false
            },
            {
              "id": "ME060603",
              "name": "运输吊点·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.625,
              "domain": "ME",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "吊装结构设计",
              "base_check": "ME060601",
              "derived_from": "ME08C06",
              "na": false
            },
            {
              "id": "ME060604",
              "name": "运输吊点·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "ME",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "吊装结构设计",
              "base_check": "ME060601",
              "derived_from": "ME08C06",
              "na": false
            },
            {
              "id": "ME060605",
              "name": "运输吊点·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.73,
              "domain": "ME",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "吊装结构设计",
              "base_check": "ME060601",
              "derived_from": "ME08C06",
              "na": false
            },
            {
              "id": "ME060606",
              "name": "运输吊点·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.69,
              "domain": "ME",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "吊装结构设计",
              "base_check": "ME060601",
              "derived_from": "ME08C06",
              "na": false
            }
          ]
        }
      ]
    },
    {
      "code": "MT",
      "name": "材料选型",
      "bagua": "巽",
      "subdomains": [
        {
          "name": "转子导条",
          "checks": [
            {
              "id": "MT010101",
              "name": "导条材料匹配·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "导条材料（铜/铝/铜合金）与设计选型一致",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010102",
              "name": "导条材料匹配·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导条材料（铜/铝/铜合金）与设计选型一致",
              "base_check": "MT010101",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010103",
              "name": "导条材料匹配·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导条材料（铜/铝/铜合金）与设计选型一致",
              "base_check": "MT010101",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010104",
              "name": "导条材料匹配·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导条材料（铜/铝/铜合金）与设计选型一致",
              "base_check": "MT010101",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010105",
              "name": "导条材料匹配·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导条材料（铜/铝/铜合金）与设计选型一致",
              "base_check": "MT010101",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010106",
              "name": "导条材料匹配·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导条材料（铜/铝/铜合金）与设计选型一致",
              "base_check": "MT010101",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010201",
              "name": "电阻率·达标性",
              "threshold": [
                1.5e-8,
                3e-8
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "20℃ 电阻率 Ω·m，铝≈2.8e-8 / 铜≈1.7e-8",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010202",
              "name": "电阻率·裕度",
              "threshold": [
                0,
                0
              ],
              "threshold_type": "range",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "20℃ 电阻率 Ω·m，铝≈2.8e-8 / 铜≈1.7e-8",
              "base_check": "MT010201",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010203",
              "name": "电阻率·趋势",
              "threshold": [
                0,
                0
              ],
              "threshold_type": "range",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "20℃ 电阻率 Ω·m，铝≈2.8e-8 / 铜≈1.7e-8",
              "base_check": "MT010201",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010204",
              "name": "电阻率·确定性",
              "threshold": [
                0,
                0
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "20℃ 电阻率 Ω·m，铝≈2.8e-8 / 铜≈1.7e-8",
              "base_check": "MT010201",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010205",
              "name": "电阻率·安全边际",
              "threshold": [
                0,
                0
              ],
              "threshold_type": "range",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "20℃ 电阻率 Ω·m，铝≈2.8e-8 / 铜≈1.7e-8",
              "base_check": "MT010201",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010206",
              "name": "电阻率·代价",
              "threshold": [
                0,
                0
              ],
              "threshold_type": "range",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "20℃ 电阻率 Ω·m，铝≈2.8e-8 / 铜≈1.7e-8",
              "base_check": "MT010201",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010301",
              "name": "导条截面积·达标性",
              "threshold": [
                10,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "单根导条截面积 mm²，决定转子电阻",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010302",
              "name": "导条截面积·裕度",
              "threshold": [
                11.5,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "单根导条截面积 mm²，决定转子电阻",
              "base_check": "MT010301",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010303",
              "name": "导条截面积·趋势",
              "threshold": [
                11.3,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "单根导条截面积 mm²，决定转子电阻",
              "base_check": "MT010301",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010304",
              "name": "导条截面积·确定性",
              "threshold": [
                13,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "单根导条截面积 mm²，决定转子电阻",
              "base_check": "MT010301",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010305",
              "name": "导条截面积·安全边际",
              "threshold": [
                14.4,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "单根导条截面积 mm²，决定转子电阻",
              "base_check": "MT010301",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010306",
              "name": "导条截面积·代价",
              "threshold": [
                13.6,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "单根导条截面积 mm²，决定转子电阻",
              "base_check": "MT010301",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010401",
              "name": "导条数量·达标性",
              "threshold": [
                1,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "转子导条根数（或铸铝槽数）",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010402",
              "name": "导条数量·裕度",
              "threshold": [
                1.15,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "转子导条根数（或铸铝槽数）",
              "base_check": "MT010401",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010403",
              "name": "导条数量·趋势",
              "threshold": [
                1.13,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "转子导条根数（或铸铝槽数）",
              "base_check": "MT010401",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010404",
              "name": "导条数量·确定性",
              "threshold": [
                1.3,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "转子导条根数（或铸铝槽数）",
              "base_check": "MT010401",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010405",
              "name": "导条数量·安全边际",
              "threshold": [
                1.44,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "转子导条根数（或铸铝槽数）",
              "base_check": "MT010401",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010406",
              "name": "导条数量·代价",
              "threshold": [
                1.36,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "转子导条根数（或铸铝槽数）",
              "base_check": "MT010401",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010501",
              "name": "端环材料匹配·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "端环材料与导条匹配（同材质或可靠焊接）",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010502",
              "name": "端环材料匹配·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "端环材料与导条匹配（同材质或可靠焊接）",
              "base_check": "MT010501",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010503",
              "name": "端环材料匹配·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "端环材料与导条匹配（同材质或可靠焊接）",
              "base_check": "MT010501",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010504",
              "name": "端环材料匹配·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "端环材料与导条匹配（同材质或可靠焊接）",
              "base_check": "MT010501",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010505",
              "name": "端环材料匹配·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "端环材料与导条匹配（同材质或可靠焊接）",
              "base_check": "MT010501",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010506",
              "name": "端环材料匹配·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "端环材料与导条匹配（同材质或可靠焊接）",
              "base_check": "MT010501",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010601",
              "name": "端环截面积·达标性",
              "threshold": [
                20,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": false,
              "desc": "端环截面积 mm²，影响端部电阻与温升",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010602",
              "name": "端环截面积·裕度",
              "threshold": [
                23,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "端环截面积 mm²，影响端部电阻与温升",
              "base_check": "MT010601",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010603",
              "name": "端环截面积·趋势",
              "threshold": [
                22.6,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "端环截面积 mm²，影响端部电阻与温升",
              "base_check": "MT010601",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010604",
              "name": "端环截面积·确定性",
              "threshold": [
                26,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "端环截面积 mm²，影响端部电阻与温升",
              "base_check": "MT010601",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010605",
              "name": "端环截面积·安全边际",
              "threshold": [
                28.8,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "端环截面积 mm²，影响端部电阻与温升",
              "base_check": "MT010601",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            },
            {
              "id": "MT010606",
              "name": "端环截面积·代价",
              "threshold": [
                27.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "端环截面积 mm²，影响端部电阻与温升",
              "base_check": "MT010601",
              "authored": "v0.9.8",
              "authored_note": "异步专属：铜/铝导条材料与端环",
              "na": false
            }
          ],
          "authored_note": "异步专属：铜/铝导条材料与端环"
        },
        {
          "name": "导磁材料",
          "checks": [
            {
              "id": "MT020101",
              "name": "硅钢牌号·达标性",
              "threshold": [
                1,
                6
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "定子铁心材料",
              "derived_from": "MT02C01",
              "na": false
            },
            {
              "id": "MT020102",
              "name": "硅钢牌号·裕度",
              "threshold": [
                1.375,
                5.625
              ],
              "threshold_type": "range",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子铁心材料",
              "base_check": "MT020101",
              "derived_from": "MT02C01",
              "na": false
            },
            {
              "id": "MT020103",
              "name": "硅钢牌号·趋势",
              "threshold": [
                1.325,
                5.675
              ],
              "threshold_type": "range",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子铁心材料",
              "base_check": "MT020101",
              "derived_from": "MT02C01",
              "na": false
            },
            {
              "id": "MT020104",
              "name": "硅钢牌号·确定性",
              "threshold": [
                1.75,
                5.25
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子铁心材料",
              "base_check": "MT020101",
              "derived_from": "MT02C01",
              "na": false
            },
            {
              "id": "MT020105",
              "name": "硅钢牌号·安全边际",
              "threshold": [
                2.1,
                4.9
              ],
              "threshold_type": "range",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子铁心材料",
              "base_check": "MT020101",
              "derived_from": "MT02C01",
              "na": false
            },
            {
              "id": "MT020106",
              "name": "硅钢牌号·代价",
              "threshold": [
                1.9,
                5.1
              ],
              "threshold_type": "range",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "定子铁心材料",
              "base_check": "MT020101",
              "derived_from": "MT02C01",
              "na": false
            },
            {
              "id": "MT020201",
              "name": "铁损 P1.0/400·达标性",
              "threshold": [
                null,
                2.5
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "比铁损指标",
              "derived_from": "MT02C02",
              "na": false
            },
            {
              "id": "MT020202",
              "name": "铁损 P1.0/400·裕度",
              "threshold": [
                null,
                2.125
              ],
              "threshold_type": "max",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "比铁损指标",
              "base_check": "MT020201",
              "derived_from": "MT02C02",
              "na": false
            },
            {
              "id": "MT020203",
              "name": "铁损 P1.0/400·趋势",
              "threshold": [
                null,
                2.175
              ],
              "threshold_type": "max",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "比铁损指标",
              "base_check": "MT020201",
              "derived_from": "MT02C02",
              "na": false
            },
            {
              "id": "MT020204",
              "name": "铁损 P1.0/400·确定性",
              "threshold": [
                null,
                1.75
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "比铁损指标",
              "base_check": "MT020201",
              "derived_from": "MT02C02",
              "na": false
            },
            {
              "id": "MT020205",
              "name": "铁损 P1.0/400·安全边际",
              "threshold": [
                null,
                1.4
              ],
              "threshold_type": "max",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "比铁损指标",
              "base_check": "MT020201",
              "derived_from": "MT02C02",
              "na": false
            },
            {
              "id": "MT020206",
              "name": "铁损 P1.0/400·代价",
              "threshold": [
                null,
                1.6
              ],
              "threshold_type": "max",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "比铁损指标",
              "base_check": "MT020201",
              "derived_from": "MT02C02",
              "na": false
            },
            {
              "id": "MT020301",
              "name": "磁导率 μr·达标性",
              "threshold": [
                3000,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "相对磁导率",
              "derived_from": "MT02C03",
              "na": false
            },
            {
              "id": "MT020302",
              "name": "磁导率 μr·裕度",
              "threshold": [
                3450,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "相对磁导率",
              "base_check": "MT020301",
              "derived_from": "MT02C03",
              "na": false
            },
            {
              "id": "MT020303",
              "name": "磁导率 μr·趋势",
              "threshold": [
                3390,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "相对磁导率",
              "base_check": "MT020301",
              "derived_from": "MT02C03",
              "na": false
            },
            {
              "id": "MT020304",
              "name": "磁导率 μr·确定性",
              "threshold": [
                3900,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "相对磁导率",
              "base_check": "MT020301",
              "derived_from": "MT02C03",
              "na": false
            },
            {
              "id": "MT020305",
              "name": "磁导率 μr·安全边际",
              "threshold": [
                4320,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "相对磁导率",
              "base_check": "MT020301",
              "derived_from": "MT02C03",
              "na": false
            },
            {
              "id": "MT020306",
              "name": "磁导率 μr·代价",
              "threshold": [
                4080,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "相对磁导率",
              "base_check": "MT020301",
              "derived_from": "MT02C03",
              "na": false
            },
            {
              "id": "MT020401",
              "name": "叠片厚度·达标性",
              "threshold": [
                0.35,
                0.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "硅钢片厚度",
              "derived_from": "MT02C04",
              "na": false
            },
            {
              "id": "MT020402",
              "name": "叠片厚度·裕度",
              "threshold": [
                0.36125,
                0.48875
              ],
              "threshold_type": "range",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "硅钢片厚度",
              "base_check": "MT020401",
              "derived_from": "MT02C04",
              "na": false
            },
            {
              "id": "MT020403",
              "name": "叠片厚度·趋势",
              "threshold": [
                0.35975,
                0.49025
              ],
              "threshold_type": "range",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "硅钢片厚度",
              "base_check": "MT020401",
              "derived_from": "MT02C04",
              "na": false
            },
            {
              "id": "MT020404",
              "name": "叠片厚度·确定性",
              "threshold": [
                0.3725,
                0.4775
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "硅钢片厚度",
              "base_check": "MT020401",
              "derived_from": "MT02C04",
              "na": false
            },
            {
              "id": "MT020405",
              "name": "叠片厚度·安全边际",
              "threshold": [
                0.383,
                0.467
              ],
              "threshold_type": "range",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "硅钢片厚度",
              "base_check": "MT020401",
              "derived_from": "MT02C04",
              "na": false
            },
            {
              "id": "MT020406",
              "name": "叠片厚度·代价",
              "threshold": [
                0.377,
                0.473
              ],
              "threshold_type": "range",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "硅钢片厚度",
              "base_check": "MT020401",
              "derived_from": "MT02C04",
              "na": false
            },
            {
              "id": "MT020501",
              "name": "表面处理·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "绝缘涂层类型",
              "derived_from": "MT02C05",
              "na": false
            },
            {
              "id": "MT020502",
              "name": "表面处理·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "绝缘涂层类型",
              "base_check": "MT020501",
              "derived_from": "MT02C05",
              "na": false
            },
            {
              "id": "MT020503",
              "name": "表面处理·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "绝缘涂层类型",
              "base_check": "MT020501",
              "derived_from": "MT02C05",
              "na": false
            },
            {
              "id": "MT020504",
              "name": "表面处理·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "绝缘涂层类型",
              "base_check": "MT020501",
              "derived_from": "MT02C05",
              "na": false
            },
            {
              "id": "MT020505",
              "name": "表面处理·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "绝缘涂层类型",
              "base_check": "MT020501",
              "derived_from": "MT02C05",
              "na": false
            },
            {
              "id": "MT020506",
              "name": "表面处理·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "绝缘涂层类型",
              "base_check": "MT020501",
              "derived_from": "MT02C05",
              "na": false
            },
            {
              "id": "MT020601",
              "name": "冲裁毛刺·达标性",
              "threshold": [
                null,
                0.05
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "冲片边缘质量",
              "derived_from": "MT02C06",
              "na": false
            },
            {
              "id": "MT020602",
              "name": "冲裁毛刺·裕度",
              "threshold": [
                null,
                0.0425
              ],
              "threshold_type": "max",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "冲片边缘质量",
              "base_check": "MT020601",
              "derived_from": "MT02C06",
              "na": false
            },
            {
              "id": "MT020603",
              "name": "冲裁毛刺·趋势",
              "threshold": [
                null,
                0.0435
              ],
              "threshold_type": "max",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "冲片边缘质量",
              "base_check": "MT020601",
              "derived_from": "MT02C06",
              "na": false
            },
            {
              "id": "MT020604",
              "name": "冲裁毛刺·确定性",
              "threshold": [
                null,
                0.035
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "冲片边缘质量",
              "base_check": "MT020601",
              "derived_from": "MT02C06",
              "na": false
            },
            {
              "id": "MT020605",
              "name": "冲裁毛刺·安全边际",
              "threshold": [
                null,
                0.028
              ],
              "threshold_type": "max",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "冲片边缘质量",
              "base_check": "MT020601",
              "derived_from": "MT02C06",
              "na": false
            },
            {
              "id": "MT020606",
              "name": "冲裁毛刺·代价",
              "threshold": [
                null,
                0.032
              ],
              "threshold_type": "max",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "冲片边缘质量",
              "base_check": "MT020601",
              "derived_from": "MT02C06",
              "na": false
            }
          ]
        },
        {
          "name": "导电与绝缘材料",
          "checks": [
            {
              "id": "MT030101",
              "name": "铜材纯度·达标性",
              "threshold": [
                0.999,
                0.9999
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "导体材料纯度（H30 小数口径：0.9995=99.95%，原 [99.9,99.99] 为百分数口径误判）",
              "derived_from": "MT03C01",
              "na": false
            },
            {
              "id": "MT030102",
              "name": "铜材纯度·裕度",
              "threshold": [
                0.999068,
                0.999833
              ],
              "threshold_type": "range",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导体材料纯度（H30 小数口径：0.9995=99.95%，原 [99.9,99.99] 为百分数口径误判）",
              "base_check": "MT030101",
              "derived_from": "MT03C01",
              "na": false
            },
            {
              "id": "MT030103",
              "name": "铜材纯度·趋势",
              "threshold": [
                0.999059,
                0.999842
              ],
              "threshold_type": "range",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导体材料纯度（H30 小数口径：0.9995=99.95%，原 [99.9,99.99] 为百分数口径误判）",
              "base_check": "MT030101",
              "derived_from": "MT03C01",
              "na": false
            },
            {
              "id": "MT030104",
              "name": "铜材纯度·确定性",
              "threshold": [
                0.999135,
                0.999765
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导体材料纯度（H30 小数口径：0.9995=99.95%，原 [99.9,99.99] 为百分数口径误判）",
              "base_check": "MT030101",
              "derived_from": "MT03C01",
              "na": false
            },
            {
              "id": "MT030105",
              "name": "铜材纯度·安全边际",
              "threshold": [
                0.999198,
                0.999702
              ],
              "threshold_type": "range",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导体材料纯度（H30 小数口径：0.9995=99.95%，原 [99.9,99.99] 为百分数口径误判）",
              "base_check": "MT030101",
              "derived_from": "MT03C01",
              "na": false
            },
            {
              "id": "MT030106",
              "name": "铜材纯度·代价",
              "threshold": [
                0.999162,
                0.999738
              ],
              "threshold_type": "range",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导体材料纯度（H30 小数口径：0.9995=99.95%，原 [99.9,99.99] 为百分数口径误判）",
              "base_check": "MT030101",
              "derived_from": "MT03C01",
              "na": false
            },
            {
              "id": "MT030201",
              "name": "绝缘等级·达标性",
              "threshold": [
                3,
                6
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "耐热等级 (F/H/C)",
              "derived_from": "MT05C01",
              "na": false
            },
            {
              "id": "MT030202",
              "name": "绝缘等级·裕度",
              "threshold": [
                3.225,
                5.775
              ],
              "threshold_type": "range",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "耐热等级 (F/H/C)",
              "base_check": "MT030201",
              "derived_from": "MT05C01",
              "na": false
            },
            {
              "id": "MT030203",
              "name": "绝缘等级·趋势",
              "threshold": [
                3.195,
                5.805
              ],
              "threshold_type": "range",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "耐热等级 (F/H/C)",
              "base_check": "MT030201",
              "derived_from": "MT05C01",
              "na": false
            },
            {
              "id": "MT030204",
              "name": "绝缘等级·确定性",
              "threshold": [
                3.45,
                5.55
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "耐热等级 (F/H/C)",
              "base_check": "MT030201",
              "derived_from": "MT05C01",
              "na": false
            },
            {
              "id": "MT030205",
              "name": "绝缘等级·安全边际",
              "threshold": [
                3.66,
                5.34
              ],
              "threshold_type": "range",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "耐热等级 (F/H/C)",
              "base_check": "MT030201",
              "derived_from": "MT05C01",
              "na": false
            },
            {
              "id": "MT030206",
              "name": "绝缘等级·代价",
              "threshold": [
                3.54,
                5.46
              ],
              "threshold_type": "range",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "耐热等级 (F/H/C)",
              "base_check": "MT030201",
              "derived_from": "MT05C01",
              "na": false
            },
            {
              "id": "MT030301",
              "name": "电阻率 ρ·达标性",
              "threshold": [
                null,
                1.72e-8
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "导体电阻率",
              "derived_from": "MT03C02",
              "na": false
            },
            {
              "id": "MT030302",
              "name": "电阻率 ρ·裕度",
              "threshold": [
                null,
                0
              ],
              "threshold_type": "max",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导体电阻率",
              "base_check": "MT030301",
              "derived_from": "MT03C02",
              "na": false
            },
            {
              "id": "MT030303",
              "name": "电阻率 ρ·趋势",
              "threshold": [
                null,
                0
              ],
              "threshold_type": "max",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导体电阻率",
              "base_check": "MT030301",
              "derived_from": "MT03C02",
              "na": false
            },
            {
              "id": "MT030304",
              "name": "电阻率 ρ·确定性",
              "threshold": [
                null,
                0
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导体电阻率",
              "base_check": "MT030301",
              "derived_from": "MT03C02",
              "na": false
            },
            {
              "id": "MT030305",
              "name": "电阻率 ρ·安全边际",
              "threshold": [
                null,
                0
              ],
              "threshold_type": "max",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导体电阻率",
              "base_check": "MT030301",
              "derived_from": "MT03C02",
              "na": false
            },
            {
              "id": "MT030306",
              "name": "电阻率 ρ·代价",
              "threshold": [
                null,
                0
              ],
              "threshold_type": "max",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导体电阻率",
              "base_check": "MT030301",
              "derived_from": "MT03C02",
              "na": false
            },
            {
              "id": "MT030401",
              "name": "击穿电压·达标性",
              "threshold": [
                15,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "绝缘强度",
              "derived_from": "MT05C02",
              "na": false
            },
            {
              "id": "MT030402",
              "name": "击穿电压·裕度",
              "threshold": [
                17.25,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘强度",
              "base_check": "MT030401",
              "derived_from": "MT05C02",
              "na": false
            },
            {
              "id": "MT030403",
              "name": "击穿电压·趋势",
              "threshold": [
                16.95,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘强度",
              "base_check": "MT030401",
              "derived_from": "MT05C02",
              "na": false
            },
            {
              "id": "MT030404",
              "name": "击穿电压·确定性",
              "threshold": [
                19.5,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘强度",
              "base_check": "MT030401",
              "derived_from": "MT05C02",
              "na": false
            },
            {
              "id": "MT030405",
              "name": "击穿电压·安全边际",
              "threshold": [
                21.6,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘强度",
              "base_check": "MT030401",
              "derived_from": "MT05C02",
              "na": false
            },
            {
              "id": "MT030406",
              "name": "击穿电压·代价",
              "threshold": [
                20.4,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘强度",
              "base_check": "MT030401",
              "derived_from": "MT05C02",
              "na": false
            },
            {
              "id": "MT030501",
              "name": "导线镀层·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "导线绝缘镀层",
              "derived_from": "MT03C03",
              "na": false
            },
            {
              "id": "MT030502",
              "name": "导线镀层·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "导线绝缘镀层",
              "base_check": "MT030501",
              "derived_from": "MT03C03",
              "na": false
            },
            {
              "id": "MT030503",
              "name": "导线镀层·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "导线绝缘镀层",
              "base_check": "MT030501",
              "derived_from": "MT03C03",
              "na": false
            },
            {
              "id": "MT030504",
              "name": "导线镀层·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "导线绝缘镀层",
              "base_check": "MT030501",
              "derived_from": "MT03C03",
              "na": false
            },
            {
              "id": "MT030505",
              "name": "导线镀层·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "导线绝缘镀层",
              "base_check": "MT030501",
              "derived_from": "MT03C03",
              "na": false
            },
            {
              "id": "MT030506",
              "name": "导线镀层·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "导线绝缘镀层",
              "base_check": "MT030501",
              "derived_from": "MT03C03",
              "na": false
            },
            {
              "id": "MT030601",
              "name": "耐电弧性·达标性",
              "threshold": [
                3,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "抗电痕化能力",
              "derived_from": "MT05C03",
              "na": false
            },
            {
              "id": "MT030602",
              "name": "耐电弧性·裕度",
              "threshold": [
                3.45,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "抗电痕化能力",
              "base_check": "MT030601",
              "derived_from": "MT05C03",
              "na": false
            },
            {
              "id": "MT030603",
              "name": "耐电弧性·趋势",
              "threshold": [
                3.39,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "抗电痕化能力",
              "base_check": "MT030601",
              "derived_from": "MT05C03",
              "na": false
            },
            {
              "id": "MT030604",
              "name": "耐电弧性·确定性",
              "threshold": [
                3.9,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "抗电痕化能力",
              "base_check": "MT030601",
              "derived_from": "MT05C03",
              "na": false
            },
            {
              "id": "MT030605",
              "name": "耐电弧性·安全边际",
              "threshold": [
                4.32,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "抗电痕化能力",
              "base_check": "MT030601",
              "derived_from": "MT05C03",
              "na": false
            },
            {
              "id": "MT030606",
              "name": "耐电弧性·代价",
              "threshold": [
                4.08,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "抗电痕化能力",
              "base_check": "MT030601",
              "derived_from": "MT05C03",
              "na": false
            }
          ]
        },
        {
          "name": "结构材料",
          "checks": [
            {
              "id": "MT040101",
              "name": "机壳材料·达标性",
              "threshold": [
                1,
                4
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "机座铸造材料",
              "derived_from": "MT04C01",
              "na": false
            },
            {
              "id": "MT040102",
              "name": "机壳材料·裕度",
              "threshold": [
                1.225,
                3.775
              ],
              "threshold_type": "range",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "机座铸造材料",
              "base_check": "MT040101",
              "derived_from": "MT04C01",
              "na": false
            },
            {
              "id": "MT040103",
              "name": "机壳材料·趋势",
              "threshold": [
                1.195,
                3.805
              ],
              "threshold_type": "range",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "机座铸造材料",
              "base_check": "MT040101",
              "derived_from": "MT04C01",
              "na": false
            },
            {
              "id": "MT040104",
              "name": "机壳材料·确定性",
              "threshold": [
                1.45,
                3.55
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "机座铸造材料",
              "base_check": "MT040101",
              "derived_from": "MT04C01",
              "na": false
            },
            {
              "id": "MT040105",
              "name": "机壳材料·安全边际",
              "threshold": [
                1.66,
                3.34
              ],
              "threshold_type": "range",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "机座铸造材料",
              "base_check": "MT040101",
              "derived_from": "MT04C01",
              "na": false
            },
            {
              "id": "MT040106",
              "name": "机壳材料·代价",
              "threshold": [
                1.54,
                3.46
              ],
              "threshold_type": "range",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "机座铸造材料",
              "base_check": "MT040101",
              "derived_from": "MT04C01",
              "na": false
            },
            {
              "id": "MT040201",
              "name": "强度指标·达标性",
              "threshold": [
                180,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "抗拉强度",
              "derived_from": "MT04C02",
              "na": false
            },
            {
              "id": "MT040202",
              "name": "强度指标·裕度",
              "threshold": [
                207,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "抗拉强度",
              "base_check": "MT040201",
              "derived_from": "MT04C02",
              "na": false
            },
            {
              "id": "MT040203",
              "name": "强度指标·趋势",
              "threshold": [
                203.4,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "抗拉强度",
              "base_check": "MT040201",
              "derived_from": "MT04C02",
              "na": false
            },
            {
              "id": "MT040204",
              "name": "强度指标·确定性",
              "threshold": [
                234,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "抗拉强度",
              "base_check": "MT040201",
              "derived_from": "MT04C02",
              "na": false
            },
            {
              "id": "MT040205",
              "name": "强度指标·安全边际",
              "threshold": [
                259.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "抗拉强度",
              "base_check": "MT040201",
              "derived_from": "MT04C02",
              "na": false
            },
            {
              "id": "MT040206",
              "name": "强度指标·代价",
              "threshold": [
                244.8,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "抗拉强度",
              "base_check": "MT040201",
              "derived_from": "MT04C02",
              "na": false
            },
            {
              "id": "MT040301",
              "name": "铸造/锻造·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "制造工艺选择",
              "derived_from": "MT04C03",
              "na": false
            },
            {
              "id": "MT040302",
              "name": "铸造/锻造·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "制造工艺选择",
              "base_check": "MT040301",
              "derived_from": "MT04C03",
              "na": false
            },
            {
              "id": "MT040303",
              "name": "铸造/锻造·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "制造工艺选择",
              "base_check": "MT040301",
              "derived_from": "MT04C03",
              "na": false
            },
            {
              "id": "MT040304",
              "name": "铸造/锻造·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "制造工艺选择",
              "base_check": "MT040301",
              "derived_from": "MT04C03",
              "na": false
            },
            {
              "id": "MT040305",
              "name": "铸造/锻造·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "制造工艺选择",
              "base_check": "MT040301",
              "derived_from": "MT04C03",
              "na": false
            },
            {
              "id": "MT040306",
              "name": "铸造/锻造·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "制造工艺选择",
              "base_check": "MT040301",
              "derived_from": "MT04C03",
              "na": false
            },
            {
              "id": "MT040401",
              "name": "热处理·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "退火/正火处理",
              "derived_from": "MT04C04",
              "na": false
            },
            {
              "id": "MT040402",
              "name": "热处理·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "退火/正火处理",
              "base_check": "MT040401",
              "derived_from": "MT04C04",
              "na": false
            },
            {
              "id": "MT040403",
              "name": "热处理·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "退火/正火处理",
              "base_check": "MT040401",
              "derived_from": "MT04C04",
              "na": false
            },
            {
              "id": "MT040404",
              "name": "热处理·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "退火/正火处理",
              "base_check": "MT040401",
              "derived_from": "MT04C04",
              "na": false
            },
            {
              "id": "MT040405",
              "name": "热处理·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "退火/正火处理",
              "base_check": "MT040401",
              "derived_from": "MT04C04",
              "na": false
            },
            {
              "id": "MT040406",
              "name": "热处理·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "退火/正火处理",
              "base_check": "MT040401",
              "derived_from": "MT04C04",
              "na": false
            },
            {
              "id": "MT040501",
              "name": "表面涂层·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "防腐处理",
              "derived_from": "MT04C05",
              "na": false
            },
            {
              "id": "MT040502",
              "name": "表面涂层·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "防腐处理",
              "base_check": "MT040501",
              "derived_from": "MT04C05",
              "na": false
            },
            {
              "id": "MT040503",
              "name": "表面涂层·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "防腐处理",
              "base_check": "MT040501",
              "derived_from": "MT04C05",
              "na": false
            },
            {
              "id": "MT040504",
              "name": "表面涂层·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "防腐处理",
              "base_check": "MT040501",
              "derived_from": "MT04C05",
              "na": false
            },
            {
              "id": "MT040505",
              "name": "表面涂层·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "防腐处理",
              "base_check": "MT040501",
              "derived_from": "MT04C05",
              "na": false
            },
            {
              "id": "MT040506",
              "name": "表面涂层·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "防腐处理",
              "base_check": "MT040501",
              "derived_from": "MT04C05",
              "na": false
            },
            {
              "id": "MT040601",
              "name": "材料一致性·达标性",
              "threshold": [
                null,
                0.05
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "批次质量稳定性",
              "derived_from": "MT04C06",
              "na": false
            },
            {
              "id": "MT040602",
              "name": "材料一致性·裕度",
              "threshold": [
                null,
                0.0425
              ],
              "threshold_type": "max",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "批次质量稳定性",
              "base_check": "MT040601",
              "derived_from": "MT04C06",
              "na": false
            },
            {
              "id": "MT040603",
              "name": "材料一致性·趋势",
              "threshold": [
                null,
                0.0435
              ],
              "threshold_type": "max",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "批次质量稳定性",
              "base_check": "MT040601",
              "derived_from": "MT04C06",
              "na": false
            },
            {
              "id": "MT040604",
              "name": "材料一致性·确定性",
              "threshold": [
                null,
                0.035
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "批次质量稳定性",
              "base_check": "MT040601",
              "derived_from": "MT04C06",
              "na": false
            },
            {
              "id": "MT040605",
              "name": "材料一致性·安全边际",
              "threshold": [
                null,
                0.028
              ],
              "threshold_type": "max",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "批次质量稳定性",
              "base_check": "MT040601",
              "derived_from": "MT04C06",
              "na": false
            },
            {
              "id": "MT040606",
              "name": "材料一致性·代价",
              "threshold": [
                null,
                0.032
              ],
              "threshold_type": "max",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "批次质量稳定性",
              "base_check": "MT040601",
              "derived_from": "MT04C06",
              "na": false
            }
          ]
        },
        {
          "name": "冷却与润滑材料",
          "checks": [
            {
              "id": "MT050101",
              "name": "冷却方式·达标性",
              "threshold": [
                1,
                3
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "空气/水/油冷",
              "derived_from": "MT06C01",
              "na": false
            },
            {
              "id": "MT050102",
              "name": "冷却方式·裕度",
              "threshold": [
                1.15,
                2.85
              ],
              "threshold_type": "range",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "空气/水/油冷",
              "base_check": "MT050101",
              "derived_from": "MT06C01",
              "na": false
            },
            {
              "id": "MT050103",
              "name": "冷却方式·趋势",
              "threshold": [
                1.13,
                2.87
              ],
              "threshold_type": "range",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "空气/水/油冷",
              "base_check": "MT050101",
              "derived_from": "MT06C01",
              "na": false
            },
            {
              "id": "MT050104",
              "name": "冷却方式·确定性",
              "threshold": [
                1.3,
                2.7
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "空气/水/油冷",
              "base_check": "MT050101",
              "derived_from": "MT06C01",
              "na": false
            },
            {
              "id": "MT050105",
              "name": "冷却方式·安全边际",
              "threshold": [
                1.44,
                2.56
              ],
              "threshold_type": "range",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "空气/水/油冷",
              "base_check": "MT050101",
              "derived_from": "MT06C01",
              "na": false
            },
            {
              "id": "MT050106",
              "name": "冷却方式·代价",
              "threshold": [
                1.36,
                2.64
              ],
              "threshold_type": "range",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "空气/水/油冷",
              "base_check": "MT050101",
              "derived_from": "MT06C01",
              "na": false
            },
            {
              "id": "MT050201",
              "name": "润滑脂类型·达标性",
              "threshold": [
                1,
                5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "油脂牌号",
              "derived_from": "MT07C01",
              "na": false
            },
            {
              "id": "MT050202",
              "name": "润滑脂类型·裕度",
              "threshold": [
                1.3,
                4.7
              ],
              "threshold_type": "range",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "油脂牌号",
              "base_check": "MT050201",
              "derived_from": "MT07C01",
              "na": false
            },
            {
              "id": "MT050203",
              "name": "润滑脂类型·趋势",
              "threshold": [
                1.26,
                4.74
              ],
              "threshold_type": "range",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "油脂牌号",
              "base_check": "MT050201",
              "derived_from": "MT07C01",
              "na": false
            },
            {
              "id": "MT050204",
              "name": "润滑脂类型·确定性",
              "threshold": [
                1.6,
                4.4
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "油脂牌号",
              "base_check": "MT050201",
              "derived_from": "MT07C01",
              "na": false
            },
            {
              "id": "MT050205",
              "name": "润滑脂类型·安全边际",
              "threshold": [
                1.88,
                4.12
              ],
              "threshold_type": "range",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "油脂牌号",
              "base_check": "MT050201",
              "derived_from": "MT07C01",
              "na": false
            },
            {
              "id": "MT050206",
              "name": "润滑脂类型·代价",
              "threshold": [
                1.72,
                4.28
              ],
              "threshold_type": "range",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "油脂牌号",
              "base_check": "MT050201",
              "derived_from": "MT07C01",
              "na": false
            },
            {
              "id": "MT050301",
              "name": "流量/风速·达标性",
              "threshold": [
                0.5,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "冷却介质流量",
              "derived_from": "MT06C02",
              "na": false
            },
            {
              "id": "MT050302",
              "name": "流量/风速·裕度",
              "threshold": [
                0.575,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冷却介质流量",
              "base_check": "MT050301",
              "derived_from": "MT06C02",
              "na": false
            },
            {
              "id": "MT050303",
              "name": "流量/风速·趋势",
              "threshold": [
                0.565,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冷却介质流量",
              "base_check": "MT050301",
              "derived_from": "MT06C02",
              "na": false
            },
            {
              "id": "MT050304",
              "name": "流量/风速·确定性",
              "threshold": [
                0.65,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冷却介质流量",
              "base_check": "MT050301",
              "derived_from": "MT06C02",
              "na": false
            },
            {
              "id": "MT050305",
              "name": "流量/风速·安全边际",
              "threshold": [
                0.72,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冷却介质流量",
              "base_check": "MT050301",
              "derived_from": "MT06C02",
              "na": false
            },
            {
              "id": "MT050306",
              "name": "流量/风速·代价",
              "threshold": [
                0.68,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冷却介质流量",
              "base_check": "MT050301",
              "derived_from": "MT06C02",
              "na": false
            },
            {
              "id": "MT050401",
              "name": "粘度等级·达标性",
              "threshold": [
                10,
                500
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "油脂粘度",
              "derived_from": "MT07C02",
              "na": false
            },
            {
              "id": "MT050402",
              "name": "粘度等级·裕度",
              "threshold": [
                46.75,
                463.25
              ],
              "threshold_type": "range",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "油脂粘度",
              "base_check": "MT050401",
              "derived_from": "MT07C02",
              "na": false
            },
            {
              "id": "MT050403",
              "name": "粘度等级·趋势",
              "threshold": [
                41.85,
                468.15
              ],
              "threshold_type": "range",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "油脂粘度",
              "base_check": "MT050401",
              "derived_from": "MT07C02",
              "na": false
            },
            {
              "id": "MT050404",
              "name": "粘度等级·确定性",
              "threshold": [
                83.5,
                426.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "油脂粘度",
              "base_check": "MT050401",
              "derived_from": "MT07C02",
              "na": false
            },
            {
              "id": "MT050405",
              "name": "粘度等级·安全边际",
              "threshold": [
                117.8,
                392.2
              ],
              "threshold_type": "range",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "油脂粘度",
              "base_check": "MT050401",
              "derived_from": "MT07C02",
              "na": false
            },
            {
              "id": "MT050406",
              "name": "粘度等级·代价",
              "threshold": [
                98.2,
                411.8
              ],
              "threshold_type": "range",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "油脂粘度",
              "base_check": "MT050401",
              "derived_from": "MT07C02",
              "na": false
            },
            {
              "id": "MT050501",
              "name": "进口温度·达标性",
              "threshold": [
                20,
                40
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "冷却介质入口温度",
              "derived_from": "MT06C03",
              "na": false
            },
            {
              "id": "MT050502",
              "name": "进口温度·裕度",
              "threshold": [
                21.5,
                38.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "冷却介质入口温度",
              "base_check": "MT050501",
              "derived_from": "MT06C03",
              "na": false
            },
            {
              "id": "MT050503",
              "name": "进口温度·趋势",
              "threshold": [
                21.3,
                38.7
              ],
              "threshold_type": "range",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "冷却介质入口温度",
              "base_check": "MT050501",
              "derived_from": "MT06C03",
              "na": false
            },
            {
              "id": "MT050504",
              "name": "进口温度·确定性",
              "threshold": [
                23,
                37
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "冷却介质入口温度",
              "base_check": "MT050501",
              "derived_from": "MT06C03",
              "na": false
            },
            {
              "id": "MT050505",
              "name": "进口温度·安全边际",
              "threshold": [
                24.4,
                35.6
              ],
              "threshold_type": "range",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "冷却介质入口温度",
              "base_check": "MT050501",
              "derived_from": "MT06C03",
              "na": false
            },
            {
              "id": "MT050506",
              "name": "进口温度·代价",
              "threshold": [
                23.6,
                36.4
              ],
              "threshold_type": "range",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "冷却介质入口温度",
              "base_check": "MT050501",
              "derived_from": "MT06C03",
              "na": false
            },
            {
              "id": "MT050601",
              "name": "滴点温度·达标性",
              "threshold": [
                150,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "油脂耐温性",
              "derived_from": "MT07C03",
              "na": false
            },
            {
              "id": "MT050602",
              "name": "滴点温度·裕度",
              "threshold": [
                172.5,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "油脂耐温性",
              "base_check": "MT050601",
              "derived_from": "MT07C03",
              "na": false
            },
            {
              "id": "MT050603",
              "name": "滴点温度·趋势",
              "threshold": [
                169.5,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "油脂耐温性",
              "base_check": "MT050601",
              "derived_from": "MT07C03",
              "na": false
            },
            {
              "id": "MT050604",
              "name": "滴点温度·确定性",
              "threshold": [
                195,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "油脂耐温性",
              "base_check": "MT050601",
              "derived_from": "MT07C03",
              "na": false
            },
            {
              "id": "MT050605",
              "name": "滴点温度·安全边际",
              "threshold": [
                216,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "油脂耐温性",
              "base_check": "MT050601",
              "derived_from": "MT07C03",
              "na": false
            },
            {
              "id": "MT050606",
              "name": "滴点温度·代价",
              "threshold": [
                204,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "油脂耐温性",
              "base_check": "MT050601",
              "derived_from": "MT07C03",
              "na": false
            }
          ]
        },
        {
          "name": "粘接材料",
          "checks": [
            {
              "id": "MT060101",
              "name": "粘接强度·达标性",
              "threshold": [
                10,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "粘合剂剪切强度",
              "derived_from": "MT08C01",
              "na": false
            },
            {
              "id": "MT060102",
              "name": "粘接强度·裕度",
              "threshold": [
                11.5,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "粘合剂剪切强度",
              "base_check": "MT060101",
              "derived_from": "MT08C01",
              "na": false
            },
            {
              "id": "MT060103",
              "name": "粘接强度·趋势",
              "threshold": [
                11.3,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "粘合剂剪切强度",
              "base_check": "MT060101",
              "derived_from": "MT08C01",
              "na": false
            },
            {
              "id": "MT060104",
              "name": "粘接强度·确定性",
              "threshold": [
                13,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "粘合剂剪切强度",
              "base_check": "MT060101",
              "derived_from": "MT08C01",
              "na": false
            },
            {
              "id": "MT060105",
              "name": "粘接强度·安全边际",
              "threshold": [
                14.4,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "粘合剂剪切强度",
              "base_check": "MT060101",
              "derived_from": "MT08C01",
              "na": false
            },
            {
              "id": "MT060106",
              "name": "粘接强度·代价",
              "threshold": [
                13.6,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "粘合剂剪切强度",
              "base_check": "MT060101",
              "derived_from": "MT08C01",
              "na": false
            },
            {
              "id": "MT060201",
              "name": "耐温性·达标性",
              "threshold": [
                null,
                200
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "工作温度范围",
              "derived_from": "MT08C02",
              "na": false
            },
            {
              "id": "MT060202",
              "name": "耐温性·裕度",
              "threshold": [
                null,
                170
              ],
              "threshold_type": "max",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "工作温度范围",
              "base_check": "MT060201",
              "derived_from": "MT08C02",
              "na": false
            },
            {
              "id": "MT060203",
              "name": "耐温性·趋势",
              "threshold": [
                null,
                174
              ],
              "threshold_type": "max",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "工作温度范围",
              "base_check": "MT060201",
              "derived_from": "MT08C02",
              "na": false
            },
            {
              "id": "MT060204",
              "name": "耐温性·确定性",
              "threshold": [
                null,
                140
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "工作温度范围",
              "base_check": "MT060201",
              "derived_from": "MT08C02",
              "na": false
            },
            {
              "id": "MT060205",
              "name": "耐温性·安全边际",
              "threshold": [
                null,
                112
              ],
              "threshold_type": "max",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "工作温度范围",
              "base_check": "MT060201",
              "derived_from": "MT08C02",
              "na": false
            },
            {
              "id": "MT060206",
              "name": "耐温性·代价",
              "threshold": [
                null,
                128
              ],
              "threshold_type": "max",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "工作温度范围",
              "base_check": "MT060201",
              "derived_from": "MT08C02",
              "na": false
            },
            {
              "id": "MT060301",
              "name": "固化时间·达标性",
              "threshold": [
                null,
                3600
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "工艺周期",
              "derived_from": "MT08C03",
              "na": false
            },
            {
              "id": "MT060302",
              "name": "固化时间·裕度",
              "threshold": [
                null,
                3060
              ],
              "threshold_type": "max",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "工艺周期",
              "base_check": "MT060301",
              "derived_from": "MT08C03",
              "na": false
            },
            {
              "id": "MT060303",
              "name": "固化时间·趋势",
              "threshold": [
                null,
                3132
              ],
              "threshold_type": "max",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "工艺周期",
              "base_check": "MT060301",
              "derived_from": "MT08C03",
              "na": false
            },
            {
              "id": "MT060304",
              "name": "固化时间·确定性",
              "threshold": [
                null,
                2520
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "工艺周期",
              "base_check": "MT060301",
              "derived_from": "MT08C03",
              "na": false
            },
            {
              "id": "MT060305",
              "name": "固化时间·安全边际",
              "threshold": [
                null,
                2016
              ],
              "threshold_type": "max",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "工艺周期",
              "base_check": "MT060301",
              "derived_from": "MT08C03",
              "na": false
            },
            {
              "id": "MT060306",
              "name": "固化时间·代价",
              "threshold": [
                null,
                2304
              ],
              "threshold_type": "max",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "工艺周期",
              "base_check": "MT060301",
              "derived_from": "MT08C03",
              "na": false
            },
            {
              "id": "MT060401",
              "name": "收缩率·达标性",
              "threshold": [
                null,
                0.03
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "固化收缩",
              "derived_from": "MT08C04",
              "na": false
            },
            {
              "id": "MT060402",
              "name": "收缩率·裕度",
              "threshold": [
                null,
                0.0255
              ],
              "threshold_type": "max",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "固化收缩",
              "base_check": "MT060401",
              "derived_from": "MT08C04",
              "na": false
            },
            {
              "id": "MT060403",
              "name": "收缩率·趋势",
              "threshold": [
                null,
                0.0261
              ],
              "threshold_type": "max",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "固化收缩",
              "base_check": "MT060401",
              "derived_from": "MT08C04",
              "na": false
            },
            {
              "id": "MT060404",
              "name": "收缩率·确定性",
              "threshold": [
                null,
                0.021
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "固化收缩",
              "base_check": "MT060401",
              "derived_from": "MT08C04",
              "na": false
            },
            {
              "id": "MT060405",
              "name": "收缩率·安全边际",
              "threshold": [
                null,
                0.0168
              ],
              "threshold_type": "max",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "固化收缩",
              "base_check": "MT060401",
              "derived_from": "MT08C04",
              "na": false
            },
            {
              "id": "MT060406",
              "name": "收缩率·代价",
              "threshold": [
                null,
                0.0192
              ],
              "threshold_type": "max",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "固化收缩",
              "base_check": "MT060401",
              "derived_from": "MT08C04",
              "na": false
            },
            {
              "id": "MT060501",
              "name": "环保性·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "VOC 排放",
              "derived_from": "MT08C05",
              "na": false
            },
            {
              "id": "MT060502",
              "name": "环保性·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "VOC 排放",
              "base_check": "MT060501",
              "derived_from": "MT08C05",
              "na": false
            },
            {
              "id": "MT060503",
              "name": "环保性·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "VOC 排放",
              "base_check": "MT060501",
              "derived_from": "MT08C05",
              "na": false
            },
            {
              "id": "MT060504",
              "name": "环保性·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "VOC 排放",
              "base_check": "MT060501",
              "derived_from": "MT08C05",
              "na": false
            },
            {
              "id": "MT060505",
              "name": "环保性·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "VOC 排放",
              "base_check": "MT060501",
              "derived_from": "MT08C05",
              "na": false
            },
            {
              "id": "MT060506",
              "name": "环保性·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "VOC 排放",
              "base_check": "MT060501",
              "derived_from": "MT08C05",
              "na": false
            },
            {
              "id": "MT060601",
              "name": "存储稳定性·达标性",
              "threshold": [
                6,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "MT",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "胶液保质期",
              "derived_from": "MT08C06",
              "na": false
            },
            {
              "id": "MT060602",
              "name": "存储稳定性·裕度",
              "threshold": [
                6.9,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.575,
              "domain": "MT",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "胶液保质期",
              "base_check": "MT060601",
              "derived_from": "MT08C06",
              "na": false
            },
            {
              "id": "MT060603",
              "name": "存储稳定性·趋势",
              "threshold": [
                6.78,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.565,
              "domain": "MT",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "胶液保质期",
              "base_check": "MT060601",
              "derived_from": "MT08C06",
              "na": false
            },
            {
              "id": "MT060604",
              "name": "存储稳定性·确定性",
              "threshold": [
                7.8,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "MT",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "胶液保质期",
              "base_check": "MT060601",
              "derived_from": "MT08C06",
              "na": false
            },
            {
              "id": "MT060605",
              "name": "存储稳定性·安全边际",
              "threshold": [
                8.64,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.72,
              "domain": "MT",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "胶液保质期",
              "base_check": "MT060601",
              "derived_from": "MT08C06",
              "na": false
            },
            {
              "id": "MT060606",
              "name": "存储稳定性·代价",
              "threshold": [
                8.16,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.68,
              "domain": "MT",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "胶液保质期",
              "base_check": "MT060601",
              "derived_from": "MT08C06",
              "na": false
            }
          ]
        }
      ]
    },
    {
      "code": "EC",
      "name": "电气控制",
      "bagua": "坎",
      "subdomains": [
        {
          "name": "驱动拓扑",
          "checks": [
            {
              "id": "EC010101",
              "name": "逆变器拓扑适配·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": true,
              "desc": "逆变器拓扑（两电平/三电平）与电机相数、母线电压匹配",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010102",
              "name": "逆变器拓扑适配·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "逆变器拓扑（两电平/三电平）与电机相数、母线电压匹配",
              "base_check": "EC010101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010103",
              "name": "逆变器拓扑适配·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "逆变器拓扑（两电平/三电平）与电机相数、母线电压匹配",
              "base_check": "EC010101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010104",
              "name": "逆变器拓扑适配·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "逆变器拓扑（两电平/三电平）与电机相数、母线电压匹配",
              "base_check": "EC010101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010105",
              "name": "逆变器拓扑适配·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "逆变器拓扑（两电平/三电平）与电机相数、母线电压匹配",
              "base_check": "EC010101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010106",
              "name": "逆变器拓扑适配·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "逆变器拓扑（两电平/三电平）与电机相数、母线电压匹配",
              "base_check": "EC010101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010201",
              "name": "功率器件电压裕度·达标性",
              "threshold": [
                1.5,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "器件耐压 / 母线电压，≥1.5 为安全",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010202",
              "name": "功率器件电压裕度·裕度",
              "threshold": [
                1.665,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "器件耐压 / 母线电压，≥1.5 为安全",
              "base_check": "EC010201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010203",
              "name": "功率器件电压裕度·趋势",
              "threshold": [
                1.83,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "器件耐压 / 母线电压，≥1.5 为安全",
              "base_check": "EC010201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010204",
              "name": "功率器件电压裕度·确定性",
              "threshold": [
                1.95,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "器件耐压 / 母线电压，≥1.5 为安全",
              "base_check": "EC010201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010205",
              "name": "功率器件电压裕度·安全边际",
              "threshold": [
                2.205,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "器件耐压 / 母线电压，≥1.5 为安全",
              "base_check": "EC010201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010206",
              "name": "功率器件电压裕度·代价",
              "threshold": [
                2.1,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "器件耐压 / 母线电压，≥1.5 为安全",
              "base_check": "EC010201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010301",
              "name": "功率器件电流裕度·达标性",
              "threshold": [
                1.8,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "器件额定电流 / 电机峰值电流",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010302",
              "name": "功率器件电流裕度·裕度",
              "threshold": [
                1.998,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "器件额定电流 / 电机峰值电流",
              "base_check": "EC010301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010303",
              "name": "功率器件电流裕度·趋势",
              "threshold": [
                2.196,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "器件额定电流 / 电机峰值电流",
              "base_check": "EC010301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010304",
              "name": "功率器件电流裕度·确定性",
              "threshold": [
                2.34,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "器件额定电流 / 电机峰值电流",
              "base_check": "EC010301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010305",
              "name": "功率器件电流裕度·安全边际",
              "threshold": [
                2.646,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "器件额定电流 / 电机峰值电流",
              "base_check": "EC010301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010306",
              "name": "功率器件电流裕度·代价",
              "threshold": [
                2.52,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "器件额定电流 / 电机峰值电流",
              "base_check": "EC010301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010401",
              "name": "母线电容容量裕度·达标性",
              "threshold": [
                1.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "母线电容容量相对纹波需求的裕度倍数",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010402",
              "name": "母线电容容量裕度·裕度",
              "threshold": [
                1.332,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "母线电容容量相对纹波需求的裕度倍数",
              "base_check": "EC010401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010403",
              "name": "母线电容容量裕度·趋势",
              "threshold": [
                1.464,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "母线电容容量相对纹波需求的裕度倍数",
              "base_check": "EC010401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010404",
              "name": "母线电容容量裕度·确定性",
              "threshold": [
                1.56,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "母线电容容量相对纹波需求的裕度倍数",
              "base_check": "EC010401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010405",
              "name": "母线电容容量裕度·安全边际",
              "threshold": [
                1.764,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "母线电容容量相对纹波需求的裕度倍数",
              "base_check": "EC010401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010406",
              "name": "母线电容容量裕度·代价",
              "threshold": [
                1.68,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "母线电容容量相对纹波需求的裕度倍数",
              "base_check": "EC010401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010501",
              "name": "PWM 调制策略适配·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "SVPWM/DPWM 等调制方式与工况匹配",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010502",
              "name": "PWM 调制策略适配·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "SVPWM/DPWM 等调制方式与工况匹配",
              "base_check": "EC010501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010503",
              "name": "PWM 调制策略适配·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "SVPWM/DPWM 等调制方式与工况匹配",
              "base_check": "EC010501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010504",
              "name": "PWM 调制策略适配·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "SVPWM/DPWM 等调制方式与工况匹配",
              "base_check": "EC010501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010505",
              "name": "PWM 调制策略适配·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "SVPWM/DPWM 等调制方式与工况匹配",
              "base_check": "EC010501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010506",
              "name": "PWM 调制策略适配·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "SVPWM/DPWM 等调制方式与工况匹配",
              "base_check": "EC010501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010601",
              "name": "死区时间合理性·达标性",
              "threshold": [
                0.5,
                3
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "死区时间 μs，过短直通、过长畸变",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010602",
              "name": "死区时间合理性·裕度",
              "threshold": [
                0.6375,
                2.8625
              ],
              "threshold_type": "range",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "死区时间 μs，过短直通、过长畸变",
              "base_check": "EC010601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010603",
              "name": "死区时间合理性·趋势",
              "threshold": [
                0.775,
                2.725
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "死区时间 μs，过短直通、过长畸变",
              "base_check": "EC010601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010604",
              "name": "死区时间合理性·确定性",
              "threshold": [
                0.875,
                2.625
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "死区时间 μs，过短直通、过长畸变",
              "base_check": "EC010601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010605",
              "name": "死区时间合理性·安全边际",
              "threshold": [
                1.0875,
                2.4125
              ],
              "threshold_type": "range",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "死区时间 μs，过短直通、过长畸变",
              "base_check": "EC010601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC010606",
              "name": "死区时间合理性·代价",
              "threshold": [
                1,
                2.5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "死区时间 μs，过短直通、过长畸变",
              "base_check": "EC010601",
              "authored": "v0.9.8",
              "na": false
            }
          ]
        },
        {
          "name": "控制策略",
          "checks": [
            {
              "id": "EC020101",
              "name": "矢量控制实现完整度·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "FOC/矢量控制链路完整（坐标变换+电流环+解耦）",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020102",
              "name": "矢量控制实现完整度·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "FOC/矢量控制链路完整（坐标变换+电流环+解耦）",
              "base_check": "EC020101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020103",
              "name": "矢量控制实现完整度·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "FOC/矢量控制链路完整（坐标变换+电流环+解耦）",
              "base_check": "EC020101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020104",
              "name": "矢量控制实现完整度·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "FOC/矢量控制链路完整（坐标变换+电流环+解耦）",
              "base_check": "EC020101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020105",
              "name": "矢量控制实现完整度·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "FOC/矢量控制链路完整（坐标变换+电流环+解耦）",
              "base_check": "EC020101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020106",
              "name": "矢量控制实现完整度·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "FOC/矢量控制链路完整（坐标变换+电流环+解耦）",
              "base_check": "EC020101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020201",
              "name": "弱磁扩速倍数·达标性",
              "threshold": [
                1.5,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": false,
              "desc": "最高转速 / 基速，反映弱磁控制能力",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020202",
              "name": "弱磁扩速倍数·裕度",
              "threshold": [
                1.665,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "最高转速 / 基速，反映弱磁控制能力",
              "base_check": "EC020201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020203",
              "name": "弱磁扩速倍数·趋势",
              "threshold": [
                1.83,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "最高转速 / 基速，反映弱磁控制能力",
              "base_check": "EC020201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020204",
              "name": "弱磁扩速倍数·确定性",
              "threshold": [
                1.95,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "最高转速 / 基速，反映弱磁控制能力",
              "base_check": "EC020201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020205",
              "name": "弱磁扩速倍数·安全边际",
              "threshold": [
                2.205,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "最高转速 / 基速，反映弱磁控制能力",
              "base_check": "EC020201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020206",
              "name": "弱磁扩速倍数·代价",
              "threshold": [
                2.1,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "最高转速 / 基速，反映弱磁控制能力",
              "base_check": "EC020201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020301",
              "name": "转矩响应带宽·达标性",
              "threshold": [
                50,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转矩环闭环带宽 Hz",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020302",
              "name": "转矩响应带宽·裕度",
              "threshold": [
                55.5,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转矩环闭环带宽 Hz",
              "base_check": "EC020301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020303",
              "name": "转矩响应带宽·趋势",
              "threshold": [
                61,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转矩环闭环带宽 Hz",
              "base_check": "EC020301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020304",
              "name": "转矩响应带宽·确定性",
              "threshold": [
                65,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转矩环闭环带宽 Hz",
              "base_check": "EC020301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020305",
              "name": "转矩响应带宽·安全边际",
              "threshold": [
                73.5,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转矩环闭环带宽 Hz",
              "base_check": "EC020301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020306",
              "name": "转矩响应带宽·代价",
              "threshold": [
                70,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转矩环闭环带宽 Hz",
              "base_check": "EC020301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020401",
              "name": "速度环相位裕度·达标性",
              "threshold": [
                6,
                20
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "速度环相位裕度 dB，过小小振荡、过大响应迟钝",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020402",
              "name": "速度环相位裕度·裕度",
              "threshold": [
                6.77,
                19.23
              ],
              "threshold_type": "range",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "速度环相位裕度 dB，过小小振荡、过大响应迟钝",
              "base_check": "EC020401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020403",
              "name": "速度环相位裕度·趋势",
              "threshold": [
                7.54,
                18.46
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "速度环相位裕度 dB，过小小振荡、过大响应迟钝",
              "base_check": "EC020401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020404",
              "name": "速度环相位裕度·确定性",
              "threshold": [
                8.1,
                17.9
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "速度环相位裕度 dB，过小小振荡、过大响应迟钝",
              "base_check": "EC020401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020405",
              "name": "速度环相位裕度·安全边际",
              "threshold": [
                9.29,
                16.71
              ],
              "threshold_type": "range",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "速度环相位裕度 dB，过小小振荡、过大响应迟钝",
              "base_check": "EC020401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020406",
              "name": "速度环相位裕度·代价",
              "threshold": [
                8.8,
                17.2
              ],
              "threshold_type": "range",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "速度环相位裕度 dB，过小小振荡、过大响应迟钝",
              "base_check": "EC020401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020501",
              "name": "无位置传感器低速性能·达标性",
              "threshold": [
                0.05,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "无传感可靠运行的最低转速 / 额定转速",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020502",
              "name": "无位置传感器低速性能·裕度",
              "threshold": [
                0.0555,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "无传感可靠运行的最低转速 / 额定转速",
              "base_check": "EC020501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020503",
              "name": "无位置传感器低速性能·趋势",
              "threshold": [
                0.061,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "无传感可靠运行的最低转速 / 额定转速",
              "base_check": "EC020501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020504",
              "name": "无位置传感器低速性能·确定性",
              "threshold": [
                0.065,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "无传感可靠运行的最低转速 / 额定转速",
              "base_check": "EC020501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020505",
              "name": "无位置传感器低速性能·安全边际",
              "threshold": [
                0.0735,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "无传感可靠运行的最低转速 / 额定转速",
              "base_check": "EC020501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020506",
              "name": "无位置传感器低速性能·代价",
              "threshold": [
                0.07,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "无传感可靠运行的最低转速 / 额定转速",
              "base_check": "EC020501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020601",
              "name": "参数自整定能力·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "支持电阻/电感/磁链在线或离线自整定",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020602",
              "name": "参数自整定能力·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "支持电阻/电感/磁链在线或离线自整定",
              "base_check": "EC020601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020603",
              "name": "参数自整定能力·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "支持电阻/电感/磁链在线或离线自整定",
              "base_check": "EC020601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020604",
              "name": "参数自整定能力·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "支持电阻/电感/磁链在线或离线自整定",
              "base_check": "EC020601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020605",
              "name": "参数自整定能力·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "支持电阻/电感/磁链在线或离线自整定",
              "base_check": "EC020601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC020606",
              "name": "参数自整定能力·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "支持电阻/电感/磁链在线或离线自整定",
              "base_check": "EC020601",
              "authored": "v0.9.8",
              "na": false
            }
          ]
        },
        {
          "name": "保护与安全",
          "checks": [
            {
              "id": "EC030101",
              "name": "过流保护响应·达标性",
              "threshold": [
                null,
                10
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "过流保护动作时间 μs",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030102",
              "name": "过流保护响应·裕度",
              "threshold": [
                null,
                8.9
              ],
              "threshold_type": "max",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "过流保护动作时间 μs",
              "base_check": "EC030101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030103",
              "name": "过流保护响应·趋势",
              "threshold": [
                null,
                7.8
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "过流保护动作时间 μs",
              "base_check": "EC030101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030104",
              "name": "过流保护响应·确定性",
              "threshold": [
                null,
                7
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "过流保护动作时间 μs",
              "base_check": "EC030101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030105",
              "name": "过流保护响应·安全边际",
              "threshold": [
                null,
                5.3
              ],
              "threshold_type": "max",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "过流保护动作时间 μs",
              "base_check": "EC030101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030106",
              "name": "过流保护响应·代价",
              "threshold": [
                null,
                6
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "过流保护动作时间 μs",
              "base_check": "EC030101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030201",
              "name": "过压欠压保护·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": true,
              "desc": "母线过压/欠压保护齐备",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030202",
              "name": "过压欠压保护·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "母线过压/欠压保护齐备",
              "base_check": "EC030201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030203",
              "name": "过压欠压保护·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "母线过压/欠压保护齐备",
              "base_check": "EC030201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030204",
              "name": "过压欠压保护·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "母线过压/欠压保护齐备",
              "base_check": "EC030201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030205",
              "name": "过压欠压保护·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "母线过压/欠压保护齐备",
              "base_check": "EC030201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030206",
              "name": "过压欠压保护·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "母线过压/欠压保护齐备",
              "base_check": "EC030201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030301",
              "name": "过温保护阈值合理性·达标性",
              "threshold": [
                120,
                180
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "过温保护动作阈值 ℃，须低于绝缘等级极限",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030302",
              "name": "过温保护阈值合理性·裕度",
              "threshold": [
                123.3,
                176.7
              ],
              "threshold_type": "range",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "过温保护动作阈值 ℃，须低于绝缘等级极限",
              "base_check": "EC030301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030303",
              "name": "过温保护阈值合理性·趋势",
              "threshold": [
                126.6,
                173.4
              ],
              "threshold_type": "range",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "过温保护动作阈值 ℃，须低于绝缘等级极限",
              "base_check": "EC030301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030304",
              "name": "过温保护阈值合理性·确定性",
              "threshold": [
                129,
                171
              ],
              "threshold_type": "range",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "过温保护动作阈值 ℃，须低于绝缘等级极限",
              "base_check": "EC030301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030305",
              "name": "过温保护阈值合理性·安全边际",
              "threshold": [
                134.1,
                165.9
              ],
              "threshold_type": "range",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "过温保护动作阈值 ℃，须低于绝缘等级极限",
              "base_check": "EC030301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030306",
              "name": "过温保护阈值合理性·代价",
              "threshold": [
                132,
                168
              ],
              "threshold_type": "range",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "过温保护动作阈值 ℃，须低于绝缘等级极限",
              "base_check": "EC030301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030401",
              "name": "短路保护能力·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": true,
              "desc": "相间/对地短路保护可靠动作",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030402",
              "name": "短路保护能力·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "相间/对地短路保护可靠动作",
              "base_check": "EC030401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030403",
              "name": "短路保护能力·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "相间/对地短路保护可靠动作",
              "base_check": "EC030401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030404",
              "name": "短路保护能力·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "相间/对地短路保护可靠动作",
              "base_check": "EC030401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030405",
              "name": "短路保护能力·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "相间/对地短路保护可靠动作",
              "base_check": "EC030401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030406",
              "name": "短路保护能力·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "相间/对地短路保护可靠动作",
              "base_check": "EC030401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030501",
              "name": "堵转保护·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "堵转工况下的限流与停机保护",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030502",
              "name": "堵转保护·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "堵转工况下的限流与停机保护",
              "base_check": "EC030501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030503",
              "name": "堵转保护·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "堵转工况下的限流与停机保护",
              "base_check": "EC030501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030504",
              "name": "堵转保护·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "堵转工况下的限流与停机保护",
              "base_check": "EC030501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030505",
              "name": "堵转保护·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "堵转工况下的限流与停机保护",
              "base_check": "EC030501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030506",
              "name": "堵转保护·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "堵转工况下的限流与停机保护",
              "base_check": "EC030501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030601",
              "name": "绝缘监测覆盖·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "绕组对地/相间绝缘状态可监测",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030602",
              "name": "绝缘监测覆盖·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "绕组对地/相间绝缘状态可监测",
              "base_check": "EC030601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030603",
              "name": "绝缘监测覆盖·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "绕组对地/相间绝缘状态可监测",
              "base_check": "EC030601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030604",
              "name": "绝缘监测覆盖·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "绕组对地/相间绝缘状态可监测",
              "base_check": "EC030601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030605",
              "name": "绝缘监测覆盖·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "绕组对地/相间绝缘状态可监测",
              "base_check": "EC030601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC030606",
              "name": "绝缘监测覆盖·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "绕组对地/相间绝缘状态可监测",
              "base_check": "EC030601",
              "authored": "v0.9.8",
              "na": false
            }
          ]
        },
        {
          "name": "电气裕度",
          "checks": [
            {
              "id": "EC040101",
              "name": "母线电压纹波·达标性",
              "threshold": [
                null,
                0.05
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": false,
              "desc": "母线电压纹波标幺值",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040102",
              "name": "母线电压纹波·裕度",
              "threshold": [
                null,
                0.0445
              ],
              "threshold_type": "max",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "母线电压纹波标幺值",
              "base_check": "EC040101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040103",
              "name": "母线电压纹波·趋势",
              "threshold": [
                null,
                0.039
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "母线电压纹波标幺值",
              "base_check": "EC040101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040104",
              "name": "母线电压纹波·确定性",
              "threshold": [
                null,
                0.035
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "母线电压纹波标幺值",
              "base_check": "EC040101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040105",
              "name": "母线电压纹波·安全边际",
              "threshold": [
                null,
                0.0265
              ],
              "threshold_type": "max",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "母线电压纹波标幺值",
              "base_check": "EC040101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040106",
              "name": "母线电压纹波·代价",
              "threshold": [
                null,
                0.03
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "母线电压纹波标幺值",
              "base_check": "EC040101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040201",
              "name": "器件结温裕度·达标性",
              "threshold": [
                null,
                0.8
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "Tj / Tjmax，≤0.8 留足热循环余量",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040202",
              "name": "器件结温裕度·裕度",
              "threshold": [
                null,
                0.712
              ],
              "threshold_type": "max",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "Tj / Tjmax，≤0.8 留足热循环余量",
              "base_check": "EC040201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040203",
              "name": "器件结温裕度·趋势",
              "threshold": [
                null,
                0.624
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "Tj / Tjmax，≤0.8 留足热循环余量",
              "base_check": "EC040201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040204",
              "name": "器件结温裕度·确定性",
              "threshold": [
                null,
                0.56
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "Tj / Tjmax，≤0.8 留足热循环余量",
              "base_check": "EC040201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040205",
              "name": "器件结温裕度·安全边际",
              "threshold": [
                null,
                0.424
              ],
              "threshold_type": "max",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "Tj / Tjmax，≤0.8 留足热循环余量",
              "base_check": "EC040201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040206",
              "name": "器件结温裕度·代价",
              "threshold": [
                null,
                0.48
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "Tj / Tjmax，≤0.8 留足热循环余量",
              "base_check": "EC040201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040301",
              "name": "绝缘配合裕度·达标性",
              "threshold": [
                1.5,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "绝缘系统耐受电压 / 实际峰值电压",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040302",
              "name": "绝缘配合裕度·裕度",
              "threshold": [
                1.665,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘系统耐受电压 / 实际峰值电压",
              "base_check": "EC040301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040303",
              "name": "绝缘配合裕度·趋势",
              "threshold": [
                1.83,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘系统耐受电压 / 实际峰值电压",
              "base_check": "EC040301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040304",
              "name": "绝缘配合裕度·确定性",
              "threshold": [
                1.95,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘系统耐受电压 / 实际峰值电压",
              "base_check": "EC040301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040305",
              "name": "绝缘配合裕度·安全边际",
              "threshold": [
                2.205,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘系统耐受电压 / 实际峰值电压",
              "base_check": "EC040301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040306",
              "name": "绝缘配合裕度·代价",
              "threshold": [
                2.1,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘系统耐受电压 / 实际峰值电压",
              "base_check": "EC040301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040401",
              "name": "爬电距离裕度·达标性",
              "threshold": [
                1.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "实际爬电距离 / 标准要求最小值",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040402",
              "name": "爬电距离裕度·裕度",
              "threshold": [
                1.332,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "实际爬电距离 / 标准要求最小值",
              "base_check": "EC040401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040403",
              "name": "爬电距离裕度·趋势",
              "threshold": [
                1.464,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "实际爬电距离 / 标准要求最小值",
              "base_check": "EC040401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040404",
              "name": "爬电距离裕度·确定性",
              "threshold": [
                1.56,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "实际爬电距离 / 标准要求最小值",
              "base_check": "EC040401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040405",
              "name": "爬电距离裕度·安全边际",
              "threshold": [
                1.764,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "实际爬电距离 / 标准要求最小值",
              "base_check": "EC040401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040406",
              "name": "爬电距离裕度·代价",
              "threshold": [
                1.68,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "实际爬电距离 / 标准要求最小值",
              "base_check": "EC040401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040501",
              "name": "浪涌耐受裕度·达标性",
              "threshold": [
                1.3,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "浪涌耐受电压 / 额定工作电压",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040502",
              "name": "浪涌耐受裕度·裕度",
              "threshold": [
                1.443,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "浪涌耐受电压 / 额定工作电压",
              "base_check": "EC040501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040503",
              "name": "浪涌耐受裕度·趋势",
              "threshold": [
                1.586,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "浪涌耐受电压 / 额定工作电压",
              "base_check": "EC040501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040504",
              "name": "浪涌耐受裕度·确定性",
              "threshold": [
                1.69,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "浪涌耐受电压 / 额定工作电压",
              "base_check": "EC040501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040505",
              "name": "浪涌耐受裕度·安全边际",
              "threshold": [
                1.911,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "浪涌耐受电压 / 额定工作电压",
              "base_check": "EC040501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040506",
              "name": "浪涌耐受裕度·代价",
              "threshold": [
                1.82,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "浪涌耐受电压 / 额定工作电压",
              "base_check": "EC040501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040601",
              "name": "接地阻抗·达标性",
              "threshold": [
                null,
                0.1
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "保护接地阻抗 Ω",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040602",
              "name": "接地阻抗·裕度",
              "threshold": [
                null,
                0.089
              ],
              "threshold_type": "max",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "保护接地阻抗 Ω",
              "base_check": "EC040601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040603",
              "name": "接地阻抗·趋势",
              "threshold": [
                null,
                0.078
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "保护接地阻抗 Ω",
              "base_check": "EC040601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040604",
              "name": "接地阻抗·确定性",
              "threshold": [
                null,
                0.07
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "保护接地阻抗 Ω",
              "base_check": "EC040601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040605",
              "name": "接地阻抗·安全边际",
              "threshold": [
                null,
                0.053
              ],
              "threshold_type": "max",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "保护接地阻抗 Ω",
              "base_check": "EC040601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC040606",
              "name": "接地阻抗·代价",
              "threshold": [
                null,
                0.06
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "保护接地阻抗 Ω",
              "base_check": "EC040601",
              "authored": "v0.9.8",
              "na": false
            }
          ]
        },
        {
          "name": "电磁兼容与接地",
          "checks": [
            {
              "id": "EC050101",
              "name": "传导发射余量·达标性",
              "threshold": [
                6,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": false,
              "desc": "传导发射相对标准限值的余量 dB",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050102",
              "name": "传导发射余量·裕度",
              "threshold": [
                6.66,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "传导发射相对标准限值的余量 dB",
              "base_check": "EC050101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050103",
              "name": "传导发射余量·趋势",
              "threshold": [
                7.32,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "传导发射相对标准限值的余量 dB",
              "base_check": "EC050101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050104",
              "name": "传导发射余量·确定性",
              "threshold": [
                7.8,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "传导发射相对标准限值的余量 dB",
              "base_check": "EC050101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050105",
              "name": "传导发射余量·安全边际",
              "threshold": [
                8.82,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "传导发射相对标准限值的余量 dB",
              "base_check": "EC050101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050106",
              "name": "传导发射余量·代价",
              "threshold": [
                8.4,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "传导发射相对标准限值的余量 dB",
              "base_check": "EC050101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050201",
              "name": "辐射发射余量·达标性",
              "threshold": [
                6,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "辐射发射相对标准限值的余量 dB",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050202",
              "name": "辐射发射余量·裕度",
              "threshold": [
                6.66,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "辐射发射相对标准限值的余量 dB",
              "base_check": "EC050201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050203",
              "name": "辐射发射余量·趋势",
              "threshold": [
                7.32,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "辐射发射相对标准限值的余量 dB",
              "base_check": "EC050201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050204",
              "name": "辐射发射余量·确定性",
              "threshold": [
                7.8,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "辐射发射相对标准限值的余量 dB",
              "base_check": "EC050201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050205",
              "name": "辐射发射余量·安全边际",
              "threshold": [
                8.82,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "辐射发射相对标准限值的余量 dB",
              "base_check": "EC050201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050206",
              "name": "辐射发射余量·代价",
              "threshold": [
                8.4,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "辐射发射相对标准限值的余量 dB",
              "base_check": "EC050201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050301",
              "name": "抗扰度等级·达标性",
              "threshold": [
                3,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": false,
              "desc": "IEC 抗扰度测试通过等级",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050302",
              "name": "抗扰度等级·裕度",
              "threshold": [
                3.33,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "IEC 抗扰度测试通过等级",
              "base_check": "EC050301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050303",
              "name": "抗扰度等级·趋势",
              "threshold": [
                3.66,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "IEC 抗扰度测试通过等级",
              "base_check": "EC050301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050304",
              "name": "抗扰度等级·确定性",
              "threshold": [
                3.9,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "IEC 抗扰度测试通过等级",
              "base_check": "EC050301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050305",
              "name": "抗扰度等级·安全边际",
              "threshold": [
                4.41,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "IEC 抗扰度测试通过等级",
              "base_check": "EC050301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050306",
              "name": "抗扰度等级·代价",
              "threshold": [
                4.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "IEC 抗扰度测试通过等级",
              "base_check": "EC050301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050401",
              "name": "接地方案合理性·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "单点/多点接地与屏蔽层处理正确",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050402",
              "name": "接地方案合理性·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "单点/多点接地与屏蔽层处理正确",
              "base_check": "EC050401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050403",
              "name": "接地方案合理性·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "单点/多点接地与屏蔽层处理正确",
              "base_check": "EC050401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050404",
              "name": "接地方案合理性·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "单点/多点接地与屏蔽层处理正确",
              "base_check": "EC050401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050405",
              "name": "接地方案合理性·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "单点/多点接地与屏蔽层处理正确",
              "base_check": "EC050401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050406",
              "name": "接地方案合理性·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "单点/多点接地与屏蔽层处理正确",
              "base_check": "EC050401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050501",
              "name": "屏蔽措施完备·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "电缆屏蔽、机壳屏蔽措施到位",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050502",
              "name": "屏蔽措施完备·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "电缆屏蔽、机壳屏蔽措施到位",
              "base_check": "EC050501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050503",
              "name": "屏蔽措施完备·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "电缆屏蔽、机壳屏蔽措施到位",
              "base_check": "EC050501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050504",
              "name": "屏蔽措施完备·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "电缆屏蔽、机壳屏蔽措施到位",
              "base_check": "EC050501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050505",
              "name": "屏蔽措施完备·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "电缆屏蔽、机壳屏蔽措施到位",
              "base_check": "EC050501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050506",
              "name": "屏蔽措施完备·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "电缆屏蔽、机壳屏蔽措施到位",
              "base_check": "EC050501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050601",
              "name": "轴电流抑制·达标性",
              "threshold": [
                null,
                0.3
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "轴电流 A，过大导致轴承电蚀",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050602",
              "name": "轴电流抑制·裕度",
              "threshold": [
                null,
                0.267
              ],
              "threshold_type": "max",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "轴电流 A，过大导致轴承电蚀",
              "base_check": "EC050601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050603",
              "name": "轴电流抑制·趋势",
              "threshold": [
                null,
                0.234
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "轴电流 A，过大导致轴承电蚀",
              "base_check": "EC050601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050604",
              "name": "轴电流抑制·确定性",
              "threshold": [
                null,
                0.21
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "轴电流 A，过大导致轴承电蚀",
              "base_check": "EC050601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050605",
              "name": "轴电流抑制·安全边际",
              "threshold": [
                null,
                0.159
              ],
              "threshold_type": "max",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "轴电流 A，过大导致轴承电蚀",
              "base_check": "EC050601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC050606",
              "name": "轴电流抑制·代价",
              "threshold": [
                null,
                0.18
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "轴电流 A，过大导致轴承电蚀",
              "base_check": "EC050601",
              "authored": "v0.9.8",
              "na": false
            }
          ]
        },
        {
          "name": "传感与诊断",
          "checks": [
            {
              "id": "EC060101",
              "name": "电流采样精度·达标性",
              "threshold": [
                null,
                0.02
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "电流采样相对误差标幺",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060102",
              "name": "电流采样精度·裕度",
              "threshold": [
                null,
                0.0178
              ],
              "threshold_type": "max",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "电流采样相对误差标幺",
              "base_check": "EC060101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060103",
              "name": "电流采样精度·趋势",
              "threshold": [
                null,
                0.0156
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "电流采样相对误差标幺",
              "base_check": "EC060101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060104",
              "name": "电流采样精度·确定性",
              "threshold": [
                null,
                0.014
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "电流采样相对误差标幺",
              "base_check": "EC060101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060105",
              "name": "电流采样精度·安全边际",
              "threshold": [
                null,
                0.0106
              ],
              "threshold_type": "max",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "电流采样相对误差标幺",
              "base_check": "EC060101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060106",
              "name": "电流采样精度·代价",
              "threshold": [
                null,
                0.012
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "电流采样相对误差标幺",
              "base_check": "EC060101",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060201",
              "name": "位置传感精度·达标性",
              "threshold": [
                null,
                0.5
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": false,
              "desc": "位置/角度检测误差 电角度 °",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060202",
              "name": "位置传感精度·裕度",
              "threshold": [
                null,
                0.445
              ],
              "threshold_type": "max",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "位置/角度检测误差 电角度 °",
              "base_check": "EC060201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060203",
              "name": "位置传感精度·趋势",
              "threshold": [
                null,
                0.39
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "位置/角度检测误差 电角度 °",
              "base_check": "EC060201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060204",
              "name": "位置传感精度·确定性",
              "threshold": [
                null,
                0.35
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "位置/角度检测误差 电角度 °",
              "base_check": "EC060201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060205",
              "name": "位置传感精度·安全边际",
              "threshold": [
                null,
                0.265
              ],
              "threshold_type": "max",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "位置/角度检测误差 电角度 °",
              "base_check": "EC060201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060206",
              "name": "位置传感精度·代价",
              "threshold": [
                null,
                0.3
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "位置/角度检测误差 电角度 °",
              "base_check": "EC060201",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060301",
              "name": "温度监测点数·达标性",
              "threshold": [
                3,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "关键部位温度监测点数量",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060302",
              "name": "温度监测点数·裕度",
              "threshold": [
                3.33,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "关键部位温度监测点数量",
              "base_check": "EC060301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060303",
              "name": "温度监测点数·趋势",
              "threshold": [
                3.66,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "关键部位温度监测点数量",
              "base_check": "EC060301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060304",
              "name": "温度监测点数·确定性",
              "threshold": [
                3.9,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "关键部位温度监测点数量",
              "base_check": "EC060301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060305",
              "name": "温度监测点数·安全边际",
              "threshold": [
                4.41,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "关键部位温度监测点数量",
              "base_check": "EC060301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060306",
              "name": "温度监测点数·代价",
              "threshold": [
                4.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "关键部位温度监测点数量",
              "base_check": "EC060301",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060401",
              "name": "故障诊断覆盖率·达标性",
              "threshold": [
                0.9,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": false,
              "desc": "可诊断故障模式 / 已识别故障模式",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060402",
              "name": "故障诊断覆盖率·裕度",
              "threshold": [
                0.999,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "可诊断故障模式 / 已识别故障模式",
              "base_check": "EC060401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060403",
              "name": "故障诊断覆盖率·趋势",
              "threshold": [
                1.098,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "可诊断故障模式 / 已识别故障模式",
              "base_check": "EC060401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060404",
              "name": "故障诊断覆盖率·确定性",
              "threshold": [
                1.17,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "可诊断故障模式 / 已识别故障模式",
              "base_check": "EC060401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060405",
              "name": "故障诊断覆盖率·安全边际",
              "threshold": [
                1.323,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "可诊断故障模式 / 已识别故障模式",
              "base_check": "EC060401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060406",
              "name": "故障诊断覆盖率·代价",
              "threshold": [
                1.26,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "可诊断故障模式 / 已识别故障模式",
              "base_check": "EC060401",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060501",
              "name": "通信接口适配·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.1,
              "is_strong": false,
              "desc": "CAN/RS485/以太网等接口与上位机匹配",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060502",
              "name": "通信接口适配·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.1,
              "is_strong": false,
              "desc": "CAN/RS485/以太网等接口与上位机匹配",
              "base_check": "EC060501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060503",
              "name": "通信接口适配·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.1,
              "is_strong": false,
              "desc": "CAN/RS485/以太网等接口与上位机匹配",
              "base_check": "EC060501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060504",
              "name": "通信接口适配·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.1,
              "is_strong": false,
              "desc": "CAN/RS485/以太网等接口与上位机匹配",
              "base_check": "EC060501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060505",
              "name": "通信接口适配·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.1,
              "is_strong": false,
              "desc": "CAN/RS485/以太网等接口与上位机匹配",
              "base_check": "EC060501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060506",
              "name": "通信接口适配·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.1,
              "is_strong": false,
              "desc": "CAN/RS485/以太网等接口与上位机匹配",
              "base_check": "EC060501",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060601",
              "name": "状态上报时延·达标性",
              "threshold": [
                null,
                100
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "EC",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "关键状态上报时延 ms",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060602",
              "name": "状态上报时延·裕度",
              "threshold": [
                null,
                89
              ],
              "threshold_type": "max",
              "norm_threshold": 0.555,
              "domain": "EC",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "关键状态上报时延 ms",
              "base_check": "EC060601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060603",
              "name": "状态上报时延·趋势",
              "threshold": [
                null,
                78
              ],
              "threshold_type": "max",
              "norm_threshold": 0.61,
              "domain": "EC",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "关键状态上报时延 ms",
              "base_check": "EC060601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060604",
              "name": "状态上报时延·确定性",
              "threshold": [
                null,
                70
              ],
              "threshold_type": "max",
              "norm_threshold": 0.65,
              "domain": "EC",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "关键状态上报时延 ms",
              "base_check": "EC060601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060605",
              "name": "状态上报时延·安全边际",
              "threshold": [
                null,
                53
              ],
              "threshold_type": "max",
              "norm_threshold": 0.735,
              "domain": "EC",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "关键状态上报时延 ms",
              "base_check": "EC060601",
              "authored": "v0.9.8",
              "na": false
            },
            {
              "id": "EC060606",
              "name": "状态上报时延·代价",
              "threshold": [
                null,
                60
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "EC",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "关键状态上报时延 ms",
              "base_check": "EC060601",
              "authored": "v0.9.8",
              "na": false
            }
          ]
        }
      ]
    },
    {
      "code": "CM",
      "name": "成本·制造·可靠",
      "bagua": "离",
      "subdomains": [
        {
          "name": "成本结构",
          "checks": [
            {
              "id": "CM010101",
              "name": "铜材成本·达标性",
              "threshold": [
                null,
                3000
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "导体材料费用",
              "derived_from": "COST01C01",
              "na": true
            },
            {
              "id": "CM010102",
              "name": "铜材成本·裕度",
              "threshold": [
                null,
                2520
              ],
              "threshold_type": "max",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导体材料费用",
              "base_check": "CM010101",
              "derived_from": "COST01C01",
              "na": true
            },
            {
              "id": "CM010103",
              "name": "铜材成本·趋势",
              "threshold": [
                null,
                2580
              ],
              "threshold_type": "max",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导体材料费用",
              "base_check": "CM010101",
              "derived_from": "COST01C01",
              "na": true
            },
            {
              "id": "CM010104",
              "name": "铜材成本·确定性",
              "threshold": [
                null,
                1980
              ],
              "threshold_type": "max",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导体材料费用",
              "base_check": "CM010101",
              "derived_from": "COST01C01",
              "na": true
            },
            {
              "id": "CM010105",
              "name": "铜材成本·安全边际",
              "threshold": [
                null,
                1800
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导体材料费用",
              "base_check": "CM010101",
              "derived_from": "COST01C01",
              "na": true
            },
            {
              "id": "CM010106",
              "name": "铜材成本·代价",
              "threshold": [
                null,
                2040
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "导体材料费用",
              "base_check": "CM010101",
              "derived_from": "COST01C01",
              "na": true
            },
            {
              "id": "CM010201",
              "name": "加工工时·达标性",
              "threshold": [
                null,
                40
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "机加工时间",
              "derived_from": "COST02C01",
              "na": true
            },
            {
              "id": "CM010202",
              "name": "加工工时·裕度",
              "threshold": [
                null,
                33.6
              ],
              "threshold_type": "max",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "机加工时间",
              "base_check": "CM010201",
              "derived_from": "COST02C01",
              "na": true
            },
            {
              "id": "CM010203",
              "name": "加工工时·趋势",
              "threshold": [
                null,
                34.4
              ],
              "threshold_type": "max",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "机加工时间",
              "base_check": "CM010201",
              "derived_from": "COST02C01",
              "na": true
            },
            {
              "id": "CM010204",
              "name": "加工工时·确定性",
              "threshold": [
                null,
                26.4
              ],
              "threshold_type": "max",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "机加工时间",
              "base_check": "CM010201",
              "derived_from": "COST02C01",
              "na": true
            },
            {
              "id": "CM010205",
              "name": "加工工时·安全边际",
              "threshold": [
                null,
                24
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "机加工时间",
              "base_check": "CM010201",
              "derived_from": "COST02C01",
              "na": true
            },
            {
              "id": "CM010206",
              "name": "加工工时·代价",
              "threshold": [
                null,
                27.2
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "机加工时间",
              "base_check": "CM010201",
              "derived_from": "COST02C01",
              "na": true
            },
            {
              "id": "CM010301",
              "name": "保养周期·达标性",
              "threshold": [
                2000,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "例行维护间隔",
              "derived_from": "COST03C01",
              "na": true
            },
            {
              "id": "CM010302",
              "name": "保养周期·裕度",
              "threshold": [
                2320,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "例行维护间隔",
              "base_check": "CM010301",
              "derived_from": "COST03C01",
              "na": true
            },
            {
              "id": "CM010303",
              "name": "保养周期·趋势",
              "threshold": [
                2280,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "例行维护间隔",
              "base_check": "CM010301",
              "derived_from": "COST03C01",
              "na": true
            },
            {
              "id": "CM010304",
              "name": "保养周期·确定性",
              "threshold": [
                2680,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "例行维护间隔",
              "base_check": "CM010301",
              "derived_from": "COST03C01",
              "na": true
            },
            {
              "id": "CM010305",
              "name": "保养周期·安全边际",
              "threshold": [
                2800,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "例行维护间隔",
              "base_check": "CM010301",
              "derived_from": "COST03C01",
              "na": true
            },
            {
              "id": "CM010306",
              "name": "保养周期·代价",
              "threshold": [
                2640,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "例行维护间隔",
              "base_check": "CM010301",
              "derived_from": "COST03C01",
              "na": true
            },
            {
              "id": "CM010401",
              "name": "磁材成本·达标性",
              "threshold": [
                null,
                2000
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "永磁体费用",
              "derived_from": "COST01C02",
              "na": true
            },
            {
              "id": "CM010402",
              "name": "磁材成本·裕度",
              "threshold": [
                null,
                1680
              ],
              "threshold_type": "max",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "永磁体费用",
              "base_check": "CM010401",
              "derived_from": "COST01C02",
              "na": true
            },
            {
              "id": "CM010403",
              "name": "磁材成本·趋势",
              "threshold": [
                null,
                1720
              ],
              "threshold_type": "max",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "永磁体费用",
              "base_check": "CM010401",
              "derived_from": "COST01C02",
              "na": true
            },
            {
              "id": "CM010404",
              "name": "磁材成本·确定性",
              "threshold": [
                null,
                1320
              ],
              "threshold_type": "max",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "永磁体费用",
              "base_check": "CM010401",
              "derived_from": "COST01C02",
              "na": true
            },
            {
              "id": "CM010405",
              "name": "磁材成本·安全边际",
              "threshold": [
                null,
                1200
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "永磁体费用",
              "base_check": "CM010401",
              "derived_from": "COST01C02",
              "na": true
            },
            {
              "id": "CM010406",
              "name": "磁材成本·代价",
              "threshold": [
                null,
                1360
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "永磁体费用",
              "base_check": "CM010401",
              "derived_from": "COST01C02",
              "na": true
            },
            {
              "id": "CM010501",
              "name": "绕线工时·达标性",
              "threshold": [
                null,
                20
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "绕组装配时间",
              "derived_from": "COST02C02",
              "na": true
            },
            {
              "id": "CM010502",
              "name": "绕线工时·裕度",
              "threshold": [
                null,
                16.8
              ],
              "threshold_type": "max",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绕组装配时间",
              "base_check": "CM010501",
              "derived_from": "COST02C02",
              "na": true
            },
            {
              "id": "CM010503",
              "name": "绕线工时·趋势",
              "threshold": [
                null,
                17.2
              ],
              "threshold_type": "max",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绕组装配时间",
              "base_check": "CM010501",
              "derived_from": "COST02C02",
              "na": true
            },
            {
              "id": "CM010504",
              "name": "绕线工时·确定性",
              "threshold": [
                null,
                13.2
              ],
              "threshold_type": "max",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绕组装配时间",
              "base_check": "CM010501",
              "derived_from": "COST02C02",
              "na": true
            },
            {
              "id": "CM010505",
              "name": "绕线工时·安全边际",
              "threshold": [
                null,
                12
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绕组装配时间",
              "base_check": "CM010501",
              "derived_from": "COST02C02",
              "na": true
            },
            {
              "id": "CM010506",
              "name": "绕线工时·代价",
              "threshold": [
                null,
                13.6
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绕组装配时间",
              "base_check": "CM010501",
              "derived_from": "COST02C02",
              "na": true
            },
            {
              "id": "CM010601",
              "name": "硅钢成本·达标性",
              "threshold": [
                null,
                1500
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "铁芯材料费用",
              "derived_from": "COST01C03",
              "na": true
            },
            {
              "id": "CM010602",
              "name": "硅钢成本·裕度",
              "threshold": [
                null,
                1260
              ],
              "threshold_type": "max",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "铁芯材料费用",
              "base_check": "CM010601",
              "derived_from": "COST01C03",
              "na": true
            },
            {
              "id": "CM010603",
              "name": "硅钢成本·趋势",
              "threshold": [
                null,
                1290
              ],
              "threshold_type": "max",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "铁芯材料费用",
              "base_check": "CM010601",
              "derived_from": "COST01C03",
              "na": true
            },
            {
              "id": "CM010604",
              "name": "硅钢成本·确定性",
              "threshold": [
                null,
                990
              ],
              "threshold_type": "max",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "铁芯材料费用",
              "base_check": "CM010601",
              "derived_from": "COST01C03",
              "na": true
            },
            {
              "id": "CM010605",
              "name": "硅钢成本·安全边际",
              "threshold": [
                null,
                900
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "铁芯材料费用",
              "base_check": "CM010601",
              "derived_from": "COST01C03",
              "na": true
            },
            {
              "id": "CM010606",
              "name": "硅钢成本·代价",
              "threshold": [
                null,
                1020
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "铁芯材料费用",
              "base_check": "CM010601",
              "derived_from": "COST01C03",
              "na": true
            }
          ]
        },
        {
          "name": "价值与供应链",
          "checks": [
            {
              "id": "CM020101",
              "name": "性能/成本比·达标性",
              "threshold": [
                0.05,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "单位成本性能",
              "derived_from": "COST05C01",
              "na": true
            },
            {
              "id": "CM020102",
              "name": "性能/成本比·裕度",
              "threshold": [
                0.058,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "单位成本性能",
              "base_check": "CM020101",
              "derived_from": "COST05C01",
              "na": true
            },
            {
              "id": "CM020103",
              "name": "性能/成本比·趋势",
              "threshold": [
                0.057,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "单位成本性能",
              "base_check": "CM020101",
              "derived_from": "COST05C01",
              "na": true
            },
            {
              "id": "CM020104",
              "name": "性能/成本比·确定性",
              "threshold": [
                0.067,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "单位成本性能",
              "base_check": "CM020101",
              "derived_from": "COST05C01",
              "na": true
            },
            {
              "id": "CM020105",
              "name": "性能/成本比·安全边际",
              "threshold": [
                0.07,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "单位成本性能",
              "base_check": "CM020101",
              "derived_from": "COST05C01",
              "na": true
            },
            {
              "id": "CM020106",
              "name": "性能/成本比·代价",
              "threshold": [
                0.066,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "单位成本性能",
              "base_check": "CM020101",
              "derived_from": "COST05C01",
              "na": true
            },
            {
              "id": "CM020201",
              "name": "批量生产能力·达标性",
              "threshold": [
                10,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "日产能力评估",
              "derived_from": "COST06C01",
              "na": true
            },
            {
              "id": "CM020202",
              "name": "批量生产能力·裕度",
              "threshold": [
                11.6,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "日产能力评估",
              "base_check": "CM020201",
              "derived_from": "COST06C01",
              "na": true
            },
            {
              "id": "CM020203",
              "name": "批量生产能力·趋势",
              "threshold": [
                11.4,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "日产能力评估",
              "base_check": "CM020201",
              "derived_from": "COST06C01",
              "na": true
            },
            {
              "id": "CM020204",
              "name": "批量生产能力·确定性",
              "threshold": [
                13.4,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "日产能力评估",
              "base_check": "CM020201",
              "derived_from": "COST06C01",
              "na": true
            },
            {
              "id": "CM020205",
              "name": "批量生产能力·安全边际",
              "threshold": [
                14,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "日产能力评估",
              "base_check": "CM020201",
              "derived_from": "COST06C01",
              "na": true
            },
            {
              "id": "CM020206",
              "name": "批量生产能力·代价",
              "threshold": [
                13.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "日产能力评估",
              "base_check": "CM020201",
              "derived_from": "COST06C01",
              "na": true
            },
            {
              "id": "CM020301",
              "name": "关键材料依赖·达标性",
              "threshold": [
                null,
                0.6
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "稀土/铜依赖度",
              "derived_from": "COST07C01",
              "na": true
            },
            {
              "id": "CM020302",
              "name": "关键材料依赖·裕度",
              "threshold": [
                null,
                0.504
              ],
              "threshold_type": "max",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "稀土/铜依赖度",
              "base_check": "CM020301",
              "derived_from": "COST07C01",
              "na": true
            },
            {
              "id": "CM020303",
              "name": "关键材料依赖·趋势",
              "threshold": [
                null,
                0.516
              ],
              "threshold_type": "max",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "稀土/铜依赖度",
              "base_check": "CM020301",
              "derived_from": "COST07C01",
              "na": true
            },
            {
              "id": "CM020304",
              "name": "关键材料依赖·确定性",
              "threshold": [
                null,
                0.396
              ],
              "threshold_type": "max",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "稀土/铜依赖度",
              "base_check": "CM020301",
              "derived_from": "COST07C01",
              "na": true
            },
            {
              "id": "CM020305",
              "name": "关键材料依赖·安全边际",
              "threshold": [
                null,
                0.36
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "稀土/铜依赖度",
              "base_check": "CM020301",
              "derived_from": "COST07C01",
              "na": true
            },
            {
              "id": "CM020306",
              "name": "关键材料依赖·代价",
              "threshold": [
                null,
                0.408
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "稀土/铜依赖度",
              "base_check": "CM020301",
              "derived_from": "COST07C01",
              "na": true
            },
            {
              "id": "CM020401",
              "name": "技术替代·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "替代技术可行性",
              "derived_from": "COST08C01",
              "na": true
            },
            {
              "id": "CM020402",
              "name": "技术替代·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "替代技术可行性",
              "base_check": "CM020401",
              "derived_from": "COST08C01",
              "na": true
            },
            {
              "id": "CM020403",
              "name": "技术替代·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "替代技术可行性",
              "base_check": "CM020401",
              "derived_from": "COST08C01",
              "na": true
            },
            {
              "id": "CM020404",
              "name": "技术替代·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "替代技术可行性",
              "base_check": "CM020401",
              "derived_from": "COST08C01",
              "na": true
            },
            {
              "id": "CM020405",
              "name": "技术替代·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "替代技术可行性",
              "base_check": "CM020401",
              "derived_from": "COST08C01",
              "na": true
            },
            {
              "id": "CM020406",
              "name": "技术替代·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "替代技术可行性",
              "base_check": "CM020401",
              "derived_from": "COST08C01",
              "na": true
            },
            {
              "id": "CM020501",
              "name": "效率/成本比·达标性",
              "threshold": [
                0.00002,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "单位成本效率",
              "derived_from": "COST05C02",
              "na": true
            },
            {
              "id": "CM020502",
              "name": "效率/成本比·裕度",
              "threshold": [
                0.000023,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "单位成本效率",
              "base_check": "CM020501",
              "derived_from": "COST05C02",
              "na": true
            },
            {
              "id": "CM020503",
              "name": "效率/成本比·趋势",
              "threshold": [
                0.000023,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "单位成本效率",
              "base_check": "CM020501",
              "derived_from": "COST05C02",
              "na": true
            },
            {
              "id": "CM020504",
              "name": "效率/成本比·确定性",
              "threshold": [
                0.000027,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "单位成本效率",
              "base_check": "CM020501",
              "derived_from": "COST05C02",
              "na": true
            },
            {
              "id": "CM020505",
              "name": "效率/成本比·安全边际",
              "threshold": [
                0.000028,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "单位成本效率",
              "base_check": "CM020501",
              "derived_from": "COST05C02",
              "na": true
            },
            {
              "id": "CM020506",
              "name": "效率/成本比·代价",
              "threshold": [
                0.000026,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "单位成本效率",
              "base_check": "CM020501",
              "derived_from": "COST05C02",
              "na": true
            },
            {
              "id": "CM020601",
              "name": "工艺成熟度·达标性",
              "threshold": [
                0.7,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "制造工艺成熟度",
              "derived_from": "COST06C02",
              "na": true
            },
            {
              "id": "CM020602",
              "name": "工艺成熟度·裕度",
              "threshold": [
                0.812,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "制造工艺成熟度",
              "base_check": "CM020601",
              "derived_from": "COST06C02",
              "na": true
            },
            {
              "id": "CM020603",
              "name": "工艺成熟度·趋势",
              "threshold": [
                0.798,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "制造工艺成熟度",
              "base_check": "CM020601",
              "derived_from": "COST06C02",
              "na": true
            },
            {
              "id": "CM020604",
              "name": "工艺成熟度·确定性",
              "threshold": [
                0.938,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "制造工艺成熟度",
              "base_check": "CM020601",
              "derived_from": "COST06C02",
              "na": true
            },
            {
              "id": "CM020605",
              "name": "工艺成熟度·安全边际",
              "threshold": [
                0.98,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "制造工艺成熟度",
              "base_check": "CM020601",
              "derived_from": "COST06C02",
              "na": true
            },
            {
              "id": "CM020606",
              "name": "工艺成熟度·代价",
              "threshold": [
                0.924,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "制造工艺成熟度",
              "base_check": "CM020601",
              "derived_from": "COST06C02",
              "na": true
            }
          ]
        },
        {
          "name": "制造工艺",
          "checks": [
            {
              "id": "CM030101",
              "name": "冲裁精度·达标性",
              "threshold": [
                null,
                0.05
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "冲片尺寸公差",
              "derived_from": "MANU01C01",
              "na": true
            },
            {
              "id": "CM030102",
              "name": "冲裁精度·裕度",
              "threshold": [
                null,
                0.042
              ],
              "threshold_type": "max",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冲片尺寸公差",
              "base_check": "CM030101",
              "derived_from": "MANU01C01",
              "na": true
            },
            {
              "id": "CM030103",
              "name": "冲裁精度·趋势",
              "threshold": [
                null,
                0.043
              ],
              "threshold_type": "max",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冲片尺寸公差",
              "base_check": "CM030101",
              "derived_from": "MANU01C01",
              "na": true
            },
            {
              "id": "CM030104",
              "name": "冲裁精度·确定性",
              "threshold": [
                null,
                0.033
              ],
              "threshold_type": "max",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冲片尺寸公差",
              "base_check": "CM030101",
              "derived_from": "MANU01C01",
              "na": true
            },
            {
              "id": "CM030105",
              "name": "冲裁精度·安全边际",
              "threshold": [
                null,
                0.03
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冲片尺寸公差",
              "base_check": "CM030101",
              "derived_from": "MANU01C01",
              "na": true
            },
            {
              "id": "CM030106",
              "name": "冲裁精度·代价",
              "threshold": [
                null,
                0.034
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冲片尺寸公差",
              "base_check": "CM030101",
              "derived_from": "MANU01C01",
              "na": true
            },
            {
              "id": "CM030201",
              "name": "绕线精度·达标性",
              "threshold": [
                null,
                1
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "匝数误差控制",
              "derived_from": "MANU02C01",
              "na": true
            },
            {
              "id": "CM030202",
              "name": "绕线精度·裕度",
              "threshold": [
                null,
                0.84
              ],
              "threshold_type": "max",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "匝数误差控制",
              "base_check": "CM030201",
              "derived_from": "MANU02C01",
              "na": true
            },
            {
              "id": "CM030203",
              "name": "绕线精度·趋势",
              "threshold": [
                null,
                0.86
              ],
              "threshold_type": "max",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "匝数误差控制",
              "base_check": "CM030201",
              "derived_from": "MANU02C01",
              "na": true
            },
            {
              "id": "CM030204",
              "name": "绕线精度·确定性",
              "threshold": [
                null,
                0.66
              ],
              "threshold_type": "max",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "匝数误差控制",
              "base_check": "CM030201",
              "derived_from": "MANU02C01",
              "na": true
            },
            {
              "id": "CM030205",
              "name": "绕线精度·安全边际",
              "threshold": [
                null,
                0.6
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "匝数误差控制",
              "base_check": "CM030201",
              "derived_from": "MANU02C01",
              "na": true
            },
            {
              "id": "CM030206",
              "name": "绕线精度·代价",
              "threshold": [
                null,
                0.68
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "匝数误差控制",
              "base_check": "CM030201",
              "derived_from": "MANU02C01",
              "na": true
            },
            {
              "id": "CM030301",
              "name": "定子转子间隙·达标性",
              "threshold": [
                null,
                0.05
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "气隙控制精度",
              "derived_from": "MANU03C01",
              "na": true
            },
            {
              "id": "CM030302",
              "name": "定子转子间隙·裕度",
              "threshold": [
                null,
                0.042
              ],
              "threshold_type": "max",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "气隙控制精度",
              "base_check": "CM030301",
              "derived_from": "MANU03C01",
              "na": true
            },
            {
              "id": "CM030303",
              "name": "定子转子间隙·趋势",
              "threshold": [
                null,
                0.043
              ],
              "threshold_type": "max",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "气隙控制精度",
              "base_check": "CM030301",
              "derived_from": "MANU03C01",
              "na": true
            },
            {
              "id": "CM030304",
              "name": "定子转子间隙·确定性",
              "threshold": [
                null,
                0.033
              ],
              "threshold_type": "max",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "气隙控制精度",
              "base_check": "CM030301",
              "derived_from": "MANU03C01",
              "na": true
            },
            {
              "id": "CM030305",
              "name": "定子转子间隙·安全边际",
              "threshold": [
                null,
                0.03
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "气隙控制精度",
              "base_check": "CM030301",
              "derived_from": "MANU03C01",
              "na": true
            },
            {
              "id": "CM030306",
              "name": "定子转子间隙·代价",
              "threshold": [
                null,
                0.034
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "气隙控制精度",
              "base_check": "CM030301",
              "derived_from": "MANU03C01",
              "na": true
            },
            {
              "id": "CM030401",
              "name": "焊接方法·达标性",
              "threshold": [
                1,
                4
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "连接工艺选择",
              "derived_from": "MANU04C01",
              "na": true
            },
            {
              "id": "CM030402",
              "name": "焊接方法·裕度",
              "threshold": [
                1.24,
                3.76
              ],
              "threshold_type": "range",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "连接工艺选择",
              "base_check": "CM030401",
              "derived_from": "MANU04C01",
              "na": true
            },
            {
              "id": "CM030403",
              "name": "焊接方法·趋势",
              "threshold": [
                1.21,
                3.79
              ],
              "threshold_type": "range",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "连接工艺选择",
              "base_check": "CM030401",
              "derived_from": "MANU04C01",
              "na": true
            },
            {
              "id": "CM030404",
              "name": "焊接方法·确定性",
              "threshold": [
                1.51,
                3.49
              ],
              "threshold_type": "range",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "连接工艺选择",
              "base_check": "CM030401",
              "derived_from": "MANU04C01",
              "na": true
            },
            {
              "id": "CM030405",
              "name": "焊接方法·安全边际",
              "threshold": [
                1.6,
                3.4
              ],
              "threshold_type": "range",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "连接工艺选择",
              "base_check": "CM030401",
              "derived_from": "MANU04C01",
              "na": true
            },
            {
              "id": "CM030406",
              "name": "焊接方法·代价",
              "threshold": [
                1.48,
                3.52
              ],
              "threshold_type": "range",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "连接工艺选择",
              "base_check": "CM030401",
              "derived_from": "MANU04C01",
              "na": true
            },
            {
              "id": "CM030501",
              "name": "毛刺控制·达标性",
              "threshold": [
                null,
                0.03
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "冲裁边缘质量",
              "derived_from": "MANU01C02",
              "na": true
            },
            {
              "id": "CM030502",
              "name": "毛刺控制·裕度",
              "threshold": [
                null,
                0.0252
              ],
              "threshold_type": "max",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冲裁边缘质量",
              "base_check": "CM030501",
              "derived_from": "MANU01C02",
              "na": true
            },
            {
              "id": "CM030503",
              "name": "毛刺控制·趋势",
              "threshold": [
                null,
                0.0258
              ],
              "threshold_type": "max",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冲裁边缘质量",
              "base_check": "CM030501",
              "derived_from": "MANU01C02",
              "na": true
            },
            {
              "id": "CM030504",
              "name": "毛刺控制·确定性",
              "threshold": [
                null,
                0.0198
              ],
              "threshold_type": "max",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冲裁边缘质量",
              "base_check": "CM030501",
              "derived_from": "MANU01C02",
              "na": true
            },
            {
              "id": "CM030505",
              "name": "毛刺控制·安全边际",
              "threshold": [
                null,
                0.018
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冲裁边缘质量",
              "base_check": "CM030501",
              "derived_from": "MANU01C02",
              "na": true
            },
            {
              "id": "CM030506",
              "name": "毛刺控制·代价",
              "threshold": [
                null,
                0.0204
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "冲裁边缘质量",
              "base_check": "CM030501",
              "derived_from": "MANU01C02",
              "na": true
            },
            {
              "id": "CM030601",
              "name": "线圈成型·达标性",
              "threshold": [
                null,
                0.5
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "绕组形状精度",
              "derived_from": "MANU02C02",
              "na": true
            },
            {
              "id": "CM030602",
              "name": "线圈成型·裕度",
              "threshold": [
                null,
                0.42
              ],
              "threshold_type": "max",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绕组形状精度",
              "base_check": "CM030601",
              "derived_from": "MANU02C02",
              "na": true
            },
            {
              "id": "CM030603",
              "name": "线圈成型·趋势",
              "threshold": [
                null,
                0.43
              ],
              "threshold_type": "max",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绕组形状精度",
              "base_check": "CM030601",
              "derived_from": "MANU02C02",
              "na": true
            },
            {
              "id": "CM030604",
              "name": "线圈成型·确定性",
              "threshold": [
                null,
                0.33
              ],
              "threshold_type": "max",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绕组形状精度",
              "base_check": "CM030601",
              "derived_from": "MANU02C02",
              "na": true
            },
            {
              "id": "CM030605",
              "name": "线圈成型·安全边际",
              "threshold": [
                null,
                0.3
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绕组形状精度",
              "base_check": "CM030601",
              "derived_from": "MANU02C02",
              "na": true
            },
            {
              "id": "CM030606",
              "name": "线圈成型·代价",
              "threshold": [
                null,
                0.34
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绕组形状精度",
              "base_check": "CM030601",
              "derived_from": "MANU02C02",
              "na": true
            }
          ]
        },
        {
          "name": "质量与容差",
          "checks": [
            {
              "id": "CM040101",
              "name": "出厂测试·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "全项目测试覆盖",
              "derived_from": "MANU05C01",
              "na": true
            },
            {
              "id": "CM040102",
              "name": "出厂测试·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "全项目测试覆盖",
              "base_check": "CM040101",
              "derived_from": "MANU05C01",
              "na": true
            },
            {
              "id": "CM040103",
              "name": "出厂测试·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "全项目测试覆盖",
              "base_check": "CM040101",
              "derived_from": "MANU05C01",
              "na": true
            },
            {
              "id": "CM040104",
              "name": "出厂测试·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "全项目测试覆盖",
              "base_check": "CM040101",
              "derived_from": "MANU05C01",
              "na": true
            },
            {
              "id": "CM040105",
              "name": "出厂测试·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "全项目测试覆盖",
              "base_check": "CM040101",
              "derived_from": "MANU05C01",
              "na": true
            },
            {
              "id": "CM040106",
              "name": "出厂测试·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "全项目测试覆盖",
              "base_check": "CM040101",
              "derived_from": "MANU05C01",
              "na": true
            },
            {
              "id": "CM040201",
              "name": "QC 流程·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "质量管控体系",
              "derived_from": "MANU06C01",
              "na": true
            },
            {
              "id": "CM040202",
              "name": "QC 流程·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "质量管控体系",
              "base_check": "CM040201",
              "derived_from": "MANU06C01",
              "na": true
            },
            {
              "id": "CM040203",
              "name": "QC 流程·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "质量管控体系",
              "base_check": "CM040201",
              "derived_from": "MANU06C01",
              "na": true
            },
            {
              "id": "CM040204",
              "name": "QC 流程·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "质量管控体系",
              "base_check": "CM040201",
              "derived_from": "MANU06C01",
              "na": true
            },
            {
              "id": "CM040205",
              "name": "QC 流程·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "质量管控体系",
              "base_check": "CM040201",
              "derived_from": "MANU06C01",
              "na": true
            },
            {
              "id": "CM040206",
              "name": "QC 流程·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "质量管控体系",
              "base_check": "CM040201",
              "derived_from": "MANU06C01",
              "na": true
            },
            {
              "id": "CM040301",
              "name": "单台工时·达标性",
              "threshold": [
                null,
                120
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "总装配时间",
              "derived_from": "MANU07C01",
              "na": true
            },
            {
              "id": "CM040302",
              "name": "单台工时·裕度",
              "threshold": [
                null,
                100.8
              ],
              "threshold_type": "max",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "总装配时间",
              "base_check": "CM040301",
              "derived_from": "MANU07C01",
              "na": true
            },
            {
              "id": "CM040303",
              "name": "单台工时·趋势",
              "threshold": [
                null,
                103.2
              ],
              "threshold_type": "max",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "总装配时间",
              "base_check": "CM040301",
              "derived_from": "MANU07C01",
              "na": true
            },
            {
              "id": "CM040304",
              "name": "单台工时·确定性",
              "threshold": [
                null,
                79.2
              ],
              "threshold_type": "max",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "总装配时间",
              "base_check": "CM040301",
              "derived_from": "MANU07C01",
              "na": true
            },
            {
              "id": "CM040305",
              "name": "单台工时·安全边际",
              "threshold": [
                null,
                72
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "总装配时间",
              "base_check": "CM040301",
              "derived_from": "MANU07C01",
              "na": true
            },
            {
              "id": "CM040306",
              "name": "单台工时·代价",
              "threshold": [
                null,
                81.6
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "总装配时间",
              "base_check": "CM040301",
              "derived_from": "MANU07C01",
              "na": true
            },
            {
              "id": "CM040401",
              "name": "尺寸公差·达标性",
              "threshold": [
                null,
                0.1
              ],
              "threshold_type": "max",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "关键尺寸容差",
              "derived_from": "MANU08C01",
              "na": true
            },
            {
              "id": "CM040402",
              "name": "尺寸公差·裕度",
              "threshold": [
                null,
                0.084
              ],
              "threshold_type": "max",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "关键尺寸容差",
              "base_check": "CM040401",
              "derived_from": "MANU08C01",
              "na": true
            },
            {
              "id": "CM040403",
              "name": "尺寸公差·趋势",
              "threshold": [
                null,
                0.086
              ],
              "threshold_type": "max",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "关键尺寸容差",
              "base_check": "CM040401",
              "derived_from": "MANU08C01",
              "na": true
            },
            {
              "id": "CM040404",
              "name": "尺寸公差·确定性",
              "threshold": [
                null,
                0.066
              ],
              "threshold_type": "max",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "关键尺寸容差",
              "base_check": "CM040401",
              "derived_from": "MANU08C01",
              "na": true
            },
            {
              "id": "CM040405",
              "name": "尺寸公差·安全边际",
              "threshold": [
                null,
                0.06
              ],
              "threshold_type": "max",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "关键尺寸容差",
              "base_check": "CM040401",
              "derived_from": "MANU08C01",
              "na": true
            },
            {
              "id": "CM040406",
              "name": "尺寸公差·代价",
              "threshold": [
                null,
                0.068
              ],
              "threshold_type": "max",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "关键尺寸容差",
              "base_check": "CM040401",
              "derived_from": "MANU08C01",
              "na": true
            },
            {
              "id": "CM040501",
              "name": "性能测试·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "效率/转矩/温升",
              "derived_from": "MANU05C02",
              "na": true
            },
            {
              "id": "CM040502",
              "name": "性能测试·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "效率/转矩/温升",
              "base_check": "CM040501",
              "derived_from": "MANU05C02",
              "na": true
            },
            {
              "id": "CM040503",
              "name": "性能测试·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "效率/转矩/温升",
              "base_check": "CM040501",
              "derived_from": "MANU05C02",
              "na": true
            },
            {
              "id": "CM040504",
              "name": "性能测试·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "效率/转矩/温升",
              "base_check": "CM040501",
              "derived_from": "MANU05C02",
              "na": true
            },
            {
              "id": "CM040505",
              "name": "性能测试·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "效率/转矩/温升",
              "base_check": "CM040501",
              "derived_from": "MANU05C02",
              "na": true
            },
            {
              "id": "CM040506",
              "name": "性能测试·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "效率/转矩/温升",
              "base_check": "CM040501",
              "derived_from": "MANU05C02",
              "na": true
            },
            {
              "id": "CM040601",
              "name": "首件检验·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "批量首件确认",
              "derived_from": "MANU06C02",
              "na": true
            },
            {
              "id": "CM040602",
              "name": "首件检验·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "批量首件确认",
              "base_check": "CM040601",
              "derived_from": "MANU06C02",
              "na": true
            },
            {
              "id": "CM040603",
              "name": "首件检验·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "批量首件确认",
              "base_check": "CM040601",
              "derived_from": "MANU06C02",
              "na": true
            },
            {
              "id": "CM040604",
              "name": "首件检验·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "批量首件确认",
              "base_check": "CM040601",
              "derived_from": "MANU06C02",
              "na": true
            },
            {
              "id": "CM040605",
              "name": "首件检验·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "批量首件确认",
              "base_check": "CM040601",
              "derived_from": "MANU06C02",
              "na": true
            },
            {
              "id": "CM040606",
              "name": "首件检验·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "批量首件确认",
              "base_check": "CM040601",
              "derived_from": "MANU06C02",
              "na": true
            }
          ]
        },
        {
          "name": "寿命耐久",
          "checks": [
            {
              "id": "CM050101",
              "name": "绝缘寿命·达标性",
              "threshold": [
                10,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "绝缘系统预期寿命 年（基于热老化模型）",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050102",
              "name": "绝缘寿命·裕度",
              "threshold": [
                11.6,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘系统预期寿命 年（基于热老化模型）",
              "base_check": "CM050101",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050103",
              "name": "绝缘寿命·趋势",
              "threshold": [
                11.4,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘系统预期寿命 年（基于热老化模型）",
              "base_check": "CM050101",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050104",
              "name": "绝缘寿命·确定性",
              "threshold": [
                13.4,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘系统预期寿命 年（基于热老化模型）",
              "base_check": "CM050101",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050105",
              "name": "绝缘寿命·安全边际",
              "threshold": [
                14,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘系统预期寿命 年（基于热老化模型）",
              "base_check": "CM050101",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050106",
              "name": "绝缘寿命·代价",
              "threshold": [
                13.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "绝缘系统预期寿命 年（基于热老化模型）",
              "base_check": "CM050101",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050201",
              "name": "轴承寿命·达标性",
              "threshold": [
                20000,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "轴承额定寿命 小时（L10）",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050202",
              "name": "轴承寿命·裕度",
              "threshold": [
                23200,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "轴承额定寿命 小时（L10）",
              "base_check": "CM050201",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050203",
              "name": "轴承寿命·趋势",
              "threshold": [
                22800,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "轴承额定寿命 小时（L10）",
              "base_check": "CM050201",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050204",
              "name": "轴承寿命·确定性",
              "threshold": [
                26800,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "轴承额定寿命 小时（L10）",
              "base_check": "CM050201",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050205",
              "name": "轴承寿命·安全边际",
              "threshold": [
                28000,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "轴承额定寿命 小时（L10）",
              "base_check": "CM050201",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050206",
              "name": "轴承寿命·代价",
              "threshold": [
                26400,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "轴承额定寿命 小时（L10）",
              "base_check": "CM050201",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050301",
              "name": "疲劳强度·达标性",
              "threshold": [
                1.5,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转轴/端环疲劳安全系数",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050302",
              "name": "疲劳强度·裕度",
              "threshold": [
                1.74,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转轴/端环疲劳安全系数",
              "base_check": "CM050301",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050303",
              "name": "疲劳强度·趋势",
              "threshold": [
                1.71,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转轴/端环疲劳安全系数",
              "base_check": "CM050301",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050304",
              "name": "疲劳强度·确定性",
              "threshold": [
                2.01,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转轴/端环疲劳安全系数",
              "base_check": "CM050301",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050305",
              "name": "疲劳强度·安全边际",
              "threshold": [
                2.1,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转轴/端环疲劳安全系数",
              "base_check": "CM050301",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050306",
              "name": "疲劳强度·代价",
              "threshold": [
                1.98,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "转轴/端环疲劳安全系数",
              "base_check": "CM050301",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050401",
              "name": "热循环寿命·达标性",
              "threshold": [
                5000,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "可承受热循环次数（启停/负载谱）",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050402",
              "name": "热循环寿命·裕度",
              "threshold": [
                5800,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "可承受热循环次数（启停/负载谱）",
              "base_check": "CM050401",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050403",
              "name": "热循环寿命·趋势",
              "threshold": [
                5700,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "可承受热循环次数（启停/负载谱）",
              "base_check": "CM050401",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050404",
              "name": "热循环寿命·确定性",
              "threshold": [
                6700,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "可承受热循环次数（启停/负载谱）",
              "base_check": "CM050401",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050405",
              "name": "热循环寿命·安全边际",
              "threshold": [
                7000,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "可承受热循环次数（启停/负载谱）",
              "base_check": "CM050401",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050406",
              "name": "热循环寿命·代价",
              "threshold": [
                6600,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "可承受热循环次数（启停/负载谱）",
              "base_check": "CM050401",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050501",
              "name": "绝缘老化裕度·达标性",
              "threshold": [
                1.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "绝缘老化余量倍数",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050502",
              "name": "绝缘老化裕度·裕度",
              "threshold": [
                1.392,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "绝缘老化余量倍数",
              "base_check": "CM050501",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050503",
              "name": "绝缘老化裕度·趋势",
              "threshold": [
                1.368,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "绝缘老化余量倍数",
              "base_check": "CM050501",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050504",
              "name": "绝缘老化裕度·确定性",
              "threshold": [
                1.608,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "绝缘老化余量倍数",
              "base_check": "CM050501",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050505",
              "name": "绝缘老化裕度·安全边际",
              "threshold": [
                1.68,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "绝缘老化余量倍数",
              "base_check": "CM050501",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050506",
              "name": "绝缘老化裕度·代价",
              "threshold": [
                1.584,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "绝缘老化余量倍数",
              "base_check": "CM050501",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050601",
              "name": "电蚀寿命·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.15,
              "is_strong": false,
              "desc": "轴电流抑制措施到位（防轴承电蚀）",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050602",
              "name": "电蚀寿命·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.15,
              "is_strong": false,
              "desc": "轴电流抑制措施到位（防轴承电蚀）",
              "base_check": "CM050601",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050603",
              "name": "电蚀寿命·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.15,
              "is_strong": false,
              "desc": "轴电流抑制措施到位（防轴承电蚀）",
              "base_check": "CM050601",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050604",
              "name": "电蚀寿命·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.15,
              "is_strong": false,
              "desc": "轴电流抑制措施到位（防轴承电蚀）",
              "base_check": "CM050601",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050605",
              "name": "电蚀寿命·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.15,
              "is_strong": false,
              "desc": "轴电流抑制措施到位（防轴承电蚀）",
              "base_check": "CM050601",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            },
            {
              "id": "CM050606",
              "name": "电蚀寿命·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.15,
              "is_strong": false,
              "desc": "轴电流抑制措施到位（防轴承电蚀）",
              "base_check": "CM050601",
              "authored": "v0.9.8",
              "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀",
              "na": false
            }
          ],
          "authored_note": "异步：无磁体寿命，替换为绝缘/轴承/疲劳/热循环/电蚀"
        },
        {
          "name": "可靠安全",
          "checks": [
            {
              "id": "CM060101",
              "name": "环境等级·达标性",
              "threshold": [
                1,
                5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "腐蚀环境评估",
              "derived_from": "RELIAB05C01",
              "na": false
            },
            {
              "id": "CM060102",
              "name": "环境等级·裕度",
              "threshold": [
                1.32,
                4.68
              ],
              "threshold_type": "range",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "腐蚀环境评估",
              "base_check": "CM060101",
              "derived_from": "RELIAB05C01",
              "na": false
            },
            {
              "id": "CM060103",
              "name": "环境等级·趋势",
              "threshold": [
                1.28,
                4.72
              ],
              "threshold_type": "range",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "腐蚀环境评估",
              "base_check": "CM060101",
              "derived_from": "RELIAB05C01",
              "na": false
            },
            {
              "id": "CM060104",
              "name": "环境等级·确定性",
              "threshold": [
                1.68,
                4.32
              ],
              "threshold_type": "range",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "腐蚀环境评估",
              "base_check": "CM060101",
              "derived_from": "RELIAB05C01",
              "na": false
            },
            {
              "id": "CM060105",
              "name": "环境等级·安全边际",
              "threshold": [
                1.8,
                4.2
              ],
              "threshold_type": "range",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "腐蚀环境评估",
              "base_check": "CM060101",
              "derived_from": "RELIAB05C01",
              "na": false
            },
            {
              "id": "CM060106",
              "name": "环境等级·代价",
              "threshold": [
                1.64,
                4.36
              ],
              "threshold_type": "range",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "腐蚀环境评估",
              "base_check": "CM060101",
              "derived_from": "RELIAB05C01",
              "na": false
            },
            {
              "id": "CM060201",
              "name": "温度范围·达标性",
              "threshold": [
                1,
                5
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "工作温度适应性",
              "derived_from": "RELIAB06C01",
              "na": false
            },
            {
              "id": "CM060202",
              "name": "温度范围·裕度",
              "threshold": [
                1.32,
                4.68
              ],
              "threshold_type": "range",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "工作温度适应性",
              "base_check": "CM060201",
              "derived_from": "RELIAB06C01",
              "na": false
            },
            {
              "id": "CM060203",
              "name": "温度范围·趋势",
              "threshold": [
                1.28,
                4.72
              ],
              "threshold_type": "range",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "工作温度适应性",
              "base_check": "CM060201",
              "derived_from": "RELIAB06C01",
              "na": false
            },
            {
              "id": "CM060204",
              "name": "温度范围·确定性",
              "threshold": [
                1.68,
                4.32
              ],
              "threshold_type": "range",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "工作温度适应性",
              "base_check": "CM060201",
              "derived_from": "RELIAB06C01",
              "na": false
            },
            {
              "id": "CM060205",
              "name": "温度范围·安全边际",
              "threshold": [
                1.8,
                4.2
              ],
              "threshold_type": "range",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "工作温度适应性",
              "base_check": "CM060201",
              "derived_from": "RELIAB06C01",
              "na": false
            },
            {
              "id": "CM060206",
              "name": "温度范围·代价",
              "threshold": [
                1.64,
                4.36
              ],
              "threshold_type": "range",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "工作温度适应性",
              "base_check": "CM060201",
              "derived_from": "RELIAB06C01",
              "na": false
            },
            {
              "id": "CM060301",
              "name": "FMEA 分析·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "失效模式影响分析",
              "derived_from": "RELIAB07C01",
              "na": false
            },
            {
              "id": "CM060302",
              "name": "FMEA 分析·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "失效模式影响分析",
              "base_check": "CM060301",
              "derived_from": "RELIAB07C01",
              "na": false
            },
            {
              "id": "CM060303",
              "name": "FMEA 分析·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "失效模式影响分析",
              "base_check": "CM060301",
              "derived_from": "RELIAB07C01",
              "na": false
            },
            {
              "id": "CM060304",
              "name": "FMEA 分析·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "失效模式影响分析",
              "base_check": "CM060301",
              "derived_from": "RELIAB07C01",
              "na": false
            },
            {
              "id": "CM060305",
              "name": "FMEA 分析·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "失效模式影响分析",
              "base_check": "CM060301",
              "derived_from": "RELIAB07C01",
              "na": false
            },
            {
              "id": "CM060306",
              "name": "FMEA 分析·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "失效模式影响分析",
              "base_check": "CM060301",
              "derived_from": "RELIAB07C01",
              "na": false
            },
            {
              "id": "CM060401",
              "name": "设计裕度·达标性",
              "threshold": [
                1.2,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "性能预留空间",
              "derived_from": "RELIAB08C01",
              "na": false
            },
            {
              "id": "CM060402",
              "name": "设计裕度·裕度",
              "threshold": [
                1.392,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "性能预留空间",
              "base_check": "CM060401",
              "derived_from": "RELIAB08C01",
              "na": false
            },
            {
              "id": "CM060403",
              "name": "设计裕度·趋势",
              "threshold": [
                1.368,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "性能预留空间",
              "base_check": "CM060401",
              "derived_from": "RELIAB08C01",
              "na": false
            },
            {
              "id": "CM060404",
              "name": "设计裕度·确定性",
              "threshold": [
                1.608,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "性能预留空间",
              "base_check": "CM060401",
              "derived_from": "RELIAB08C01",
              "na": false
            },
            {
              "id": "CM060405",
              "name": "设计裕度·安全边际",
              "threshold": [
                1.68,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "性能预留空间",
              "base_check": "CM060401",
              "derived_from": "RELIAB08C01",
              "na": false
            },
            {
              "id": "CM060406",
              "name": "设计裕度·代价",
              "threshold": [
                1.584,
                null
              ],
              "threshold_type": "min",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "性能预留空间",
              "base_check": "CM060401",
              "derived_from": "RELIAB08C01",
              "na": false
            },
            {
              "id": "CM060501",
              "name": "表面涂层·达标性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "防腐处理工艺",
              "derived_from": "RELIAB05C02",
              "na": false
            },
            {
              "id": "CM060502",
              "name": "表面涂层·裕度",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "防腐处理工艺",
              "base_check": "CM060501",
              "derived_from": "RELIAB05C02",
              "na": false
            },
            {
              "id": "CM060503",
              "name": "表面涂层·趋势",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "防腐处理工艺",
              "base_check": "CM060501",
              "derived_from": "RELIAB05C02",
              "na": false
            },
            {
              "id": "CM060504",
              "name": "表面涂层·确定性",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "防腐处理工艺",
              "base_check": "CM060501",
              "derived_from": "RELIAB05C02",
              "na": false
            },
            {
              "id": "CM060505",
              "name": "表面涂层·安全边际",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "防腐处理工艺",
              "base_check": "CM060501",
              "derived_from": "RELIAB05C02",
              "na": false
            },
            {
              "id": "CM060506",
              "name": "表面涂层·代价",
              "threshold": [
                1,
                1
              ],
              "threshold_type": "boolean",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "防腐处理工艺",
              "base_check": "CM060501",
              "derived_from": "RELIAB05C02",
              "na": false
            },
            {
              "id": "CM060601",
              "name": "湿度范围·达标性",
              "threshold": [
                1,
                4
              ],
              "threshold_type": "range",
              "norm_threshold": 0.5,
              "domain": "CM",
              "aspect": "达标性",
              "aspect_xi": 1,
              "weight": 0.2,
              "is_strong": true,
              "desc": "湿度耐受能力",
              "derived_from": "RELIAB06C02",
              "na": false
            },
            {
              "id": "CM060602",
              "name": "湿度范围·裕度",
              "threshold": [
                1.24,
                3.76
              ],
              "threshold_type": "range",
              "norm_threshold": 0.58,
              "domain": "CM",
              "aspect": "裕度",
              "aspect_xi": 2,
              "weight": 0.2,
              "is_strong": false,
              "desc": "湿度耐受能力",
              "base_check": "CM060601",
              "derived_from": "RELIAB06C02",
              "na": false
            },
            {
              "id": "CM060603",
              "name": "湿度范围·趋势",
              "threshold": [
                1.21,
                3.79
              ],
              "threshold_type": "range",
              "norm_threshold": 0.57,
              "domain": "CM",
              "aspect": "趋势",
              "aspect_xi": 3,
              "weight": 0.2,
              "is_strong": false,
              "desc": "湿度耐受能力",
              "base_check": "CM060601",
              "derived_from": "RELIAB06C02",
              "na": false
            },
            {
              "id": "CM060604",
              "name": "湿度范围·确定性",
              "threshold": [
                1.51,
                3.49
              ],
              "threshold_type": "range",
              "norm_threshold": 0.67,
              "domain": "CM",
              "aspect": "确定性",
              "aspect_xi": 4,
              "weight": 0.2,
              "is_strong": false,
              "desc": "湿度耐受能力",
              "base_check": "CM060601",
              "derived_from": "RELIAB06C02",
              "na": false
            },
            {
              "id": "CM060605",
              "name": "湿度范围·安全边际",
              "threshold": [
                1.6,
                3.4
              ],
              "threshold_type": "range",
              "norm_threshold": 0.7,
              "domain": "CM",
              "aspect": "安全边际",
              "aspect_xi": 5,
              "weight": 0.2,
              "is_strong": false,
              "desc": "湿度耐受能力",
              "base_check": "CM060601",
              "derived_from": "RELIAB06C02",
              "na": false
            },
            {
              "id": "CM060606",
              "name": "湿度范围·代价",
              "threshold": [
                1.48,
                3.52
              ],
              "threshold_type": "range",
              "norm_threshold": 0.66,
              "domain": "CM",
              "aspect": "代价",
              "aspect_xi": 6,
              "weight": 0.2,
              "is_strong": false,
              "desc": "湿度耐受能力",
              "base_check": "CM060601",
              "derived_from": "RELIAB06C02",
              "na": false
            }
          ]
        }
      ]
    }
  ]
}
