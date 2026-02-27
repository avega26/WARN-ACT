const officialLinks = {
  warn: "https://www.pa.gov/agencies/dli/programs-services/workforce-development-home/warn-requirements/warn-notices",
  tax: "https://www.pa.gov/agencies/revenue/resources/tax-types-and-information/personal-income-tax/working-pennsylvanians-tax-credit",
  claim: "https://benefits.uc.pa.gov/vosnet/default.aspx",
  faq: "https://www.pa.gov/agencies/dli/resources/for-claimants-workers/benefits-information/using-the-uc-system/claimant-faqs/filing-for-unemployment-compensation-faqs",
  federalPrograms: "https://www.pa.gov/agencies/dli/programs-services/unemployment/federal-programs",
  inPersonHelp: "https://www.pacareerlink.pa.gov/",
};

const defaultWarnNotices = [
  {
    noticeDate: "2025-11-15",
    business: "Rite Aid",
    businessUrl: "https://www.riteaid.com",
    county: "Cumberland",
    workers: 92,
    type: "Layoff",
    details: "Distribution staffing reduction",
  },
  {
    noticeDate: "2025-12-06",
    business: "UPMC",
    businessUrl: "https://www.upmc.com",
    county: "Allegheny",
    workers: 115,
    type: "Layoff",
    details: "Administrative restructuring",
  },
  {
    noticeDate: "2025-12-20",
    business: "FedEx",
    businessUrl: "https://www.fedex.com",
    county: "Lehigh",
    workers: 61,
    type: "Layoff",
    details: "Regional warehouse changes",
  },
  {
    noticeDate: "2026-01-09",
    business: "Walmart",
    businessUrl: "https://www.walmart.com",
    county: "Luzerne",
    workers: 84,
    type: "Layoff",
    details: "Store support consolidation",
  },
  {
    noticeDate: "2026-01-29",
    business: "Giant Eagle",
    businessUrl: "https://www.gianteagle.com",
    county: "Westmoreland",
    workers: 57,
    type: "Layoff",
    details: "Facility modernization",
  },
  {
    noticeDate: "2026-02-11",
    business: "Aramark",
    businessUrl: "https://www.aramark.com",
    county: "Philadelphia",
    workers: 126,
    type: "Plant Closure",
    details: "Contract closure",
  },
  {
    noticeDate: "2026-02-23",
    business: "Comcast",
    businessUrl: "https://corporate.comcast.com",
    county: "Montgomery",
    workers: 73,
    type: "Layoff",
    details: "Team realignment",
  },
];
let warnNotices = [...defaultWarnNotices];
const warnDataMeta = {
  lastUpdated: null,
  loadError: false,
};

const countySupportData = {
  Allegheny: {
    office: "PA CareerLink Pittsburgh",
    address: "304 Wood St, Pittsburgh, PA 15222",
    hours: "Mon-Fri, 8:30 AM - 4:30 PM",
    phone: "+14125529000",
    mapsQuery: "PA CareerLink Pittsburgh 304 Wood St Pittsburgh PA 15222",
    appointmentUrl: "https://www.pacareerlink.pa.gov/",
  },
  Berks: {
    office: "PA CareerLink Berks County",
    address: "1920 Kutztown Rd, Reading, PA 19604",
    hours: "Mon-Fri, 8:30 AM - 4:30 PM",
    phone: "+16104516100",
    mapsQuery: "PA CareerLink Berks County 1920 Kutztown Rd Reading PA 19604",
    appointmentUrl: "https://www.pacareerlink.pa.gov/",
  },
  Philadelphia: {
    office: "PA CareerLink Philadelphia",
    address: "990 Spring Garden St, Philadelphia, PA 19123",
    hours: "Mon-Fri, 8:30 AM - 4:30 PM",
    phone: "+12159222700",
    mapsQuery: "PA CareerLink Philadelphia 990 Spring Garden St Philadelphia PA 19123",
    appointmentUrl: "https://www.pacareerlink.pa.gov/",
  },
  Montgomery: {
    office: "PA CareerLink Montgomery County",
    address: "1430 DeKalb St, Norristown, PA 19401",
    hours: "Mon-Fri, 8:30 AM - 4:30 PM",
    phone: "+16102702600",
    mapsQuery: "PA CareerLink Montgomery County 1430 DeKalb St Norristown PA 19401",
    appointmentUrl: "https://www.pacareerlink.pa.gov/",
  },
  Lehigh: {
    office: "PA CareerLink Lehigh Valley",
    address: "555 Union Blvd, Allentown, PA 18109",
    hours: "Mon-Fri, 8:30 AM - 4:30 PM",
    phone: "+16104372100",
    mapsQuery: "PA CareerLink Lehigh Valley 555 Union Blvd Allentown PA 18109",
    appointmentUrl: "https://www.pacareerlink.pa.gov/",
  },
  Luzerne: {
    office: "PA CareerLink Luzerne County",
    address: "7 N Wilkes-Barre Blvd, Wilkes-Barre, PA 18702",
    hours: "Mon-Fri, 8:30 AM - 4:30 PM",
    phone: "+15708262035",
    mapsQuery: "PA CareerLink Luzerne County 7 N Wilkes-Barre Blvd Wilkes-Barre PA 18702",
    appointmentUrl: "https://www.pacareerlink.pa.gov/",
  },
};

const siteText = {
  en: {
    htmlLang: "en",
    siteLanguageLabel: "Site language",
    heroEyebrow: "Commonwealth of Pennsylvania Pilot (Mock)",
    heroTitle: "WARN Notice & Unemployment Support Dashboard",
    heroLead:
      "A centralized, accessible place for Pennsylvanians impacted by layoffs to review WARN notices, connect to unemployment support, and find next steps quickly.",
    heroBtnWarn: "View WARN Notices",
    heroBtnHelp: "Get Help Now",
    resourceTitle: "Immediate Resources",
    resourceTaxTitle: "Working Pennsylvanians Tax Credit",
    resourceTaxCopy: "Check eligibility and apply for tax relief if your income has changed.",
    resourceTaxLink: "Open Tax Credit Resource",
    openTax: "Open Tax Credit Calculator",
    resourceClaimTitle: "File an Unemployment Claim",
    resourceClaimCopy: "Start a claim through Pennsylvania's unemployment compensation system.",
    resourceClaimLink: "Open Claims Portal",
    resourceFaqTitle: "Unemployment Filing FAQs",
    resourceFaqCopy: "Open the FAQ viewer in this site and switch languages.",
    openFaq: "Open FAQ Pop-up",
    resourceFederalTitle: "Federal Unemployment Programs",
    resourceFederalCopy: "Review federal unemployment programs and updates from Pennsylvania.",
    resourceFederalLink: "Open Federal Programs",
    warnTitle: "WARN Notices",
    warnSourceLink: "Official WARN Notices Source",
    warnLastUpdatedLabel: "WARN data last updated",
    warnLastUpdatedFallback: "Using bundled sample data",
    warnCopy: "Filter by keyword, date range, and month. Results are grouped by month.",
    labelSearch: "Search",
    searchPlaceholder: "Company, county, or reason",
    labelStartDate: "From",
    labelEndDate: "To",
    labelMonthFilter: "Month",
    monthAll: "All months",
    labelSort: "Sort by date",
    sortDesc: "Newest first",
    sortAsc: "Oldest first",
    warnHeaderDate: "Notice Date",
    warnHeaderBusiness: "Business",
    warnHeaderCounty: "County",
    warnHeaderWorkers: "Affected Workers",
    warnHeaderType: "Type",
    warnHeaderDetails: "Details",
    warnBadgeLayoff: "Layoff",
    warnBadgeClosure: "Plant Closure",
    warnAriaSuffix: "notices",
    countySupportTitle: "County Support & Live Handoff",
    countySupportBadge: "Human Help",
    countySupportCopy: "Find local support by county, then connect to a real office or official channel.",
    labelCountySelect: "Select county",
    supportOfficeDefault: "CareerLink Office",
    supportMapLink: "Open Map Directions",
    supportPhoneLink: "Call Local Office",
    liveHandoffTitle: "Live Handoff Options",
    liveHandoffCopy: "Need direct help? Use official contact channels.",
    liveHandoffClaims: "Open Claims Portal",
    liveHandoffFaq: "UC FAQ / Contact Guidance",
    supportAppointmentLink: "Book/Find In-Person Help",
    reminderTitle: "Weekly Certification Reminder",
    reminderBadge: "Optional",
    reminderCopy: "Set a weekly reminder to submit your UC certification. Reminders are stored only in this browser.",
    labelReminderDay: "Reminder day",
    labelReminderTime: "Reminder time",
    labelReminderEnabled: "Enable reminder",
    labelReminderNotify: "Browser notification",
    reminderSave: "Save Reminder",
    reminderOn: "On",
    reminderOff: "Off",
    reminderDays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    certAlertClaims: "Open Claims Portal",
    certMarkDone: "Mark done this week",
    certDismiss: "Dismiss",
    chatToggle: "Ask PA Assistant",
    reminderOffText: "Reminder is off.",
    reminderNextText: "Next reminder",
    reminderBlocked: "Notifications are blocked in your browser. Reminder is still saved in-page.",
    reminderInvalidIncome: "Please enter a valid income amount to calculate.",
    noWarnMatch: "No notices match your filters.",
    noFaqMatch: "No FAQ results match your search.",
    faqSearchPlaceholder: "Search questions",
    faqExpandAll: "Expand all",
    faqCollapseAll: "Collapse all",
  },
  es: {
    htmlLang: "es",
    siteLanguageLabel: "Idioma del sitio",
    heroEyebrow: "Piloto del Commonwealth de Pennsylvania (Simulado)",
    heroTitle: "Panel de Avisos WARN y Apoyo de Desempleo",
    heroLead:
      "Un lugar centralizado y accesible para que los residentes de Pennsylvania afectados por despidos revisen avisos WARN, se conecten con apoyo y encuentren próximos pasos.",
    heroBtnWarn: "Ver avisos WARN",
    heroBtnHelp: "Obtener ayuda ahora",
    resourceTitle: "Recursos inmediatos",
    resourceTaxTitle: "Crédito Tributario para Trabajadores de Pennsylvania",
    resourceTaxCopy: "Revise elegibilidad y solicite alivio tributario si su ingreso cambió.",
    resourceTaxLink: "Abrir recurso del crédito tributario",
    openTax: "Abrir calculadora del crédito tributario",
    resourceClaimTitle: "Presentar reclamo de desempleo",
    resourceClaimCopy: "Inicie un reclamo en el sistema de compensación por desempleo de Pennsylvania.",
    resourceClaimLink: "Abrir portal de reclamos",
    resourceFaqTitle: "Preguntas frecuentes de desempleo",
    resourceFaqCopy: "Abra el visor de FAQ en este sitio y cambie de idioma.",
    openFaq: "Abrir ventana de FAQ",
    resourceFederalTitle: "Programas federales de desempleo",
    resourceFederalCopy: "Revise programas federales de desempleo y actualizaciones de Pennsylvania.",
    resourceFederalLink: "Abrir programas federales",
    warnTitle: "Avisos WARN",
    warnSourceLink: "Fuente oficial de avisos WARN",
    warnLastUpdatedLabel: "Última actualización de datos WARN",
    warnLastUpdatedFallback: "Usando datos de ejemplo incluidos",
    warnCopy: "Filtre por palabra clave, rango de fechas y mes. Los resultados se agrupan por mes.",
    labelSearch: "Buscar",
    searchPlaceholder: "Empresa, condado o motivo",
    labelStartDate: "Desde",
    labelEndDate: "Hasta",
    labelMonthFilter: "Mes",
    monthAll: "Todos los meses",
    labelSort: "Ordenar por fecha",
    sortDesc: "Más recientes primero",
    sortAsc: "Más antiguos primero",
    warnHeaderDate: "Fecha del aviso",
    warnHeaderBusiness: "Empresa",
    warnHeaderCounty: "Condado",
    warnHeaderWorkers: "Trabajadores afectados",
    warnHeaderType: "Tipo",
    warnHeaderDetails: "Detalles",
    warnBadgeLayoff: "Despido",
    warnBadgeClosure: "Cierre de planta",
    warnAriaSuffix: "avisos",
    countySupportTitle: "Apoyo por condado y conexión con personal",
    countySupportBadge: "Ayuda humana",
    countySupportCopy: "Encuentre apoyo local por condado y conéctese con una oficina real u otros canales oficiales.",
    labelCountySelect: "Seleccionar condado",
    supportOfficeDefault: "Oficina CareerLink",
    supportMapLink: "Abrir mapa y direcciones",
    supportPhoneLink: "Llamar oficina local",
    liveHandoffTitle: "Opciones de atención en vivo",
    liveHandoffCopy: "¿Necesita ayuda directa? Use canales oficiales.",
    liveHandoffClaims: "Abrir portal de reclamos",
    liveHandoffFaq: "FAQ UC / Guía de contacto",
    supportAppointmentLink: "Buscar ayuda presencial",
    reminderTitle: "Recordatorio semanal de certificación",
    reminderBadge: "Opcional",
    reminderCopy: "Configure un recordatorio semanal para enviar su certificación UC. Se guarda solo en este navegador.",
    labelReminderDay: "Día del recordatorio",
    labelReminderTime: "Hora del recordatorio",
    labelReminderEnabled: "Activar recordatorio",
    labelReminderNotify: "Notificación del navegador",
    reminderSave: "Guardar recordatorio",
    reminderOn: "Activado",
    reminderOff: "Desactivado",
    reminderDays: ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"],
    certAlertClaims: "Abrir portal de reclamos",
    certMarkDone: "Marcar completado esta semana",
    certDismiss: "Cerrar",
    chatToggle: "Preguntar al asistente de PA",
    reminderOffText: "El recordatorio está desactivado.",
    reminderNextText: "Próximo recordatorio",
    reminderBlocked: "Las notificaciones están bloqueadas en su navegador. El recordatorio sigue guardado en la página.",
    reminderInvalidIncome: "Ingrese un monto de ingreso válido para calcular.",
    noWarnMatch: "No hay avisos que coincidan con sus filtros.",
    noFaqMatch: "No hay resultados de FAQ para su búsqueda.",
    faqSearchPlaceholder: "Buscar preguntas",
    faqExpandAll: "Expandir todo",
    faqCollapseAll: "Contraer todo",
  },
  zh: {
    htmlLang: "zh",
    siteLanguageLabel: "网站语言",
    heroEyebrow: "宾夕法尼亚州联邦试点（模拟）",
    heroTitle: "WARN 通知与失业支持看板",
    heroLead: "为受裁员影响的宾州居民提供集中且无障碍的信息平台，快速查看 WARN 通知并获取下一步支持。",
    heroBtnWarn: "查看 WARN 通知",
    heroBtnHelp: "立即获取帮助",
    resourceTitle: "即时资源",
    resourceTaxTitle: "宾州工作者税收抵免",
    resourceTaxCopy: "如果收入发生变化，可查看资格并申请税收减免。",
    resourceTaxLink: "打开税收抵免资源",
    openTax: "打开税收抵免计算器",
    resourceClaimTitle: "提交失业申请",
    resourceClaimCopy: "通过宾州失业补偿系统开始申领。",
    resourceClaimLink: "打开申领门户",
    resourceFaqTitle: "失业申请常见问题",
    resourceFaqCopy: "在本站打开 FAQ 弹窗并切换语言。",
    openFaq: "打开 FAQ 弹窗",
    resourceFederalTitle: "联邦失业项目",
    resourceFederalCopy: "查看宾州发布的联邦失业项目与最新信息。",
    resourceFederalLink: "打开联邦项目",
    warnTitle: "WARN 通知",
    warnSourceLink: "官方 WARN 通知来源",
    warnLastUpdatedLabel: "WARN 数据最后更新时间",
    warnLastUpdatedFallback: "当前使用内置示例数据",
    warnCopy: "可按关键词、日期范围和月份筛选，结果按月份分组。",
    labelSearch: "搜索",
    searchPlaceholder: "公司、县或原因",
    labelStartDate: "开始日期",
    labelEndDate: "结束日期",
    labelMonthFilter: "月份",
    monthAll: "全部月份",
    labelSort: "按日期排序",
    sortDesc: "最新在前",
    sortAsc: "最早在前",
    warnHeaderDate: "通知日期",
    warnHeaderBusiness: "企业",
    warnHeaderCounty: "县",
    warnHeaderWorkers: "受影响人数",
    warnHeaderType: "类型",
    warnHeaderDetails: "详情",
    warnBadgeLayoff: "裁员",
    warnBadgeClosure: "工厂关闭",
    warnAriaSuffix: "通知",
    countySupportTitle: "按县支持与人工转接",
    countySupportBadge: "人工帮助",
    countySupportCopy: "按县查找本地支持，并连接真实办公室或官方渠道。",
    labelCountySelect: "选择县",
    supportOfficeDefault: "CareerLink 办公室",
    supportMapLink: "打开地图导航",
    supportPhoneLink: "拨打本地办公室",
    liveHandoffTitle: "人工转接选项",
    liveHandoffCopy: "需要直接帮助？请使用官方联系渠道。",
    liveHandoffClaims: "打开申领门户",
    liveHandoffFaq: "UC FAQ / 联系指引",
    supportAppointmentLink: "查找线下帮助",
    reminderTitle: "每周认证提醒",
    reminderBadge: "可选",
    reminderCopy: "设置每周 UC 认证提醒。提醒仅保存在当前浏览器。",
    labelReminderDay: "提醒日期",
    labelReminderTime: "提醒时间",
    labelReminderEnabled: "启用提醒",
    labelReminderNotify: "浏览器通知",
    reminderSave: "保存提醒",
    reminderOn: "开启",
    reminderOff: "关闭",
    reminderDays: ["周日", "周一", "周二", "周三", "周四", "周五", "周六"],
    certAlertClaims: "打开申领门户",
    certMarkDone: "标记本周已完成",
    certDismiss: "关闭",
    chatToggle: "询问 PA 助手",
    reminderOffText: "提醒已关闭。",
    reminderNextText: "下次提醒",
    reminderBlocked: "浏览器通知被阻止。提醒仍已保存在页面中。",
    reminderInvalidIncome: "请输入有效收入金额后再计算。",
    noWarnMatch: "没有符合筛选条件的通知。",
    noFaqMatch: "没有匹配的 FAQ 结果。",
    faqSearchPlaceholder: "搜索问题",
    faqExpandAll: "全部展开",
    faqCollapseAll: "全部收起",
  },
};

const faqByLang = {
  en: {
    description: "Common filing questions to help you get started quickly.",
    items: [
      {
        q: "What documents should I gather before filing an unemployment claim?",
        a: "Gather your Social Security number, valid ID, mailing address, recent employer names/addresses, your last day worked, and separation reason. Keep pay stubs and direct deposit details available if requested.",
      },
      {
        q: "How do I file my initial claim?",
        a: "Go to the PA claims portal, create or log in to your account, complete the initial application, and submit all requested employment details.",
      },
      {
        q: "When should I file after a layoff?",
        a: "File as soon as possible after separation from work. Filing early helps reduce delays in processing.",
      },
      {
        q: "What should I do every week after filing?",
        a: "Submit weekly certifications, report any earnings, and complete any requested actions in your dashboard.",
      },
      {
        q: "How do I track claim status or issues?",
        a: "Sign in to the UC system dashboard, review messages, and respond quickly to any requests for verification.",
      },
      {
        q: "What if I forgot my account username or password?",
        a: "Use the sign-in recovery tools in the claims portal and follow account verification steps before submitting a new request.",
      },
      {
        q: "Can I file if I worked part-time?",
        a: "Yes. You may still qualify based on wages and eligibility rules. Report all earnings accurately during filing and weekly certifications.",
      },
      {
        q: "What if I made a mistake on my claim?",
        a: "Log in and check for correction options or messages. If needed, follow UC contact instructions for claim corrections.",
      },
      {
        q: "How will I receive benefit payments?",
        a: "Payment options are shown in the UC system. If direct deposit is available, confirm routing and account details carefully.",
      },
      {
        q: "What can delay my benefits?",
        a: "Common delays include missing identity verification, incomplete separation information, and late weekly certifications.",
      },
    ],
  },
  es: {
    description: "Preguntas comunes para ayudarle a comenzar su solicitud rápidamente.",
    items: [
      {
        q: "¿Qué documentos debo reunir antes de solicitar desempleo?",
        a: "Reúna su número de Seguro Social, identificación válida, dirección postal, empleadores recientes con direcciones, su último día trabajado y motivo de separación. Tenga talones de pago y datos bancarios disponibles.",
      },
      {
        q: "¿Cómo presento mi solicitud inicial?",
        a: "Entre al portal de reclamos de PA, cree o inicie sesión en su cuenta, complete la solicitud inicial y envíe sus datos laborales.",
      },
      {
        q: "¿Cuándo debo presentar la solicitud tras un despido?",
        a: "Presente la solicitud lo antes posible después de dejar de trabajar para reducir retrasos.",
      },
      {
        q: "¿Qué debo hacer cada semana después de solicitar?",
        a: "Envíe certificaciones semanales, reporte ingresos y complete acciones pendientes en su panel.",
      },
      {
        q: "¿Cómo reviso el estado de mi reclamo?",
        a: "Ingrese al sistema UC, revise mensajes y responda rápido a solicitudes de verificación.",
      },
      {
        q: "¿Qué hago si olvidé mi usuario o contraseña?",
        a: "Use las opciones de recuperación en el portal de reclamos y complete la verificación de cuenta.",
      },
      {
        q: "¿Puedo solicitar beneficios si trabajé medio tiempo?",
        a: "Sí. Puede calificar según sus salarios y reglas de elegibilidad. Reporte todos sus ingresos con precisión.",
      },
      {
        q: "¿Qué pasa si cometí un error en mi solicitud?",
        a: "Entre al sistema para revisar opciones de corrección o mensajes y siga las instrucciones de contacto de UC si hace falta.",
      },
      {
        q: "¿Cómo recibiré los pagos de beneficios?",
        a: "Las opciones de pago aparecen en el sistema UC. Si usa depósito directo, verifique los datos bancarios cuidadosamente.",
      },
      {
        q: "¿Qué puede retrasar mis beneficios?",
        a: "Retrasos comunes: verificación de identidad pendiente, información incompleta de separación y certificaciones semanales tardías.",
      },
    ],
  },
  zh: {
    description: "常见申领问题，帮助您更快开始办理失业补助。",
    items: [
      {
        q: "申请失业补助前需要准备哪些材料？",
        a: "请准备社安号、有效身份证件、邮寄地址、最近雇主信息、最后工作日期和离职原因。建议同时准备工资单和银行信息。",
      },
      {
        q: "如何提交首次申请？",
        a: "进入宾州申领门户，创建或登录账户，填写首次申请并提交所需就业信息。",
      },
      {
        q: "被裁员后什么时候申请？",
        a: "离职后尽快申请，以减少审核延迟。",
      },
      {
        q: "提交申请后每周需要做什么？",
        a: "每周提交认证，申报收入，并完成系统中的待办要求。",
      },
      {
        q: "如何查看申请状态或问题？",
        a: "登录 UC 系统查看个人面板和消息，并及时回复核验请求。",
      },
      {
        q: "如果忘记账号或密码怎么办？",
        a: "请使用申领门户的账号找回功能，并按提示完成身份验证。",
      },
      {
        q: "兼职工作者可以申请吗？",
        a: "可以。是否符合资格取决于工资和规则。申请及每周认证时都要如实申报收入。",
      },
      {
        q: "如果我在申请中填错信息怎么办？",
        a: "登录系统查看更正选项或消息，必要时按 UC 指引联系处理。",
      },
      {
        q: "补助金如何发放？",
        a: "UC 系统会显示发放方式。如支持直接存款，请仔细核对银行信息。",
      },
      {
        q: "哪些情况会导致补助延迟？",
        a: "常见原因包括身份核验未完成、离职信息不完整、每周认证提交不及时。",
      },
    ],
  },
};

const warnGroups = document.getElementById("warn-groups");
const siteLanguageSelect = document.getElementById("site-language");
let currentSiteLang = "en";
const searchInput = document.getElementById("search");
const startDateInput = document.getElementById("start-date");
const endDateInput = document.getElementById("end-date");
const monthFilter = document.getElementById("month-filter");
const sortSelect = document.getElementById("sort");
const countySelect = document.getElementById("county-select");
const supportOfficeName = document.getElementById("support-office-name");
const supportAddress = document.getElementById("support-address");
const supportHours = document.getElementById("support-hours");
const supportMapLink = document.getElementById("support-map-link");
const supportPhoneLink = document.getElementById("support-phone-link");
const supportAppointmentLink = document.getElementById("support-appointment-link");
const warnLastUpdated = document.getElementById("warn-last-updated");
const faqSearchInput = document.getElementById("faq-search");
const faqExpandAllButton = document.getElementById("faq-expand-all");
const faqCollapseAllButton = document.getElementById("faq-collapse-all");

const siteLocales = { en: "en-US", es: "es-ES", zh: "zh-CN" };

function formatDate(isoDate) {
  return new Date(`${isoDate}T12:00:00`).toLocaleDateString(siteLocales[currentSiteLang] || "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function toMonthKey(isoDate) {
  return isoDate.slice(0, 7);
}

function monthLabel(monthKey) {
  return new Date(`${monthKey}-01T12:00:00`).toLocaleDateString(siteLocales[currentSiteLang] || "en-US", {
    month: "long",
    year: "numeric",
  });
}

function setWarnLastUpdatedText() {
  const t = siteText[currentSiteLang];
  if (!warnDataMeta.lastUpdated) {
    warnLastUpdated.textContent = `${t.warnLastUpdatedLabel}: ${t.warnLastUpdatedFallback}`;
    return;
  }
  const asDate = new Date(warnDataMeta.lastUpdated);
  const value = Number.isNaN(asDate.getTime())
    ? String(warnDataMeta.lastUpdated)
    : asDate.toLocaleString(siteLocales[currentSiteLang] || "en-US");
  warnLastUpdated.textContent = `${t.warnLastUpdatedLabel}: ${value}`;
}

function normalizeWarnNotice(input) {
  if (!input || typeof input !== "object") return null;
  const noticeDate = String(input.noticeDate || "").trim();
  const business = String(input.business || "").trim();
  const county = String(input.county || "").trim();
  const type = String(input.type || "").trim();
  const details = String(input.details || "").trim();
  const workersNum = Number(input.workers);
  const businessUrl = String(input.businessUrl || "").trim();
  if (!noticeDate || !business || !county || !type || !details || Number.isNaN(workersNum)) return null;
  return {
    noticeDate,
    business,
    businessUrl,
    county,
    workers: workersNum,
    type,
    details,
  };
}

async function loadWarnData() {
  try {
    const response = await fetch(`data/warn-notices.json?v=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const payload = await response.json();
    const sourceArray = Array.isArray(payload) ? payload : payload.notices;
    const normalized = Array.isArray(sourceArray) ? sourceArray.map(normalizeWarnNotice).filter(Boolean) : [];
    if (!normalized.length) throw new Error("No valid notices found in synced payload");
    warnNotices = normalized;
    warnDataMeta.lastUpdated = payload.last_updated || payload.lastUpdated || null;
    warnDataMeta.loadError = false;
  } catch (_error) {
    warnNotices = [...defaultWarnNotices];
    warnDataMeta.lastUpdated = null;
    warnDataMeta.loadError = true;
  }
}

function setText(id, value) {
  const el = document.getElementById(id);
  if (el && typeof value === "string") el.textContent = value;
}

function setPlaceholder(id, value) {
  const el = document.getElementById(id);
  if (el && typeof value === "string") el.placeholder = value;
}

function applySiteLanguage(lang) {
  currentSiteLang = siteText[lang] ? lang : "en";
  const t = siteText[currentSiteLang];
  document.documentElement.lang = t.htmlLang;
  siteLanguageSelect.value = currentSiteLang;

  setText("site-language-label", t.siteLanguageLabel);
  setText("hero-eyebrow", t.heroEyebrow);
  setText("hero-title", t.heroTitle);
  setText("hero-lead", t.heroLead);
  setText("hero-btn-warn", t.heroBtnWarn);
  setText("hero-btn-help", t.heroBtnHelp);
  setText("resource-title", t.resourceTitle);
  setText("resource-tax-title", t.resourceTaxTitle);
  setText("resource-tax-copy", t.resourceTaxCopy);
  setText("resource-tax-link", t.resourceTaxLink);
  setText("open-tax", t.openTax);
  setText("resource-claim-title", t.resourceClaimTitle);
  setText("resource-claim-copy", t.resourceClaimCopy);
  setText("resource-claim-link", t.resourceClaimLink);
  setText("resource-faq-title", t.resourceFaqTitle);
  setText("resource-faq-copy", t.resourceFaqCopy);
  setText("open-faq", t.openFaq);
  setText("resource-federal-title", t.resourceFederalTitle);
  setText("resource-federal-copy", t.resourceFederalCopy);
  setText("resource-federal-link", t.resourceFederalLink);
  setText("warn-title", t.warnTitle);
  setText("warn-source-link", t.warnSourceLink);
  setText("warn-copy", t.warnCopy);
  setWarnLastUpdatedText();
  setText("label-search", t.labelSearch);
  setPlaceholder("search", t.searchPlaceholder);
  setText("label-start-date", t.labelStartDate);
  setText("label-end-date", t.labelEndDate);
  setText("label-month-filter", t.labelMonthFilter);
  setText("label-sort", t.labelSort);
  setText("county-support-title", t.countySupportTitle);
  setText("county-support-badge", t.countySupportBadge);
  setText("county-support-copy", t.countySupportCopy);
  setText("label-county-select", t.labelCountySelect);
  setText("support-office-name", t.supportOfficeDefault);
  setText("support-map-link", t.supportMapLink);
  setText("live-handoff-title", t.liveHandoffTitle);
  setText("live-handoff-copy", t.liveHandoffCopy);
  setText("live-handoff-claims", t.liveHandoffClaims);
  setText("live-handoff-faq", t.liveHandoffFaq);
  setText("support-appointment-link", t.supportAppointmentLink);
  setText("reminder-title", t.reminderTitle);
  setText("reminder-badge", t.reminderBadge);
  setText("reminder-copy", t.reminderCopy);
  setText("label-reminder-day", t.labelReminderDay);
  setText("label-reminder-time", t.labelReminderTime);
  setText("label-reminder-enabled", t.labelReminderEnabled);
  setText("label-reminder-notify", t.labelReminderNotify);
  setText("reminder-save", t.reminderSave);
  setText("cert-alert-claims", t.certAlertClaims);
  setText("cert-mark-done", t.certMarkDone);
  setText("cert-dismiss", t.certDismiss);
  setText("chat-toggle", t.chatToggle);
  setPlaceholder("faq-search", t.faqSearchPlaceholder);
  setText("faq-expand-all", t.faqExpandAll);
  setText("faq-collapse-all", t.faqCollapseAll);

  const allMonthsOption = monthFilter.querySelector('option[value="all"]');
  if (allMonthsOption) allMonthsOption.textContent = t.monthAll;
  const descOpt = sortSelect.querySelector('option[value="desc"]');
  const ascOpt = sortSelect.querySelector('option[value="asc"]');
  if (descOpt) descOpt.textContent = t.sortDesc;
  if (ascOpt) ascOpt.textContent = t.sortAsc;
  const remOnOpts = [reminderEnabledInput.querySelector('option[value="on"]'), reminderNotifyInput.querySelector('option[value="on"]')];
  const remOffOpts = [reminderEnabledInput.querySelector('option[value="off"]'), reminderNotifyInput.querySelector('option[value="off"]')];
  remOnOpts.forEach((opt) => {
    if (opt) opt.textContent = t.reminderOn;
  });
  remOffOpts.forEach((opt) => {
    if (opt) opt.textContent = t.reminderOff;
  });
  const dayOptions = Array.from(reminderDayInput.querySelectorAll("option"));
  dayOptions.forEach((opt, index) => {
    if (t.reminderDays[index]) opt.textContent = t.reminderDays[index];
  });
}

function buildMonthFilter() {
  const months = Array.from(new Set(warnNotices.map((n) => toMonthKey(n.noticeDate)))).sort((a, b) => b.localeCompare(a));
  monthFilter.innerHTML = `<option value="all">${siteText[currentSiteLang].monthAll}</option>`;
  months.forEach((month) => {
    const option = document.createElement("option");
    option.value = month;
    option.textContent = monthLabel(month);
    monthFilter.appendChild(option);
  });
}

function withinDateRange(noticeDate, start, end) {
  if (start && noticeDate < start) return false;
  if (end && noticeDate > end) return false;
  return true;
}

function groupByMonth(records) {
  return records.reduce((acc, record) => {
    const key = toMonthKey(record.noticeDate);
    if (!acc[key]) acc[key] = [];
    acc[key].push(record);
    return acc;
  }, {});
}

function localizeWarnType(type) {
  if (type === "Layoff") return siteText[currentSiteLang].warnBadgeLayoff;
  if (type === "Plant Closure") return siteText[currentSiteLang].warnBadgeClosure;
  return type;
}

function localizeWarnDetails(details) {
  const translations = {
    "Distribution staffing reduction": {
      es: "Reducción de personal de distribución",
      zh: "配送岗位缩减",
    },
    "Administrative restructuring": {
      es: "Reestructuración administrativa",
      zh: "行政重组",
    },
    "Regional warehouse changes": {
      es: "Cambios en almacén regional",
      zh: "区域仓储调整",
    },
    "Store support consolidation": {
      es: "整合门店支持团队",
      zh: "门店支持职能整合",
    },
    "Facility modernization": {
      es: "Modernización de instalaciones",
      zh: "设施现代化调整",
    },
    "Contract closure": {
      es: "Cierre de contrato",
      zh: "合同终止",
    },
    "Team realignment": {
      es: "Reorganización de equipos",
      zh: "团队重组",
    },
  };
  if (currentSiteLang === "en") return details;
  return translations[details]?.[currentSiteLang] || details;
}

function renderWarnNotices() {
  const term = searchInput.value.trim().toLowerCase();
  const direction = sortSelect.value;
  const start = startDateInput.value || "";
  const end = endDateInput.value || "";
  const month = monthFilter.value;

  const filtered = warnNotices
    .filter((notice) => {
      const haystack = `${notice.business} ${notice.county} ${notice.type} ${notice.details}`.toLowerCase();
      const matchesTerm = haystack.includes(term);
      const matchesDates = withinDateRange(notice.noticeDate, start, end);
      const matchesMonth = month === "all" ? true : toMonthKey(notice.noticeDate) === month;
      return matchesTerm && matchesDates && matchesMonth;
    })
    .sort((a, b) => {
      const da = new Date(a.noticeDate).getTime();
      const db = new Date(b.noticeDate).getTime();
      return direction === "asc" ? da - db : db - da;
    });

  if (!filtered.length) {
    warnGroups.innerHTML = `<p class="section-copy">${siteText[currentSiteLang].noWarnMatch}</p>`;
    return;
  }

  const grouped = groupByMonth(filtered);
  const orderedMonths = Object.keys(grouped).sort((a, b) => (direction === "asc" ? a.localeCompare(b) : b.localeCompare(a)));

  warnGroups.innerHTML = orderedMonths
    .map((monthKey, index) => {
      const t = siteText[currentSiteLang];
      const rows = grouped[monthKey]
        .map(
          (notice) => `
            <tr>
              <td>${formatDate(notice.noticeDate)}</td>
              <td><a href="${notice.businessUrl}" target="_blank" rel="noopener noreferrer">${notice.business}</a></td>
              <td>${notice.county}</td>
              <td>${notice.workers}</td>
              <td><span class="badge">${localizeWarnType(notice.type)}</span></td>
              <td>${localizeWarnDetails(notice.details)}</td>
            </tr>
          `,
        )
        .join("");

      return `
        <details class="month-block" aria-label="${monthLabel(monthKey)} ${t.warnAriaSuffix}" ${index === 0 ? "open" : ""}>
          <summary>${monthLabel(monthKey)} (${grouped[monthKey].length})</summary>
          <div class="month-block__table">
            <table>
              <thead>
                <tr>
                  <th scope="col">${t.warnHeaderDate}</th>
                  <th scope="col">${t.warnHeaderBusiness}</th>
                  <th scope="col">${t.warnHeaderCounty}</th>
                  <th scope="col">${t.warnHeaderWorkers}</th>
                  <th scope="col">${t.warnHeaderType}</th>
                  <th scope="col">${t.warnHeaderDetails}</th>
                </tr>
              </thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
        </details>
      `;
    })
    .join("");
}

function renderCountySupport(county) {
  const data = countySupportData[county];
  if (!data) return;

  supportOfficeName.textContent = data.office;
  supportAddress.textContent = data.address;
  supportHours.textContent = data.hours;
  supportMapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(data.mapsQuery)}`;
  supportPhoneLink.href = `tel:${data.phone}`;
  supportPhoneLink.textContent = `${siteText[currentSiteLang].supportPhoneLink} (${data.phone})`;
  supportAppointmentLink.href = data.appointmentUrl;
}

function initCountySupport() {
  const counties = Object.keys(countySupportData).sort((a, b) => a.localeCompare(b));
  countySelect.innerHTML = "";
  counties.forEach((county) => {
    const option = document.createElement("option");
    option.value = county;
    option.textContent = county;
    countySelect.appendChild(option);
  });
  const defaultCounty = counties[0];
  countySelect.value = defaultCounty;
  renderCountySupport(defaultCounty);
  countySelect.addEventListener("change", () => renderCountySupport(countySelect.value));
}

searchInput.addEventListener("input", renderWarnNotices);
startDateInput.addEventListener("change", renderWarnNotices);
endDateInput.addEventListener("change", renderWarnNotices);
monthFilter.addEventListener("change", renderWarnNotices);
sortSelect.addEventListener("change", renderWarnNotices);

const openFaqButtons = [document.getElementById("open-faq")];
const faqModal = document.getElementById("faq-modal");
const faqClose = document.getElementById("faq-close");
const langButtons = Array.from(document.querySelectorAll("#faq-modal .lang-btn"));
const faqDescription = document.getElementById("faq-description");
const faqList = document.getElementById("faq-list");
let currentFaqLang = "en";

function renderFaq(lang) {
  currentFaqLang = lang;
  const faq = faqByLang[lang] || faqByLang.en;
  const query = (faqSearchInput.value || "").trim().toLowerCase();
  faqDescription.textContent = faq.description;
  const filteredItems = faq.items.filter((item) => {
    if (!query) return true;
    return `${item.q} ${item.a}`.toLowerCase().includes(query);
  });

  faqList.innerHTML = filteredItems
    .map(
      (item) => `
        <details>
          <summary>${item.q}</summary>
          <p>${item.a}</p>
        </details>
      `,
    )
    .join("");

  if (!filteredItems.length) {
    faqList.innerHTML = `<p class="section-copy">${siteText[currentSiteLang].noFaqMatch}</p>`;
  }

  langButtons.forEach((btn) => {
    const selected = btn.dataset.lang === lang;
    btn.classList.toggle("is-active", selected);
    btn.setAttribute("aria-selected", String(selected));
  });
}

function openFaqModal() {
  faqModal.hidden = false;
  faqModal.setAttribute("aria-modal", "true");
  renderFaq(currentFaqLang);
  faqSearchInput.focus();
}

function closeFaqModal() {
  faqModal.hidden = true;
  faqModal.setAttribute("aria-modal", "false");
}

openFaqButtons.forEach((btn) => {
  btn.addEventListener("click", openFaqModal);
});
faqClose.addEventListener("click", closeFaqModal);
langButtons.forEach((btn) => {
  btn.addEventListener("click", () => renderFaq(btn.dataset.lang));
});
faqSearchInput.addEventListener("input", () => renderFaq(currentFaqLang));
faqExpandAllButton.addEventListener("click", () => {
  faqList.querySelectorAll("details").forEach((detail) => {
    detail.open = true;
  });
});
faqCollapseAllButton.addEventListener("click", () => {
  faqList.querySelectorAll("details").forEach((detail) => {
    detail.open = false;
  });
});

const openTaxButton = document.getElementById("open-tax");
const taxModal = document.getElementById("tax-modal");
const taxCloseButton = document.getElementById("tax-close");
const taxForm = document.getElementById("tax-form");
const taxResult = document.getElementById("tax-result");
const taxStatusInput = document.getElementById("tax-status");
const taxDependentsInput = document.getElementById("tax-dependents");
const taxIncomeInput = document.getElementById("tax-income");
const federalEitcInput = document.getElementById("federal-eitc");

const maxFederalEitcByChildren = {
  0: 649,
  1: 4328,
  2: 7152,
  3: 8046,
};

const eitcIncomeCaps = {
  single: { 0: 19104, 1: 50434, 2: 57310, 3: 61555 },
  joint: { 0: 26214, 1: 57554, 2: 64430, 3: 68675 },
};

function openTaxModal() {
  taxModal.hidden = false;
  taxModal.setAttribute("aria-modal", "true");
  taxIncomeInput.focus();
}

function closeTaxModal() {
  taxModal.hidden = true;
  taxModal.setAttribute("aria-modal", "false");
  openTaxButton.focus();
}

openTaxButton.addEventListener("click", openTaxModal);
taxCloseButton.addEventListener("click", closeTaxModal);

taxForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const filingStatus = taxStatusInput.value;
  const dependents = taxDependentsInput.value;
  const income = Number(taxIncomeInput.value || 0);
  const federalEitcInputValue = Number(federalEitcInput.value || 0);
  const maxFederalEitc = maxFederalEitcByChildren[dependents] || maxFederalEitcByChildren[3];
  const maxPaCredit = Math.min(805, Math.round(maxFederalEitc * 0.1));
  const incomeCap = eitcIncomeCaps[filingStatus][dependents] || eitcIncomeCaps[filingStatus][3];

  if (income <= 0) {
    taxResult.innerHTML = `<p>${siteText[currentSiteLang].reminderInvalidIncome}</p>`;
    return;
  }

  if (federalEitcInputValue > 0) {
    const paCreditExact = Math.min(805, Math.round(federalEitcInputValue * 0.1));
    taxResult.innerHTML = `
      <p><strong>Estimated PA credit:</strong> $${paCreditExact.toLocaleString()}</p>
      <p>This uses the exact rule from Pennsylvania guidance: 10% of your federal EITC, up to $805.</p>
      <p><small>Entered federal EITC: $${federalEitcInputValue.toLocaleString()}.</small></p>
    `;
    return;
  }

  if (income > incomeCap) {
    taxResult.innerHTML = `
      <p><strong>Estimated PA credit:</strong> $0</p>
      <p>Your income is above the 2025 federal EITC screening cap for this filing profile ($${incomeCap.toLocaleString()}). Since PA credit is 10% of federal EITC, this usually means no PA credit.</p>
      <p><small>If your federal EITC is known, enter it above for an exact PA estimate.</small></p>
    `;
    return;
  }

  taxResult.innerHTML = `
    <p><strong>Estimated PA credit range:</strong> $1 to $${maxPaCredit.toLocaleString()}</p>
    <p>You are within the 2025 federal EITC screening cap for this profile ($${incomeCap.toLocaleString()}). Final amount depends on your exact federal EITC and filing details.</p>
    <p><small>For an exact estimate, enter your federal EITC amount from your return; PA credit is 10% of that amount, up to $805.</small></p>
  `;
});

const reminderStorageKey = "pa_uc_weekly_reminder_v1";
const reminderDayInput = document.getElementById("reminder-day");
const reminderTimeInput = document.getElementById("reminder-time");
const reminderEnabledInput = document.getElementById("reminder-enabled");
const reminderNotifyInput = document.getElementById("reminder-notify");
const reminderForm = document.getElementById("reminder-form");
const reminderStatus = document.getElementById("reminder-status");
const certAlert = document.getElementById("cert-alert");
const certAlertText = document.getElementById("cert-alert-text");
const certMarkDone = document.getElementById("cert-mark-done");
const certDismiss = document.getElementById("cert-dismiss");

const defaultReminderSettings = {
  enabled: true,
  day: 1,
  time: "09:00",
  notify: false,
  completedWeek: "",
  dismissedWeek: "",
  lastNotifiedWeek: "",
};

function getISOWeekId(date) {
  const temp = new Date(date.getTime());
  temp.setHours(0, 0, 0, 0);
  temp.setDate(temp.getDate() + 3 - ((temp.getDay() + 6) % 7));
  const week1 = new Date(temp.getFullYear(), 0, 4);
  const weekNumber =
    1 + Math.round(((temp.getTime() - week1.getTime()) / 86400000 - 3 + ((week1.getDay() + 6) % 7)) / 7);
  return `${temp.getFullYear()}-W${String(weekNumber).padStart(2, "0")}`;
}

function parseReminderTime(value) {
  const [h, m] = value.split(":").map((v) => Number(v || 0));
  return { hour: h, minute: m };
}

function getThisWeekReminderDate(now, day, time) {
  const target = new Date(now.getTime());
  const diff = day - now.getDay();
  target.setDate(now.getDate() + diff);
  const { hour, minute } = parseReminderTime(time);
  target.setHours(hour, minute, 0, 0);
  return target;
}

function getNextReminderDate(now, settings) {
  const currentWeekTarget = getThisWeekReminderDate(now, settings.day, settings.time);
  if (now <= currentWeekTarget) return currentWeekTarget;
  const next = new Date(currentWeekTarget.getTime());
  next.setDate(next.getDate() + 7);
  return next;
}

function loadReminderSettings() {
  try {
    const raw = localStorage.getItem(reminderStorageKey);
    if (!raw) return { ...defaultReminderSettings };
    return { ...defaultReminderSettings, ...JSON.parse(raw) };
  } catch {
    return { ...defaultReminderSettings };
  }
}

let reminderSettings = loadReminderSettings();

function saveReminderSettings() {
  localStorage.setItem(reminderStorageKey, JSON.stringify(reminderSettings));
}

function syncReminderInputs() {
  reminderDayInput.value = String(reminderSettings.day);
  reminderTimeInput.value = reminderSettings.time;
  reminderEnabledInput.value = reminderSettings.enabled ? "on" : "off";
  reminderNotifyInput.value = reminderSettings.notify ? "on" : "off";
}

function showCertificationAlert(weekId, scheduledDate) {
  certAlert.hidden = false;
  certAlertText.textContent = `Reminder: submit your weekly certification (scheduled ${scheduledDate.toLocaleString()}).`;

  if (reminderSettings.notify && "Notification" in window && Notification.permission === "granted") {
    if (reminderSettings.lastNotifiedWeek !== weekId) {
      new Notification("PA Weekly Certification Reminder", {
        body: "It is time to submit your unemployment weekly certification.",
      });
      reminderSettings.lastNotifiedWeek = weekId;
      saveReminderSettings();
    }
  }
}

function hideCertificationAlert() {
  certAlert.hidden = true;
}

function refreshReminderStatus() {
  if (!reminderSettings.enabled) {
    reminderStatus.textContent = siteText[currentSiteLang].reminderOffText;
    hideCertificationAlert();
    return;
  }

  const now = new Date();
  const scheduledThisWeek = getThisWeekReminderDate(now, reminderSettings.day, reminderSettings.time);
  const thisWeekId = getISOWeekId(scheduledThisWeek);
  const dueNow =
    now >= scheduledThisWeek &&
    now.getTime() - scheduledThisWeek.getTime() <= 24 * 60 * 60 * 1000 &&
    reminderSettings.completedWeek !== thisWeekId &&
    reminderSettings.dismissedWeek !== thisWeekId;

  const nextDue = getNextReminderDate(now, reminderSettings);
  reminderStatus.textContent = `${siteText[currentSiteLang].reminderNextText}: ${nextDue.toLocaleString(siteLocales[currentSiteLang] || "en-US")}`;

  if (dueNow) showCertificationAlert(thisWeekId, scheduledThisWeek);
  else hideCertificationAlert();
}

reminderForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  reminderSettings.day = Number(reminderDayInput.value);
  reminderSettings.time = reminderTimeInput.value || "09:00";
  reminderSettings.enabled = reminderEnabledInput.value === "on";
  reminderSettings.notify = reminderNotifyInput.value === "on";

  if (reminderSettings.notify && "Notification" in window && Notification.permission === "default") {
    await Notification.requestPermission();
  }
  if (reminderSettings.notify && "Notification" in window && Notification.permission === "denied") {
    reminderStatus.textContent = siteText[currentSiteLang].reminderBlocked;
  }

  saveReminderSettings();
  refreshReminderStatus();
});

certMarkDone.addEventListener("click", () => {
  const now = new Date();
  const weekId = getISOWeekId(getThisWeekReminderDate(now, reminderSettings.day, reminderSettings.time));
  reminderSettings.completedWeek = weekId;
  reminderSettings.dismissedWeek = weekId;
  saveReminderSettings();
  refreshReminderStatus();
});

certDismiss.addEventListener("click", () => {
  const now = new Date();
  const weekId = getISOWeekId(getThisWeekReminderDate(now, reminderSettings.day, reminderSettings.time));
  reminderSettings.dismissedWeek = weekId;
  saveReminderSettings();
  refreshReminderStatus();
});

const chatToggle = document.getElementById("chat-toggle");
const chatModal = document.getElementById("chat-modal");
const chatClose = document.getElementById("chat-close");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatMessages = document.getElementById("chat-messages");
const chatSuggestions = document.getElementById("chat-suggestions");
const chatLangButtons = Array.from(document.querySelectorAll("#chat-modal .lang-btn"));
let currentChatLang = "en";
const chatSession = {
  lastIntent: "general",
  pendingEligibilityCheck: false,
};

const chatI18n = {
  en: {
    placeholder: "What should I do next after getting laid off?",
    quickPrompts: [
      "What should I do next after layoff?",
      "What documents should I gather for my claim?",
      "How do I file my unemployment claim?",
      "How can I use WARN and tax credit resources?",
      "Am I eligible for unemployment benefits?",
    ],
    intro:
      `I can give step-by-step next actions. Ask me: "What should I do next?"<br><small>Trusted links: <a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">Claims Portal</a> | <a href="${officialLinks.faq}" target="_blank" rel="noopener noreferrer">UC FAQ</a></small>`,
    trustedLabel: "Trusted links",
    fallback:
      "I can help with next steps, documents, filing, weekly certifications, WARN notices, and tax credit guidance.",
  },
  es: {
    placeholder: "¿Cuáles son mis próximos pasos después del despido?",
    quickPrompts: [
      "¿Qué debo hacer ahora después del despido?",
      "¿Qué documentos debo reunir para mi reclamo?",
      "¿Cómo presento mi reclamo de desempleo?",
      "¿Cómo uso WARN y el crédito tributario?",
      "¿Soy elegible para beneficios de desempleo?",
    ],
    intro:
      `Puedo darte pasos concretos. Pregúntame: "¿Qué debo hacer ahora?"<br><small>Enlaces oficiales: <a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">Portal de Reclamos</a> | <a href="${officialLinks.faq}" target="_blank" rel="noopener noreferrer">FAQ UC</a></small>`,
    trustedLabel: "Enlaces oficiales",
    fallback:
      "Puedo ayudarte con próximos pasos, documentos, solicitud, certificaciones semanales, avisos WARN y crédito tributario.",
  },
  zh: {
    placeholder: "被裁员后我下一步该做什么？",
    quickPrompts: [
      "被裁员后我下一步该做什么？",
      "申请失业补助需要准备哪些材料？",
      "如何提交失业申请？",
      "如何使用 WARN 和税收抵免资源？",
      "我是否符合失业补助资格？",
    ],
    intro:
      `我可以提供分步骤建议。你可以问我：“我下一步该做什么？”<br><small>官方链接：<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">申领门户</a> | <a href="${officialLinks.faq}" target="_blank" rel="noopener noreferrer">UC 常见问题</a></small>`,
    trustedLabel: "官方链接",
    fallback: "我可以帮助你梳理下一步、所需材料、申请流程、每周认证、WARN 通知和税收抵免。",
  },
};

function detectIntent(question) {
  const q = question.toLowerCase();
  const wantsNextSteps =
    q.includes("next step") ||
    q.includes("what should i do") ||
    q.includes("what do i do") ||
    q.includes("now what") ||
    q.includes("proxim") ||
    q.includes("que debo hacer") ||
    q.includes("下一步") ||
    q.includes("怎么办");

  if (q.includes("document") || q.includes("paperwork") || q.includes("id") || q.includes("social security") || q.includes("材料")) {
    return wantsNextSteps ? "documents-steps" : "documents";
  }
  if (q.includes("file") || q.includes("claim") || q.includes("apply") || q.includes("solicitud") || q.includes("申请")) {
    return wantsNextSteps ? "file-steps" : "file";
  }
  if (q.includes("weekly") || q.includes("certif") || q.includes("status") || q.includes("payment")) {
    return wantsNextSteps ? "weekly-steps" : "weekly";
  }
  if (q.includes("warn") || q.includes("layoff") || q.includes("notice")) {
    return wantsNextSteps ? "warn-steps" : "warn";
  }
  if (q.includes("tax") || q.includes("credit") || q.includes("eitc")) {
    return wantsNextSteps ? "tax-steps" : "tax";
  }
  if (q.includes("federal") || q.includes("peuc") || q.includes("pua") || q.includes("eb ") || q.includes("extended benefits")) {
    return "federal-programs";
  }
  if (q.includes("faq") || q.includes("language") || q.includes("espanol") || q.includes("中文")) {
    return "faq";
  }
  return wantsNextSteps ? "general-steps" : "general";
}

function startsEligibilityCheck(question) {
  const q = question.toLowerCase();
  return (
    q.includes("eligible") ||
    q.includes("eligibility") ||
    q.includes("qualify") ||
    q.includes("am i eligible") ||
    q.includes("soy elegible") ||
    q.includes("califico") ||
    q.includes("符合资格")
  );
}

function parseEligibilitySignals(question) {
  const q = question.toLowerCase();
  const yes = /\b(yes|y|si|sí|true|qualified|eligible)\b/.test(q) || q.includes("是");
  const no = /\b(no|n|not|false)\b/.test(q) || q.includes("不");
  const hasLaidOff = q.includes("laid off") || q.includes("despido") || q.includes("失业");
  const hasAble = q.includes("able") || q.includes("available") || q.includes("disponible") || q.includes("可以工作");
  const hasSeeking = q.includes("seeking") || q.includes("job search") || q.includes("buscando") || q.includes("找工作");
  const hasEarningsIssue = q.includes("low earnings") || q.includes("reduced hours") || q.includes("ingresos bajos") || q.includes("工时减少");
  return { yes, no, hasLaidOff, hasAble, hasSeeking, hasEarningsIssue };
}

function eligibilityQuestion(lang) {
  if (lang === "es") {
    return `Puedo hacer una revisión informal (no oficial). Responda con sí/no: <ol><li>¿Perdió su trabajo sin culpa suya?</li><li>¿Puede y está disponible para trabajar?</li><li>¿Está buscando trabajo activamente?</li><li>¿Tiene ingresos reducidos o desempleo?</li></ol>${trustedLinksHtml("es", [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">Portal de Reclamos</a>`, `<a href="${officialLinks.federalPrograms}" target="_blank" rel="noopener noreferrer">Programas Federales</a>`])}`;
  }
  if (lang === "zh") {
    return `我可以做一个非官方资格初筛（不等于正式认定）。请用“是/否”回答：<ol><li>你是否因非本人原因失业？</li><li>你是否能够并且可以工作？</li><li>你是否在积极找工作？</li><li>你是否存在失业或工时/收入减少？</li></ol>${trustedLinksHtml("zh", [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">申领门户</a>`, `<a href="${officialLinks.federalPrograms}" target="_blank" rel="noopener noreferrer">联邦项目</a>`])}`;
  }
  return `I can do an informal eligibility screen (not an official determination). Reply yes/no to these: <ol><li>Were you laid off through no fault of your own?</li><li>Are you able and available to work?</li><li>Are you actively seeking work?</li><li>Do you have unemployment or reduced earnings/hours?</li></ol>${trustedLinksHtml("en", [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">Claims Portal</a>`, `<a href="${officialLinks.federalPrograms}" target="_blank" rel="noopener noreferrer">Federal Programs</a>`])}`;
}

function eligibilityResult(lang, signals) {
  const score = [signals.hasLaidOff, signals.hasAble, signals.hasSeeking, signals.hasEarningsIssue].filter(Boolean).length;
  if (lang === "es") {
    if (signals.no) return `Según su respuesta, parece poco probable que califique en este momento. Revise requisitos y opciones en recursos oficiales.` + trustedLinksHtml("es", [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">Portal de Reclamos</a>`, `<a href="${officialLinks.federalPrograms}" target="_blank" rel="noopener noreferrer">Programas Federales</a>`]);
    if (signals.yes || score >= 3) return `Revisión informal: parece que podría ser elegible. Siguiente paso: presente su solicitud y complete verificaciones en el portal oficial.` + trustedLinksHtml("es", [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">Iniciar reclamo</a>`]);
    return `Revisión informal: resultado mixto. Puede ser elegible según detalles de salario e historial laboral. Le conviene presentar solicitud y revisar programas federales vigentes.` + trustedLinksHtml("es", [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">Portal de Reclamos</a>`, `<a href="${officialLinks.federalPrograms}" target="_blank" rel="noopener noreferrer">Programas Federales</a>`]);
  }
  if (lang === "zh") {
    if (signals.no) return `根据你的回答，目前看起来不太符合资格。建议查看官方条件与可用项目。` + trustedLinksHtml("zh", [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">申领门户</a>`, `<a href="${officialLinks.federalPrograms}" target="_blank" rel="noopener noreferrer">联邦项目</a>`]);
    if (signals.yes || score >= 3) return `非官方初筛：你看起来可能符合资格。下一步建议：在官方门户提交申请并完成核验。` + trustedLinksHtml("zh", [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">开始申请</a>`]);
    return `非官方初筛：结果不确定。是否符合资格还取决于工资和就业记录。建议提交申请并查看当前联邦项目。` + trustedLinksHtml("zh", [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">申领门户</a>`, `<a href="${officialLinks.federalPrograms}" target="_blank" rel="noopener noreferrer">联邦项目</a>`]);
  }
  if (signals.no) return `Based on your response, eligibility looks unlikely right now. Review official criteria and available programs.` + trustedLinksHtml("en", [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">Claims Portal</a>`, `<a href="${officialLinks.federalPrograms}" target="_blank" rel="noopener noreferrer">Federal Programs</a>`]);
  if (signals.yes || score >= 3) return `Informal screen: you appear likely eligible. Next step is to file in the official portal and complete verification tasks.` + trustedLinksHtml("en", [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">Start Claim</a>`]);
  return `Informal screen: mixed result. You may still qualify depending on wages and work history. File a claim and review current federal programs.` + trustedLinksHtml("en", [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">Claims Portal</a>`, `<a href="${officialLinks.federalPrograms}" target="_blank" rel="noopener noreferrer">Federal Programs</a>`]);
}

function detectSmallTalk(question) {
  const q = question.trim().toLowerCase();
  if (!q) return "";
  if (["hi", "hello", "hey", "hola", "你好", "thanks", "thank you", "gracias", "谢谢"].includes(q)) return q;
  if (/\bthank(s| you)?\b/.test(q)) return "thank you";
  if (/\bgracias\b/.test(q)) return "gracias";
  if (q.includes("谢谢")) return "谢谢";
  if (/\b(hi|hello|hey|hola)\b/.test(q) || q.includes("你好")) return "hi";
  return "";
}

function isFollowUp(question) {
  const q = question.toLowerCase();
  return (
    q.includes("more") ||
    q.includes("explain") ||
    q.includes("next") ||
    q.includes("then") ||
    q.includes("what else") ||
    q.includes("mas") ||
    q.includes("más") ||
    q.includes("luego") ||
    q.includes("然后") ||
    q.includes("接下来")
  );
}

function isComplexQuestion(question) {
  const q = question.toLowerCase();
  const complexKeywords = [
    "appeal",
    "overpayment",
    "fraud",
    "identity theft",
    "legal",
    "lawsuit",
    "hearing",
    "penalty",
    "dispute",
    "representative",
    "attorney",
    "apelacion",
    "sobrepago",
    "fraude",
    "identidad",
    "legal",
    "诉讼",
    "上诉",
    "听证",
    "争议",
    "欺诈",
  ];
  const keywordHit = complexKeywords.some((k) => q.includes(k));
  return keywordHit || question.length > 180;
}

function complexHandoffReply(lang) {
  if (lang === "es") {
    return `Su pregunta parece compleja y conviene apoyo humano directo. Le recomiendo usar ayuda presencial para revisión detallada de su caso.` +
      trustedLinksHtml("es", [`<a href="${officialLinks.inPersonHelp}" target="_blank" rel="noopener noreferrer">Buscar ayuda presencial</a>`]);
  }
  if (lang === "zh") {
    return `你的问题较复杂，建议直接转接人工线下支持，由工作人员按你的具体情况处理。` +
      trustedLinksHtml("zh", [`<a href="${officialLinks.inPersonHelp}" target="_blank" rel="noopener noreferrer">查找线下帮助</a>`]);
  }
  return `Your question looks complex. The safest next step is direct in-person support so staff can review your full case details.` +
    trustedLinksHtml("en", [`<a href="${officialLinks.inPersonHelp}" target="_blank" rel="noopener noreferrer">Book/Find In-Person Help</a>`]);
}

function getSmallTalkReply(lang, token) {
  if (lang === "es") {
    if (token === "thank you" || token === "gracias") return "Con gusto. Si quiere, le doy los próximos pasos para su reclamo ahora mismo.";
    if (token) return "Hola. Estoy aquí para ayudarle con desempleo en PA, WARN, y crédito tributario.";
  }
  if (lang === "zh") {
    if (token === "thank you" || token === "谢谢") return "不客气。我可以继续告诉你下一步该做什么。";
    if (token) return "你好。我可以帮你处理宾州失业申请、WARN 和税收抵免问题。";
  }
  if (token === "thank you") return "You're welcome. I can walk you through your next step whenever you're ready.";
  return "Hi. I can help with PA unemployment next steps, WARN notices, and tax credit guidance.";
}

function trustedLinksHtml(lang, links) {
  const label = chatI18n[lang].trustedLabel;
  return `<small>${label}: ${links.join(" | ")}</small>`;
}

function findWarnMatches(question) {
  const q = question.toLowerCase();
  return warnNotices.filter((notice) => {
    const business = notice.business.toLowerCase();
    const firstWord = business.split(" ")[0];
    return q.includes(business) || (firstWord.length >= 4 && q.includes(firstWord));
  });
}

function formatWarnCompanyReply(matches, lang) {
  const latest = [...matches].sort((a, b) => b.noticeDate.localeCompare(a.noticeDate))[0];
  const details = `${latest.business} - ${formatDate(latest.noticeDate)} - ${latest.county} County - ${latest.workers} workers - ${latest.type}`;

  if (lang === "es") {
    return `Sí, encontré un aviso WARN para esta empresa en esta demo: ${details}.` +
      trustedLinksHtml("es", [`<a href="${officialLinks.warn}" target="_blank" rel="noopener noreferrer">WARN oficial</a>`]);
  }
  if (lang === "zh") {
    return `是的，在当前演示数据中找到了该企业的 WARN 记录：${details}。` +
      trustedLinksHtml("zh", [`<a href="${officialLinks.warn}" target="_blank" rel="noopener noreferrer">官方 WARN</a>`]);
  }
  return `Yes, I found a WARN notice for that company in this dashboard data: ${details}.` +
    trustedLinksHtml("en", [`<a href="${officialLinks.warn}" target="_blank" rel="noopener noreferrer">Official WARN Notices</a>`]);
}

function getAssistantReply(question, lang) {
  const l = chatI18n[lang] ? lang : "en";
  const smallTalk = detectSmallTalk(question);
  if (smallTalk) {
    return getSmallTalkReply(l, smallTalk);
  }

  if (isComplexQuestion(question)) {
    return complexHandoffReply(l);
  }

  if (chatSession.pendingEligibilityCheck) {
    const signals = parseEligibilitySignals(question);
    chatSession.pendingEligibilityCheck = false;
    return eligibilityResult(l, signals);
  }

  if (startsEligibilityCheck(question)) {
    chatSession.pendingEligibilityCheck = true;
    return eligibilityQuestion(l);
  }

  const q = question.toLowerCase();
  const mentionsWarn = q.includes("warn") || q.includes("layoff") || q.includes("notice") || q.includes("despido") || q.includes("裁员");
  const mentionsTax = q.includes("tax") || q.includes("credit") || q.includes("eitc") || q.includes("tributario") || q.includes("税");
  if (mentionsWarn && mentionsTax) {
    if (l === "es") {
      return `Use ambos recursos así:<ol><li>En WARN, busque por empresa/condado y filtre por fechas para ver avisos por mes.</li><li>Luego abra la calculadora del crédito tributario para estimar su beneficio con estado civil, hijos e ingreso.</li><li>Finalmente, confirme en las páginas oficiales.</li></ol>${trustedLinksHtml("es", [`<a href="${officialLinks.warn}" target="_blank" rel="noopener noreferrer">WARN oficial</a>`, `<a href="${officialLinks.tax}" target="_blank" rel="noopener noreferrer">Crédito tributario</a>`])}`;
    }
    if (l === "zh") {
      return `你可以这样同时使用这两个资源：<ol><li>在 WARN 区按公司/县/日期筛选，按月份查看裁员通知。</li><li>再打开税收抵免计算器，输入报税身份、子女人数和收入做估算。</li><li>最后到官方页面确认细节。</li></ol>${trustedLinksHtml("zh", [`<a href="${officialLinks.warn}" target="_blank" rel="noopener noreferrer">官方 WARN</a>`, `<a href="${officialLinks.tax}" target="_blank" rel="noopener noreferrer">税收抵免</a>`])}`;
    }
    return `Use both resources like this:<ol><li>In WARN, search by company/county and filter by dates to review monthly notices.</li><li>Then open the in-site tax credit calculator to estimate your PA credit using filing status, children, and income.</li><li>Confirm final details on official state pages.</li></ol>${trustedLinksHtml("en", [`<a href="${officialLinks.warn}" target="_blank" rel="noopener noreferrer">Official WARN Notices</a>`, `<a href="${officialLinks.tax}" target="_blank" rel="noopener noreferrer">Tax Credit Guidance</a>`])}`;
  }

  const asksCompanyLayoff =
    q.includes("layoff") ||
    q.includes("laid off") ||
    q.includes("warn") ||
    q.includes("despido") ||
    q.includes("裁员");
  const warnMatches = findWarnMatches(question);
  if (asksCompanyLayoff && warnMatches.length) {
    return formatWarnCompanyReply(warnMatches, l);
  }

  let intent = detectIntent(question);
  if ((intent === "general" || intent === "general-steps") && isFollowUp(question) && chatSession.lastIntent) {
    intent = chatSession.lastIntent;
  }
  chatSession.lastIntent = intent;

  if (l === "es") {
    if (intent === "federal-programs") {
      return `Los programas federales pueden variar según la ley y fechas vigentes. Revise la página oficial para ver qué programas están activos y cómo aplican a su caso.` + trustedLinksHtml("es", [`<a href="${officialLinks.federalPrograms}" target="_blank" rel="noopener noreferrer">Programas Federales</a>`, `<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">Portal de Reclamos</a>`]);
    }
    if (intent === "documents" || intent === "documents-steps") {
      return `Reúna esto antes de solicitar:<ol><li>Número de Seguro Social e identificación válida.</li><li>Datos de su empleador más reciente y último día trabajado.</li><li>Motivo de separación, talones de pago y datos bancarios.</li></ol>${trustedLinksHtml(l, [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">Portal de Reclamos</a>`, `<a href="${officialLinks.faq}" target="_blank" rel="noopener noreferrer">FAQ UC</a>`])}`;
    }
    if (intent === "file" || intent === "file-steps" || intent === "general-steps") {
      return `Próximos pasos recomendados:<ol><li>Abra el portal de reclamos y cree/inicie sesión.</li><li>Presente la solicitud inicial hoy con datos completos.</li><li>Revise su panel por tareas pendientes y certificaciones semanales.</li><li>Si corresponde, use la calculadora del crédito tributario en este sitio.</li></ol>${trustedLinksHtml(l, [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">Iniciar reclamo</a>`, `<a href="${officialLinks.tax}" target="_blank" rel="noopener noreferrer">Crédito tributario</a>`])}`;
    }
    if (intent === "weekly" || intent === "weekly-steps") {
      return `Después de solicitar:<ol><li>Envíe certificaciones semanales a tiempo.</li><li>Reporte ingresos de cada semana.</li><li>Revise mensajes del sistema y responda rápido.</li></ol>${trustedLinksHtml(l, [`<a href="${officialLinks.faq}" target="_blank" rel="noopener noreferrer">FAQ UC</a>`])}`;
    }
    if (intent === "warn" || intent === "warn-steps") {
      return `Para usar WARN mejor:<ol><li>Filtre por empresa, condado y fechas.</li><li>Abra el mes correspondiente para ver detalles.</li><li>Use enlaces de empresa para confirmar información oficial.</li></ol>${trustedLinksHtml(l, [`<a href="${officialLinks.warn}" target="_blank" rel="noopener noreferrer">WARN oficial</a>`])}`;
    }
    if (intent === "tax" || intent === "tax-steps") {
      return `Para el crédito tributario:<ol><li>Abra la calculadora del crédito en este sitio.</li><li>Ingrese estado civil, hijos e ingreso anual.</li><li>Si conoce su EITC federal, agréguelo para una estimación exacta.</li></ol>${trustedLinksHtml(l, [`<a href="${officialLinks.tax}" target="_blank" rel="noopener noreferrer">Guía oficial</a>`])}`;
    }
    if (intent === "faq") {
      return `Abra la ventana de preguntas frecuentes y use el selector de idioma para ver todo en español.` + trustedLinksHtml(l, [`<a href="${officialLinks.faq}" target="_blank" rel="noopener noreferrer">FAQ oficial</a>`]);
    }
    return `${chatI18n.es.fallback} ${trustedLinksHtml(l, [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">Portal de Reclamos</a>`])}`;
  }

  if (l === "zh") {
    if (intent === "federal-programs") {
      return `联邦失业项目会随法律和时间变化。请查看宾州官方联邦项目页面，确认当前是否开放及适用条件。` + trustedLinksHtml("zh", [`<a href="${officialLinks.federalPrograms}" target="_blank" rel="noopener noreferrer">联邦项目</a>`, `<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">申领门户</a>`]);
    }
    if (intent === "documents" || intent === "documents-steps") {
      return `申请前建议准备：<ol><li>社安号和有效身份证件。</li><li>最近雇主信息和最后工作日期。</li><li>离职原因、工资单和银行信息。</li></ol>${trustedLinksHtml(l, [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">申领门户</a>`, `<a href="${officialLinks.faq}" target="_blank" rel="noopener noreferrer">UC 常见问题</a>`])}`;
    }
    if (intent === "file" || intent === "file-steps" || intent === "general-steps") {
      return `建议下一步：<ol><li>先打开申领门户并登录/注册。</li><li>今天提交首次申请并填写完整信息。</li><li>提交后查看系统待办和每周认证。</li><li>可使用站内税收抵免计算器评估资格。</li></ol>${trustedLinksHtml(l, [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">开始申请</a>`, `<a href="${officialLinks.tax}" target="_blank" rel="noopener noreferrer">税收抵免</a>`])}`;
    }
    if (intent === "weekly" || intent === "weekly-steps") {
      return `提交后每周要做：<ol><li>按时完成每周认证。</li><li>如实申报该周收入。</li><li>及时回复系统消息和核验要求。</li></ol>${trustedLinksHtml(l, [`<a href="${officialLinks.faq}" target="_blank" rel="noopener noreferrer">UC 常见问题</a>`])}`;
    }
    if (intent === "warn" || intent === "warn-steps") {
      return `使用 WARN 建议：<ol><li>按公司、县和日期筛选。</li><li>展开对应月份查看记录。</li><li>通过企业链接核对官方信息。</li></ol>${trustedLinksHtml(l, [`<a href="${officialLinks.warn}" target="_blank" rel="noopener noreferrer">官方 WARN</a>`])}`;
    }
    if (intent === "tax" || intent === "tax-steps") {
      return `税收抵免建议：<ol><li>打开站内税收抵免计算器。</li><li>填写报税身份、子女人数和年收入。</li><li>若知道联邦 EITC 金额，填入可得更准确结果。</li></ol>${trustedLinksHtml(l, [`<a href="${officialLinks.tax}" target="_blank" rel="noopener noreferrer">官方说明</a>`])}`;
    }
    if (intent === "faq") {
      return `打开 FAQ 弹窗后，使用语言切换按钮即可查看中文内容。` + trustedLinksHtml(l, [`<a href="${officialLinks.faq}" target="_blank" rel="noopener noreferrer">官方 FAQ</a>`]);
    }
    return `${chatI18n.zh.fallback} ${trustedLinksHtml(l, [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">申领门户</a>`])}`;
  }

  if (intent === "federal-programs") {
    return `Federal unemployment programs can change by law and timing. Check Pennsylvania's official federal programs page to see what is currently active and how it applies to your case.` + trustedLinksHtml("en", [`<a href="${officialLinks.federalPrograms}" target="_blank" rel="noopener noreferrer">Federal Programs</a>`, `<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">Claims Portal</a>`]);
  }

  if (intent === "documents" || intent === "documents-steps") {
    return `Gather these first:<ol><li>Social Security number and valid photo ID.</li><li>Recent employer details and your last day worked.</li><li>Separation reason, pay stubs, and bank details.</li></ol>${trustedLinksHtml("en", [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">Claims Portal</a>`, `<a href="${officialLinks.faq}" target="_blank" rel="noopener noreferrer">UC FAQ</a>`])}`;
  }
  if (intent === "file" || intent === "file-steps" || intent === "general-steps") {
    return `Recommended next steps:<ol><li>Open the claims portal and sign in/create an account.</li><li>File your initial claim now with complete work-separation details.</li><li>Check your dashboard for required follow-ups.</li><li>Submit weekly certifications to avoid payment delays.</li></ol>${trustedLinksHtml("en", [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">Start Claim</a>`, `<a href="${officialLinks.faq}" target="_blank" rel="noopener noreferrer">UC FAQ</a>`])}`;
  }
  if (intent === "weekly" || intent === "weekly-steps") {
    return `After filing:<ol><li>Certify weekly on time.</li><li>Report any earnings for that week.</li><li>Respond to identity/verification requests quickly.</li></ol>${trustedLinksHtml("en", [`<a href="${officialLinks.faq}" target="_blank" rel="noopener noreferrer">UC FAQ</a>`])}`;
  }
  if (intent === "warn" || intent === "warn-steps") {
    return `To use WARN effectively:<ol><li>Filter by company, county, and date range.</li><li>Expand the month sections to review notices.</li><li>Use business links to check employer sites.</li></ol>${trustedLinksHtml("en", [`<a href="${officialLinks.warn}" target="_blank" rel="noopener noreferrer">Official WARN Notices</a>`])}`;
  }
  if (intent === "tax" || intent === "tax-steps") {
    return `Tax credit next steps:<ol><li>Open the in-site tax credit calculator.</li><li>Enter filing status, qualifying children, and income.</li><li>Add your federal EITC amount (if known) for an exact PA estimate.</li></ol>${trustedLinksHtml("en", [`<a href="${officialLinks.tax}" target="_blank" rel="noopener noreferrer">Tax Credit Guidance</a>`])}`;
  }
  if (intent === "faq") {
    return `Open the FAQ pop-up and use the language switcher to view content in your preferred language.` + trustedLinksHtml("en", [`<a href="${officialLinks.faq}" target="_blank" rel="noopener noreferrer">Official FAQ</a>`]);
  }

  return `${chatI18n.en.fallback} ${trustedLinksHtml("en", [`<a href="${officialLinks.claim}" target="_blank" rel="noopener noreferrer">Claims Portal</a>`])}`;
}

function setChatLanguage(lang) {
  currentChatLang = chatI18n[lang] ? lang : "en";
  chatLangButtons.forEach((btn) => {
    const selected = btn.dataset.chatLang === currentChatLang;
    btn.classList.toggle("is-active", selected);
    btn.setAttribute("aria-selected", String(selected));
  });
  chatInput.placeholder = chatI18n[currentChatLang].placeholder;
}

function getActiveChatLanguage() {
  const active = document.querySelector("#chat-modal .lang-btn.is-active");
  const lang = active ? active.dataset.chatLang : currentChatLang;
  return chatI18n[lang] ? lang : "en";
}

function renderChatSuggestions() {
  chatSuggestions.innerHTML = "";
  chatI18n[currentChatLang].quickPrompts.forEach((prompt) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "suggestion-chip";
    button.textContent = prompt;
    button.addEventListener("click", () => {
      addUserMessage(prompt);
      addBotMessage(getAssistantReply(prompt, currentChatLang));
      openChat();
    });
    chatSuggestions.appendChild(button);
  });
}

function addUserMessage(text) {
  const msg = document.createElement("p");
  msg.className = "msg msg--user";
  msg.textContent = text;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addBotMessage(html) {
  const msg = document.createElement("p");
  msg.className = "msg msg--bot";
  msg.innerHTML = html;
  chatMessages.appendChild(msg);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function setIntroMessageForCurrentLanguage() {
  const introHtml = chatI18n[currentChatLang].intro;
  let intro = chatMessages.querySelector(".msg--intro");
  if (!intro) {
    intro = document.createElement("p");
    intro.className = "msg msg--bot msg--intro";
    chatMessages.prepend(intro);
  }
  intro.innerHTML = introHtml;
}

function openChat() {
  chatModal.hidden = false;
  chatModal.setAttribute("aria-modal", "true");
  chatToggle.setAttribute("aria-expanded", "true");
  chatInput.focus();
}

function closeChat() {
  chatModal.hidden = true;
  chatModal.setAttribute("aria-modal", "false");
  chatToggle.setAttribute("aria-expanded", "false");
  chatToggle.focus();
}

chatToggle.addEventListener("click", () => {
  if (chatModal.hidden) openChat();
  else closeChat();
});
chatClose.addEventListener("click", closeChat);

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = chatInput.value.trim();
  if (!input) return;
  currentChatLang = getActiveChatLanguage();

  addUserMessage(input);
  addBotMessage(getAssistantReply(input, currentChatLang));
  chatInput.value = "";
  chatInput.focus();
});

chatLangButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.dataset.chatLang === currentChatLang) return;
    setChatLanguage(btn.dataset.chatLang);
    renderChatSuggestions();
    setIntroMessageForCurrentLanguage();
  });
});

siteLanguageSelect.addEventListener("change", () => {
  applySiteLanguage(siteLanguageSelect.value);
  buildMonthFilter();
  renderWarnNotices();
  renderCountySupport(countySelect.value);
  const faqLang = siteLanguageSelect.value === "zh" ? "zh" : siteLanguageSelect.value === "es" ? "es" : "en";
  renderFaq(faqLang);
  setChatLanguage(faqLang);
  renderChatSuggestions();
  setIntroMessageForCurrentLanguage();
  refreshReminderStatus();
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!faqModal.hidden) closeFaqModal();
  if (!taxModal.hidden) closeTaxModal();
  if (!chatModal.hidden) closeChat();
});

async function initializeApp() {
  applySiteLanguage("en");
  await loadWarnData();
  buildMonthFilter();
  renderWarnNotices();
  initCountySupport();
  renderFaq("en");
  syncReminderInputs();
  refreshReminderStatus();
  setInterval(refreshReminderStatus, 60000);
  closeFaqModal();
  taxModal.hidden = true;
  taxModal.setAttribute("aria-modal", "false");
  chatModal.hidden = true;
  chatModal.setAttribute("aria-modal", "false");
  chatToggle.setAttribute("aria-expanded", "false");
  setChatLanguage("en");
  renderChatSuggestions();
  setIntroMessageForCurrentLanguage();
}

initializeApp();
