export const UI_COPY = {
  zh: {
    skip: '跳到正文',
    brand_name: '王兴领 · shisisishi',
    nav_01: '01 核心工程',
    nav_02: '02 开源矩阵',
    nav_03: '03 硬件实证',
    nav_04: '04 自媒体与增长',
    nav_05: '05 荣誉与技术栈',
    btn_print: '打印 / 存 PDF',
    hero_name: '王兴领',
    hero_en_name: 'WANG XINGLING',
    hero_badge: '硬科技 × 边缘 AI × 多智能体全栈',
    hero_headline: '具身智能与 AI 穿戴硬件原型 × 本机优先多智能体 / MCP 基础设施 × 全平台科技自媒体增长',
    hero_edu: '北京交通大学 · 自动化与智能学院 · 自动化类（智能系统与智能制造）2026 级实验班本科在读 ｜ 北京',
    lbl_brand: '全平台自媒体',
    lbl_xhs_id: '小红书号',
    lbl_dy_id: '抖音号',
    lbl_ks_id: '快手号',
    s01_title: '核心硬核工程与端到端实物原型',
    s02_title: '精选开源矩阵与本机 AI 基础设施',
    s02_intro: 'GitHub 精选公开 8 个核心仓库（6 个置顶项目 + 主页与简历站，累计 70★ / 23 Forks · 100% MIT），同步沉淀本机低延迟操控与并行遥测底座。',
    s02_inhouse_label: '自研本机 AI 系统与性能底座',
    s03_title: '实物 PCB、机械结构与闭环台架实证',
    s03_intro: '定制双层 PCB 投产、焊接点亮、61 件机械装配与双板闭环台架实测图版，点击任意图版放大查看细节。',
    s04_title: '全平台科技自媒体增长与 3D 影像管线',
    s04_channels_label: '核心自媒体与开发者频道（十四四十柿子 · shisisishi）',
    s04_works_label: '精选公开视频与外部收录直达',
    s05_title: '核心赛事荣誉与全栈能力矩阵',
    footer_left: '王兴领 · 硬科技 × 边缘 AI × 多智能体个人主页（shisisishi.github.io）',
  },
  en: {
    skip: 'Skip to content',
    brand_name: 'Xingling Wang · shisisishi',
    nav_01: '01 Core Systems',
    nav_02: '02 Open Source',
    nav_03: '03 Bench Proof',
    nav_04: '04 Media & Growth',
    nav_05: '05 Honors & Stack',
    btn_print: 'Print / PDF',
    hero_name: 'Xingling Wang',
    hero_en_name: '王兴领',
    hero_badge: 'Hardware × Edge AI × Multi-Agent Full-Stack',
    hero_headline: 'Embodied Robotics & AI Wearables × Local-First MCP / Multi-Agent Infra × Tech Creator Growth',
    hero_edu: 'Beijing Jiaotong University · School of Automation & Intelligence · 2026 Undergraduate Honors Track | Beijing',
    lbl_brand: 'Creator Brand',
    lbl_xhs_id: 'Rednote ID',
    lbl_dy_id: 'Douyin ID',
    lbl_ks_id: 'Kuaishou ID',
    s01_title: 'Core Hard-Tech Engineering & Physical Prototypes',
    s02_title: 'Curated Open-Source Portfolio & Local AI Infrastructure',
    s02_intro: '8 curated public GitHub repositories (6 pinned flagships + profile & portfolio site, 70★ / 23 Forks · 100% MIT) paired with in-house low-latency device and telemetry engines.',
    s02_inhouse_label: 'In-House Local AI & Low-Latency Systems',
    s03_title: 'Physical PCBs, Mechanical CAD & Closed-Loop Benches',
    s03_intro: 'Manufactured PCBs, soldered test rigs, 61-part assemblies, and live calibration plates — click any plate to inspect full resolution.',
    s04_title: 'Tech Creator Growth & 3D/AI Media Pipelines',
    s04_channels_label: 'Verified Core Channels (十四四十柿子 · shisisishi)',
    s04_works_label: 'Featured Public Videos & Registry Listings',
    s05_title: 'Core Honors & Full-Stack Capability Matrix',
    footer_left: 'Xingling Wang · Hardware × Edge AI × Multi-Agent Portfolio (shisisishi.github.io)',
  },
};

// Swapped KPI #2 & #3 + Updated KPI #1 (¥100K funded) & KPI #4 (Self-Media live verified totals)
export const KPI_CARDS = [
  {
    crimson: true,
    num: { zh: 'Rebuild-Z 一等奖 · 10 万融资', en: 'Rebuild-Z 1st · ¥100K Funded' },
    desc: {
      zh: 'VISION ONE 记忆眼镜 × 6-DoF 灵巧手 · 获 Snapmaker 专访 · 小程序上线',
      en: 'VISION ONE smart glasses × 6-DoF hand · Snapmaker interview · Mini-App live',
    },
  },
  {
    crimson: false,
    num: { zh: 'GitHub 70★ · 23 Forks', en: 'GitHub 70★ · 23 Forks' },
    desc: {
      zh: '8 个精选公开仓库 · wechat-agent-bridge 67★ 入选 Glama & SkillsLLM',
      en: '8 curated public repos · wechat-agent-bridge 67★ on Glama & SkillsLLM',
    },
  },
  {
    crimson: true,
    num: { zh: '五组考核全满贯', en: '5 / 5 Tracks Grand Slam' },
    desc: {
      zh: 'BNGU RoboMaster 电控 / 视觉 / 硬件 / 机械 / 运营全通关',
      en: 'BNGU RoboMaster: Embedded, Vision, 2-Layer PCB, 61-Part CAD & Ops',
    },
  },
  {
    crimson: false,
    num: { zh: '2,980+ 粉丝 · 3.5 万+ 赞', en: '2,980+ Fans · 35K+ Likes' },
    desc: {
      zh: '快手 1.5k粉/1.24万赞 · 抖音 879粉/9,410赞 · 小红书 385粉/7,739赞藏 · B站 184粉/5,605赞',
      en: 'KS 1.5K/12.4K · DY 879/9.4K · XHS 385/7.7K · Bili 184/5.6K · YT 32.2K+ views',
    },
  },
];

export const PITCH_HTML = {
  zh: '<b>硬科技全栈创客定位：</b>入学首学期坚持「发现真实痛点 → 定义最小闭环 → 亲手交付实物、代码与传播增长」，独立贯通双层 STM32 PCB/SMT、端侧 AI 智能穿戴与 6 自由度具身原型、本机优先 MCP / 多智能体工具链，以及<b>全平台科技自媒体运营与爆款内容增长（累计 2,980+ 粉 / 3.5 万+ 赞）</b>。开放<b>具身智能、AI 穿戴硬件、本机 Agent 工具链与硬科技初创团队共创</b>。',
  en: '<b>Builder Positioning:</b> Driven by a zero-to-one physical-to-software loop — spanning 2-layer STM32 PCBs, on-device AI wearables, local-first MCP/multi-agent engineering, and <b>multi-platform tech creator growth (2,980+ followers / 35K+ verified likes & saves across Kuaishou, Douyin, Xiaohongshu, Bilibili & YouTube)</b>. Open to <b>Embodied AI, AI wearables, local-first agent systems, and hard-tech founding teams</b>.',
};

export const S01_FILTERS = [
  { id: 'all', label: { zh: '全部核心', en: 'All Core' } },
  { id: 'xr', label: { zh: '具身与穿戴 AI', en: 'Embodied & XR' } },
  { id: 'hw', label: { zh: '工创 / PCB / 机器人', en: 'Robotics & PCB' } },
  { id: 'cv', label: { zh: '边缘视觉与交互', en: 'Edge CV & HCI' } },
];

export const S01_PROJECTS = [
  {
    id: 'vision-one',
    cat: 'xr',
    title: { zh: 'VISION ONE / Social Lens 智能眼镜生态 + Memory eXe v1.1.0', en: 'VISION ONE / Social Lens Smart Glasses + Memory eXe v1.1.0' },
    role: { zh: '｜Rebuild-Z 一等奖 · 已获 10 万融资 · 软硬件全栈主研', en: '| Rebuild-Z 1st Prize · ¥100K Funded · Full-Stack Lead' },
    date: { zh: '2026.12 · 已获 10 万融资 · 小程序已上线', en: '2026.12 · ¥100K Funded · Mini-App Live' },
    bullets: {
      zh: [
        '<span class="pill pill-crimson">夺冠与 10 万融资</span>Rebuild-Z × GEIA S3 北京站 48h 具身智能黑客松带队从 0 到 1 交付 AI 社交记忆眼镜与六自由度灵巧手（<b>Linker Hand O6</b>）软硬一体原型，斩获<b>一等奖</b>并获 <b>Snapmaker U1 官方专访</b>，项目现已成功<b>拉到 10 万元融资</b>；核心负责低延迟 XR 画面直出、端侧隐私优先人脸识别（零原图落盘）、手势实时遥操作及多色 3D 打印结构装机。',
        '<span class="pill pill-cobalt">端侧产品化落地</span>赛后独立迭代<b>雷鸟 X3 Pro</b> 端侧离线 APK（本地多模型人脸/语音/信息抽取，攻克真机降噪使嘈杂场景字错率减半并支持高清投屏）；配套微信小程序 <b>Memory eXe v1.1.0</b> 已于 2026-12-29 通过微信官方审核正式上线。',
      ],
      en: [
        '<span class="pill pill-crimson">1st Prize · ¥100K Funded</span>Led 48h 0-to-1 delivery of AI social-memory smart glasses + 6-DoF dexterous hand (<b>Linker Hand O6</b>) at Rebuild-Z × GEIA S3 Beijing, winning <b>First Prize</b>, an official <b>Snapmaker U1 interview</b>, and securing <b>¥100K in funding</b> — owning low-latency XR streaming, RAM-only privacy-first face recognition, real-time hand teleop, and 3D-printed assembly.',
        '<span class="pill pill-cobalt">Productized On-Device</span>Iterated standalone <b>RayNeo X3 Pro</b> offline Edge-AI APK (multi-model local face/speech/extraction, halving noisy-scene Mandarin WER with live HD screencast) and shipped the approved WeChat Mini-Program <b>Memory eXe v1.1.0</b> (live Dec 29, 2026).',
      ],
    },
    links: [],
  },
  {
    id: 'nuetiac-c1-stack',
    cat: 'hw',
    title: { zh: '2027 工创赛智能搬运机器人 & 三王驭行 C1 主板 P1.2', en: '2027 NUETIAC Intelligent Handling Robot & Sanwang Yuxing C1 PCB P1.2' },
    role: { zh: '｜电控视觉核心研发 & 定制 PCB 主责', en: '| Control & Vision Core Dev · Custom PCB Lead' },
    date: '2026.11 – 至今',
    bullets: {
      zh: [
        '<span class="pill pill-crimson">工创电控与视觉</span><b>2027 全国大学生工程实践与创新能力大赛（智能搬运）</b>：基于 STM32F407ZGT6（CMake + GCC）实现 6 路 CAN 闭环步进（四麦轮 + 升降 + 平推）与 3 路五次多项式插值舵机运动控制，并封装 C++ 思岚 <b>RPLIDAR C1</b> 前方 180° 20 圈圆柱聚类模块；树莓派 Python + OpenCV 六色柱体分割与顶面圆心识别在 21 张实拍样本上达 <b>55/55 全匹配（0 误检，中位误差 3.2 px）</b>，720p 实拍 <b>609/609 帧</b>全检出。',
        '<span class="pill pill-navy">定制 PCB 与仿真</span><b>三王驭行 C1 单主板（P1.2）</b>：将原双控制板整合为 <b>98×96 mm</b> 双层 STM32F103 电磁循迹主板，内置 4 路 TLV9051 运放前端与防呆双 XT30 供电；KiCad <b>0 ERC / 0 DRC</b>、<b>83.2%</b> 嘉立创基础库免换料费贴片已投产发货，配套 Keil 零警告验板固件与 Unicorn ARM 指令仿真安全验证。',
      ],
      en: [
        '<span class="pill pill-crimson">NUETIAC Control & CV</span><b>2027 NUETIAC Smart Handling</b>: STM32F407ZGT6 (CMake + GCC) driving 6× CAN closed-loop steppers and 3× quintic-interpolated servos, paired with a C++ 20-round 180° <b>RPLIDAR C1</b> cylinder cluster library and Raspberry Pi OpenCV 6-color vision (<b>55/55</b> targets, 0 FP, <b>3.2 px</b> median error, <b>609/609</b> live frames).',
        '<span class="pill pill-navy">Custom PCB & Sim</span><b>Sanwang Yuxing C1 Mainboard (P1.2)</b>: Consolidated dual boards into a <b>98×96 mm</b> 2-layer STM32F103 PCB (4× TLV9051 front-ends, Dual-XT30 power, <b>0 ERC/DRC</b>, <b>83.2%</b> JLCPCB Basic SMD — manufactured & shipped) with zero-warning bring-up firmware and Unicorn ARM emulation checks.',
      ],
    },
    links: [],
  },
  {
    id: 'bngu-robomaster',
    cat: 'hw',
    title: { zh: 'BNGU RoboMaster 机器人战队五组全满贯', en: 'BNGU RoboMaster Robotics Team — All-5-Track Grand Slam' },
    role: { zh: '｜电控组 + 运营组双线正式队员', en: '| Dual-Track Member (Embedded Control + Brand Ops)' },
    date: '2026.09 – 至今',
    bullets: {
      zh: [
        '<span class="pill pill-crimson">全满贯</span><span class="pill pill-cobalt">电控/视觉</span>一次性通关电控、视觉、硬件 PCB、机械结构与运营全部五组考核：STM32F103 双板 <b>CAN 500 kbps</b> + 四倍频编码器 PID 闭环稳态 <b>119.1–119.9 rpm</b>（开源 <code>stm32-learning-notes</code>）；开源 <code>vision-assessment</code> 达 <b>1.3 ms/帧</b>装甲板灯条追踪、<b>0.81 px</b> 棋盘格标定与 <b>490/490</b> 串口帧校验。',
        '<span class="pill pill-navy">硬件/机械</span>独立完成 <b>96×70 mm</b> 双面 PCB（69 颗 LED，0/92 DRC 错误，焊接上电点亮）与 SolidWorks M3508 自锁丝杠机械爪（<b>61 零件 0 干涉</b>）。',
      ],
      en: [
        '<span class="pill pill-crimson">5/5 Slam</span><span class="pill pill-cobalt">Embedded/CV</span>Cleared all 5 recruitment tracks: STM32F103 dual-board <b>CAN 500 kbps</b> PID holding <b>119.1–119.9 rpm</b> (<code>stm32-learning-notes</code>); open-source <code>vision-assessment</code> hitting <b>1.3 ms/frame</b> tracking, <b>0.81 px</b> calib & <b>490/490</b> serial telemetry.',
        '<span class="pill pill-navy">PCB/CAD</span>Designed, soldered & lit a <b>96×70 mm</b> 2-layer PCB (69 LEDs, 0/92 DRC) and modeled a <b>61-part zero-interference</b> SolidWorks self-locking gripper.',
      ],
    },
    links: [
      { label: { zh: 'vision-assessment ↗', en: 'vision-assessment ↗' }, url: 'https://github.com/shisisishi/vision-assessment' },
      { label: { zh: 'stm32-learning-notes ↗', en: 'stm32-learning-notes ↗' }, url: 'https://github.com/shisisishi/stm32-learning-notes' },
    ],
  },
  {
    id: 'dachuang',
    cat: 'hw',
    title: { zh: '大学生创新创业训练计划（大创赛）｜光弹性颗粒滚筒装置 & 仿生机器鱼原型', en: 'Undergraduate Innovation Program (大创赛) — Photoelastic Rolling Drum & Bionic Fish Prototype' },
    role: { zh: '｜北交大大创基地入驻 · 实验室样机与交互原型主研', en: '| BJTU Innovation Base Member · Lab Prototype & Interactive 3D Lead' },
    date: { zh: '2026.10 – 至今 · 北交大大创基地入驻 & 实验室安全准入', en: '2026.10 – Present · BJTU Innovation Base & Lab Safety Certified' },
    bullets: {
      zh: [
        '<span class="pill pill-crimson">光弹性滚筒装置</span>面向物理实验室课题交付 <b>24 零件 3D 打印数字样机</b>（Bambu X2D PETG + TPU 95A 分盘切片），完成 <b>42 步进电机</b>结构改版与 <b>Arduino Nano + TB6600</b> 可调加减速及急停控制固件交付。',
        '<span class="pill pill-cobalt">仿生机器鱼立项</span>完成北交大大创基地入驻培训，围绕「仿生机器鱼」课题独立构建单文件离线 <b>WebGL / Three.js 双模型交互原型</b>（机械仿生鱼 + 写实虹鳟，含 Blender / GLB 资产）及立项展示方案。',
      ],
      en: [
        '<span class="pill pill-crimson">Photoelastic Drum</span>Delivered a <b>24-part 3D-printed digital prototype</b> (Bambu X2D PETG + TPU 95A multi-plate slicing) for a university physics lab, completing the <b>NEMA-17 (42 stepper)</b> structural redesign and <b>Arduino Nano + TB6600</b> adjustable accel/decel & E-stop firmware.',
        '<span class="pill pill-cobalt">Bionic Robotic Fish</span>Completed BJTU Innovation Base onboarding and built a standalone offline <b>WebGL / Three.js dual-model interactive prototype</b> (mechanical bionic fish + realistic trout with Blender/GLB assets) and project proposal deck.',
      ],
    },
    links: [],
  },
  {
    id: 'headcampilot',
    cat: 'cv',
    title: { zh: 'HeadCamPilot · iOS 头戴相机虚拟摄像头与第一视角手势控屏', en: 'HeadCamPilot — Egocentric Head-Cam Virtual Webcam & Gesture Control' },
    role: { zh: '｜实时 CV / HCI 与生物力学仿真架构', en: '| Real-Time CV/HCI & Biomechanical Simulation Architect' },
    date: '2026.12',
    bullets: {
      zh: [
        '<span class="pill pill-cobalt">第一视角 CV</span>将 iOS Safari <code>wss://</code>、AirPlay 自动裁黑边与 RTSP 头戴相机桥接为 Windows 虚拟摄像头，融合头部光流稳像、One Euro 自适应滤波与预捏合防滑锁。',
        '<span class="pill pill-navy">实测基准</span>在严格隔离留出集的生物力学仿真中将 Fitts 命中率从 1.3% 提至 <b>91.3%–96.0%</b>（误触 <b>0.00/分</b>、头部抖动抑制 <b>88.9%</b>），真实 720p MediaPipe 回放达 <b>46.06 FPS</b>。',
      ],
      en: [
        '<span class="pill pill-cobalt">Egocentric CV</span>Bridges iOS Safari <code>wss://</code>, auto-cropped AirPlay, or RTSP head-cams to a Windows DirectShow virtual webcam with optical-flow ego-cancellation, One Euro filtering, and Pre-Pinch Lock.',
        '<span class="pill pill-navy">Benchmarked</span>Lifted held-out Fitts Hit% from 1.3% → <b>91.3%–96.0%</b> (<b>0.00/min</b> Midas, <b>88.9%</b> ego rejection) at <b>46.06 FPS</b> real-pixel 720p MediaPipe E2E.',
      ],
    },
    links: [],
  },
];

// Strictly curated: ONLY the 6 pinned flagship public repos (+ profile & this site = EXACTLY 8 public repos!)
export const OSS_REPOS = [
  {
    name: 'wechat-agent-bridge',
    flagship: true,
    pill: { zh: '旗舰开源 · 67★ / 23 Forks', en: 'Flagship · 67★ / 23 Forks', cls: 'pill-crimson' },
    desc: {
      zh: '严格只读、本机优先的微信（含 4.2.x）+ QQ + 企业微信三端融合 AI 待办工作台与 14 工具原生微信 MCP 桥（Windows + macOS Apple Silicon，响应社区 Issue 3 天交付）。',
      en: 'Strictly read-only, local-first WeChat 4.x + QQ + WeCom AI todo workbench and 14-tool native MCP bridge for Windows & macOS Apple Silicon (macOS shipped 3 days after Issue #2).',
    },
    metrics: ['30×–1000×+ v3.2 提速', '14 MCP 工具', '7 个发行版 · MIT'],
    links: [
      { label: { zh: 'GitHub ↗', en: 'GitHub ↗' }, url: 'https://github.com/shisisishi/wechat-agent-bridge' },
      { label: { zh: '产品官网 ↗', en: 'Live Site ↗' }, url: 'https://shisisishi.github.io/wechat-agent-bridge/' },
      { label: { zh: 'Glama MCP ↗', en: 'Glama MCP ↗' }, url: 'https://glama.ai/mcp/servers/shisisishi/wechat-agent-bridge' },
      { label: { zh: 'SkillsLLM ↗', en: 'SkillsLLM ↗' }, url: 'https://skillsllm.com/skill/wechat-agent-bridge' },
    ],
  },
  {
    name: 'ai-multi-cockpit',
    flagship: false,
    pill: { zh: '工具生态 · MIT', en: 'DevTools · MIT', cls: 'pill-cobalt' },
    desc: {
      zh: '零依赖 Windows 多账号并行启动器与实时配额驾驶舱，覆盖 Google Antigravity 与 OpenAI Codex（桌面端与 CLI），内置合规 Sidecar、隐私遮罩与 CSRF 保护。',
      en: 'Zero-dependency Windows multi-account launcher & real-time quota cockpit for Google Antigravity and OpenAI Codex (Desktop & CLI) with sanctioned sidecar and CSRF guard.',
    },
    metrics: ['Python / Node.js', '30 s Sidecar 遥测', '2 个发行版 · MIT'],
    links: [
      { label: { zh: 'GitHub ↗', en: 'GitHub ↗' }, url: 'https://github.com/shisisishi/ai-multi-cockpit' },
    ],
  },
  {
    name: 'antigravity-multi-windows',
    flagship: false,
    pill: { zh: '系统工程 · MIT', en: 'Systems · MIT', cls: 'pill-cobalt' },
    desc: {
      zh: '基于 Windows 本地用户 SID 隔离与 Secondary Logon 的原生多开引擎，支持 DPAPI 凭据加密、分账号代理路由与 SQLite WAL 实时增量同步。',
      en: 'Windows native multi-instance isolation using local SID users, DPAPI credential encryption, per-account proxy routing, and live bidirectional SQLite WAL sync.',
    },
    metrics: ['PowerShell / Win32', 'SID + DPAPI 隔离', 'SQLite WAL 同步'],
    links: [
      { label: { zh: 'GitHub ↗', en: 'GitHub ↗' }, url: 'https://github.com/shisisishi/antigravity-multi-windows' },
    ],
  },
  {
    name: 'vision-assessment',
    flagship: false,
    pill: { zh: '机器人视觉 · MIT', en: 'Robotics CV · MIT', cls: 'pill-navy' },
    desc: {
      zh: 'RoboMaster OpenCV + AprilTag 机器视觉套件：装甲板灯条高速识别、21 帧棋盘格标定、6-DoF 位姿解算与 115200 波特率校验串口实时通信。',
      en: 'RoboMaster OpenCV + AprilTag vision suite: armor lightbar tracking, 21-frame camera calibration, 6-DoF pose estimation & 115,200-baud checksummed serial telemetry.',
    },
    metrics: ['1.3 ms/帧 (1137 帧)', '0.81 px 标定误差', '490/490 串口校验'],
    links: [
      { label: { zh: 'GitHub ↗', en: 'GitHub ↗' }, url: 'https://github.com/shisisishi/vision-assessment' },
    ],
  },
  {
    name: 'stm32-learning-notes',
    flagship: false,
    pill: { zh: '嵌入式 · 1★ MIT', en: 'Embedded · 1★ MIT', cls: 'pill-navy' },
    desc: {
      zh: '从电路基础到 STM32F103 HAL 外设（GPIO/TIM/PWM/UART/I2C/ADC）、18 组对照 PID 实验与二进制串口协议的系统工程笔记，附可编译代码与实测数据。',
      en: 'Systematic STM32F103 embedded engineering handbook covering circuits, HAL peripherals, 18 controlled PID experiments, and binary serial framing with compilable C code.',
    },
    metrics: ['C99 / Keil AC6', '18 组 PID 实测', '0 Error / 0 Warning'],
    links: [
      { label: { zh: 'GitHub ↗', en: 'GitHub ↗' }, url: 'https://github.com/shisisishi/stm32-learning-notes' },
    ],
  },
  {
    name: 'debate-notes',
    flagship: false,
    pill: { zh: '桌面产品 · 2★ MIT', en: 'Desktop · 2★ MIT', cls: 'pill-soft' },
    desc: {
      zh: '面向高校辩手的离线优先 Windows 桌面复盘软件（Electron + React + TypeScript + SQLite），支持胜率分析、赛程日历、自动生成履历与每日自动备份。',
      en: 'Offline-first Windows desktop workbench for debaters (Electron + React + TypeScript + SQLite) with win-rate analytics, calendar, resume generator & daily ZIP backups.',
    },
    metrics: ['TypeScript / Electron', 'v1.0.0 安装包', '4 套主题皮肤'],
    links: [
      { label: { zh: 'GitHub ↗', en: 'GitHub ↗' }, url: 'https://github.com/shisisishi/debate-notes' },
      { label: { zh: 'v1.0.0 下载 ↗', en: 'v1.0.0 Release ↗' }, url: 'https://github.com/shisisishi/debate-notes/releases/tag/v1.0.0' },
    ],
  },
];

export const INHOUSE_SYSTEMS = [
  {
    pill: { zh: '性能工程 · 21×–23×', en: 'Systems Perf · 21×–23×', cls: 'pill-crimson' },
    title: { zh: 'Token Ledger 并行扫描引擎', en: 'Token Ledger Parallel Scanner' },
    desc: {
      zh: 'Node.js 4 线程流式 Protobuf-in-SQLite 扫描器，3.18 s 扫完 40 库（2.25 GB / 54.8 亿 Token），零误差且 SQL 查询数减少 293.8×。',
      en: '4-worker streaming Protobuf-in-SQLite scanner processing 40 DBs (2.25 GB / 5.48B tokens) in 3.18 s with 0 drift and 293.8× fewer SQL queries.',
    },
  },
  {
    pill: { zh: '端侧操控 · <5 ms', en: 'Device Control · <5 ms', cls: 'pill-cobalt' },
    title: { zh: 'USB Phone Publisher + Phone Dev + DeskDive', en: 'USB Phone Publisher + Phone Dev + DeskDive' },
    desc: {
      zh: '1.0 ms ADB 发现、43.98 ms 长连接 JSON-RPC、<2–5 ms 无头 scrcpy 内存帧快照、<50 ms 离线语音指令及 <6 ms 原生 Rust 桌面捕获。',
      en: '1.0 ms ADB discovery, 43.98 ms Keep-Alive RPC, <2–5 ms RAM H.264→JPEG snapshots, <50 ms offline voice actions, and <6 ms native Rust desktop capture.',
    },
  },
  {
    pill: { zh: '自进化底座 · 21/21', en: 'Self-Evolution · 21/21', cls: 'pill-navy' },
    title: { zh: 'Self-Evolver 与持续执行 Hook 引擎', en: 'Self-Evolver & Persistent Mode Hooks' },
    desc: {
      zh: '4 阶段生命周期 Hook 从 150 次历史会话提炼 20 条高置信直觉与 6 条确定性 PreToolUse 安全门禁，21/21 自动化单测全绿。',
      en: '4-lifecycle-hook engine mining 150 sessions into 20 instincts and 6 deterministic PreToolUse guardrails with 21/21 automated tests passing.',
    },
  },
];

export const HARDWARE_PLATES = [
  {
    id: 'c1-pcb',
    src: './assets/hw-c1-mainboard-pcb.jpg',
    width: 900,
    height: 900,
    stage: 'stage-dark',
    wide: false,
    kicker: { zh: 'PCB / SMT · 98×96 mm 双层板', en: 'PCB / SMT · 98×96 mm 2-LAYER' },
    zoom: { zh: '放大查看 ↗', en: 'Inspect ↗' },
    title: { zh: '三王驭行 C1 单主板（P1.2 嘉立创降本贴片版）', en: 'Sanwang Yuxing C1 Mainboard (P1.2)' },
    caption: {
      zh: '集成 4 路 TLV9051 运放前端与防呆双 XT30 供电的 STM32F103 双层主板：0 ERC/DRC 违规、83.2% 嘉立创基础库免换料费（109/131 颗）、8 A 压降 93.33 mV，已投产发货。',
      en: 'STM32F103 electromagnetic mainboard with 4× TLV9051 front-ends and polarity-keyed Dual-XT30 power — 0 ERC/DRC, 83.2% JLCPCB Basic SMD (109/131 parts), 93.33 mV drop at 8 A.',
    },
  },
  {
    id: 'stm32-bench',
    src: './assets/hw-stm32-bench.jpg',
    width: 1400,
    height: 504,
    stage: 'stage-paper',
    wide: false,
    kicker: { zh: '电控台架 · CAN 500 kbps 与闭环 PID', en: 'EMBEDDED BENCH · CAN 500 KBPS & PID' },
    zoom: { zh: '放大查看 ↗', en: 'Inspect ↗' },
    title: { zh: 'STM32F103 双板 CAN / 串口联调与四倍频 PID 实测台架', en: 'STM32F103 Dual-Board CAN Rig & 119.1–119.9 rpm PID Bench' },
    caption: {
      zh: '实板台架验证：CAN 500 kbps 电机联调、双板 115,200 bps 5 字节帧通信与舵机回中，四倍频编码器（2,496 计数/圈）实测闭环稳态 119.1–119.9 rpm。',
      en: 'Live bench proof: 1 kHz PWM drive, dual-board 115,200 bps 5-byte framed telemetry with servo centering, and 4× quadrature encoder (2,496 counts/rev) holding 119.1–119.9 rpm.',
    },
  },
  {
    id: 'bngu-grand-slam',
    src: './assets/hw-pcb-vision-cad.jpg',
    width: 1600,
    height: 376,
    stage: 'stage-paper',
    wide: true,
    kicker: { zh: 'BNGU 机甲大师 · 硬件、机械与视觉实证总览', en: 'BNGU ROBOMASTER · HARDWARE, CAD & CV PROOF' },
    zoom: { zh: '放大查看 ↗', en: 'Inspect ↗' },
    title: { zh: '96×70 mm 焊接点亮双面板（69 颗 LED）· 61 零件自锁机械爪 · 0.81 px 标定与 1.3 ms/帧位姿解算', en: 'Soldered 96×70 mm PCB (69 LEDs) · 61-Part Gripper · 0.81 px Calib & 1.3 ms/frame AprilTag' },
    caption: {
      zh: '贯通双层板布线焊接点亮（0/92 DRC 违规）、SolidWorks 61 件零干涉自锁丝杠机械爪、21 帧棋盘格 0.81 px 重投影标定，以及 1,137 帧零丢帧 1.3 ms/帧视觉检测。',
      en: 'End-to-end physical validation: soldered PCB (0/92 DRC), SolidWorks 61-part zero-interference self-locking gripper, 0.81 px RMS calibration, and 1,137-frame 1.3 ms/frame tracking.',
    },
  },
];

// Spotlight Verified 5-Platform Self-Media Growth (2,980+ Fans / 35K+ Likes) & 3D/AI Media Pipelines
export const CREATIVE_HIGHLIGHTS = [
  {
    pill: { zh: '2,980+ 粉丝 · 3.5 万+ 赞', en: '2,980+ Fans · 35K+ Likes', cls: 'pill-crimson' },
    title: { zh: '全平台科技与 AI 自媒体矩阵（十四四十柿子）', en: 'Cross-Platform Tech & AI Creator Matrix (十四四十柿子)' },
    desc: {
      zh: '覆盖快手、抖音、小红书、B站、YouTube、微信视频号、X、微博等 8+ 渠道：快手 1,500+ 粉 / 1.24 万赞（《记得锁门》登快手热榜 17.26 万播）；抖音 879 粉（7日 +189）/ 9,410 赞 / 周播 4.49 万（单条 1.09 万播）；小红书 385 粉 / 7,739 赞藏（置顶开源笔记单条 2,450 赞）；B站合计 184 粉 / 5,605 赞；YouTube 31 订 / 3.22 万+ 播（单条最高 29,523 播）。',
      en: 'Active across 8+ CN & global platforms: Kuaishou 1.5K+ fans / 12.4K likes (172.6K hot-list hit); Douyin 879 fans (+189 7d) / 9,410 likes (44.9K 7d views, 10.9K hit); Xiaohongshu 385 fans / 7,739 likes & saves (2,450 likes on pinned OSS note); Bilibili 184 fans / 5,605 likes; YouTube 31 subs / 32.2K+ views (29.5K peak).',
    },
  },
  {
    pill: { zh: '3D 世界 & 4K60 影像管线', en: '3D World & 4K60 Media Pipeline', cls: 'pill-cobalt' },
    title: { zh: '北交大 1:2 3D 实景校园、Blender/Remotion 与 AI 影像工业化', en: 'BJTU 1:2 3D Campus, Blender/Remotion & AI Video Production' },
    desc: {
      zh: '基于 OSM 坐标 1:2 复刻北交大 3D 校园浮岛（1.68 MiB GLB，WowLand 554 次游玩）；沉淀 Blender 5.2 / Remotion / AI 影像工业化管线及自研 ONNX+光流零黑边锁头稳像引擎 suotou_engine，稳定产出原生 4K60 MV 与爆款科技短片。',
      en: 'Built 1:2 OSM-accurate BJTU 3D campus world (1.68 MiB GLB, 554 WowLand plays), alongside Blender 5.2 / Remotion / AI animation pipelines and zero-border NVENC head-lock engine suotou_engine.',
    },
  },
];

export const CHANNELS = [
  {
    platform: { zh: '快手（主号）', en: 'Kuaishou (Main)' },
    handle: '十四四十柿子 · 快手号 3599790979',
    stat: { zh: '1,500+ 粉 · 1.24 万赞 · 热榜单条 17.26 万播', en: '1.5K+ Fans · 12.4K Likes · 172.6K Hot-List Hit' },
    url: 'https://www.kuaishou.com/profile/3xwi3c9nzbg3df6',
  },
  {
    platform: { zh: '抖音（主号）', en: 'Douyin (Main)' },
    handle: '十四四十柿子 · 抖音号 55122247818',
    stat: { zh: '879 粉（7日 +189）· 9,410 赞 · 周播 4.49 万', en: '879 Fans (+189 7d) · 9,410 Likes · 44.9K 7d Views' },
    url: 'https://v.douyin.com/MkoKs8jEjmw/',
  },
  {
    platform: { zh: '小红书（主号）', en: 'Xiaohongshu (Rednote)' },
    handle: '十四四十柿子 · 小红书号 95055617499',
    stat: { zh: '385 粉 · 7,739 赞藏 · 置顶开源笔记 2,450 赞', en: '385 Fans · 7,739 Likes & Saves · 2,450-Like OSS Note' },
    url: '',
  },
  {
    platform: { zh: '哔哩哔哩（全矩阵）', en: 'Bilibili (Network)' },
    handle: '十四四十柿子 · UID 3747589977542186',
    stat: { zh: '合计 184 粉 · 5,605 赞（主号 154 粉 / 5,248 赞）', en: '184 Total Fans · 5,605 Likes (Main 154 / 5,248)' },
    url: 'https://space.bilibili.com/3747589977542186',
  },
  {
    platform: { zh: 'YouTube（海外双频道）', en: 'YouTube Channels' },
    handle: '@xinglingwang-o8r · @wang-v9x9f',
    stat: { zh: '31 订阅 · 3.22 万+ 播放 · 单条最高 29,523 播', en: '31 Subs · 32.2K+ Views · 29,523-View Peak' },
    url: 'https://www.youtube.com/@xinglingwang-o8r',
  },
  {
    platform: { zh: 'GitHub & X', en: 'GitHub & X' },
    handle: 'github.com/shisisishi · @shisisisshizi',
    stat: { zh: '8 个精选公开仓库 · 70★ / 23 Forks · 海外开源传播', en: '8 Curated Public Repos · 70★ / 23 Forks · Global OSS' },
    url: 'https://github.com/shisisishi',
  },
];

export const FEATURED_WORKS = [
  {
    title: { zh: '《NVIDIA 仁勳傳 · 熹妃回宫》AI 创意短片', en: 'NVIDIA Viral AI Parody Short' },
    meta: 'YouTube @wang-v9x9f · 29,523 views',
    tag: 'YouTube ↗',
    url: 'https://youtu.be/kGp3UfHXbqk',
  },
  {
    title: { zh: '《Shape of You》15 秒一镜到底像素循环', en: 'Shape of You — 15s One-Take Voxel Loop' },
    meta: 'YouTube @xinglingwang-o8r · 1,418 views',
    tag: 'YouTube ↗',
    url: 'https://youtu.be/9bPxzD4VzPc',
  },
  {
    title: { zh: '《Counting Stars》原生 4K60 Blender MC 动画', en: 'Counting Stars — Native 4K60 Blender MV' },
    meta: 'Bilibili BV1AgmZzBEiF · 3840×3840 master',
    tag: 'Bilibili ↗',
    url: 'https://www.bilibili.com/video/BV1AgmZzBEiF/',
  },
  {
    title: { zh: '《武松打虎》Astra 6.3 + Kling 4.5 动作短片', en: 'Wu Song vs. Tiger (Astra6.3 + Kling 4.5)' },
    meta: 'Bilibili BV11CSwzsE2Q · 567 views · 14 favs',
    tag: 'Bilibili ↗',
    url: 'https://www.bilibili.com/video/BV11CSwzsE2Q/',
  },
  {
    title: { zh: '开源本地微信待办工作台演示视频', en: 'Local Open-Source WeChat To-Do Studio Demo' },
    meta: 'YouTube · 67★ wechat-agent-bridge',
    tag: 'OSS Demo ↗',
    url: 'https://youtu.be/E8_KDKB92Hk',
  },
  {
    title: { zh: 'Glama.ai 全球 MCP 目录收录页', en: 'Glama.ai Global MCP Registry Listing' },
    meta: '14-Tool Read-Only WeChat MCP Server',
    tag: 'MCP Registry ↗',
    url: 'https://glama.ai/mcp/servers/shisisishi/wechat-agent-bridge',
  },
];

export const HONORS = [
  {
    pill: { zh: '一等奖 · 10 万融资', en: '1st Prize · ¥100K', cls: 'pill-crimson' },
    text: {
      zh: '<b>Rebuild-Z × GEIA S3 2026 北京 48h 具身智能黑客松一等奖</b> —— 核心交付 VISION ONE 智能眼镜 + 灵巧手 6-DoF 遥操原型，获 Snapmaker U1 官方专题采访，项目已获 <b>10 万元融资</b>并推动小程序 Memory eXe v1.1.0 过审上线。',
      en: '<b>Rebuild-Z × GEIA S3 2026 Beijing 48h Embodied AI Hackathon — First Prize</b> — Delivered VISION ONE smart glasses + 6-DoF hand teleop; Snapmaker U1 interview, <b>¥100K funded</b>, and Memory eXe v1.1.0 live on WeChat.',
    },
    date: '2026.12',
  },
  {
    pill: { zh: '全满贯', en: '5/5 Slam', cls: 'pill-cobalt' },
    text: {
      zh: '<b>BNGU RoboMaster 机器人战队秋招五组考核全满贯</b> —— 一次性通关电控、视觉、硬件 PCB、机械结构与运营全部五组考核，成为电控 + 运营双线正式队员并获实验室独立工位。',
      en: '<b>BNGU RoboMaster Robotics Team — All-5-Track Assessment Grand Slam</b> — Cleared Embedded, Vision, 2-Layer PCB, Mechanical CAD, and Brand Ops to become a dual-track member.',
    },
    date: '2026.10',
  },
  {
    pill: { zh: '院级冠军', en: 'Champion', cls: 'pill-crimson' },
    text: {
      zh: '<b>2026「自华杯」新生辩论赛院级冠军</b> —— 担任主力正方三辩，撰写全局立论框架与三辩作战手册并独立开发《辩论手记》桌面软件，具备高密度技术路演 Pitch 与控场能力。',
      en: '<b>2026 "Zihua Cup" Freshman Debate Tournament — School-Level Champion</b> — Affirmative 3rd Speaker; built Debate Notes desktop app; sharp technical pitching and stage presence.',
    },
    date: '2026.11',
  },
  {
    pill: { zh: '校赛双奖', en: 'Dual Bronze', cls: 'pill-navy' },
    text: {
      zh: '<b>2026「外研社·国才杯」全国大学生外语能力大赛校赛双铜奖</b> —— 获英语笔译与综合能力双铜奖，具备一手英文技术文档研读、双语开源维护与全球产品本地化能力。',
      en: '<b>2026 FLTRP · ETIC Cup National English Competition — Dual Bronze Awards</b> — Translation & Comprehensive tracks; fluent bilingual engineering docs & global product localization.',
    },
    date: '2026.10',
  },
];

// Streamlined, grounded 3-column tech stack (zero buzzword wall, zero mini-games)
export const SKILL_CARDS = [
  {
    crimson: true,
    title: { zh: '嵌入式与硬件', en: 'Embedded & Hardware' },
    body: {
      zh: 'C · STM32（HAL / CAN / PWM / PID）· 双层 PCB（立创 EDA / KiCad）· SolidWorks · 3D 打印',
      en: 'C · STM32 (HAL / CAN / PWM / PID) · 2-Layer PCB (EasyEDA Pro / KiCad) · SolidWorks · 3D Printing',
    },
  },
  {
    crimson: false,
    title: { zh: 'AI 视觉与软件全栈', en: 'AI Vision & Full-Stack Software' },
    body: {
      zh: 'Python · OpenCV / ONNX 端侧推理 · Android / 微信小程序 · MCP / 多 Agent 工程 · Node.js / TypeScript',
      en: 'Python · OpenCV / ONNX Edge Inference · Android / WeChat Mini-Program · MCP / Multi-Agent Engineering · Node.js / TypeScript',
    },
  },
  {
    crimson: true,
    title: { zh: '商业化与自媒体增长', en: 'Commercialization & Creator Growth' },
    body: {
      zh: '0→1 产品原型与履约闭环 · AI 影像与 3D 渲染（Blender / Remotion）· 全平台自媒体运营与路演 Pitch',
      en: '0-to-1 Product Prototyping & Fulfillment · AI Video & 3D Rendering (Blender / Remotion) · Multi-Platform Creator Ops & Pitching',
    },
  },
];

export const EXEC_BANNER = {
  zh: {
    title: '硬科技 × AI 共创即战力（从 0 到 1 硬件原型 + 开源 + 自媒体增长闭环）',
    body: '兼顾<b>底层硬件动手能力</b>（双层 PCB 打样、焊接点亮、结构装配、MCU 闭环固件）、<b>端侧 AI 与本机 Agent 工具链效率</b>（已获 10 万融资的智能眼镜原型 + 67★ 开源社区 + 过审小程序）与<b>全平台自媒体增长实绩</b>（累计 2,980+ 粉丝 / 3.5 万+ 获赞、快手热榜 17.26 万播、小红书置顶开源笔记 2,450 赞、YouTube 单条 2.95 万播）。欢迎硬科技创业团队、高校创新实验室与训练营导师随时交流！',
  },
  en: {
    title: 'Hard-Tech × AI Execution Readiness (0-to-1 Hardware, Open Source & Creator Growth)',
    body: 'Combining <b>hands-on hardware ownership</b> (2-layer PCBs, soldering, CAD, closed-loop MCU firmware), <b>Edge-AI & local-first Agent engineering</b> (¥100K-funded smart glasses prototype, 67★ OSS flagship, approved WeChat Mini-Program), and <b>proven multi-platform growth</b> (2,980+ fans, 35K+ likes & saves, 172.6K Kuaishou hot-list hit, 2,450-like XHS OSS note, 29.5K YouTube peak). Open to founding teams, research labs, and hard-tech mentors.',
  },
};
