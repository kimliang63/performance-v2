(function () {
  'use strict';

  const page = document.body.dataset.page;
  const formPage = page === 'goal' || page === 'eval';
  const app = document.querySelector('.mp-app');
  const content = document.getElementById('mp-content');
  const footer = document.getElementById('mp-footer');
  const personDrawer = document.getElementById('mp-person-drawer');
  const mask = document.getElementById('mp-mask');
  const toast = document.getElementById('mp-toast');
  const englishPreview = formPage && new URLSearchParams(location.search).get('lang') === 'en';
  const englishGoalPreview = page === 'goal' && englishPreview;
  const languageToggle = app.querySelector('[data-language-toggle]');
  if (languageToggle) {
    const label = englishPreview ? 'Switch to Chinese' : '切换到英文';
    languageToggle.textContent = englishPreview ? '中文' : 'EN';
    languageToggle.setAttribute('aria-label', label);
    languageToggle.title = label;
  }
  function goalText(zh, en) { return englishPreview ? en : zh; }
  const employee = { id: 'self', name: '张明', dept: '产品部', title: '高级产品经理', cycle: '2026年Q2' };
  const grades = ['超出预期', '符合预期+', '符合预期', '符合预期-', '低于预期'];
  const goals = [
    { id: 'g1', module: 'KPI', name: '资源利用率（通用）', type: 'quant', weight: 5, unit: '%', challenge: 110, target: 105, baseline: 100, ruleFormula: 'IF(实际>=挑战,120,IF(实际>=目标,100,IF(实际>=保底,80,0)))', desc: '人员实际工作量饱和情况', actual: '108', result: '100', selfGrade: '符合预期+', indirectGrade: '符合预期+', directGrade: '符合预期+' },
    { id: 'g2', module: 'KPI', name: 'HRAS UAT用户验收首次通过率', type: 'quant', weight: 10, unit: '%', challenge: 100, target: 98, baseline: 95, ruleFormula: 'IF(实际>=挑战,120,IF(实际>=目标,100,IF(实际>=保底,80,0)))', desc: '需求首次业务验收通过的概率', actual: '97', result: '80', selfGrade: '符合预期', indirectGrade: '符合预期', directGrade: '符合预期' },
    { id: 'g3', module: 'KPI', name: 'HRAS需求评审及时率', type: 'quant', weight: 15, unit: '%', challenge: 100, target: 98, baseline: 95, ruleFormula: 'IF(实际>=挑战,120,IF(实际>=目标,100,IF(实际>=保底,80,0)))', desc: '迭代版本评审的及时性情况', actual: '96', result: '80', selfGrade: '符合预期', indirectGrade: '符合预期', directGrade: '符合预期' },
    { id: 'g4', module: 'KPA', name: 'HRAS产品管理规范', type: 'qual', weight: 10, desc: '1、需求管理流程遵从规范（受理-澄清-方案-业务内审-技术评审-研发交付-产品验收-用户验收）\n2、产品需求规范（需求池需求管理、文档规范）\n3、迭代火车管理规范\n4、周会/月会前事项准时完成更新', std2: '完成部分规范制定', std3: '4项规范全部符合，遵从度≥95%', std4: '超预期完成，并形成最佳实践', completion: '4项规范全部符合', selfGrade: '符合预期+', indirectGrade: '符合预期+', directGrade: '符合预期+' },
    { id: 'g5', module: 'KPA', name: '【产品设计】日常滚动需求响应', type: 'qual', weight: 10, desc: '根据业务日会需求优先级，滚动响应日常需求，输出产品解决方案，计划事项如下：\n05/18 已完成GOFO6月双周上半月迭代需求评审：费控系统对接需求、签字报表支持按薪酬制度区分\n06/12 完成GOFO6月双周上半月迭代需求验收', std2: '完成部分迭代需求响应', std3: '按时完成全部GOFO迭代需求响应', std4: '主动识别并解决关联问题', completion: '按时完成GOFO迭代', selfGrade: '符合预期+', indirectGrade: '符合预期+', directGrade: '符合预期+' },
    { id: 'g6', module: 'KPA', name: '【产品设计】HR ONE 绩效重构事项推进', type: 'qual', weight: 25, desc: '计划事项：\n06-10 输出AI+绩效核心用户页面原型，给新哥、蔡老师汇报整体内容，并确认后续版本页面落地方式\n06-19 完成绩效版本4（考核活动管理）需求内审\n06-24 完成绩效版本4（考核活动管理）需求评审', std2: '完成部分里程碑节点', std3: '3个里程碑节点按时交付', std4: '提前交付并通过评审', completion: '3个里程碑按时交付', selfGrade: '符合预期+', indirectGrade: '符合预期+', directGrade: '符合预期+' },
    { id: 'g7', module: 'KPA', name: '【应用探索】AI应用项目探索与落地推广', type: 'qual', weight: 25, desc: '06-05 输出ASSC采购侧AI项目管理应用1.0版本（登录、项目管理、节点管理），进行测试试用阶段\n06-12 对接LBU AI 应用场景需求，启动第一个试点应用落地\n06-26 完成ASSC采购侧AI项目管理应用1.1版本（私聊/群聊场景的对话式更新项目、节点进度）', std2: '完成部分版本迭代', std3: '3个版本迭代按时发布', std4: '发布并获得业务正向反馈', completion: '3个版本按时发布', selfGrade: '符合预期+', indirectGrade: '符合预期+', directGrade: '符合预期+' }
  ];
  const relatedPeople = [
    { id: 'supervisor', group: '上级目标', name: '刘敏', dept: '产品中心', title: '产品副总裁', goals: [
      { id: 'supervisor-kpi', module: 'KPI', name: '产品线项目交付达成率', type: 'quant', weight: 40, unit: '%', challenge: 100, target: 95, baseline: 90 },
      { id: 'supervisor-kpa', module: 'KPA', name: '产品战略规划与关键项目推进', type: 'qual', weight: 60, desc: '完成季度产品规划，并推动关键项目按计划落地。' }
    ] },
    { id: 'subordinate-1', group: '下属目标', name: '李华', dept: '产品部', title: '产品经理', evalStatus: '待评分', goals: [
      { id: 'subordinate-1-kpi', module: 'KPI', name: '产品迭代按期交付率', type: 'quant', weight: 40, unit: '%', challenge: 100, target: 95, baseline: 90, actual: '96', desc: '按计划完成产品迭代交付。' },
      { id: 'subordinate-1-kpa', module: 'KPA', name: '核心流程体验优化', type: 'qual', weight: 60, desc: '完成核心流程体验问题梳理、方案设计和上线验证。', completion: '已完成关键流程梳理和上线验证。', selfGrade: '符合预期+' }
    ] },
    { id: 'subordinate-2', group: '下属目标', name: '周杰', dept: '研发部', title: '高级工程师', evalStatus: '已评分', goals: [
      { id: 'subordinate-2-kpi', module: 'KPI', name: '需求交付及时率', type: 'quant', weight: 60, unit: '%', challenge: 100, target: 95, baseline: 90, actual: '94', desc: '统计本周期按时交付的研发需求。' },
      { id: 'subordinate-2-kpa', module: 'KPA', name: '交付质量改进专项', type: 'qual', weight: 40, desc: '完成关键缺陷复盘，落实质量改进措施。', completion: '完成高频问题复盘并实施改进。', selfGrade: '符合预期' }
    ] }
  ];
  const defaultRule = 'IF(实际>=挑战,120,IF(实际>=目标,100,IF(实际>=保底,80,0)))';
  const indicatorLibrary = [
    { id: 'kpi1', name: '资源利用率（通用）', module: 'KPI', type: 'quant', nature: '正向', category: '效率', categoryId: 'efficiency', unit: '%', target: 100, challenge: 120, baseline: 80, desc: '人员的实际工作量饱和情况，数据来源：Devops' },
    { id: 'kpi2', name: 'HRASUAT用户验收首次通过率(产品)', module: 'KPI', type: 'quant', nature: '正向', category: '质量', categoryId: 'quality', unit: '%', target: 100, challenge: 120, baseline: 80, desc: '需求首次业务验收通过的概率' },
    { id: 'kpi3', name: 'HRAS需求评审及时率(产品)', module: 'KPI', type: 'quant', nature: '正向', category: '效率', categoryId: 'efficiency', unit: '%', target: 100, challenge: 120, baseline: 80, desc: '迭代版本评审的及时性情况' },
    { id: 'kpi4', name: '项目按时交付率', module: 'KPI', type: 'quant', nature: '正向', category: '效率', categoryId: 'efficiency', unit: '%', target: 100, challenge: 120, baseline: 80, desc: '衡量项目按时交付情况' },
    { id: 'kpi5', name: '客户满意度评分', module: 'KPI', type: 'quant', nature: '正向', category: '质量', categoryId: 'quality', unit: '分', target: 100, challenge: 120, baseline: 80, desc: '衡量客户满意度指标' },
    { id: 'kpi6', name: '产品迭代完成率', module: 'KPI', type: 'quant', nature: '正向', category: '效率', categoryId: 'efficiency', unit: '%', target: 100, challenge: 120, baseline: 80, desc: '衡量产品迭代计划完成率' },
    { id: 'kpi7', name: '代码缺陷密度', module: 'KPI', type: 'quant', nature: '负向', category: '质量', categoryId: 'quality', unit: '个/千行', target: 100, challenge: 120, baseline: 80, desc: '每千行代码的缺陷数量，越低越好' },
    { id: 'kpi8', name: '运营成本节约率', module: 'KPI', type: 'quant', nature: '正向', category: '成本', categoryId: 'cost', unit: '%', target: 100, challenge: 120, baseline: 80, desc: '实际成本相对预算的节约比例' },
    { id: 'kpi9', name: '产品管理规范', module: 'KPA', type: 'qual', nature: '正向', category: '协作', categoryId: 'collaboration', unit: '-', desc: '需求管理流程规范性和文档完整性' },
    { id: 'kpi10', name: '创新方案提交数', module: 'KPI', type: 'quant', nature: '正向', category: '创新', categoryId: 'innovation', unit: '个', target: 100, challenge: 120, baseline: 80, desc: '期内提交的创新方案或改进建议数量' },
    { id: 'kpi11', name: '跨部门协作评分', module: 'KPA', type: 'qual', nature: '正向', category: '协作', categoryId: 'collaboration', unit: '分', desc: '由协作部门对协作响应速度和质量的综合评价' }
  ];
  const indicatorCategoryTree = [
    { id: 'finance', name: '财务指标', children: [{ id: 'cost', name: '成本类' }] },
    { id: 'process', name: '内部流程', children: [
      { id: 'efficiency', name: '效率指标' },
      { id: 'quality', name: '质量指标' },
      { id: 'collaboration', name: '协作指标' }
    ] },
    { id: 'growth', name: '学习成长', children: [{ id: 'innovation', name: '创新能力' }] }
  ];
  const historyGoals = {
    '2026年5月': goals.map(function (goal) { return Object.assign({}, goal); }),
    '2026年4月': goals.map(function (goal) { return Object.assign({}, goal, { desc: goal.type === 'qual' ? '按计划完成' + goal.name + '的目标要求' : goal.desc }); }),
    '2026年3月': goals.map(function (goal) { return Object.assign({}, goal, { desc: goal.type === 'qual' ? goal.name + '的阶段性完成要求' : goal.desc }); })
  };
  const historyPeriods = Array.from({ length: 12 }, function (_, index) {
    const date = new Date(2026, 4 - index, 1);
    return date.getFullYear() + '年' + (date.getMonth() + 1) + '月';
  });
  const historyYears = Array.from(new Set(historyPeriods.map(function (period) { return period.slice(0, 4); })));
  const goalPeriodData = {
    '2026-Q1': {
      self: [
        { id: 'archive-2026q1-kpi', module: 'KPI', name: '需求评审按期完成率', type: 'quant', weight: 40, unit: '%', challenge: 100, target: 95, baseline: 90 },
        { id: 'archive-2026q1-kpa', module: 'KPA', name: '绩效方案设计与评审', type: 'qual', weight: 60, desc: '完成季度绩效方案设计与业务评审。' }
      ],
      supervisor: [{ id: 'archive-2026q1-supervisor', module: 'KPA', name: '产品线季度规划落地', type: 'qual', weight: 100, desc: '推动季度产品规划与重点项目落地。' }],
      'subordinate-1': [{ id: 'archive-2026q1-sub1', module: 'KPI', name: '迭代交付及时率', type: 'quant', weight: 100, unit: '%', challenge: 100, target: 95, baseline: 90 }],
      'subordinate-2': [{ id: 'archive-2026q1-sub2', module: 'KPA', name: '关键模块稳定性改进', type: 'qual', weight: 100, desc: '完成关键模块缺陷复盘和稳定性改进。' }]
    },
    '2025-Q4': {
      self: [
        { id: 'archive-2025q4-kpi', module: 'KPI', name: '产品需求按期交付率', type: 'quant', weight: 50, unit: '%', challenge: 100, target: 95, baseline: 90 },
        { id: 'archive-2025q4-kpa', module: 'KPA', name: '年度产品体验优化', type: 'qual', weight: 50, desc: '完成年度重点流程体验优化与效果复盘。' }
      ],
      supervisor: [{ id: 'archive-2025q4-supervisor', module: 'KPA', name: '年度产品战略复盘', type: 'qual', weight: 100, desc: '完成产品战略复盘及下年度规划。' }],
      'subordinate-1': [{ id: 'archive-2025q4-sub1', module: 'KPI', name: '需求验收通过率', type: 'quant', weight: 100, unit: '%', challenge: 100, target: 95, baseline: 90 }],
      'subordinate-2': [{ id: 'archive-2025q4-sub2', module: 'KPA', name: '交付质量专项改进', type: 'qual', weight: 100, desc: '完成年度质量改进专项。' }]
    },
    '2024-Q4': {
      self: [{ id: 'archive-2024q4-self', module: 'KPA', name: '年度产品规划复盘', type: 'qual', weight: 100, desc: '完成年度产品规划执行情况复盘。' }]
    }
  };
  const goalYears = ['2026', '2025', '2024'];
  const goalQuarters = ['Q4', 'Q3', 'Q2', 'Q1'];
  const evalFeedback = {
    self: { initialGrade: '符合预期+', indirectComment: '跨部门协作积极，重点项目推进稳定。', directComment: '核心里程碑按期交付，建议继续提升方案复盘质量。' },
    'subordinate-1': { summary: '按计划交付产品迭代，完成核心流程优化。', initialGrade: '符合预期+', indirectComment: '需求响应及时，跨团队沟通清晰。', directComment: '关键流程优化已落地，继续关注上线后的使用效果。' },
    'subordinate-2': { summary: '完成本周期研发交付与质量改进任务。', initialGrade: '符合预期', indirectComment: '交付配合顺畅，问题响应及时。', directComment: '质量改进取得阶段成果，持续跟进长期指标。' }
  };
  const evalManagerNames = { indirect: goalText('刘敏', 'Morgan Lee'), direct: goalText('王磊', 'Ryan Wang') };
  const confirmResults = {
    g1: { actual: '108%', score: '5.4' },
    g2: { actual: '97%', score: '4.9' },
    g3: { actual: '96%', score: '4.8' },
    g4: { completion: '4项规范全部符合', grade: '符合预期' },
    g5: { completion: '按时完成GOFO 6月迭代', grade: '符合预期' },
    g6: { completion: '3个里程碑按时交付', grade: '符合预期+' },
    g7: { completion: '3个版本按时发布', grade: '符合预期+' }
  };
  const resultStorageKey = 'hrone-perf-mobile-confirm-result';
  const appealDraftKey = 'hrone-perf-mobile-appeal-draft';
  if (englishPreview) {
    document.documentElement.lang = 'en';
    document.title = page === 'goal' ? 'HR ONE · My Goals' : 'HR ONE · Performance Review';
    app.querySelector('.mp-nav h1').textContent = page === 'goal' ? 'My Goals' : 'Performance Review';
    app.querySelector('.mp-nav a').setAttribute('aria-label', 'Back');
    const people = {
      self: { name: 'Alex Chen', dept: 'Product Experience', title: 'Senior Product Manager' },
      supervisor: { name: 'Morgan Lee', dept: 'Product & Design', title: 'VP of Product' },
      'subordinate-1': { name: 'Jamie Wu', dept: 'Product Experience', title: 'Product Manager' },
      'subordinate-2': { name: 'Taylor Zhou', dept: 'Engineering Platforms', title: 'Senior Software Engineer' }
    };
    Object.assign(employee, people.self);
    employee.cycle = 'Q2 2026';
    relatedPeople.forEach(function (person) { Object.assign(person, people[person.id]); });
    const goalCopy = {
      g1: { name: 'Resource Utilization Across Product Teams', desc: 'Share of available team capacity assigned to planned work.' },
      g2: { name: 'First-Pass User Acceptance Rate for HRAS Releases', desc: 'Percentage of requirements accepted by business users on the first review.' },
      g3: { name: 'On-Time HRAS Requirements Review Rate', desc: 'Percentage of product requirements reviewed by the agreed milestone.' },
      g4: { name: 'HRAS Product Governance Standards', desc: 'Define and publish the requirements management workflow.\nMaintain product documentation and release planning standards.\nKeep weekly and monthly review materials current.' },
      g5: { name: 'Rolling Response to Business Requirements', desc: 'Review incoming requests with business partners and deliver product solutions for the highest-priority needs.\nComplete the planned GOFO release review and acceptance milestones.' },
      g6: { name: 'HR ONE Performance Redesign Milestone Delivery', desc: 'Deliver the employee-facing prototype, complete the activity management review, and secure approval for the next implementation phase.' },
      g7: { name: 'AI Application Pilot Delivery and Rollout', desc: 'Launch the procurement AI project pilot, validate the first business scenario, and release an updated conversational project tracking experience.' },
      'supervisor-kpi': { name: 'Product Portfolio Delivery Rate' },
      'supervisor-kpa': { name: 'Product Strategy and Key Initiative Execution', desc: 'Set the quarterly product direction and advance priority initiatives.' },
      'subordinate-1-kpi': { name: 'On-Time Product Release Rate', desc: 'Deliver planned product releases on schedule.' },
      'subordinate-1-kpa': { name: 'Core Workflow Experience Improvements', desc: 'Identify, design, and validate improvements to key workflows.', completion: 'Reviewed the key workflows and validated the released improvements.' },
      'subordinate-2-kpi': { name: 'On-Time Engineering Delivery Rate', desc: 'Measure the share of engineering work delivered by the agreed date.' },
      'subordinate-2-kpa': { name: 'Delivery Quality Improvement Program', desc: 'Review recurring defects and implement quality improvements.', completion: 'Reviewed recurring issues and implemented quality improvements.' },
      'archive-2026q1-kpi': { name: 'On-Time Requirements Review Rate' },
      'archive-2026q1-kpa': { name: 'Performance Plan Design and Review', desc: 'Complete plan design and business review for the quarter.' },
      'archive-2026q1-supervisor': { name: 'Quarterly Product Roadmap Delivery', desc: 'Advance the roadmap and priority projects.' },
      'archive-2026q1-sub1': { name: 'On-Time Release Delivery Rate' },
      'archive-2026q1-sub2': { name: 'Core Platform Stability Improvements', desc: 'Resolve critical issues and improve platform stability.' },
      'archive-2025q4-kpi': { name: 'On-Time Product Requirements Delivery Rate' },
      'archive-2025q4-kpa': { name: 'Annual Product Experience Improvements', desc: 'Review and improve critical product workflows.' },
      'archive-2025q4-supervisor': { name: 'Annual Product Strategy Review', desc: 'Review the annual strategy and plan next year’s priorities.' },
      'archive-2025q4-sub1': { name: 'Requirements Acceptance Rate' },
      'archive-2025q4-sub2': { name: 'Engineering Quality Improvement', desc: 'Complete the annual quality improvement program.' },
      'archive-2024q4-self': { name: 'Annual Product Planning Review', desc: 'Review the execution of the annual product plan.' }
    };
    function localizeGoal(goal) { if (goalCopy[goal.id]) Object.assign(goal, goalCopy[goal.id]); }
    goals.forEach(localizeGoal);
    relatedPeople.forEach(function (person) { person.goals.forEach(localizeGoal); });
    Object.values(goalPeriodData).forEach(function (period) { Object.values(period).forEach(function (items) { items.forEach(localizeGoal); }); });
    Object.values(historyGoals).forEach(function (items) { items.forEach(localizeGoal); });
    const categories = { cost: 'Cost', efficiency: 'Efficiency', quality: 'Quality', collaboration: 'Collaboration', innovation: 'Innovation' };
    const libraryNames = {
      kpi1: 'Resource Utilization Across Product Teams',
      kpi2: 'First-Pass User Acceptance Rate',
      kpi3: 'On-Time Requirements Review Rate',
      kpi4: 'On-Time Project Delivery Rate',
      kpi5: 'Customer Satisfaction Score',
      kpi6: 'Product Iteration Completion Rate',
      kpi7: 'Code Defect Density',
      kpi8: 'Operating Cost Savings Rate',
      kpi9: 'Product Governance Standards',
      kpi10: 'Innovation Proposals Submitted',
      kpi11: 'Cross-Functional Collaboration Score'
    };
    indicatorLibrary.forEach(function (item) {
      item.name = libraryNames[item.id];
      item.category = categories[item.categoryId];
      item.desc = 'Measure ' + item.name.toLowerCase() + ' during the selected performance period.';
      if (item.unit === '分') item.unit = 'pts';
      if (item.unit === '个') item.unit = 'items';
      if (item.unit === '个/千行') item.unit = '/KLOC';
    });
    const categoryNames = { finance: 'Financial', process: 'Internal Processes', growth: 'Learning & Growth', cost: 'Cost', efficiency: 'Efficiency', quality: 'Quality', collaboration: 'Collaboration', innovation: 'Innovation' };
    indicatorCategoryTree.forEach(function (parent) {
      parent.name = categoryNames[parent.id];
      parent.children.forEach(function (child) { child.name = categoryNames[child.id]; });
    });
    const translatedGrades = ['Exceeds Expectations', 'Above Expectations', 'Meets Expectations', 'Partially Meets Expectations', 'Below Expectations'];
    const gradeCopy = Object.fromEntries(grades.map(function (grade, index) { return [grade, translatedGrades[index]]; }));
    grades.splice(0, grades.length, ...translatedGrades);
    goals.forEach(function (goal) { if (goal.selfGrade) goal.selfGrade = gradeCopy[goal.selfGrade]; });
    relatedPeople.forEach(function (person) {
      person.goals.forEach(function (goal) { if (goal.selfGrade) goal.selfGrade = gradeCopy[goal.selfGrade]; });
    });
    Object.assign(relatedPeople.find(function (person) { return person.id === 'subordinate-1'; }), { evalStatus: 'Awaiting rating' });
    Object.assign(relatedPeople.find(function (person) { return person.id === 'subordinate-2'; }), { evalStatus: 'Rated' });
    Object.assign(evalFeedback.self, { initialGrade: gradeCopy[evalFeedback.self.initialGrade], indirectComment: 'Strong cross-functional collaboration and steady progress on key initiatives.', directComment: 'Core milestones were delivered on time. Continue improving retrospective quality.' });
    Object.assign(evalFeedback['subordinate-1'], { summary: 'Delivered planned product releases and improved the core workflow.', initialGrade: gradeCopy[evalFeedback['subordinate-1'].initialGrade], indirectComment: 'Responsive to requirements and clear in cross-team communication.', directComment: 'The workflow improvement is live. Track its impact after launch.' });
    Object.assign(evalFeedback['subordinate-2'], { summary: 'Completed engineering delivery and quality improvement work for this period.', initialGrade: gradeCopy[evalFeedback['subordinate-2'].initialGrade], indirectComment: 'Collaborated well on delivery and responded promptly to issues.', directComment: 'Quality improved this period. Continue monitoring the longer-term measures.' });
  }
  const storageKey = 'hrone-perf-mobile-' + page + (englishPreview ? '-en' : '');
  const state = {
    draft: readStorage(storageKey + '-draft') || {},
    approvalMode: new URLSearchParams(location.search).get('role') === 'indirect' ? 'indirect' : 'direct',
    scoreMode: new URLSearchParams(location.search).get('role') === 'direct' ? 'direct' : 'indirect',
    finished: formPage && !!(readStorage(storageKey + '-draft') || {})._finished,
    personId: 'self',
    evalPersonId: 'self',
    goalYear: '2026',
    goalQuarter: 'Q2',
    peopleOpen: false,
    finishedModes: { indirect: false, direct: false },
    result: readStorage(resultStorageKey),
    appealDraft: readStorage(appealDraftKey) || { reason: '', goals: [] },
    files: []
  };
  const picker = { kind: '', module: '', search: '', categoryParent: 'all', categoryChild: 'all', nature: '全部', librarySelected: new Set(), period: '2026年5月', historySelected: new Set() };
  if (page === 'goal') {
    (state.draft._added || []).forEach(function (goal) { goals.push(goal); });
    const deleted = state.draft._deleted || [];
    for (let index = goals.length - 1; index >= 0; index--) {
      if (deleted.includes(goals[index].id)) goals.splice(index, 1);
    }
  }
  let toastTimer;
  let goalSaveTimer;

  function readStorage(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch (_) { return null; }
  }
  function saveDraft() {
    if (formPage) {
      clearTimeout(goalSaveTimer);
      state.saving = page === 'eval' ? !state.finished : isEditableGoalView();
      updateFormSubmitButton();
    }
    try { localStorage.setItem(storageKey + '-draft', JSON.stringify(state.draft)); } catch (_) { /* Browser storage may be disabled. */ }
    if (formPage && state.saving) {
      goalSaveTimer = setTimeout(function () {
        state.saving = false;
        updateFormSubmitButton();
      }, 650);
    }
  }
  function updateFormSubmitButton() {
    const button = footer.querySelector('[data-action="' + (page === 'eval' ? 'submit-eval' : 'submit-goal') + '"]');
    if (!button) return;
    button.textContent = state.saving ? goalText('自动保存中...', 'Saving...') : goalText('提交', 'Submit');
    button.disabled = !!state.saving;
    button.setAttribute('aria-busy', String(!!state.saving));
  }
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[character];
    });
  }
  function goalValue(goal, key) {
    return state.draft[goal.id] && state.draft[goal.id][key] !== undefined ? state.draft[goal.id][key] : goal[key];
  }
  function isOwnGoalView() { return state.personId === 'self'; }
  function goalPeriodKey() { return state.goalYear + '-' + state.goalQuarter; }
  function goalPeriodLabel() { return englishGoalPreview ? state.goalQuarter + ' ' + state.goalYear : state.goalYear + '年' + state.goalQuarter; }
  function goalCountText(count) { return englishPreview ? count + ' ' + (count === 1 ? 'goal' : 'goals') : count + '个目标'; }
  function historyMonthLabel(period) {
    const month = Number(period.match(/年(\d+)月$/)[1]);
    return englishGoalPreview ? new Intl.DateTimeFormat('en-US', { month: 'short' }).format(new Date(2026, month - 1, 1)) : month + '月';
  }
  function isCurrentGoalPeriod() { return goalPeriodKey() === '2026-Q2'; }
  function isEditableGoalView() { return isOwnGoalView() && isCurrentGoalPeriod() && !state.finished; }
  function goalStatusFor(personId) { return personId === 'self' && isCurrentGoalPeriod() ? goalText('制定中', 'In progress') : goalText('已生效', 'Active'); }
  function goalPerson() { return relatedPeople.find(function (person) { return person.id === state.personId; }) || employee; }
  function goalViewGoals() {
    if (isCurrentGoalPeriod()) return isOwnGoalView() ? goals : goalPerson().goals;
    const period = goalPeriodData[goalPeriodKey()] || {};
    return period[state.personId] || [];
  }
  function isOwnEvalView() { return state.evalPersonId === 'self'; }
  function evalPerson() { return relatedPeople.find(function (person) { return person.id === state.evalPersonId; }) || employee; }
  function evalViewGoals() { return isOwnEvalView() ? goals : evalPerson().goals; }
  function evalStatusFor(person) {
    return person.id === 'self' ? state.finished ? goalText('已提交', 'Submitted') : state.draft._evalRejectReason ? goalText('已驳回', 'Rejected') : goalText('待自评', 'Self-review pending') : person.evalStatus;
  }
  function quantitativeStandard(goal) {
    const unit = goal.unit || '';
    if (englishGoalPreview) return 'At or above stretch target ' + goalValue(goal, 'challenge') + unit + ': 120 pts\nAt or above target ' + goalValue(goal, 'target') + unit + ': 100 pts\nAt or above minimum ' + goalValue(goal, 'baseline') + unit + ': 80 pts\nBelow minimum: 0 pts';
    return '达到挑战值 ' + goalValue(goal, 'challenge') + unit + '：120 分\n达到目标值 ' + goalValue(goal, 'target') + unit + '：100 分\n达到保底值 ' + goalValue(goal, 'baseline') + unit + '：80 分\n低于保底值：0 分';
  }
  function status(text, tone) {
    return '<span class="mp-state' + (tone ? ' is-' + tone : '') + '">' + esc(text) + '</span>';
  }
  function intro(statusText, tone) {
    return '<div class="mp-intro"><div class="mp-intro__top"><div class="mp-avatar" aria-hidden="true">张</div><div class="mp-intro__person"><div class="mp-intro__name">' + employee.name + '</div><div class="mp-intro__meta">' + employee.dept + ' · ' + employee.title + '</div></div>' + status(statusText, tone) + '</div><div class="mp-cycle">考核周期 · ' + employee.cycle + '</div></div>';
  }
  function goalOverview() {
    const person = goalPerson();
    const list = goalViewGoals();
    const weight = list.reduce(function (sum, goal) { return sum + Number(goalValue(goal, 'weight') || 0); }, 0);
    const goalStatus = goalStatusFor(person.id);
    return '<div class="mp-overview"><button type="button" class="mp-person-toggle" data-person-toggle aria-haspopup="dialog" aria-expanded="false" aria-controls="mp-person-drawer" aria-label="' + goalText('切换目标查看对象', 'Choose whose goals to view') + '"><span class="mp-person-line">' + esc(person.name + (englishGoalPreview ? ' · ' : '｜') + person.dept + (englishGoalPreview ? ' · ' : '｜') + person.title) + '</span><span class="mp-person-chevron" aria-hidden="true"></span></button><div class="mp-goal-totals"><span class="mp-goal-totals__facts"><span class="mp-goal-cycle">' + esc(goalPeriodLabel()) + '</span><span aria-hidden="true">·</span><span id="mp-goal-count">' + goalCountText(list.length) + '</span><span aria-hidden="true">·</span><span id="mp-weight-total">' + weight + '%</span></span><span class="mp-goal-status' + (goalStatus === goalText('已生效', 'Active') ? ' is-effective' : '') + '">' + goalStatus + '</span></div></div>';
  }
  function evalOverview() {
    const person = evalPerson();
    const list = evalViewGoals();
    const weight = list.reduce(function (sum, goal) { return sum + Number(goal.weight || 0); }, 0);
    const status = evalStatusFor(person);
    return '<div class="mp-overview"><button type="button" class="mp-person-toggle" data-person-toggle aria-haspopup="dialog" aria-expanded="false" aria-controls="mp-person-drawer" aria-label="' + goalText('切换考核查看对象', 'Choose whose review to view') + '"><span class="mp-person-line">' + esc(person.name + (englishPreview ? ' · ' : '｜') + person.dept + (englishPreview ? ' · ' : '｜') + person.title) + '</span><span class="mp-person-chevron" aria-hidden="true"></span></button><div class="mp-goal-totals"><span class="mp-goal-totals__facts"><span class="mp-goal-cycle">' + esc(employee.cycle) + '</span><span aria-hidden="true">·</span><span>' + goalCountText(list.length) + '</span><span aria-hidden="true">·</span><span>' + weight + '%</span></span><span class="mp-goal-status' + (status === goalText('已驳回', 'Rejected') ? ' is-rejected' : status === goalText('已提交', 'Submitted') || status === goalText('已评分', 'Rated') ? ' is-effective' : '') + '">' + esc(status) + '</span></div></div>';
  }
  function renderEvalPersonDrawer() {
    const person = evalPerson();
    const groups = [
      { title: goalText('我的考核', 'My review'), people: [employee] },
      { title: goalText('下属考核', 'Team reviews'), people: relatedPeople.filter(function (item) { return item.group === '下属目标'; }) }
    ];
    const list = groups.map(function (group) {
      return '<div class="mp-people-group"><div class="mp-people-group__title">' + group.title + '</div>' + group.people.map(function (item) {
        const selected = item.id === person.id;
        const status = evalStatusFor(item);
        return '<button type="button" class="mp-people-option' + (selected ? ' is-selected' : '') + '" data-person-id="' + item.id + '" aria-current="' + (selected ? 'true' : 'false') + '"><span class="mp-people-option__check" aria-hidden="true">' + (selected ? '✓' : '') + '</span><span class="mp-people-option__copy"><strong>' + esc(item.name) + '</strong><span>' + esc(item.dept + (englishPreview ? ' · ' : '｜') + item.title) + '</span></span><span class="mp-people-option__end"><span class="mp-goal-status' + (status === goalText('已驳回', 'Rejected') ? ' is-rejected' : status === goalText('已提交', 'Submitted') || status === goalText('已评分', 'Rated') ? ' is-effective' : '') + '">' + esc(status) + '</span></span></button>';
      }).join('') + '</div>';
    }).join('');
    personDrawer.innerHTML = '<div class="mp-person-drawer__panel"><div class="mp-person-drawer__handle" aria-hidden="true"></div><div class="mp-person-drawer__nav"><h2 id="mp-person-drawer-title">' + goalText('选择考核', 'Choose review') + '</h2><button type="button" data-person-close aria-label="' + goalText('关闭选择考核', 'Close review chooser') + '" title="' + goalText('关闭', 'Close') + '">×</button></div><div class="mp-person-drawer__content">' + list + '</div></div>';
  }
  function renderPersonDrawer() {
    const person = goalPerson();
    const groups = [
      { title: goalText('我的目标', 'My goals'), people: [employee] },
      { title: goalText('上级目标', "Manager's goals"), people: relatedPeople.filter(function (item) { return item.group === '上级目标'; }) },
      { title: goalText('下属目标', 'Team goals'), people: relatedPeople.filter(function (item) { return item.group === '下属目标'; }) }
    ];
    const list = groups.map(function (group) {
      return '<div class="mp-people-group"><div class="mp-people-group__title">' + group.title + '</div>' + group.people.map(function (item) {
        const itemStatus = goalStatusFor(item.id);
        const selected = item.id === person.id;
        return '<button type="button" class="mp-people-option' + (selected ? ' is-selected' : '') + '" data-person-id="' + item.id + '" aria-current="' + (selected ? 'true' : 'false') + '"><span class="mp-people-option__check" aria-hidden="true">' + (selected ? '✓' : '') + '</span><span class="mp-people-option__copy"><strong>' + esc(item.name) + '</strong><span>' + esc(item.dept + (englishGoalPreview ? ' · ' : '｜') + item.title) + '</span></span><span class="mp-people-option__end"><span class="mp-goal-status' + (itemStatus === goalText('已生效', 'Active') ? ' is-effective' : '') + '">' + itemStatus + '</span></span></button>';
      }).join('') + '</div>';
    }).join('');
    const years = goalYears.map(function (year) { return '<button type="button" data-goal-year="' + year + '" aria-pressed="' + (state.goalYear === year) + '">' + year + goalText('年', '') + '</button>'; }).join('');
    const quarters = goalQuarters.map(function (quarter) { return '<button type="button" data-goal-quarter="' + quarter + '" aria-pressed="' + (state.goalQuarter === quarter) + '">' + quarter + '</button>'; }).join('');
    function nav(kind, direction, label) {
      return '<button type="button" class="mp-period-control__nav" data-goal-period-shift="' + kind + '" data-period-step="' + direction + '" aria-label="' + label + '" title="' + label + '"><span aria-hidden="true"></span></button>';
    }
    personDrawer.innerHTML = '<div class="mp-person-drawer__panel"><div class="mp-person-drawer__handle" aria-hidden="true"></div><div class="mp-person-drawer__nav"><h2 id="mp-person-drawer-title">' + goalText('选择目标', 'Choose goals') + '</h2><button type="button" data-person-close aria-label="' + goalText('关闭选择目标', 'Close goal chooser') + '" title="' + goalText('关闭', 'Close') + '">×</button></div><div class="mp-person-drawer__filters"><div class="mp-category-control mp-period-control"><div class="mp-period-control__row">' + nav('year', -1, goalText('切换到较近年份', 'Next year')) + '<div class="mp-category-control__parents" role="group" aria-label="' + goalText('年份', 'Year') + '">' + years + '</div>' + nav('year', 1, goalText('切换到较早年份', 'Previous year')) + '</div><div class="mp-period-control__row">' + nav('quarter', -1, goalText('切换到较近周期', 'Next quarter')) + '<div class="mp-category-control__children" role="group" aria-label="' + goalText('周期', 'Quarter') + '">' + quarters + '</div>' + nav('quarter', 1, goalText('切换到较早周期', 'Previous quarter')) + '</div></div></div><div class="mp-person-drawer__content">' + list + '</div></div>';
    syncGoalPeriodControls();
  }
  function syncGoalPeriodControls() {
    personDrawer.querySelectorAll('[data-goal-year]').forEach(function (item) { item.setAttribute('aria-pressed', String(item.dataset.goalYear === state.goalYear)); });
    personDrawer.querySelectorAll('[data-goal-quarter]').forEach(function (item) { item.setAttribute('aria-pressed', String(item.dataset.goalQuarter === state.goalQuarter)); });
    personDrawer.querySelectorAll('.mp-people-option').forEach(function (item) {
      const label = item.querySelector('.mp-goal-status');
      const currentStatus = goalStatusFor(item.dataset.personId);
      label.textContent = currentStatus;
      label.classList.toggle('is-effective', currentStatus === goalText('已生效', 'Active'));
    });
    personDrawer.querySelectorAll('[data-goal-period-shift]').forEach(function (item) {
      const options = item.dataset.goalPeriodShift === 'year' ? goalYears : goalQuarters;
      const current = item.dataset.goalPeriodShift === 'year' ? state.goalYear : state.goalQuarter;
      item.disabled = !options[options.indexOf(current) + Number(item.dataset.periodStep)];
    });
  }
  function openPersonDrawer() {
    if (page === 'eval') renderEvalPersonDrawer();
    else renderPersonDrawer();
    state.peopleOpen = true;
    personDrawer.inert = false;
    personDrawer.setAttribute('aria-hidden', 'false');
    personDrawer.classList.add('is-open');
    app.querySelector('.mp-nav').inert = true;
    content.inert = true;
    footer.inert = true;
    content.querySelector('[data-person-toggle]').setAttribute('aria-expanded', 'true');
    setTimeout(function () {
      if (state.peopleOpen) personDrawer.querySelector('[data-person-close]').focus();
    }, 260);
  }
  function closePersonDrawer(restoreFocus) {
    state.peopleOpen = false;
    personDrawer.classList.remove('is-open');
    personDrawer.inert = true;
    personDrawer.setAttribute('aria-hidden', 'true');
    app.querySelector('.mp-nav').inert = false;
    content.inert = false;
    footer.inert = false;
    const toggle = content.querySelector('[data-person-toggle]');
    if (toggle) {
      toggle.setAttribute('aria-expanded', 'false');
      if (restoreFocus !== false) toggle.focus();
    }
  }
  function summary(items) {
    return '<div class="mp-summary">' + items.map(function (item) {
      return '<div class="mp-summary__item"><div class="mp-summary__label">' + esc(item.label) + '</div><div class="mp-summary__value' + (item.tone ? ' is-' + item.tone : '') + '">' + esc(item.value) + '</div></div>';
    }).join('') + '</div>';
  }
  function section(title, meta, body, className) {
    return '<section class="mp-section' + (className ? ' ' + esc(className) : '') + '"><div class="mp-section__head"><h2>' + esc(title) + '</h2><span class="mp-section__meta">' + esc(meta) + '</span></div>' + body + '</section>';
  }
  function goalItem(goal, inner, open, sequence) {
    const meta = formPage ? '' : '<span class="mp-item__meta"><span class="mp-tag' + (goal.type === 'qual' ? ' is-green' : '') + '">' + (goal.type === 'qual' ? '定性' : '定量') + '</span><span>权重 ' + esc(goalValue(goal, 'weight')) + '%</span></span>';
    const goalPage = page === 'goal';
    const chevron = '<span class="mp-chevron" aria-hidden="true">›</span>';
    const deleteButton = goalPage && isEditableGoalView() ? '<button type="button" class="mp-delete" data-delete-goal="' + goal.id + '" aria-label="' + goalText('删除目标：', 'Delete goal: ') + esc(goalValue(goal, 'name') || goalText('未命名目标', 'Untitled goal')) + '" title="' + goalText('删除目标', 'Delete goal') + '"><span aria-hidden="true">×</span></button>' : '';
    const name = goalPage && goal.type === 'qual' && isEditableGoalView()
      ? '<textarea class="mp-item__name-input" rows="1" data-goal-id="' + goal.id + '" data-field="name" aria-label="' + goalText('目标名称', 'Goal name') + '" placeholder="' + goalText('请输入目标名称', 'Enter goal name') + '" required>' + esc(goalValue(goal, 'name') || '') + '</textarea>'
      : '<span class="mp-item__name">' + esc(goalValue(goal, 'name') || goalText('未命名目标', 'Untitled goal')) + '</span>';
    const copy = '<div class="mp-item__copy">' + name + meta + '</div>';
    if (formPage) return '<div class="mp-item" data-goal="' + goal.id + '"><div class="mp-item__head"><span class="mp-item__index">' + sequence + '.</span>' + copy + (deleteButton ? '<span class="mp-item__right">' + deleteButton + '</span>' : '') + '</div><div class="mp-item__body">' + inner + '</div></div>';
    return '<details class="mp-item" data-goal="' + goal.id + '"' + (open ? ' open' : '') + '><summary>' + copy + '<span class="mp-item__right">' + chevron + '</span></summary><div class="mp-item__body">' + inner + '</div></details>';
  }
  function goalModuleSummary(count, weight) {
    return '<span class="mp-section__count">' + goalCountText(count) + '</span><span aria-hidden="true">·</span><strong>' + weight + '%</strong>';
  }
  function groupedGoals(renderer) {
    return ['KPI', 'KPA'].map(function (module) {
      const subset = (page === 'goal' ? goalViewGoals() : page === 'eval' ? evalViewGoals() : goals).filter(function (goal) { return goal.module === module; });
      const weight = subset.reduce(function (sum, goal) { return sum + Number(goalValue(goal, 'weight') || 0); }, 0);
      const list = '<div class="mp-list">' + (subset.length ? subset.map(function (goal, index) { return renderer(goal, module === 'KPI' && index === 0, index + 1); }).join('') : '<div class="mp-row">' + goalText('暂无目标', 'No goals for this period') + '</div>') + '</div>';
      if (page === 'eval') return '<section class="mp-section mp-goal-section" data-module="' + module + '"><div class="mp-section__head"><div class="mp-section__headline"><h2>' + module + '</h2><span class="mp-section__meta">' + goalModuleSummary(subset.length, weight) + '</span></div></div>' + list + '</section>';
      if (page !== 'goal') return section(module, weight + '% · ' + subset.length + '项', list);
      const headline = '<div class="mp-section__headline"><h2>' + module + '</h2><span class="mp-section__meta">' + goalModuleSummary(subset.length, weight) + '</span></div>';
      if (!isEditableGoalView()) return '<section class="mp-section mp-goal-section" data-module="' + module + '"><div class="mp-section__head">' + headline + '</div>' + list + '</section>';
      return '<section class="mp-section mp-goal-section" data-module="' + module + '"><div class="mp-section__head">' + headline + '<button type="button" class="mp-module-trigger" data-module-actions="' + module + '" aria-label="' + module + goalText('目标操作', ' goal actions') + '" title="' + module + goalText('目标操作', ' goal actions') + '" aria-haspopup="dialog"><span aria-hidden="true">+</span></button></div>' + list + '</section>';
    }).join('');
  }
  function field(label, control, required, help) {
    return '<label class="mp-field"><span class="mp-field__label">' + label + (required ? ' <span class="mp-required">*</span>' : '') + '</span>' + control + (help ? '<span class="mp-field__help">' + esc(help) + '</span>' : '') + '</label>';
  }
  function input(goal, key, label, required) {
    const value = key === 'actual' ? (state.draft[goal.id] && state.draft[goal.id].actual || '') : goalValue(goal, key);
    return field(label, '<input class="mp-input" type="number" inputmode="decimal" data-goal-id="' + goal.id + '" data-field="' + key + '" value="' + esc(value) + '"' + (key === 'actual' ? ' placeholder="' + goalText('请输入', 'Enter a value') + '"' : '') + (state.finished ? ' disabled' : '') + '>', required);
  }
  function goalThresholdField(goal, key, label, required) {
    const value = goalValue(goal, key);
    return '<div class="mp-goal-threshold"><span class="mp-goal-threshold__label">' + goalText(label, key === 'challenge' ? 'Stretch' : key === 'target' ? 'Target' : 'Minimum') + (required ? ' <span class="mp-required">*</span>' : '') + '</span><span class="mp-goal-threshold__value"><input class="mp-input" type="number" inputmode="decimal" data-goal-id="' + goal.id + '" data-field="' + key + '" value="' + esc(value) + '" aria-label="' + goalText(label, key === 'challenge' ? 'Stretch target' : key === 'target' ? 'Target value' : 'Minimum value') + '"' + (required ? ' required' : '') + (state.finished ? ' disabled' : '') + '><span class="mp-goal-threshold__unit">' + esc(goal.unit || '') + '</span></span></div>';
  }
  function goalWeightField(goal) {
    return '<label class="mp-field mp-goal-weight"><span class="mp-field__label">' + goalText('权重', 'Weight') + ' <span class="mp-required">*</span></span><span class="mp-goal-weight__value"><input class="mp-input" type="number" inputmode="decimal" data-goal-id="' + goal.id + '" data-field="weight" value="' + esc(goalValue(goal, 'weight')) + '" aria-label="' + goalText('权重百分比', 'Weight percentage') + '" required' + (state.finished ? ' disabled' : '') + '><span aria-hidden="true">%</span></span></label>';
  }
  function goalStandardBlock(goal) {
    const rows = [
      { score: '120', label: '达到挑战值', key: 'challenge' },
      { score: '100', label: '达到目标值', key: 'target' },
      { score: '80', label: '达到保底值', key: 'baseline' },
      { score: '0', label: '低于保底值', key: '' }
    ];
    return '<div class="mp-goal-standard" data-goal-standard="' + goal.id + '"><div class="mp-goal-standard__title">' + goalText('评分标准', 'Scoring standard') + '</div><div class="mp-goal-standard__list">' + rows.map(function (row) {
      const value = row.key ? ' <strong>' + esc(goalValue(goal, row.key) + (goal.unit || '')) + '</strong>' : '';
      return '<div class="mp-goal-standard__row"><span class="mp-goal-standard__score">' + row.score + goalText(' 分', ' pts') + '</span><span class="mp-goal-standard__condition">' + goalText(row.label, row.key === 'challenge' ? 'At or above stretch target' : row.key === 'target' ? 'At or above target' : row.key === 'baseline' ? 'At or above minimum' : 'Below minimum') + value + '</span></div>';
    }).join('') + '</div></div>';
  }
  function quantitativeScore(goal, actual) {
    if (String(actual == null ? '' : actual).trim() === '' || goal.ruleFormula && goal.ruleFormula !== defaultRule) return null;
    const value = Number(actual);
    if (!Number.isFinite(value)) return null;
    if (value >= Number(goal.challenge)) return 120;
    if (value >= Number(goal.target)) return 100;
    if (value >= Number(goal.baseline)) return 80;
    return 0;
  }
  function scoreTone(score) {
    return score === null ? '' : score >= 120 ? ' is-high' : score >= 100 ? ' is-mid' : score >= 80 ? ' is-low' : ' is-zero';
  }
  function gradeTone(grade) {
    const index = grades.indexOf(grade);
    return index < 0 ? '' : ' is-grade-' + index;
  }
  function quantResult(goal, editable) {
    const actual = editable ? state.draft[goal.id] && state.draft[goal.id].actual || '' : goal.actual || '';
    const score = quantitativeScore(goal, actual);
    const actualControl = editable ? input(goal, 'actual', goalText('实际完成值 ', 'Actual result ') + goal.unit, true) : '<div class="mp-eval-quant-readonly"><span class="mp-field__label">' + goalText('实际完成值', 'Actual result') + '</span><strong>' + esc(actual + goal.unit) + '</strong></div>';
    return '<div class="mp-eval-quant-result">' + actualControl + '<div class="mp-eval-score" aria-live="polite"><span class="mp-field__label">' + goalText('得分', 'Score') + '</span><strong class="mp-eval-score__value' + scoreTone(score) + '" data-score-for="' + goal.id + '">' + (score === null ? '—' : score + goalText(' 分', ' pts')) + '</strong></div></div>';
  }
  function textarea(goal, key, label, required) {
    const value = key === 'completion' ? (state.draft[goal.id] && state.draft[goal.id].completion || '') : goalValue(goal, key);
    return field(label, '<textarea class="mp-textarea" data-goal-id="' + goal.id + '" data-field="' + key + '" rows="3" placeholder="' + goalText('请描述实际完成情况', 'Describe what was completed') + '"' + (state.finished ? ' disabled' : '') + '>' + esc(value || '') + '</textarea>', required);
  }
  function metricRow(goal) {
    return '<div class="mp-metric-row"><div><div class="mp-metric-row__label">' + goalText('挑战值', 'Stretch') + '</div><div class="mp-metric-row__value">' + esc(goal.challenge + goal.unit) + '</div></div><div><div class="mp-metric-row__label">' + goalText('目标值', 'Target') + '</div><div class="mp-metric-row__value">' + esc(goal.target + goal.unit) + '</div></div><div><div class="mp-metric-row__label">' + goalText('保底值', 'Minimum') + '</div><div class="mp-metric-row__value">' + esc(goal.baseline + goal.unit) + '</div></div></div>';
  }
  function readonly(label, value) {
    return '<div class="mp-readonly"><span class="mp-readonly__label">' + esc(label) + '</span>' + esc(value || '—') + '</div>';
  }
  function standardRows(goal) {
    return '<div class="mp-readonly">' + ['std2', 'std3', 'std4'].map(function (key, index) { return '<div><span class="mp-readonly__label">' + (index + 2) + '分标准</span>' + esc(goal[key] || '—') + '</div>'; }).join('') + '</div>';
  }
  function choiceList(goal, fieldName, selected, disabled) {
    return '<div class="mp-choice-list" role="radiogroup" aria-label="' + esc(goal.name) + '评价等级">' + grades.map(function (grade) {
      return '<label class="mp-choice"><input type="radio" name="' + fieldName + '-' + goal.id + '" value="' + esc(grade) + '" data-goal-id="' + goal.id + '" data-field="' + fieldName + '"' + (selected === grade ? ' checked' : '') + (disabled ? ' disabled' : '') + '><span>' + esc(grade) + '</span></label>';
    }).join('') + '</div>';
  }
  function flow(kind, mode) {
    const names = kind === 'goal' ? ['员工制定目标', '双线上级审批', '直线上级审批'] : ['员工自评', '双线上级评分', '直线上级评分'];
    const current = mode === 'indirect' ? 1 : mode === 'direct' ? 2 : 0;
    return section('处理流程', '', '<ol class="mp-list mp-flow">' + names.map(function (name, index) {
      return '<li><span class="mp-flow__dot' + (index < current ? ' is-done' : index === current ? ' is-active' : '') + '"></span><div class="mp-flow__body"><div class="mp-flow__title">' + name + '</div><div class="mp-flow__meta">' + (index < current ? '已完成' : index === current ? '当前环节' : '待处理') + '</div></div></li>';
    }).join('') + '</ol>');
  }
  function goalApprovalFlow() {
    const steps = [
      { title: goalText('员工制定目标', 'Employee goal setting'), handler: employee.name, state: state.finished ? goalText('已提交', 'Submitted') : goalText('待提交', 'Pending submission') },
      { title: goalText('双线上级审批', 'Dotted-line manager approval'), handler: goalText('李经理', 'Jordan Li'), state: state.finished ? goalText('待处理', 'Pending') : goalText('未开始', 'Not started') },
      { title: goalText('直线上级审批', 'Direct manager approval'), handler: goalText('陈总监', 'Casey Chen'), state: goalText('未开始', 'Not started') }
    ];
    return section(goalText('审批流程', 'Approval flow'), '', '<ol class="mp-list mp-flow mp-approval-flow">' + steps.map(function (step, index) {
      const active = state.finished ? index === 1 : index === 0;
      return '<li><span class="mp-flow__dot' + (state.finished && index === 0 ? ' is-done' : active ? ' is-active' : '') + '"></span><div class="mp-flow__body"><div class="mp-flow__heading"><div class="mp-flow__title">' + esc(step.title) + '</div><strong class="mp-flow__state">' + esc(step.state) + '</strong></div><div class="mp-flow__facts"><span>' + esc(step.handler) + '</span></div>' + (active ? '<div class="mp-flow__opinion">' + goalText('暂无处理意见', 'No comments yet') + '</div>' : '') + '</div></li>';
    }).join('') + '</ol>', 'mp-approval-section');
  }
  function tabs(kind, mode) {
    return '<div class="mp-tabs" role="tablist" aria-label="上级角色"><button type="button" class="mp-tab" data-mode-kind="' + kind + '" data-mode="indirect" role="tab" aria-selected="' + (mode === 'indirect') + '">双线上级</button><button type="button" class="mp-tab" data-mode-kind="' + kind + '" data-mode="direct" role="tab" aria-selected="' + (mode === 'direct') + '">直线上级</button></div>';
  }
  function renderGoal() {
    let html = goalOverview();
    html += groupedGoals(function (goal, first, sequence) {
      if (!isEditableGoalView()) {
        const inner = readonly(goalText('权重', 'Weight'), goal.weight + '%') + (goal.type === 'quant' ? metricRow(goal) + '<div class="mp-goal-standard">' + esc(quantitativeStandard(goal)) + '</div>' : '<div class="mp-goal-standard">' + esc(goalValue(goal, 'desc') || '—') + '</div>');
        return goalItem(goal, inner, first, sequence);
      }
      let inner = '';
      inner += goalWeightField(goal);
      if (goal.type === 'quant') {
        inner += '<div class="mp-goal-thresholds">' + goalThresholdField(goal, 'challenge', '挑战值', false) + goalThresholdField(goal, 'target', '目标值', true) + goalThresholdField(goal, 'baseline', '保底值', false) + '</div>';
        inner += goalStandardBlock(goal);
      } else {
        inner += '<label class="mp-field mp-goal-description"><textarea class="mp-textarea" rows="3" data-goal-id="' + goal.id + '" data-field="desc" aria-label="' + goalText('衡量标准', 'Success criteria') + '" placeholder="' + goalText('请输入衡量标准', 'Enter success criteria') + '"' + (state.finished ? ' disabled' : '') + '>' + esc(goalValue(goal, 'desc') || '') + '</textarea></label>';
      }
      return goalItem(goal, inner, first, sequence);
    });
    if (isOwnGoalView() && isCurrentGoalPeriod()) html += goalApprovalFlow();
    content.innerHTML = html;
    content.querySelectorAll('.mp-item__name-input, .mp-goal-description textarea').forEach(resizeGoalTextarea);
    alignGoalHeaders();
    footer.innerHTML = !isOwnGoalView() || !isCurrentGoalPeriod() ? '' : state.finished ? '<span class="mp-autosave">' + goalText('目标已提交', 'Goals submitted') + '</span>' : '<button class="mp-button is-primary" data-action="submit-goal" aria-live="polite">' + goalText('提交', 'Submit') + '</button>';
    updateFormSubmitButton();
    syncGoalStickyHeaders();
  }
  function syncGoalStickyHeaders() {
    if (!formPage) return;
    const top = content.getBoundingClientRect().top;
    content.querySelectorAll('.mp-goal-section').forEach(function (section) {
      const header = section.querySelector('.mp-section__head');
      header.classList.toggle('is-stuck', header.getBoundingClientRect().top <= top + 1 && section.getBoundingClientRect().bottom > top + header.offsetHeight);
    });
  }
  function resizeGoalTextarea(element) {
    element.style.height = 'auto';
    element.style.height = element.scrollHeight + 'px';
    if (element.classList.contains('mp-item__name-input')) alignGoalHeader(element.closest('.mp-item__head'));
  }
  function alignGoalHeader(head) {
    if (!head) return;
    const name = head.querySelector('.mp-item__name, .mp-item__name-input');
    const lineHeight = parseFloat(getComputedStyle(name).lineHeight);
    head.classList.toggle('is-multiline', name.getBoundingClientRect().height > lineHeight + 2);
  }
  function alignGoalHeaders() {
    content.querySelectorAll('.mp-item__head').forEach(alignGoalHeader);
  }
  function renderApproval() {
    const mode = state.approvalMode;
    const finished = state.finishedModes[mode];
    let html = intro(finished || '待审批', finished ? (finished === '已驳回' ? 'danger' : 'success') : 'warning');
    html += tabs('approval', mode);
    html += summary([{ label: '目标数', value: '7项' }, { label: '总权重', value: '100%', tone: 'primary' }]);
    html += groupedGoals(function (goal, first) {
      let inner = readonly('指标描述', goal.desc);
      inner += goal.type === 'quant' ? metricRow(goal) : standardRows(goal);
      return goalItem(goal, inner, first);
    });
    html += flow('goal', mode);
    content.innerHTML = html;
    footer.innerHTML = finished ? '<button class="mp-button is-outline" disabled>' + finished + '</button>' : '<button class="mp-button is-danger" data-action="reject-approval">驳回</button><button class="mp-button is-primary" data-action="approve">通过</button>';
  }
  function evalGoalInfo(goal) {
    const facts = [{ label: goalText('权重', 'Weight'), value: goal.weight + '%' }];
    if (goal.type === 'quant') {
      facts.push(
        { label: goalText('挑战值', 'Stretch'), value: goal.challenge + goal.unit },
        { label: goalText('目标值', 'Target'), value: goal.target + goal.unit },
        { label: goalText('保底值', 'Minimum'), value: goal.baseline + goal.unit }
      );
    }
    return '<div class="mp-eval-goal-info"><p class="mp-eval-goal-info__standard">' + esc(goal.desc || '—') + '</p><div class="mp-eval-goal-info__facts">' + facts.map(function (fact) {
      return '<span class="mp-eval-goal-info__fact"><span>' + esc(fact.label) + '</span><strong>' + esc(fact.value) + '</strong></span>';
    }).join('') + '</div></div>';
  }
  function renderEval() {
    const own = isOwnEvalView();
    const person = evalPerson();
    const feedback = evalFeedback[person.id];
    let html = evalOverview();
    html += groupedGoals(function (goal, first, sequence) {
      let inner = evalGoalInfo(goal);
      if (goal.type === 'quant') {
        inner += quantResult(goal, own);
      } else {
        if (own) {
          inner += textarea(goal, 'completion', goalText('完成情况', 'Completion'), true);
          const rating = goalValue(goal, 'rating') || '';
          inner += '<div class="mp-field mp-eval-rating"><span class="mp-field__label">' + goalText('自评等级', 'Self-rating') + ' <span class="mp-required">*</span></span><button type="button" class="mp-eval-rating-trigger' + (rating ? ' is-selected' : '') + gradeTone(rating) + '" data-goal-id="' + goal.id + '" data-field="rating" data-rating-goal="' + goal.id + '" aria-label="' + esc(goal.name) + goalText('自评等级，', ' self-rating, ') + (rating || goalText('未选择', 'not selected')) + '" aria-haspopup="dialog"' + (state.finished ? ' disabled' : '') + '><span class="mp-eval-rating-value">' + esc(rating || goalText('请选择', 'Select')) + '</span><span class="mp-person-chevron" aria-hidden="true"></span></button></div>';
        } else {
          inner += readonly(goalText('完成情况', 'Completion'), goal.completion);
          inner += readonly(goalText('员工自评', 'Employee rating'), goal.selfGrade);
        }
      }
      return goalItem(goal, inner, first, sequence);
    });
    const selfSummary = own ? '<textarea class="mp-textarea" data-field="summary" aria-label="' + goalText('员工自评', 'Employee self-review') + '" rows="3" placeholder="' + goalText('概述主要成果、不足及改进方向', 'Summarize achievements, gaps, and next steps') + '"' + (state.finished ? ' disabled' : '') + '>' + esc(state.draft.summary || '') + '</textarea>' : '<p class="mp-eval-summary-text">' + esc(feedback.summary) + '</p>';
    html += section(goalText('员工自评', 'Employee self-review'), '', '<div class="mp-eval-summary-body">' + selfSummary + '</div>', 'mp-eval-summary');
    html += evalManagerFeedback(feedback);
    html += evalApprovalFlow();
    content.innerHTML = html;
    content.querySelectorAll('textarea').forEach(resizeGoalTextarea);
    alignGoalHeaders();
    footer.innerHTML = !own ? '' : state.finished ? '<span class="mp-autosave">' + goalText('自评已提交', 'Self-review submitted') + '</span>' : '<button type="button" class="mp-button mp-eval-reject" data-action="reject-eval">' + goalText('驳回', 'Reject') + '</button><button type="button" class="mp-button is-primary" data-action="submit-eval" aria-live="polite">' + goalText('提交', 'Submit') + '</button>';
    updateFormSubmitButton();
    syncGoalStickyHeaders();
  }
  function evalManagerFeedback(feedback) {
    const grade = feedback.initialGrade;
    const feedbackBody = function (value) {
      return '<div class="mp-eval-feedback__body"><p class="mp-eval-feedback__text">' + esc(value || '—') + '</p></div>';
    };
    return section(goalText('双线上级评语', 'Dotted-line manager comment'), evalManagerNames.indirect, feedbackBody(feedback.indirectComment), 'mp-eval-feedback')
      + section(goalText('直线上级评语', 'Direct manager comment'), evalManagerNames.direct, feedbackBody(feedback.directComment), 'mp-eval-feedback')
      + section(goalText('初评等级', 'Initial rating'), '', '<div class="mp-eval-feedback__body"><strong class="mp-eval-initial-grade' + gradeTone(grade) + '">' + esc(grade || '—') + '</strong></div>', 'mp-eval-feedback');
  }
  function evalApprovalFlow() {
    const rejected = isOwnEvalView() && !state.finished && !!state.draft._evalRejectReason;
    const submitted = !isOwnEvalView() || state.finished;
    const rated = !isOwnEvalView() && evalPerson().evalStatus === goalText('已评分', 'Rated');
    const steps = [
      { title: goalText('员工自评', 'Employee self-review'), handler: evalPerson().name, state: rejected ? goalText('已驳回', 'Rejected') : submitted ? goalText('已提交', 'Submitted') : goalText('待提交', 'Pending') },
      { title: goalText('双线上级评分', 'Dotted-line manager rating'), handler: evalManagerNames.indirect, state: rated ? goalText('已完成', 'Completed') : submitted ? goalText('待处理', 'Pending') : goalText('未开始', 'Not started') },
      { title: goalText('直线上级评分', 'Direct manager rating'), handler: evalManagerNames.direct, state: rated ? goalText('已完成', 'Completed') : goalText('未开始', 'Not started') }
    ];
    return section(goalText('审批流程', 'Approval flow'), '', '<ol class="mp-list mp-flow mp-approval-flow">' + steps.map(function (step, index) {
      const active = !rated && (submitted ? index === 1 : index === 0);
      return '<li><span class="mp-flow__dot' + (rejected && index === 0 ? ' is-rejected' : rated || submitted && index === 0 ? ' is-done' : active ? ' is-active' : '') + '"></span><div class="mp-flow__body"><div class="mp-flow__heading"><div class="mp-flow__title">' + esc(step.title) + '</div><strong class="mp-flow__state' + (rejected && index === 0 ? ' is-rejected' : '') + '">' + esc(step.state) + '</strong></div><div class="mp-flow__facts"><span>' + esc(step.handler) + '</span></div>' + (rejected && index === 0 ? '<div class="mp-flow__opinion">' + goalText('驳回原因：', 'Reason: ') + esc(state.draft._evalRejectReason) + '</div>' : '') + '</div></li>';
    }).join('') + '</ol>', 'mp-approval-section');
  }
  function renderScore() {
    const mode = state.scoreMode;
    const draft = state.draft[mode] || {};
    const finished = state.finishedModes[mode];
    let html = intro(finished || '待评分', finished ? (finished === '已驳回' ? 'danger' : 'success') : 'warning');
    html += tabs('score', mode);
    html += '<p class="mp-note">定量指标得分由规则计算；请评价定性指标并填写总评语。</p>';
    if (!finished) html += '<div class="mp-inline-actions"><button type="button" class="mp-inline-action" data-action="transfer">转交</button></div>';
    html += groupedGoals(function (goal, first) {
      let inner = readonly('员工完成情况', goal.type === 'quant' ? goal.actual + goal.unit : goal.completion);
      if (goal.type === 'quant') {
        inner += metricRow(goal) + readonly('规则计算得分', goal.result + '分');
      } else {
        inner += readonly('员工自评', goal.selfGrade);
        if (mode === 'direct') inner += readonly('双线上级评价', goal.indirectGrade);
        inner += '<div class="mp-field"><span class="mp-field__label">' + (mode === 'direct' ? '直线上级' : '双线上级') + '评价 <span class="mp-required">*</span></span>' + choiceList(goal, 'rating', draft[goal.id] && draft[goal.id].rating || '', finished) + '</div>';
      }
      return goalItem(goal, inner, first);
    });
    html += section('总评语', '', '<div class="mp-list" style="padding:0 16px 16px">' + readonly('员工评语', '本季度完成了产品迭代核心功能上线，整体进度符合预期。') + (mode === 'direct' ? readonly('双线上级评语', '跨部门协作表现突出，建议继续提升战略思维。') : '') + field((mode === 'direct' ? '直线上级' : '双线上级') + '评语 <span class="mp-required">*</span>', '<textarea class="mp-textarea" data-field="score-comment" placeholder="填写总评语"' + (finished ? ' disabled' : '') + '>' + esc(draft.comment || '') + '</textarea>', false) + '</div>');
    html += flow('eval', mode);
    content.innerHTML = html;
    footer.innerHTML = finished ? '<button class="mp-button is-outline" disabled>' + finished + '</button>' : '<button class="mp-button is-danger" data-action="reject-score">驳回</button><button class="mp-button is-outline" data-action="save">暂存</button><button class="mp-button is-primary" data-action="submit-score">提交评分</button>';
  }
  function renderConfirm() {
    const final = state.result;
    let html = confirmOverview();
    html += ['KPI', 'KPA'].map(renderConfirmModule).join('');
    html += section('总评语', '', '<div class="mp-confirm-comments">' + [
      { label: '员工评语', name: employee.name, text: '本季度整体工作完成情况良好。KPI方面，资源利用率达标，UAT通过率和需求评审及时率略低于目标，已制定改进措施。KPA方面，产品管理规范落地执行，日常需求响应及时，绩效重构和AI应用项目均按里程碑计划推进完成。' },
      { label: '双线上级评语', name: evalManagerNames.indirect, text: '在产品规划和执行方面展现了较强的能力，跨部门协作表现突出。建议进一步提升战略思维，关注行业趋势。认可其在团队建设和人才培养方面的努力。' },
      { label: '直线上级评语', name: evalManagerNames.direct, text: '整体表现符合预期，重点专项推进扎实，关键里程碑均能按计划交付。建议在下一阶段加强跨部门协作复盘，沉淀可复用的产品与推进方法。' }
    ].map(function (item) {
      return '<div class="mp-confirm-comment"><div class="mp-confirm-comment__label"><strong>' + item.label + '</strong><span>' + esc(item.name) + '</span></div><p>' + esc(item.text) + '</p></div>';
    }).join('') + '</div>', 'mp-confirm-comments-section');
    html += section('面谈内容', '', '<div class="mp-confirm-interview"><div class="mp-confirm-interview__row"><span>飞书链接</span><a href="https://bytedance.feishu.cn/docx/interview-2026-q2-zhangming" target="_blank" rel="noopener">面谈总结文档</a></div><div class="mp-confirm-interview__row"><span>飞书总结截图</span><button type="button" class="mp-confirm-interview__preview" data-action="open-interview-image" aria-label="全屏查看飞书总结截图"><img src="../employee/interview-summary-preview.svg" alt="张明2026年第二季度绩效面谈总结截图"></button></div></div>', 'mp-confirm-interview-section');
    if (final && final.reason) html += section('申诉记录', '', '<div class="mp-confirm-appeal-record"><p>' + esc(final.reason) + '</p>' + (final.goals && final.goals.length ? '<span>申诉考核项：' + esc(final.goals.map(function (id) { const goal = goals.find(function (item) { return item.id === id; }); return goal ? goal.name : id; }).join('、')) + '</span>' : '') + (final.files && final.files.length ? '<span>佐证材料：' + esc(final.files.join('、')) + '</span>' : '') + '</div>', 'mp-confirm-appeal-record-section');
    content.innerHTML = html;
    alignGoalHeaders();
    footer.innerHTML = final ? '' : '<button type="button" class="mp-button mp-confirm-appeal" data-action="appeal">有异议</button><button type="button" class="mp-button is-primary" data-action="agree">认可结果</button>';
  }
  function confirmOverview() {
    const notice = state.result ? '' : '<p class="mp-confirm-overview__notice">如未在 1 个工作日内确认结果，系统将自动视为认可并完成确认。</p>';
    return '<div class="mp-overview mp-confirm-overview"><div class="mp-confirm-overview__person"><strong>' + esc(employee.name + '｜' + employee.dept + '｜' + employee.title) + '</strong></div><div class="mp-goal-totals"><span class="mp-goal-totals__facts"><span>' + esc(employee.cycle) + '</span></span></div><div class="mp-confirm-overview__results"><strong class="mp-confirm-overview__grade">符合预期+</strong><span>最终等级</span></div>' + notice + '</div>';
  }
  function renderConfirmModule(module) {
    const subset = goals.filter(function (goal) { return goal.module === module; });
    const weight = subset.reduce(function (sum, goal) { return sum + goal.weight; }, 0);
    return '<section class="mp-section mp-goal-section mp-confirm-module" data-module="' + module + '"><div class="mp-section__head"><div class="mp-section__headline"><h2>' + module + '</h2><span class="mp-section__meta">' + goalModuleSummary(subset.length, weight) + '</span></div></div><div class="mp-list">' + subset.map(function (goal, index) {
      const result = confirmResults[goal.id];
      const facts = goal.type === 'quant' ? '<span>权重 <strong>' + goal.weight + '%</strong></span><span>挑战值 <strong>' + goal.challenge + goal.unit + '</strong></span><span>目标值 <strong>' + goal.target + goal.unit + '</strong></span>' : '<span>权重 <strong>' + goal.weight + '%</strong></span>';
      const outcome = goal.type === 'quant' ? '<div><span>完成值</span><strong>' + result.actual + '</strong></div><div><span>得分</span><strong>' + result.score + '</strong></div>' : '<div class="mp-confirm-outcome__completion"><span>完成情况</span><strong>' + esc(result.completion) + '</strong></div><div><span>等级</span><strong class="' + gradeTone(result.grade).trim() + '">' + result.grade + '</strong></div>';
      return '<div class="mp-item"><div class="mp-item__head"><span class="mp-item__index">' + (index + 1) + '.</span><div class="mp-item__copy"><span class="mp-item__name">' + esc(goal.name) + '</span></div></div><div class="mp-item__body"><p class="mp-confirm-standard">' + esc(goal.desc) + '</p><div class="mp-confirm-facts">' + facts + '</div><div class="mp-confirm-outcome' + (goal.type === 'qual' ? ' is-qual' : '') + '">' + outcome + '</div></div></div>';
    }).join('') + '</div></section>';
  }
  function renderAppeal() {
    if (state.result) {
      content.innerHTML = confirmOverview() + section('申诉记录', '', '<div class="mp-confirm-appeal-record"><p>' + esc(state.result.reason || '结果已确认') + '</p></div>', 'mp-confirm-appeal-record-section');
      footer.innerHTML = '';
      return;
    }
    const selected = state.appealDraft.goals || [];
    const options = ['KPI', 'KPA'].map(function (module) {
      return '<div class="mp-appeal-goal-group"><div class="mp-appeal-goal-group__title">' + module + '</div>' + goals.filter(function (goal) { return goal.module === module; }).map(function (goal) {
        return '<label class="mp-appeal-goal"><input type="checkbox" data-appeal-goal="' + goal.id + '"' + (selected.includes(goal.id) ? ' checked' : '') + '><span>' + esc(goal.name) + '</span></label>';
      }).join('') + '</div>';
    }).join('');
    content.innerHTML = confirmOverview() + section('申诉考核项', '可多选', '<div class="mp-appeal-goals">' + options + '</div>', 'mp-appeal-section') + section('申诉内容', '必填 · 至少10字', '<div class="mp-appeal-reason"><textarea class="mp-textarea" data-appeal-reason aria-label="申诉内容" aria-required="true" rows="3" placeholder="请说明不同意的原因，至少10个字" required>' + esc(state.appealDraft.reason || '') + '</textarea></div>', 'mp-appeal-section') + section('佐证材料', '最多5份', '<div class="mp-appeal-files"><label class="mp-appeal-upload">添加材料<input type="file" data-sheet-field="files" accept=".pdf,.jpg,.jpeg,.png" multiple></label><span>PDF、JPG 或 PNG</span><ul class="mp-file-list" id="mp-file-list"></ul></div>', 'mp-appeal-section');
    footer.innerHTML = '<button type="button" class="mp-button mp-appeal-submit" data-action="submit-appeal">提交申诉</button>';
    renderFiles();
    const textarea = content.querySelector('[data-appeal-reason]');
    if (textarea) resizeGoalTextarea(textarea);
  }
  function render() {
    ({ goal: renderGoal, approval: renderApproval, eval: renderEval, score: renderScore, confirm: renderConfirm, appeal: renderAppeal }[page] || renderGoal)();
  }
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 2500);
  }
  function openSheet(title, body, action, buttonText) {
    mask.innerHTML = '<div class="mp-sheet" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><div class="mp-sheet__head"><button type="button" data-action="close-sheet">' + goalText('取消', 'Cancel') + '</button><h2>' + esc(title) + '</h2><span></span></div><div class="mp-sheet__body">' + body + '</div><div class="mp-sheet__footer"><button type="button" class="mp-button is-primary" data-sheet-action="' + action + '">' + esc(buttonText) + '</button></div></div>';
    mask.classList.add('is-open');
    const first = mask.querySelector('textarea, button');
    if (first) first.focus();
  }
  function openInterviewImage() {
    mask.innerHTML = '<div class="mp-image-viewer" role="dialog" aria-modal="true" aria-label="飞书总结截图预览"><button type="button" class="mp-image-viewer__close" data-action="close-sheet" aria-label="关闭图片预览">×</button><img src="../employee/interview-summary-preview.svg" alt="张明2026年第二季度绩效面谈总结截图"></div>';
    mask.classList.add('is-open', 'is-image');
    mask.querySelector('button').focus();
  }
  function openEvalRating(goalId) {
    const goal = goals.find(function (item) { return item.id === goalId; });
    if (!goal || state.finished) return;
    const current = goalValue(goal, 'rating') || '';
    const options = grades.map(function (grade) {
      return '<label class="mp-rating-option' + gradeTone(grade) + '"><input type="radio" name="eval-rating" value="' + esc(grade) + '"' + (current === grade ? ' checked' : '') + '><span>' + esc(grade) + '</span></label>';
    }).join('');
    openSheet(goalText('选择自评等级', 'Choose self-rating'), '<div class="mp-rating-options" role="radiogroup" aria-label="' + esc(goal.name) + goalText('自评等级', ' self-rating') + '">' + options + '</div>', 'confirm-eval-rating', goalText('确定', 'Confirm'));
    mask.querySelector('.mp-sheet').classList.add('mp-rating-sheet');
    mask.querySelector('.mp-sheet').dataset.goalId = goalId;
    const title = mask.querySelector('.mp-rating-sheet h2');
    title.tabIndex = -1;
    title.focus();
  }
  function closeSheet() {
    const restoreImageFocus = mask.classList.contains('is-image');
    mask.classList.remove('is-open', 'is-center', 'is-image');
    mask.innerHTML = '';
    picker.kind = '';
    if (restoreImageFocus) content.querySelector('[data-action="open-interview-image"]')?.focus();
  }
  function markInvalid(element, message) {
    if (!element) return false;
    const details = element.closest('details');
    if (details) details.open = true;
    element.setAttribute('aria-invalid', 'true');
    element.scrollIntoView({ block: 'center', behavior: 'smooth' });
    element.focus();
    showToast(message);
    return true;
  }
  function firstGoalField(id, key) { return content.querySelector('[data-goal-id="' + id + '"][data-field="' + key + '"]'); }
  function validateGoal() {
    if (goals.length < 2) { showToast(goalText('至少需要2个目标', 'Add at least two goals')); return false; }
    const total = goals.reduce(function (sum, goal) { return sum + Number(goalValue(goal, 'weight') || 0); }, 0);
    if (total !== 100) { showToast(englishGoalPreview ? 'Total weight must be 100%. Current total: ' + total + '%' : '总权重需等于100%，当前为' + total + '%'); return false; }
    for (const goal of goals) {
      if (goal.type === 'qual' && !String(goalValue(goal, 'name') || '').trim()) return !markInvalid(firstGoalField(goal.id, 'name'), goalText('请填写目标名称', 'Enter a goal name'));
      if (!(Number(goalValue(goal, 'weight')) > 0)) return !markInvalid(firstGoalField(goal.id, 'weight'), goalText('请填写有效权重', 'Enter a valid weight'));
      const key = goal.type === 'quant' ? 'target' : 'desc';
      if (String(goalValue(goal, key) || '').trim()) continue;
      return !markInvalid(firstGoalField(goal.id, key), englishGoalPreview ? 'Enter ' + (key === 'target' ? 'a target value' : 'success criteria') + ' for ' + goal.name : '请填写' + goal.name + '的' + (key === 'target' ? '目标值' : '衡量标准'));
    }
    return true;
  }
  function validateEval() {
    for (const goal of goals) {
      const key = goal.type === 'quant' ? 'actual' : 'completion';
      if (!String(state.draft[goal.id] && state.draft[goal.id][key] || '').trim()) return !markInvalid(firstGoalField(goal.id, key), englishPreview ? 'Complete ' + goal.name + ' before submitting' : '请填写' + goal.name + '的完成情况');
      if (goal.type === 'qual' && !goalValue(goal, 'rating')) {
        const radio = firstGoalField(goal.id, 'rating');
        return !markInvalid(radio, englishPreview ? 'Select a self-rating for ' + goal.name : '请选择' + goal.name + '的自评等级');
      }
    }
    if (!String(state.draft.summary || '').trim()) return !markInvalid(content.querySelector('[data-field="summary"]'), goalText('请填写员工自评', 'Complete the employee self-review'));
    return true;
  }
  function validateScore() {
    const draft = state.draft[state.scoreMode] || {};
    for (const goal of goals.filter(function (item) { return item.type === 'qual'; })) {
      if (draft[goal.id] && draft[goal.id].rating) continue;
      return !markInvalid(firstGoalField(goal.id, 'rating'), '请选择' + goal.name + '的评价等级');
    }
    if (!String(draft.comment || '').trim()) return !markInvalid(content.querySelector('[data-field="score-comment"]'), '请填写总评语');
    return true;
  }
  function action(name) {
    if (name === 'save') { saveDraft(); showToast('已暂存到本机'); return; }
    if (name === 'submit-goal' && validateGoal()) openSheet(goalText('提交目标', 'Submit goals'), '<p class="mp-readonly">' + goalText('提交后将进入双线上级审批。', 'Your goals will be sent to your dotted-line manager for approval.') + '</p>', 'finish-goal', goalText('确认提交', 'Confirm submission'));
    if (name === 'submit-eval' && validateEval()) openSheet(goalText('提交自评', 'Submit self-review'), '<p class="mp-readonly">' + goalText('提交后将进入上级评分。', 'The review will move to manager rating after submission.') + '</p>', 'finish-eval', goalText('确认提交', 'Confirm submission'));
    if (name === 'reject-eval' && page === 'eval' && isOwnEvalView() && !state.finished) openSheet(goalText('驳回自评', 'Reject self-review'), field(goalText('驳回原因', 'Rejection reason'), '<textarea class="mp-textarea" data-sheet-field="reason" rows="4" placeholder="' + goalText('请填写驳回原因', 'Enter the reason for rejection') + '"></textarea>', true), 'finish-reject-eval', goalText('确认驳回', 'Confirm rejection'));
    if (name === 'approve') openSheet('通过目标', field('审批意见 <span class="mp-required">*</span>', '<textarea class="mp-textarea" data-sheet-field="reason" placeholder="填写审批意见"></textarea>', false), 'finish-approval', '确认通过');
    if (name === 'reject-approval') openSheet('驳回目标', field('驳回原因 <span class="mp-required">*</span>', '<textarea class="mp-textarea" data-sheet-field="reason" placeholder="填写驳回原因"></textarea>', false, '退回员工重新制定目标'), 'finish-reject-approval', '确认驳回');
    if (name === 'submit-score' && validateScore()) openSheet('提交评分', '<p class="mp-readonly">评分提交后将进入下一环节，得分由配置规则计算。</p>', 'finish-score', '确认提交');
    if (name === 'reject-score') openSheet('驳回评分', field('驳回原因 <span class="mp-required">*</span>', '<textarea class="mp-textarea" data-sheet-field="reason" placeholder="填写驳回原因"></textarea>', false, '退回员工重新自评'), 'finish-reject-score', '确认驳回');
    if (name === 'transfer') openSheet('转交评分', field('转交给 <span class="mp-required">*</span>', '<select class="mp-select" data-sheet-field="assignee"><option value="">请选择处理人</option><option value="李经理">李经理 · 产品部</option><option value="陈总监">陈总监 · 产品中心</option></select>', false), 'finish-transfer', '确认转交');
    if (name === 'agree') openSheet('确认结果', '<p class="mp-readonly">确认后不可撤回。</p>', 'finish-agree', '确认认可');
    if (name === 'appeal') location.assign(mobilePageUrl('mobile-appeal.html'));
    if (name === 'open-interview-image') openInterviewImage();
    if (name === 'submit-appeal') submitAppeal();
  }
  function appendGoal(goal, weight) {
    const item = Object.assign({}, goal, { id: 'gm' + Date.now() + Math.random().toString(36).slice(2, 6), weight: weight });
    goals.push(item);
    state.draft._added = state.draft._added || [];
    state.draft._added.push(item);
    saveDraft();
    return item;
  }
  function addGoal(goal, weight) {
    const item = appendGoal(goal, weight == null ? 0 : weight);
    render();
    const card = content.querySelector('[data-goal="' + item.id + '"]');
    if (card) card.scrollIntoView({ block: 'center', behavior: 'smooth' });
    if (item.type === 'qual') {
      const nameField = firstGoalField(item.id, 'name');
      if (nameField) nameField.focus();
    }
    showToast(goalText('已添加目标，请调整权重', 'Goal added. Review its weight.'));
  }
  function openGoalActions(module) {
    mask.innerHTML = '<div class="mp-sheet mp-action-sheet" role="dialog" aria-modal="true" aria-label="' + module + goalText('目标操作', ' goal actions') + '"><div class="mp-action-sheet__body"><button type="button" data-add-from-library="' + module + '">' + goalText('指标库选择', 'Choose from library') + '</button><button type="button" data-copy-history="' + module + '">' + goalText('复制历史', 'Copy previous goals') + '</button>' + (module === 'KPA' ? '<button type="button" data-add-manual="KPA">' + goalText('新增目标', 'Add a new goal') + '</button>' : '') + '</div><button type="button" class="mp-action-sheet__cancel" data-action="close-sheet">' + goalText('取消', 'Cancel') + '</button></div>';
    mask.classList.add('is-open');
    mask.querySelector('[data-add-from-library]').focus();
  }
  function openLibrary(module) {
    Object.assign(picker, { kind: 'library', module: module, search: '', categoryParent: 'all', categoryChild: 'all', nature: '全部', librarySelected: new Set() });
    const filter = function (label, key, values) {
      return '<div class="mp-picker-filter"><span class="mp-picker-filter__label">' + label + '</span><div class="mp-picker-filter__options" role="group" aria-label="' + label + '">' + values.map(function (value) {
        return '<button type="button" data-picker-filter="' + key + '" data-picker-value="' + esc(value) + '" aria-pressed="' + (value === '全部') + '">' + esc(englishGoalPreview ? ({ '全部': 'All', '正向': 'Positive', '负向': 'Negative' }[value] || value) : value) + '</button>';
      }).join('') + '</div></div>';
    };
    const body = '<input class="mp-input mp-library-search" type="search" data-library-search aria-label="' + goalText('搜索指标名称', 'Search indicators') + '" placeholder="' + goalText('输入指标名称', 'Search by indicator name') + '">' +
      '<div class="mp-picker-filters"><div id="mp-library-categories"></div>' + filter(goalText('性质', 'Trend'), 'nature', ['全部', '正向', '负向']) + '</div>' +
      '<div class="mp-picker-meta"><span>' + goalText('指标列表', 'Indicators') + '</span><span id="mp-library-count"></span></div><div id="mp-library-results" class="mp-picker-list"></div>';
    openSheet(goalText('选择目标', 'Choose goals'), body, 'confirm-library', goalText('确认选择', 'Add selected'));
    mask.querySelector('.mp-sheet').classList.add('mp-library-sheet');
    renderLibraryPicker();
  }
  function renderLibraryCategories() {
    const available = new Set(indicatorLibrary.filter(function (item) { return item.module === picker.module; }).map(function (item) { return item.categoryId; }));
    const parents = indicatorCategoryTree.filter(function (parent) {
      return parent.children.some(function (child) { return available.has(child.id); });
    });
    const parent = parents.find(function (item) { return item.id === picker.categoryParent; });
    const children = parent ? parent.children.filter(function (child) { return available.has(child.id); }) : [];
    const parentButtons = [{ id: 'all', name: goalText('全部', 'All') }].concat(parents).map(function (item) {
      return '<button type="button" data-category-parent="' + item.id + '" aria-pressed="' + (picker.categoryParent === item.id) + '">' + esc(item.name) + '</button>';
    }).join('');
    const childButtons = [{ id: 'all', name: goalText('全部', 'All') }].concat(children).map(function (item) {
      return '<button type="button" data-category-child="' + item.id + '" aria-pressed="' + (picker.categoryChild === item.id) + '">' + esc(item.name) + '</button>';
    }).join('');
    mask.querySelector('#mp-library-categories').innerHTML = '<div class="mp-category-control"><div class="mp-category-control__parents" role="group" aria-label="' + goalText('一级分类', 'Main categories') + '">' + parentButtons + '</div>' + (parent ? '<div class="mp-category-control__children" role="group" aria-label="' + goalText('二级分类', 'Subcategories') + '">' + childButtons + '</div>' : '') + '</div>';
  }
  function renderLibraryPicker() {
    if (picker.kind !== 'library') return;
    renderLibraryCategories();
    mask.querySelectorAll('[data-picker-filter]').forEach(function (button) {
      button.setAttribute('aria-pressed', String(picker[button.dataset.pickerFilter] === button.dataset.pickerValue));
    });
    const parent = indicatorCategoryTree.find(function (item) { return item.id === picker.categoryParent; });
    const allowedCategories = picker.categoryChild !== 'all' ? new Set([picker.categoryChild]) : parent ? new Set(parent.children.map(function (child) { return child.id; })) : null;
    const options = indicatorLibrary.filter(function (item) {
      return item.module === picker.module && (!allowedCategories || allowedCategories.has(item.categoryId)) &&
        (picker.nature === '全部' || item.nature === picker.nature) && item.name.toLowerCase().includes(picker.search.toLowerCase());
    });
    mask.querySelector('#mp-library-count').textContent = englishGoalPreview ? picker.librarySelected.size + ' selected · ' + options.length + ' results' : '已选 ' + picker.librarySelected.size + ' 项 · 共 ' + options.length + ' 项';
    mask.querySelector('#mp-library-results').innerHTML = options.length ? options.map(function (item) {
      return '<label class="mp-picker-option"><input type="checkbox" data-library-id="' + item.id + '"' + (picker.librarySelected.has(item.id) ? ' checked' : '') + '><span class="mp-picker-option__content"><strong>' + esc(item.name) + '</strong><span>' + esc(item.category) + ' · ' + esc(englishGoalPreview ? { '正向': 'Positive', '负向': 'Negative' }[item.nature] : item.nature) + ' · ' + goalText('单位 ', 'Unit: ') + esc(item.unit) + '</span><small>' + esc(item.desc) + '</small></span></label>';
    }).join('') : '<p class="mp-picker-empty">' + goalText('没有符合条件的指标', 'No matching indicators') + '</p>';
  }
  function openHistory(module) {
    Object.assign(picker, { kind: 'history', module: module, period: historyPeriods[0], historySelected: new Set() });
    const years = historyYears.map(function (year) {
      return '<button type="button" data-history-year="' + year + '" aria-pressed="false">' + year + goalText('年', '') + '</button>';
    }).join('');
    function nav(kind, direction, label) {
      return '<button type="button" class="mp-period-control__nav" data-history-period-shift="' + kind + '" data-period-step="' + direction + '" aria-label="' + label + '" title="' + label + '"><span aria-hidden="true"></span></button>';
    }
    const body = '<div class="mp-history-period-picker mp-category-control mp-period-control"><div class="mp-period-control__row">' + nav('year', -1, goalText('切换到较近年份', 'Next year')) + '<div class="mp-category-control__parents" role="group" aria-label="' + goalText('年份', 'Year') + '">' + years + '</div>' + nav('year', 1, goalText('切换到较早年份', 'Previous year')) + '</div><div class="mp-period-control__row">' + nav('month', -1, goalText('切换到较近月份', 'Next month')) + '<div class="mp-category-control__children" data-history-month-options role="group" aria-label="' + goalText('周期', 'Period') + '"></div>' + nav('month', 1, goalText('切换到较早月份', 'Previous month')) + '</div></div>' +
      '<div class="mp-picker-meta"><button type="button" class="mp-picker-select-all" data-history-all>' + goalText('全选', 'Select all') + '</button><span id="mp-history-count">' + goalText('已选 0 项', '0 selected') + '</span></div><div id="mp-history-results" class="mp-picker-list"></div>';
    openSheet(goalText('复制历史目标', 'Copy previous goals'), body, 'confirm-history', goalText('确认复制', 'Copy selected'));
    renderHistoryPicker();
  }
  function historyOptions() {
    return (historyGoals[picker.period] || []).filter(function (goal) { return goal.module === picker.module; });
  }
  function historyMonthsForYear(year) {
    return historyPeriods.filter(function (period) { return period.startsWith(year + '年'); });
  }
  function renderHistoryPicker() {
    if (picker.kind !== 'history') return;
    const year = picker.period.slice(0, 4);
    const months = historyMonthsForYear(year);
    const monthIndex = months.indexOf(picker.period);
    const monthStart = Math.min(Math.max(monthIndex - 2, 0), Math.max(months.length - 4, 0));
    mask.querySelectorAll('[data-history-year]').forEach(function (button) {
      button.setAttribute('aria-pressed', String(button.dataset.historyYear === year));
    });
    mask.querySelector('[data-history-month-options]').innerHTML = months.slice(monthStart, monthStart + 4).map(function (period) {
      return '<button type="button" data-history-period="' + esc(period) + '" aria-pressed="' + (picker.period === period) + '">' + esc(historyMonthLabel(period)) + '</button>';
    }).join('');
    mask.querySelectorAll('[data-history-period-shift]').forEach(function (button) {
      const options = button.dataset.historyPeriodShift === 'year' ? historyYears : months;
      const currentIndex = button.dataset.historyPeriodShift === 'year' ? historyYears.indexOf(year) : monthIndex;
      button.disabled = !options[currentIndex + Number(button.dataset.periodStep)];
    });
    const options = historyOptions();
    mask.querySelector('#mp-history-count').textContent = englishGoalPreview ? picker.historySelected.size + ' selected' : '已选 ' + picker.historySelected.size + ' 项';
    mask.querySelector('[data-history-all]').textContent = options.length && picker.historySelected.size === options.length ? goalText('取消全选', 'Clear all') : goalText('全选', 'Select all');
    mask.querySelector('#mp-history-results').innerHTML = options.length ? options.map(function (goal, index) {
      return '<label class="mp-picker-option"><input type="checkbox" data-history-index="' + index + '"' + (picker.historySelected.has(index) ? ' checked' : '') + '><span class="mp-picker-option__content"><strong>' + esc(goal.name) + '</strong><span>' + esc(goal.module) + ' · ' + (goal.type === 'quant' ? goalText('定量', 'Quantitative') : goalText('定性', 'Qualitative')) + ' · ' + goalText('权重 ', 'Weight ') + esc(goal.weight) + '%</span>' + (goal.type === 'quant' ? '<small>' + goalText('目标值 ', 'Target ') + esc(goal.target) + esc(goal.unit) + '</small>' : '') + '</span></label>';
    }).join('') : '<p class="mp-picker-empty">' + goalText('该周期暂无可复制的目标', 'No goals available for this period') + '</p>';
  }
  function deleteGoal(id) {
    const goal = goals.find(function (item) { return item.id === id; });
    if (!goal) return;
    mask.innerHTML = '<div class="mp-confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="mp-delete-title" aria-describedby="mp-delete-message"><h2 id="mp-delete-title">' + goalText('删除目标', 'Delete goal') + '</h2><p id="mp-delete-message">' + (englishGoalPreview ? 'Delete “' + esc(goalValue(goal, 'name') || 'this goal') + '”?' : '确定删除「' + esc(goalValue(goal, 'name') || '该目标') + '」吗？') + '</p><div class="mp-confirm-dialog__actions"><button type="button" class="mp-button is-outline" data-action="close-sheet">' + goalText('取消', 'Cancel') + '</button><button type="button" class="mp-button is-danger" data-sheet-action="delete:' + id + '">' + goalText('确认', 'Delete') + '</button></div></div>';
    mask.classList.add('is-open', 'is-center');
    mask.querySelector('[data-action="close-sheet"]').focus();
  }
  function refreshGoalTotals() {
    if (page !== 'goal' || !isEditableGoalView()) return;
    const total = goals.reduce(function (sum, goal) { return sum + Number(goalValue(goal, 'weight') || 0); }, 0);
    const totalElement = content.querySelector('#mp-weight-total');
    if (totalElement) totalElement.textContent = total + '%';
    content.querySelectorAll('.mp-goal-section').forEach(function (section) {
      const module = section.dataset.module;
      const subset = goals.filter(function (goal) { return goal.module === module; });
      const weight = subset.reduce(function (sum, goal) { return sum + Number(goalValue(goal, 'weight') || 0); }, 0);
      section.querySelector('.mp-section__meta').innerHTML = goalModuleSummary(subset.length, weight);
    });
  }
  function mobilePageUrl(name) {
    const url = new URL(name, location.href);
    const script = document.querySelector('script[src*="mobile-performance.js"]');
    const revision = new URL(script.src).searchParams.get('v');
    if (revision) url.searchParams.set('rev', revision);
    return url.toString();
  }
  function saveAppealDraft() {
    const reason = content.querySelector('[data-appeal-reason]');
    state.appealDraft = {
      reason: reason ? reason.value : '',
      goals: Array.from(content.querySelectorAll('[data-appeal-goal]:checked')).map(function (item) { return item.dataset.appealGoal; })
    };
    try { localStorage.setItem(appealDraftKey, JSON.stringify(state.appealDraft)); } catch (_) { /* Keep the current page editable. */ }
  }
  function submitAppeal() {
    const reasonField = content.querySelector('[data-appeal-reason]');
    const reason = reasonField.value.trim();
    if (reason.length < 10) { markInvalid(reasonField, '申诉内容至少填写10个字'); return; }
    const selected = Array.from(content.querySelectorAll('[data-appeal-goal]:checked')).map(function (item) { return item.dataset.appealGoal; });
    const result = { status: '已提交申诉', tone: 'danger', reason: reason, goals: selected, files: state.files.map(function (file) { return file.name; }), time: new Date().toLocaleString('zh-CN', { hour12: false }) };
    const button = footer.querySelector('[data-action="submit-appeal"]');
    button.disabled = true;
    const saveFiles = state.files.length ? window.HRONE_APPEAL_FILES.save('mobile-EMP0001', employee.cycle, state.files) : Promise.resolve();
    saveFiles.then(function () {
      try {
        localStorage.setItem(resultStorageKey, JSON.stringify(result));
        localStorage.removeItem(appealDraftKey);
      } catch (_) {
        button.disabled = false;
        showToast('申诉内容未能保存，请重试');
        return;
      }
      state.result = result;
      location.assign(mobilePageUrl('mobile-confirm.html'));
    }, function () {
      button.disabled = false;
      showToast('附件未能保存，请重试');
    });
  }
  function renderFiles() {
    const list = document.getElementById('mp-file-list');
    if (list) list.innerHTML = state.files.map(function (file, index) { return '<li><span>' + esc(file.name) + '</span><button type="button" data-remove-file="' + index + '" aria-label="移除' + esc(file.name) + '">×</button></li>'; }).join('');
  }
  function finishSheet(kind) {
    if (kind === 'close') { closeSheet(); return; }
    if (kind === 'confirm-eval-rating') {
      const selected = mask.querySelector('input[name="eval-rating"]:checked');
      if (!selected) { showToast(goalText('请选择自评等级', 'Choose a self-rating')); return; }
      const goalId = mask.querySelector('.mp-rating-sheet').dataset.goalId;
      state.draft[goalId] = state.draft[goalId] || {};
      state.draft[goalId].rating = selected.value;
      saveDraft();
      const trigger = firstGoalField(goalId, 'rating');
      trigger.querySelector('.mp-eval-rating-value').textContent = selected.value;
      trigger.classList.add('is-selected');
      grades.forEach(function (_, index) { trigger.classList.remove('is-grade-' + index); });
      trigger.classList.add(gradeTone(selected.value).trim());
      trigger.setAttribute('aria-label', goals.find(function (goal) { return goal.id === goalId; }).name + goalText('自评等级，', ' self-rating, ') + selected.value);
      trigger.removeAttribute('aria-invalid');
      closeSheet();
      trigger.focus();
      return;
    }
    if (kind === 'confirm-library') {
      const selected = indicatorLibrary.filter(function (item) { return item.module === picker.module && picker.librarySelected.has(item.id); });
      if (!selected.length) { showToast(goalText('请至少选择一个目标', 'Select at least one goal')); return; }
      const added = selected.map(function (item) {
        return appendGoal(Object.assign({}, item, { ruleFormula: item.type === 'quant' ? defaultRule : '' }), 10);
      });
      closeSheet();
      render();
      const last = content.querySelector('[data-goal="' + added[added.length - 1].id + '"]');
      if (last) last.scrollIntoView({ block: 'center', behavior: 'smooth' });
      showToast(englishGoalPreview ? added.length + ' goals added. Review the total weight.' : '已添加 ' + added.length + ' 个目标，请检查总权重');
      return;
    }
    if (kind === 'confirm-history') {
      if (!picker.historySelected.size) { showToast(goalText('请至少选择一个目标', 'Select at least one goal')); return; }
      const options = historyOptions();
      const added = Array.from(picker.historySelected).sort(function (a, b) { return a - b; }).map(function (index) {
        return appendGoal(options[index], options[index].weight);
      });
      closeSheet();
      render();
      const last = content.querySelector('[data-goal="' + added[added.length - 1].id + '"]');
      if (last) last.scrollIntoView({ block: 'center', behavior: 'smooth' });
      showToast(englishGoalPreview ? added.length + ' goals copied. Review the total weight.' : '已复制 ' + added.length + ' 个目标，请检查总权重');
      return;
    }
    if (kind.startsWith('delete:')) {
      const id = kind.slice(7);
      const index = goals.findIndex(function (goal) { return goal.id === id; });
      if (index >= 0) goals.splice(index, 1);
      state.draft._deleted = state.draft._deleted || [];
      state.draft._deleted.push(id);
      if (state.draft._added) state.draft._added = state.draft._added.filter(function (goal) { return goal.id !== id; });
      delete state.draft[id];
      saveDraft();
      closeSheet(); render(); showToast(goalText('目标已删除', 'Goal deleted')); return;
    }
    const reasonField = mask.querySelector('[data-sheet-field="reason"]');
    const reason = reasonField ? reasonField.value.trim() : '';
    if (kind === 'finish-transfer' && !mask.querySelector('[data-sheet-field="assignee"]').value) { showToast('请选择转交处理人'); return; }
    if (['finish-approval', 'finish-reject-approval', 'finish-reject-score'].includes(kind) && !reason) { markInvalid(reasonField, '请填写意见或原因'); return; }
    if (kind === 'finish-reject-eval' && !reason) { markInvalid(reasonField, goalText('请填写驳回原因', 'Enter a rejection reason')); return; }
    if (kind === 'finish-agree') {
      state.result = { status: '已确认', tone: 'success' };
      try { localStorage.setItem(resultStorageKey, JSON.stringify(state.result)); } catch (_) { /* Demo remains complete for this session. */ }
    } else if (kind === 'finish-reject-eval') {
      state.draft._evalRejectReason = reason;
      saveDraft();
    } else if (page === 'approval' || page === 'score') {
      state.finishedModes[page === 'approval' ? state.approvalMode : state.scoreMode] = kind === 'finish-approval' ? '已通过' : kind === 'finish-transfer' ? '已转交' : kind.indexOf('reject') > -1 ? '已驳回' : '已提交';
      saveDraft();
    } else {
      state.finished = true;
      if (kind === 'finish-eval') delete state.draft._evalRejectReason;
      if (formPage) state.draft._finished = true;
      saveDraft();
    }
    closeSheet();
    render();
    content.scrollTop = 0;
    showToast(kind === 'finish-agree' ? '结果已确认' : kind.indexOf('reject') > -1 ? goalText('已驳回', 'Rejected') : goalText('已提交', 'Submitted'));
  }

  app.addEventListener('input', function (event) {
    const target = event.target;
    if (page === 'appeal' && target.hasAttribute('data-appeal-reason')) {
      target.removeAttribute('aria-invalid');
      resizeGoalTextarea(target);
      saveAppealDraft();
      return;
    }
    if (target.hasAttribute('data-library-search')) { picker.search = target.value.trim(); renderLibraryPicker(); return; }
    if (!target.dataset.field || target.type === 'radio') return;
    target.removeAttribute('aria-invalid');
    if (target.dataset.field === 'summary') state.draft.summary = target.value;
    else if (target.dataset.field === 'score-comment') {
      state.draft[state.scoreMode] = state.draft[state.scoreMode] || {};
      state.draft[state.scoreMode].comment = target.value;
    } else if (target.dataset.goalId) {
      if (page === 'score') {
        const modeDraft = state.draft[state.scoreMode] = state.draft[state.scoreMode] || {};
        modeDraft[target.dataset.goalId] = modeDraft[target.dataset.goalId] || {};
        modeDraft[target.dataset.goalId][target.dataset.field] = target.value;
      } else {
        state.draft[target.dataset.goalId] = state.draft[target.dataset.goalId] || {};
        state.draft[target.dataset.goalId][target.dataset.field] = target.value;
        if (page === 'eval' && target.dataset.field === 'actual') {
          const goal = goals.find(function (item) { return item.id === target.dataset.goalId; });
          const score = goal ? quantitativeScore(goal, target.value) : null;
          const scoreNode = target.closest('.mp-item').querySelector('[data-score-for]');
          if (scoreNode) {
            scoreNode.textContent = score === null ? '—' : score + goalText(' 分', ' pts');
            scoreNode.className = 'mp-eval-score__value' + scoreTone(score);
          }
        }
        if (page === 'goal' && target.dataset.field === 'weight') refreshGoalTotals();
        if (page === 'goal' && target.dataset.field === 'name') {
          resizeGoalTextarea(target);
          const deleteButton = target.closest('.mp-item').querySelector('[data-delete-goal]');
          if (deleteButton) deleteButton.setAttribute('aria-label', goalText('删除目标：', 'Delete goal: ') + (target.value || goalText('未命名目标', 'Untitled goal')));
        }
        if (page === 'goal' && target.dataset.field === 'desc') resizeGoalTextarea(target);
        if (page === 'goal' && ['challenge', 'target', 'baseline'].includes(target.dataset.field)) {
          const goal = goals.find(function (item) { return item.id === target.dataset.goalId; });
          const standard = target.closest('.mp-item').querySelector('.mp-goal-standard');
          if (goal && standard) standard.outerHTML = goalStandardBlock(goal);
        }
      }
    }
    if (page === 'eval' && target.tagName === 'TEXTAREA') resizeGoalTextarea(target);
    if (formPage) saveDraft();
  });
  app.addEventListener('change', function (event) {
    const target = event.target;
    if (page === 'appeal' && target.hasAttribute('data-appeal-goal')) { saveAppealDraft(); return; }
    if (target.hasAttribute('data-library-id')) {
      if (target.checked) picker.librarySelected.add(target.dataset.libraryId);
      else picker.librarySelected.delete(target.dataset.libraryId);
      mask.querySelector('#mp-library-count').textContent = englishGoalPreview ? picker.librarySelected.size + ' selected · ' + mask.querySelectorAll('[data-library-id]').length + ' results' : '已选 ' + picker.librarySelected.size + ' 项 · 共 ' + mask.querySelectorAll('[data-library-id]').length + ' 项';
      return;
    }
    if (target.hasAttribute('data-history-index')) {
      const index = Number(target.dataset.historyIndex);
      if (target.checked) picker.historySelected.add(index);
      else picker.historySelected.delete(index);
      renderHistoryPicker();
      return;
    }
    if (target.type === 'radio' && target.dataset.field === 'rating') {
      if (page === 'score') {
        const modeDraft = state.draft[state.scoreMode] = state.draft[state.scoreMode] || {};
        modeDraft[target.dataset.goalId] = modeDraft[target.dataset.goalId] || {};
        modeDraft[target.dataset.goalId].rating = target.value;
      } else {
        state.draft[target.dataset.goalId] = state.draft[target.dataset.goalId] || {};
        state.draft[target.dataset.goalId].rating = target.value;
      }
      target.removeAttribute('aria-invalid');
      if (page === 'eval') saveDraft();
    }
    if (target.dataset.sheetField === 'files') {
      const incoming = Array.from(target.files || []);
      if (incoming.some(function (file) { return !/\.(pdf|jpe?g|png)$/i.test(file.name); })) { showToast('仅支持 PDF、JPG 或 PNG'); target.value = ''; return; }
      if (state.files.length + incoming.length > 5) { showToast('最多添加5份材料'); target.value = ''; return; }
      state.files = state.files.concat(incoming);
      target.value = '';
      renderFiles();
    }
  });
  app.addEventListener('click', function (event) {
    const button = event.target.closest('button');
    if (!button) {
      if (formPage && event.target === personDrawer) closePersonDrawer();
      return;
    }
    if (formPage && button.hasAttribute('data-language-toggle')) {
      const url = new URL(location.href);
      if (englishPreview) url.searchParams.delete('lang');
      else url.searchParams.set('lang', 'en');
      const script = document.querySelector('script[src*="mobile-performance.js"]');
      const revision = new URL(script.src).searchParams.get('v');
      if (revision) url.searchParams.set('rev', revision);
      location.assign(url.toString());
      return;
    }
    if (button.dataset.action === 'close-sheet') { closeSheet(); return; }
    if (page === 'eval' && button.dataset.ratingGoal) { openEvalRating(button.dataset.ratingGoal); return; }
    if (formPage && button.hasAttribute('data-person-toggle')) {
      openPersonDrawer();
      return;
    }
    if (formPage && button.hasAttribute('data-person-close')) { closePersonDrawer(); return; }
    if (page === 'goal' && (button.dataset.goalYear || button.dataset.goalQuarter || button.dataset.goalPeriodShift)) {
      const shift = button.dataset.goalPeriodShift;
      const options = shift === 'year' ? goalYears : goalQuarters;
      const current = shift === 'year' ? state.goalYear : state.goalQuarter;
      const next = shift ? options[options.indexOf(current) + Number(button.dataset.periodStep)] : '';
      const year = button.dataset.goalYear || (shift === 'year' ? next : '');
      const quarter = button.dataset.goalQuarter || (shift === 'quarter' ? next : '');
      if (year && year !== state.goalYear) {
        state.goalYear = year;
        state.goalQuarter = year === '2026' ? 'Q2' : 'Q4';
      } else if (quarter && quarter !== state.goalQuarter) {
        state.goalQuarter = quarter;
      } else return;
      renderGoal();
      content.querySelector('[data-person-toggle]').setAttribute('aria-expanded', 'true');
      content.scrollTop = 0;
      syncGoalPeriodControls();
      return;
    }
    if (formPage && button.dataset.personId) {
      if (page === 'goal') state.personId = button.dataset.personId;
      else state.evalPersonId = button.dataset.personId;
      closePersonDrawer(false);
      render();
      content.scrollTop = 0;
      content.querySelector('[data-person-toggle]').focus();
      return;
    }
    if (button.dataset.action) { action(button.dataset.action); return; }
    if (button.dataset.sheetAction) { finishSheet(button.dataset.sheetAction); return; }
    if (button.dataset.categoryParent) {
      picker.categoryParent = button.dataset.categoryParent;
      picker.categoryChild = 'all';
      renderLibraryPicker();
      return;
    }
    if (button.dataset.categoryChild) {
      picker.categoryChild = button.dataset.categoryChild;
      renderLibraryPicker();
      return;
    }
    if (button.dataset.pickerFilter) { picker[button.dataset.pickerFilter] = button.dataset.pickerValue; renderLibraryPicker(); return; }
    if (button.dataset.addFromLibrary) { openLibrary(button.dataset.addFromLibrary); return; }
    if (button.dataset.copyHistory) { openHistory(button.dataset.copyHistory); return; }
    if (button.dataset.moduleActions) { openGoalActions(button.dataset.moduleActions); return; }
    if (button.dataset.addManual) { closeSheet(); addGoal({ module: 'KPA', type: 'qual', name: '', desc: '', std2: '', std3: '', std4: '' }); return; }
    if (button.dataset.deleteGoal) { event.preventDefault(); event.stopPropagation(); deleteGoal(button.dataset.deleteGoal); return; }
    if (button.dataset.historyPeriod || button.dataset.historyYear || button.dataset.historyPeriodShift) {
      const year = picker.period.slice(0, 4);
      const shift = button.dataset.historyPeriodShift;
      const choices = shift === 'year' ? historyYears : historyMonthsForYear(year);
      const current = shift === 'year' ? year : picker.period;
      const shifted = shift ? choices[choices.indexOf(current) + Number(button.dataset.periodStep)] : '';
      const nextYear = button.dataset.historyYear || (shift === 'year' ? shifted : '');
      if (nextYear === year) return;
      const nextPeriod = nextYear ? historyMonthsForYear(nextYear)[0] : (button.dataset.historyPeriod || shifted);
      if (nextPeriod && picker.period !== nextPeriod) {
        picker.period = nextPeriod;
        picker.historySelected.clear();
        renderHistoryPicker();
      }
      return;
    }
    if (button.hasAttribute('data-history-all')) {
      const count = historyOptions().length;
      if (picker.historySelected.size === count) picker.historySelected.clear();
      else picker.historySelected = new Set(Array.from({ length: count }, function (_, index) { return index; }));
      renderHistoryPicker();
      return;
    }
    if (button.dataset.modeKind) {
      if (button.dataset.modeKind === 'approval') state.approvalMode = button.dataset.mode;
      else state.scoreMode = button.dataset.mode;
      render();
      content.scrollTop = 0;
      return;
    }
    if (button.dataset.removeFile) { state.files.splice(Number(button.dataset.removeFile), 1); renderFiles(); }
  });
  mask.addEventListener('click', function (event) { if (event.target === mask) closeSheet(); });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && mask.classList.contains('is-open')) { event.preventDefault(); closeSheet(); return; }
    if (!formPage || !state.peopleOpen) return;
    if (event.key === 'Escape') { event.preventDefault(); closePersonDrawer(); return; }
    if (event.key !== 'Tab') return;
    const buttons = Array.from(personDrawer.querySelectorAll('button, select'));
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
  window.addEventListener('resize', function () {
    if (!formPage) return;
    content.querySelectorAll('.mp-item__name-input, .mp-goal-description textarea').forEach(resizeGoalTextarea);
    alignGoalHeaders();
    syncGoalStickyHeaders();
  });
  content.addEventListener('scroll', syncGoalStickyHeaders, { passive: true });
  render();
})();
