export const content = {
  nav: {
    about: { zh: '关于', en: 'About' },
    experience: { zh: '经历', en: 'Experience' },
    works: { zh: '作品', en: 'Works' },
    contact: { zh: '联系', en: 'Contact' },
  },
  hero: {
    nameEn: 'Wang Yuling',
    nameZh: '王钰玲',
    subtitleZh: '产品 · 市场运营',
    subtitleEn: 'Product & Marketing Operations',
    taglineZh: '用 AI 重新定义内容生产的可能',
    taglineEn: 'Redefining content creation with AI',
    scrollHint: { zh: '向下滚动', en: 'Scroll down' },
  },
  about: {
    sectionLabel: { zh: '// 关于', en: '// About' },
    bio: {
      zh: '就读于重庆移通学院财务管理专业,GPA 3.82,专业前 5%。在 AI 内容生产、社群运营与前端开发的交叉地带探索,相信工具的边界就是创造力的边界。实习期间主导从 0 搭建 AI 美学账号,单篇内容播放量突破 10 万;独立完成两个前端项目并部署上线。持续学习,持续交付。',
      en: 'Finance major at Chongqing Yitong University, GPA 3.82, top 5% of class. I explore the intersection of AI content production, community operations, and front-end development — believing the limits of tools are the limits of creativity. During my internship, I led a zero-to-one AI aesthetics account with 100K+ views on a single post. I independently built and deployed two front-end projects. Continuous learning, continuous delivery.',
    },
    stats: [
      { value: 100000, suffix: '+', labelZh: '单篇播放量', labelEn: 'Single post views' },
      { value: 100, suffix: '+', labelZh: '本地商家商单', labelEn: 'Brand deals closed' },
      { value: 8, suffix: '', labelZh: '服务品牌客户', labelEn: 'Brands served' },
      { value: 3.82, suffix: '', labelZh: 'GPA / 专业前 5%', labelEn: 'GPA / Top 5%' },
    ],
  },
  experience: {
    sectionLabel: { zh: '// 经历', en: '// Experience' },
    items: [
      {
        period: '2025.09 — 2025.12',
        titleZh: 'AI 产品运营实习生',
        titleEn: 'AI Product Operations Intern',
        companyZh: '百都科技',
        companyEn: 'Baidu Tech',
        pointsZh: [
          '用 Midjourney + ComfyUI 搭建批量出图工作流,日均 100+ 张交付',
          '服务玩偶、家具、装修、汽车等 7–8 家品牌客户',
          '主导公司小红书 AI 美学账号从 0 到 1,粉丝 500+,单篇爆款点赞 3w+、播放 10w+',
          '独立完成 6–7 单品牌定制商单,沉淀多行业 AIGC 视觉交付 SOP',
        ],
        pointsEn: [
          'Built batch image generation workflow with Midjourney + ComfyUI, delivering 100+ images/day',
          'Served 7–8 brand clients across toys, furniture, décor, and automotive',
          'Led Xiaohongshu AI aesthetics account from 0 to 500+ followers; one post hit 30K likes and 100K views',
          'Completed 6–7 custom brand commercial orders; documented multi-industry AIGC delivery SOP',
        ],
      },
      {
        period: '2026.04 — 2026.05',
        titleZh: 'AI 辅助前端开发项目',
        titleEn: 'AI-Assisted Front-End Projects',
        companyZh: '个人项目',
        companyEn: 'Personal Projects',
        pointsZh: [
          '独立使用 Claude Code、Codex 完成两个前端网站的开发与上线',
          '实现 GSAP ScrollTrigger + Canvas 粒子 + 鼠标视差 + 滚动驱动视频等复杂动效',
          '部署至 GitHub Pages,持续迭代',
        ],
        pointsEn: [
          'Independently built and deployed two front-end websites using Claude Code and Codex',
          'Implemented GSAP ScrollTrigger, Canvas particles, mouse parallax, and scroll-driven video',
          'Deployed to GitHub Pages with continuous iteration',
        ],
        links: [
          { label: 'yuling-portfolio', url: 'https://jsnhflex-lgtm.github.io/yuling-portfolio/' },
          { label: 'orbital-index', url: 'https://jsnhflex-lgtm.github.io/orbital-index/' },
        ],
      },
      {
        period: '2024.03 — 至今',
        titleZh: '校园墙矩阵运营',
        titleEn: 'Campus Media Matrix Operations',
        companyZh: '校园自媒体',
        companyEn: 'Campus Self-Media',
        pointsZh: [
          '微信群 500+ 成员,账号矩阵覆盖 2 万+ 用户',
          '策划 520 线下活动,到场 50+ 人',
          '累计完成本地商家广告商单 100+ 单',
        ],
        pointsEn: [
          'WeChat community with 500+ members; account matrix reaching 20K+ users',
          'Organized a May 20th offline event with 50+ attendees',
          'Completed 100+ local business advertising orders',
        ],
      },
    ],
  },
  works: {
    sectionLabel: { zh: '// 作品', en: '// Works' },
    images: Array.from({ length: 21 }, (_, i) => `/works/work-${String(i + 1).padStart(2, '0')}.jpg`),
    featured: [12, 14, 16, 17, 18, 20, 21].map(n => `/works/work-${String(n).padStart(2, '0')}.jpg`),
    showcase: [
      { src: '/works/work-14.jpg', word: 'VISION' },
      { src: '/works/work-16.jpg', word: 'CRAFT' },
      { src: '/works/work-18.jpg', word: 'CULTURE' },
      { src: '/works/work-20.jpg', word: 'STORY' },
    ],
    projects: [
      {
        titleZh: 'Yuling Portfolio',
        titleEn: 'Yuling Portfolio',
        descZh: '用 AI 工具独立开发的个人作品集',
        descEn: 'Personal portfolio built independently with AI tools',
        url: 'https://jsnhflex-lgtm.github.io/yuling-portfolio/',
      },
      {
        titleZh: 'Orbital Index',
        titleEn: 'Orbital Index',
        descZh: 'GSAP + Canvas 粒子动效交互网站',
        descEn: 'Interactive site with GSAP + Canvas particle effects',
        url: 'https://jsnhflex-lgtm.github.io/orbital-index/',
      },
    ],
  },
  honors: {
    sectionLabel: { zh: '// 荣誉', en: '// Honors' },
    national: {
      titleZh: '国家级',
      titleEn: 'National',
      items: [
        { year: '2024', textZh: '全国工商企业管理技能大赛 二等奖', textEn: 'National Business Management Skills Competition — 2nd Prize' },
        { year: '2023', textZh: '国联证券杯投资理财技能大赛 优秀奖', textEn: 'Guolian Securities Cup Investment Skills Competition — Excellence Award' },
      ],
    },
    provincial: {
      titleZh: '省级',
      titleEn: 'Provincial',
      items: [
        { year: '2025', textZh: '商科科技大赛 三等奖', textEn: 'Business & Technology Competition — 3rd Prize' },
        { year: '2026', textZh: '全国大学生商务英语大赛 一等奖', textEn: 'National Business English Competition — 1st Prize' },
      ],
    },
    school: {
      titleZh: '校级',
      titleEn: 'School',
      items: [
        { year: '2025', textZh: '企业竞争模拟大赛 校级一等奖', textEn: 'Business Simulation Competition — School 1st Prize' },
      ],
    },
  },
  skills: {
    sectionLabel: { zh: '// 技能', en: '// Skills' },
    groups: [
      {
        titleZh: 'AI 工具',
        titleEn: 'AI Tools',
        items: ['Midjourney', 'ComfyUI', 'Nano Banana', 'Figma', 'Claude Code', 'Codex'],
      },
      {
        titleZh: '财务',
        titleEn: 'Finance',
        items: ['初级会计资格证 / CPA Junior', '用友财务软件', 'DCF 建模', '杜邦分析'],
      },
      {
        titleZh: '数据',
        titleEn: 'Data',
        items: ['Excel 数据透视', 'DCF / 杜邦', '商业分析报告'],
      },
      {
        titleZh: '语言 & 其他',
        titleEn: 'Language & Others',
        items: ['英语 CET-4', '普通话二甲', 'C1 驾驶证', '1+X 职业技能证书'],
      },
    ],
  },
  contact: {
    sectionLabel: { zh: '// 联系', en: '// Contact' },
    headlineZh: '保持联系',
    headlineEn: "Let's talk.",
    phone: '13668402642',
    email: '3020983579@qq.com',
    wechatHint: { zh: '微信扫码添加', en: 'Add me on WeChat' },
  },
  footer: {
    copy: '© 2026 Wang Yuling',
    built: 'Designed with AI · Built with Claude Code · 2026',
  },
}
