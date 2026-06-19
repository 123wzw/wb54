export const defaultResume = {
  personalInfo: {
    name: '张三',
    title: '高级前端工程师',
    email: 'zhangsan@example.com',
    phone: '138-0000-0000',
    location: '北京市朝阳区',
    website: 'https://zhangsan.dev',
    github: 'https://github.com/zhangsan',
    linkedin: 'https://linkedin.com/in/zhangsan',
    qrCode: 'https://zhangsan.dev',
    summary: '拥有5年以上前端开发经验，精通React、Vue等主流框架，对性能优化和用户体验有深入研究。热爱技术，善于解决复杂问题，具备良好的团队协作能力。'
  },
  education: [
    {
      id: '1',
      school: '北京大学',
      degree: '硕士',
      major: '计算机科学与技术',
      startDate: '2016-09',
      endDate: '2019-06',
      description: 'GPA: 3.8/4.0，获得国家奖学金'
    },
    {
      id: '2',
      school: '清华大学',
      degree: '学士',
      major: '软件工程',
      startDate: '2012-09',
      endDate: '2016-06',
      description: '优秀毕业生，担任计算机协会技术部部长'
    }
  ],
  experience: [
    {
      id: '1',
      company: '阿里巴巴',
      position: '高级前端工程师',
      startDate: '2021-03',
      endDate: '至今',
      description: '负责淘宝首页性能优化，页面加载速度提升40%\n主导设计系统建设，统一团队组件规范\n带教3名初级工程师，提升团队整体技术水平'
    },
    {
      id: '2',
      company: '字节跳动',
      position: '前端工程师',
      startDate: '2019-07',
      endDate: '2021-02',
      description: '参与抖音电商核心模块开发，日活用户超千万\n优化复杂列表渲染性能，帧率稳定在60fps\n推动前端工程化建设，搭建CI/CD流水线'
    }
  ],
  skills: [
    { id: '1', name: 'JavaScript/TypeScript', level: 95 },
    { id: '2', name: 'React/Vue', level: 90 },
    { id: '3', name: 'Node.js', level: 85 },
    { id: '4', name: '性能优化', level: 88 },
    { id: '5', name: 'Webpack/Vite', level: 80 },
    { id: '6', name: 'CSS/ TailwindCSS', level: 92 }
  ],
  projects: [
    {
      id: '1',
      name: '企业级设计系统',
      role: '技术负责人',
      startDate: '2022-01',
      endDate: '2022-12',
      description: '从零搭建企业级组件库，包含50+基础组件和业务组件\n支持主题定制，适配多端展示\n被公司10+产品线采用，提升开发效率60%',
      technologies: 'React, TypeScript, Storybook, Rollup'
    },
    {
      id: '2',
      name: '实时数据可视化平台',
      role: '核心开发',
      startDate: '2020-06',
      endDate: '2021-01',
      description: '基于WebGL实现百万级数据点实时渲染\n支持多维度数据分析和交互\n日均处理数据量达10TB',
      technologies: 'Vue, D3.js, WebGL, WebSocket'
    }
  ],
  languages: [
    { id: '1', name: '中文', level: '母语' },
    { id: '2', name: '英语', level: '流利 (CET-6: 580)' }
  ],
  certifications: [
    { id: '1', name: 'AWS Certified Solutions Architect', date: '2023-03' },
    { id: '2', name: 'Google Cloud Professional Developer', date: '2022-08' }
  ]
}
