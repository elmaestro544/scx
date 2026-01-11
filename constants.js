
import { CheckIcon } from './components/Shared.js';

export const AppView = Object.freeze({
  Home: 'home',
  PMCAgent: 'pmcAgent',
  About: 'about',
  Contact: 'contact',
  Terms: 'terms',
  Privacy: 'privacy',
});

export const Language = Object.freeze({
  EN: 'en',
  AR: 'ar',
});

export const AI_PROVIDERS = [
  { 
    id: 'gemini', 
    name: 'Google Gemini', 
    defaultModel: 'gemini-2.5-flash',
    description: 'Required for default analysis',
    models: [
        { id: 'gemini-3-pro-preview', name: 'Gemini 3 Pro Preview' },
        { id: 'gemini-2.5-flash', name: 'Gemini 2.5 Flash' },
        { id: 'gemini-2.0-flash', name: 'Gemini 2.0 Flash' }
    ],
    icon: '⚡' 
  },
  { 
    id: 'openai', 
    name: 'OpenAI GPT-4o', 
    defaultModel: 'gpt-4o',
    description: 'Advanced reasoning',
    models: [
        { id: 'gpt-4o', name: 'GPT-4o' },
        { id: 'gpt-4-turbo', name: 'GPT-4 Turbo' }
    ],
    icon: '🤖' 
  },
  { 
    id: 'groq', 
    name: 'Groq (Llama 3)', 
    defaultModel: 'llama-3.3-70b-versatile',
    description: 'High-speed Llama 3 inference',
    models: [
        { id: 'llama-3.3-70b-versatile', name: 'Llama 3.3 70B' },
        { id: 'llama-3.2-90b-vision-preview', name: 'Llama 3.2 90B Vision' }
    ],
    icon: '🚀' 
  },
  { 
    id: 'openrouter', 
    name: 'OpenRouter', 
    defaultModel: 'google/gemini-2.0-flash-001',
    description: 'Access to Claude, Llama, etc.',
    models: [
        { id: 'google/gemini-2.0-flash-001', name: 'Google Gemini 2.0 Flash' },
        { id: 'anthropic/claude-3.5-sonnet', name: 'Claude 3.5 Sonnet' }
    ],
    icon: '🔗' 
  }
];

export const PLANNING_STANDARDS = [
  { id: 'dcma', name: { en: 'DCMA 14-Point Assessment', ar: 'تقييم DCMA (14 نقطة)' } },
  { id: 'aramco', name: { en: 'Saudi Aramco Schedule Standards', ar: 'معايير أرامكو السعودية' } },
  { id: 'fidic', name: { en: 'FIDIC Contract Requirements', ar: 'متطلبات عقود فيديك' } },
  { id: 'pmi', name: { en: 'PMI Scheduling Practice', ar: 'ممارسات الجدولة (PMI)' } },
  { id: 'general', name: { en: 'General Best Practices', ar: 'أفضل الممارسات العامة' } }
];

export const STANDARD_DETAILS = {
  dcma: {
    title: { en: "DCMA 14-Point Assessment", ar: "تقييم وكالة إدارة عقود الدفاع (14 نقطة)" },
    description: { 
      en: "A standard industry framework used to evaluate the quality and structural integrity of a project schedule.",
      ar: "إطار عمل قياسي في الصناعة يستخدم لتقييم الجودة والسلامة الهيكلية للجدول الزمني للمشروع."
    },
    criteria: [
      {
        name: { en: "1. Logic", ar: "1. المنطق" },
        desc: { en: "Incomplete logic. Max 5% of activities can lack predecessors or successors.", ar: "المنطق غير المكتمل. يُسمح بحد أقصى 5% من الأنشطة بدون سابق أو لاحق." }
      },
      {
        name: { en: "2. Leads", ar: "2. التداخلات السلبية (Leads)" },
        desc: { en: "Negative lags (Leads) should not be used. Target 0%.", ar: "يجب عدم استخدام التداخلات السلبية. الهدف 0%." }
      },
      {
        name: { en: "3. Lags", ar: "3. التداخلات الإيجابية (Lags)" },
        desc: { en: "Lags should be minimized. Max 5% of relationships.", ar: "يجب تقليل التداخلات الإيجابية. الحد الأقصى 5%." }
      },
      {
        name: { en: "4. Relationship Types", ar: "4. أنواع العلاقات" },
        desc: { en: "Finish-to-Start (FS) should be dominant (>90%). Minimize SS/FF/SF.", ar: "يجب أن تكون علاقة النهاية-للبداية (FS) هي السائدة (>90%)." }
      },
      {
        name: { en: "5. Hard Constraints", ar: "5. القيود الصارمة" },
        desc: { en: "Constraints that prevent logic from driving dates (e.g., Must Finish On). Max 5%.", ar: "القيود التي تمنع المنطق من تحديد التواريخ. الحد الأقصى 5%." }
      }
    ]
  },
  aramco: {
    title: { en: "Saudi Aramco Schedule Specifications", ar: "مواصفات الجدول الزمني لأرامكو السعودية" },
    description: { 
      en: "Based on typical Schedule 'A' requirements for EPC/Construction contracts in Saudi Aramco.",
      ar: "بناءً على متطلبات الجدول 'أ' النموذجية لعقود الهندسة والتوريد والبناء في أرامكو السعودية."
    },
    criteria: [
      {
        name: { en: "Level 1-4 Structure", ar: "هيكلية المستويات 1-4" },
        desc: { en: "Schedule must clearly rollup from Activity (L4) to WBS (L3), Area (L2), and Project (L1).", ar: "يجب أن يترابط الجدول بوضوح من النشاط (م4) إلى المشروع (م1)." }
      }
    ]
  },
  fidic: {
    title: { en: "FIDIC Contract Requirements (Clause 8.3)", ar: "متطلبات عقود فيديك (المادة 8.3)" },
    description: { 
      en: "Requirements typically found in FIDIC Red/Yellow Books regarding the Programme of Works.",
      ar: "المتطلبات الموجودة عادة في كتب فيديك الحمراء/الصفراء بخصوص برنامج الأعمال."
    },
    criteria: [
      {
        name: { en: "Time for Completion", ar: "وقت الإنجاز" },
        desc: { en: "Schedule must respect the Time for Completion as stated in the Appendix to Tender.", ar: "يجب أن يحترم الجدول وقت الإنجاز المذكور." }
      }
    ]
  },
  pmi: {
    title: { en: "PMI Scheduling Practice", ar: "ممارسات الجدولة (PMI)" },
    description: { 
      en: "Best practices defined in the PMBOK Guide and Practice Standard for Scheduling.",
      ar: "أفضل الممارسات المحددة في دليل PMBOK ومعيار ممارسة الجدولة."
    },
    criteria: [
      {
        name: { en: "Schedule Model Validity", ar: "صلاحية نموذج الجدول" },
        desc: { en: "Network logic must be complete (Activities have predecessors/successors).", ar: "يجب أن يكون منطق الشبكة مكتملاً (الأنشطة لها سابق ولاحق)." }
      }
    ]
  },
  general: {
    title: { en: "General Best Practices", ar: "أفضل الممارسات العامة" },
    description: { 
      en: "A mix of standard checks suitable for non-contractual or internal reviews.",
      ar: "مزيج من الفحوصات القياسية المناسبة للمراجعات الداخلية أو غير التعاقدية."
    },
    criteria: [
      { name: { en: "Logical Sequence", ar: "التسلسل المنطقي" }, desc: { en: "Ensures dates flow logically.", ar: "يضمن تدفق التواريخ بشكل منطقي." } }
    ]
  }
};

export const i18n = {
  [Language.EN]: {
    title: "SchedAI",
    navHome: "Home",
    navAgent: "Schedule Reviewer",
    navAbout: "About Us",
    navContact: "Contact Us",
    navTerms: "Terms",
    navPrivacy: "Privacy",
    
    // Home
    homeWelcome: "Review Schedules Faster & Better",
    homeDescription: "Upload schedule files (XER/CSV/XML) or multiple screenshots of Gantt Charts. Your intelligent assistant will analyze them according to PMC standards.",
    homeAgentTitle: "Start Analysis",
    homeAgentDesc: "Comprehensive analysis, non-compliance detection, and professional contractor notes.",
    
    // PMC Agent Feature
    agentTitle: "Expert Schedule Reviewer",
    agentDescription: "A seasoned PMC assistant designed to perform comprehensive schedule evaluations, supporting multiple photos and Primavera XER files.",
    inputLabel: "Upload Schedules or Drop Photos",
    inputPlaceholder: "Paste schedule narrative or analysis text here...",
    dragDrop: "Click to upload or drag and drop",
    dragDropSub: "Accepts XER, CSV, Text files or multiple screenshots of Gantt Charts",
    selectStandard: "Select Review Standard",
    selectProvider: "Select AI Provider",
    analyzeButton: "Run Expert Analysis",
    analyzing: "Performing Comprehensive Evaluation...",
    addMoreFiles: "Add More Files",
    clearAll: "Clear All",
    
    // Dashboard & Report
    reportViews: "Report Views",
    tabOverview: "Project Overview",
    tabHealthCheck: "Schedule Health Check",
    tabActivityRegister: "Activity Register",
    tabSequence: "Logic & Sequencing",
    
    statTotalActivities: "No of Activities",
    statCriticalActivities: "Critical Activities",
    statDuration: "Duration",
    statFinishDate: "Finish Date",
    statRiskLevel: "Schedule Risk Level",
    
    activityList: "Activity List",
    logicSequenceAnalysis: "Logic Sequence Analysis",
    
    // Report Table Headers & Labels
    colId: "ID",
    colActivity: "Activity Name",
    colDuration: "Dur",
    colStart: "Start",
    colFinish: "Finish",
    colFloat: "Float",
    colStatus: "Status",
    colCheck: "Check",
    colDescription: "Description",
    colTarget: "Target",
    colActual: "Actual",
    colFound: "Found",
    colTotal: "Total",
    
    lblDays: "Days",
    lblDataDate: "Data Date",
    lblTarget: "Target",
    lblPassingMetrics: "Passing Metrics",
    lblReportFooter: "Report Type: Power BI Style",
    lblStdFooter: "Std: DCMA 14-Point",

    // Filters & Values
    filterAll: "All Activities",
    filterCritical: "Critical Path",
    filterHighFloat: "High Float",
    valHigh: "High",
    valMedium: "Medium",
    valLow: "Low",
    valCritical: "Critical",
    valNormal: "Normal",
    valPass: "PASS",
    valFail: "FAIL",

    // Output Sections
    analysisReport: "Executive Summary",
    riskAssessment: "Risk Assessment",
    technicalFindings: "Technical Findings",
    recommendations: "Strategic Recommendations",
    nonCompliance: "Non-Compliance Issues",
    contractorNote: "Official Letter to Contractor",
    copy: "Copy",
    copied: "Copied!",
    
    // Auth
    authRequiredTitle: "Authentication Required",
    authRequiredMessage: "Please sign in to access the expert scheduling assistant.",
    getStarted: "Get Started",
    noCreditCardRequired: "No credit card required.",
    login: "Login",
    register: "Register",
    emailAddress: "Email",
    password: "Password",
    forgotPassword: "Forgot Password?",
    dontHaveAccount: "No account?",
    alreadyHaveAccount: "Have account?",
    continueWithGoogle: "Google",
    orWithEmail: "Email"
  },
  [Language.AR]: {
    title: "SchedAI",
    navHome: "الرئيسية",
    navAgent: "مراجعة الجداول",
    navAbout: "من نحن",
    navContact: "اتصل بنا",
    navTerms: "الشروط",
    navPrivacy: "الخصوصية",

    // Home
    homeWelcome: "راجع جداولك الزمنية أسرع وبجودة أعلى",
    homeDescription: "قم برفع ملفات الجدول الزمني (XER/CSV) أو صور متعددة للمخططات، وسيقوم المساعد الذكي بتحليلها وفق معايير PMC.",
    homeAgentTitle: "ابدأ التحليل الآن",
    homeAgentDesc: "تحليل شامل، اكتشاف عدم التطابق، وتوليد ملاحظات احترافية.",

    // PMC Agent Feature
    agentTitle: "خبير مراجعة الجداول الزمنية",
    agentDescription: "مساعد ذكي بخبرة PMC لإجراء تقييم شامل، يدعم الصور المتعددة وملفات Primavera XER.",
    inputLabel: "ارفع الجداول أو اسحب الصور",
    inputPlaceholder: "أو الصق النص هنا...",
    dragDrop: "اضغط للرفع أو اسحب الملفات هنا",
    dragDropSub: "نقبل ملفات XER, CSV, Text أو صور متعددة من P6/MSP",
    selectStandard: "اختر معيار المراجعة",
    selectProvider: "مزود الخدمة",
    analyzeButton: "بدء التحليل الشامل",
    analyzing: "جاري إجراء التقييم الفني...",
    addMoreFiles: "إضافة ملفات أخرى",
    clearAll: "مسح الكل",

    // Dashboard & Report
    reportViews: "طرق العرض",
    tabOverview: "نظرة عامة للمشروع",
    tabHealthCheck: "فحص صحة الجدول",
    tabActivityRegister: "سجل الأنشطة",
    tabSequence: "المنطق والتسلسل",
    
    statTotalActivities: "عدد الأنشطة",
    statCriticalActivities: "الأنشطة الحرجة",
    statDuration: "المدة الزمنية",
    statFinishDate: "تاريخ الانتهاء",
    statRiskLevel: "مستوى المخاطر",
    
    activityList: "قائمة الأنشطة",
    logicSequenceAnalysis: "تحليل منطق التسلسل",

    // Report Table Headers & Labels
    colId: "المعرف",
    colActivity: "اسم النشاط",
    colDuration: "المدة",
    colStart: "البداية",
    colFinish: "النهاية",
    colFloat: "السماحية",
    colStatus: "الحالة",
    colCheck: "الفحص",
    colDescription: "الوصف",
    colTarget: "الهدف",
    colActual: "الفعلي",
    colFound: "الموجود",
    colTotal: "الإجمالي",
    
    lblDays: "يوم",
    lblDataDate: "تاريخ البيانات",
    lblTarget: "الهدف",
    lblPassingMetrics: "مؤشرات النجاح",
    lblReportFooter: "نوع التقرير: Power BI Style",
    lblStdFooter: "المعيار: DCMA 14-Point",

    // Filters & Values
    filterAll: "جميع الأنشطة",
    filterCritical: "المسار الحرج",
    filterHighFloat: "سماحية عالية",
    valHigh: "عالي",
    valMedium: "متوسط",
    valLow: "منخفض",
    valCritical: "حرج",
    valNormal: "عادي",
    valPass: "ناجح",
    valFail: "فشل",

    // Output Sections
    analysisReport: "الملخص التنفيذي",
    riskAssessment: "تقييم المخاطر",
    technicalFindings: "الملاحظات الفنية",
    recommendations: "التوصيات الاستراتيجية",
    nonCompliance: "نقاط عدم الالتزام",
    contractorNote: "خطاب رسمي للمقاول",
    copy: "نسخ",
    copied: "تم النسخ!",

    // Auth
    authRequiredTitle: "تسجيل الدخول مطلوب",
    authRequiredMessage: "يرجى تسجيل الدخول للوصول إلى المساعد الذكي.",
    getStarted: "ابدأ الآن",
    noCreditCardRequired: "لا حاجة لبطاقة ائتمان.",
    login: "دخول",
    register: "تسجيل",
    emailAddress: "البريد",
    password: "كلمة المرور",
    forgotPassword: "نسيت كلمة المرور؟",
    dontHaveAccount: "ليس لديك حساب؟",
    alreadyHaveAccount: "لديك حساب؟",
    continueWithGoogle: "جوجل",
    orWithEmail: "البريد"
  },
};
