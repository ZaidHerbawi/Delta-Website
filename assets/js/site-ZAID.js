/**
     * Site configuration — single source for legal name & contact (used with translations).
     */
    const SITE_CONFIG = {
      companyNameEn: "Delta Cement Products",
      companyNameAr: "شركة دلتا للمنتجات الاسمنتية",
      titleSuffixEn: "Delta Cement Products | Infrastructure & Precast",
      titleSuffixAr: "شركة دلتا للمنتجات الاسمنتية | البنية التحتية",
      email: "deltacementproducts@gmail.com",
      phoneTel: "+962795563364",
      phoneDisplay: "+962 795 563 364",
      whatsappUrl: "https://wa.me/962795563364",
      mapsDirectionsUrl: "https://www.google.com/maps/dir//31.9317072,35.9941256",
      metaDescEn: "Since 1982 — Delta Cement Products: reinforced and non-reinforced concrete pipes, manholes, barriers, and precast infrastructure for Jordan.",
      metaDescAr: "منذ 1982 — شركة دلتا للمنتجات الاسمنتية: أنابيب خرسانية مسلحة وغير مسلحة، مناهل، حواجز للبنية التحتية في الأردن."
    };

    
    const PAGE_META = {
      home: {
        titleEn: SITE_CONFIG.companyNameEn + " | Home",
        titleAr: SITE_CONFIG.companyNameAr + " | الرئيسية",
        descEn: SITE_CONFIG.metaDescEn,
        descAr: SITE_CONFIG.metaDescAr
      },
      about: {
        titleEn: "About Us | " + SITE_CONFIG.companyNameEn,
        titleAr: "من نحن | " + SITE_CONFIG.companyNameAr,
        descEn: "Company profile, history since 1982, vision, mission, and manufacturing capabilities.",
        descAr: "الملف الشركاتي والتاريخ منذ 1982 والرؤية والرسالة وقدرات التصنيع."
      },
      products: {
        titleEn: "Products & Technical Data | " + SITE_CONFIG.companyNameEn,
        titleAr: "المنتجات والبيانات الفنية | " + SITE_CONFIG.companyNameAr,
        descEn: "Full catalogue of concrete pipes, manholes, barriers, and precast infrastructure.",
        descAr: "كتالوج الأنابيب والمناهل والحواجز والمسبق."
      },
      manufacturing: {
        titleEn: "Manufacturing Process | " + SITE_CONFIG.companyNameEn,
        titleAr: "عملية التصنيع | " + SITE_CONFIG.companyNameAr,
        descEn: "Industrial production workflow from raw materials to delivery.",
        descAr: "سير العمل الإنتاجي من المواد الأولية إلى التسليم."
      },
      laboratory: {
        titleEn: "Laboratory Tests | " + SITE_CONFIG.companyNameEn,
        titleAr: "الفحوص المخبرية | " + SITE_CONFIG.companyNameAr,
        descEn: "Quality assurance, test results, and compliance documentation.",
        descAr: "ضمان الجودة ونتائج الفحص ووثائق الامتثال."
      },
      projects: {
        titleEn: "Projects | " + SITE_CONFIG.companyNameEn,
        titleAr: "المشاريع | " + SITE_CONFIG.companyNameAr,
        descEn: "Government, utility, and municipal infrastructure programmes.",
        descAr: "برامج البنية التحتية الحكومية والمرافق والبلديات."
      },
      certifications: {
        titleEn: "Certifications & Standards | " + SITE_CONFIG.companyNameEn,
        titleAr: "الشهادات والمعايير | " + SITE_CONFIG.companyNameAr,
        descEn: "Jordanian, British, American standards and quality systems.",
        descAr: "المعايير الأردنية والبريطانية والأمريكية وأنظمة الجودة."
      },
      contact: {
        titleEn: "Contact | " + SITE_CONFIG.companyNameEn,
        titleAr: "اتصل بنا | " + SITE_CONFIG.companyNameAr,
        descEn: "Request quotations, technical support, and visit our Amman facility.",
        descAr: "طلب عروض أسعار ودعم فني وزيارة منشأتنا في عمان."
      }
    };

    const PRODUCTS = [
      { id: "1", category: "rcp", image: "./p1.jpg", price: "—", en: { title: "Reinforced Concrete Pipes", description: "Steel-reinforced circular concrete pipes for drainage, sewerage, and irrigation networks—engineered for buried service and site handling.", currencyLabel: "Quote", specifications: ["Diameters and classes per BOQ / drawings", "Joint systems as specified (gasketed or tongue-and-groove)", "Lift inserts and handling details coordinated with site logistics", "Manufacturing aligned with Jordanian and referenced international standards", "Typical use: ministry, Water Authority, municipal, and GAM infrastructure programmes"] }, ar: { title: "أنابيب خرسانية مسلحة", description: "أنابيب خرسانية دائرية مسلحة لشبكات التصريف والصرف والري—مصممة للخدمة المدفونة والمناولة في الموقع.", currencyLabel: "عرض سعر", specifications: ["الأقطار والفئات حسب جداول الكميات والرسومات", "أنظمة وصل حسب التحديد (مانعة أو لسان وأخدود)", "تنسيق خطاطيف الرفع وتفاصيل المناولة مع لوجستيات الموقع", "إنتاج بما يتوافق مع المواصفات الأردنية والمعايير الدولية المرجعية", "استخدام نموذجي: مشاريع الوزارات وهيئة المياه والبلديات وأمانة عمان الكبرى"] } },
      { id: "2", category: "nrcp", image: "./p22.jpg", price: "—", en: { title: "Non-Reinforced Concrete Pipes", description: "Plain concrete pipes for gravity-flow applications where reinforcement is not required by design—produced with consistent dimensional control.", currencyLabel: "Quote", specifications: ["Sizes and laying lengths per project schedule", "Suitable for low-pressure gravity networks", "Jointing details coordinated with consultant drawings", "Quality checks on dimensions and finish", "Applications: storm and ancillary drainage works"] }, ar: { title: "أنابيب خرسانية غير مسلحة", description: "أنابيب خرسانية عادية لتطبيقات الجريان بالجاذبية حيث لا يتطلب التصميم التسليح—بإنتاج ضابط للأبعاد.", currencyLabel: "عرض سعر", specifications: ["المقاسات وأطوال التركيب حسب جدول المشروع", "مناسبة لشبكات منخفضة الضغط بالجاذبية", "تنسيق تفاصيل الوصل مع رسومات الاستشاري", "فحوص جودة للأبعاد والتشطيب", "تطبيقات: تصريف الأمطار والأعمال المساعدة"] } },
      { id: "3", category: "manhole", image: "./p3.png", price: "—", en: { title: "Precast Concrete Manholes", description: "Modular manhole components—bases, risers, cones, and accessories—for sewer, storm, and utility access with repeatable factory quality.", currencyLabel: "Quote", specifications: ["Water-tight jointing options where specified", "Steps, inserts, and openings coordinated with drawings", "Cover and frame interfaces aligned to authority requirements", "Shop documentation for submittal packages", "Used across municipalities and public-sector networks"] }, ar: { title: "أجزاء مناهل خرسانية مسبقة الصب", description: "مكونات مناهل معيارية—قواعد وأجزاء علوية ومخاريط وملحقات—للصرف والأمطار ووصول المرافق بجودة مصنع متكررة.", currencyLabel: "عرض سعر", specifications: ["خيارات وصل مانع للماء عند التحديد", "درجات ومداخل وفتحات حسب الرسومات", "تنسيق واجهات الغطاء والإطار مع متطلبات الجهات", "وثائق ورشة لحزم التقديم", "استخدام واسع في الشبكات البلدية والقطاع العام"] } },
      { id: "5", category: "barrier", image: "./p4.webp", price: "—", en: { title: "Concrete Barriers", description: "Precast concrete safety barriers for highways, arterials, and work zones—robust units for delineation and vehicle containment.", currencyLabel: "Quote", specifications: ["Geometry and connection details per project specification", "Anchor and tie-down interfaces as required", "Lifting points for efficient deployment", "Surface finish options for visibility and durability", "Typical supply to road and municipal programmes"] }, ar: { title: "حواجز خرسانية", description: "حواجز أمان خرسانية مسبقة الصب للطرق السريعة والشوارع الرئيسية ومناطق العمل—وحدات قوية للتسييج والاحتواء.", currencyLabel: "عرض سعر", specifications: ["الهندسة وتفاصيل الوصل حسب مواصفات المشروع", "واجهات تثبيت أرضي عند الحاجة", "نقاط رفع لنشر فعال", "خيارات تشطيب للرؤية والمتانة", "توريد نموذجي لبرامج الطرق والبلديات"] } }
    ];

    const PROJECTS = [
      { image: "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?w=800&h=520&fit=crop", title: "Ministry & public authority programmes", titleAr: "برامج الوزارات والجهات العامة", loc: "National infrastructure", locAr: "بنية تحتية وطنية", desc: "Supply of pipes, manholes, barriers, and related precast for government-led infrastructure packages.", descAr: "توريد أنابيب ومناهل وحواجز مرتبط لحزم البنية التحتية بقيادة القطاع العام." },
      { image: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=800&h=520&fit=crop", title: "Water Authority & utility networks", titleAr: "هيئة المياه وشبكات المرافق", loc: "Water and wastewater", locAr: "مياه وصرف صحي", desc: "Concrete pipe systems and access structures aligned to utility owner specifications for transmission and distribution works.", descAr: "أنظمة أنابيب خرسانية وهياكل وصول بما يتوافق مع مواصفات مالك الشبكة لأعمال النقل والتوزيع." },
      { image: "https://images.unsplash.com/photo-1519817914152-22d216bb9170?w=800&h=520&fit=crop", title: "Municipal road and drainage works", titleAr: "أعمال بلدية للطرق والتصريف", loc: "Municipalities across Jordan", locAr: "بلديات في أنحاء الأردن", desc: "Barriers and drainage products for urban renewal, arterials, and local catchment upgrades.", descAr: "حواجز ومنتجات تصريف لتجديد حضري وشوارع رئيسية وتحسين التقاطعات المحلية." },
      { image: "https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=800&h=520&fit=crop", title: "Greater Amman Municipality (GAM) scope", titleAr: "نطاق أمانة عمان الكبرى", loc: "Capital area works", locAr: "أعمال منطقة العاصمة", desc: "Precast infrastructure elements supplied for capital-area programmes where Amman’s road and utility standards apply.", descAr: "عناصر بنية تحتية مسبقة الصب موردة لبرامج منطقة العاصمة حيث تنطبق معايير الطرق والمرافق في عمان." }
    ];

    const MANUFACTURING_STEPS = [
      { icon: "📋", image: "./t1.jpg", en: { title: "Raw material inspection", body: "Cement, aggregates, and steel are checked on receipt before entering batching and cage preparation." }, ar: { title: "فحص المواد الأولية", body: "يتم فحص الإسمنت والركام والحديد عند الاستلام قبل الدخول إلى الخلط وتجهيز الأقفاص." } },
      { icon: "🔩", image: "./m2.jpg", en: { title: "Steel reinforcement preparation", body: "Cages are fabricated on Jordan's only automated rebar cage machine — to structural drawings for reinforced products." }, ar: { title: "تجهيز التسليح", body: "تُصنع أقفاص التسليح على ماكينة الأقفاص الآلية الوحيدة في الأردن — حسب الرسومات الإنشائية للمنتجات المسلحة." } },
      { icon: "🏗", image: "./t3.jpg", en: { title: "Mold preparation", body: "Moulds and forms are set out for pipes, manholes, and custom precast geometries." }, ar: { title: "تجهيز القوالب", body: "تُجهّز القوالب للأنابيب والمناهل والأشكال المسبقة المخصصة." } },
      { icon: "⚗", image: "./t4.jpg", en: { title: "Concrete mixing", body: "Proportioning is controlled to meet specified concrete grades for each product line." }, ar: { title: "خلط الخرسانة", body: "يُضبط التجانس لتحقيق درجات الخرسانة المحددة لكل خط إنتاج." } },
      { icon: "📐", image: "./production.jpg", en: { title: "Casting & vibration", body: "Concrete is placed and compacted to achieve dense, uniform sections before curing." }, ar: { title: "الصب والاهتزاز", body: "تُوضع الخرسانة وترصّص لتحقيق مقاطع كثيفة ومتجانسة قبل المعالجة." } },
      { icon: "🌡", image: "./t6.png", en: { title: "Curing process", body: "Controlled curing supports strength development and dimensional stability prior to release." }, ar: { title: "المعالجة", body: "معالجة مضبوطة لدعم نمو المقاومة واستقرار الأبعاد قبل الإطلاق." } }
    ];

    const MANUFACTURING_PHOTOS = [
      {
        image: "./production.jpg",
        titleEn: "Pipe & precast production line",
        titleAr: "خط إنتاج الأنابيب والمسبق",
        captionEn: "Automated and semi-automated casting lines for reinforced concrete pipes and precast elements.",
        captionAr: "خطوط صب آلية وشبه آلية للأنابيب الخرسانية المسلحة وعناصر المسبق."
      },
      {
        image: "./m2.jpg",
        titleEn: "Steel reinforcement fabrication",
        titleAr: "تصنيع أقفاص التسليح",
        captionEn: "Reinforcement cages prepared to structural drawings before concrete placement.",
        captionAr: "أقفاص تسليح مُجهّزة حسب الرسومات الإنشائية قبل صب الخرسانة."
      }
    ];

    const LAB_TESTS = [
      { icon: "🧱", key: "compression", en: { title: "Compression strength tests", body: "Cube and core-related verification of concrete strength classes specified for the product." }, ar: { title: "اختبارات مقاومة الضغط", body: "التحقق من فئات مقاومة الخرسانة المحددة للمنتج عبر مكعبات أو عينات ذات صلة." } },
      { icon: "💧", key: "absorption", en: { title: "Water absorption tests", body: "Absorption and density-related checks supporting durability expectations in buried service." }, ar: { title: "اختبارات امتصاص الماء", body: "فحوص امتصاص وكثافة لدعم متطلبات المتانة في الخدمة المدفونة." } },
      { icon: "⬡", key: "pipeLoad", en: { title: "Pipe load tests", body: "Load and structural performance checks for reinforced and non-reinforced pipe classes per employer specification." }, ar: { title: "اختبارات أحمال الأنابيب", body: "فحوص أحمال وأداء إنشائي لفئات الأنابيب المسلحة وغير المسلحة حسب مواصفات صاحب العمل." } },
      { icon: "📊", key: "concreteQ", en: { title: "Concrete quality tests", body: "Slump, proportioning records, and batch consistency aligned to Jordanian practice and project QA plans." }, ar: { title: "اختبارات جودة الخرسانة", body: "هبوط وسجلات تجانس واتساق الدفعات بما يتوافق مع الممارسة الأردنية وخطط ضمان الجودة." } },
      { icon: "🔗", key: "reinf", en: { title: "Reinforcement tests", body: "Verification of steel grade, placement, and cover for reinforced pipe and precast elements." }, ar: { title: "اختبارات التسليح", body: "التحقق من درجة الحديد والوضع والغطاء للأنابيب المسلحة والمسبق." } },
      { icon: "🛡", key: "durability", en: { title: "Durability tests", body: "Supplementary tests when specifications require extended performance verification." }, ar: { title: "اختبارات المتانة", body: "اختبارات إضافية عندما تتطلب المواصفات تحققاً موسعاً للأداء." } }
    ];

    const CLIENT_SECTORS = [
      { key: "clients.ministry", abbr: "GOV" },
      { key: "clients.water", abbr: "WA" },
      { key: "clients.municipal", abbr: "MUN" },
      { key: "clients.gam", abbr: "GAM" },
      { key: "clients.contractors", abbr: "EPC" },
      { key: "clients.consultants", abbr: "ENG" }
    ];

    const TRANSLATIONS = {
      en: {
        "nav.skip": "Skip to content",
        "nav.brand": SITE_CONFIG.companyNameEn,
        "nav.home": "Home",
        "nav.products": "Products",
        "nav.projects": "Projects",
        "nav.certifications": "Certifications",
        "nav.why": "Why us",
        "nav.about": "About Us",
        "nav.contact": "Contact",
        "nav.location": "Location",
        "nav.profile": "Company profile",
        "nav.process": "Manufacturing Process",
        "nav.laboratory": "Laboratory Tests",
        "profile.overline": "Corporate profile",
        "profile.title": SITE_CONFIG.companyNameEn,
        "profile.subtitle": "Jordanian manufacturer of concrete pipes and precast infrastructure since 1982 — serving government programmes, utilities, municipalities, and major contractors.",
        "profile.historyTitle": "Company history",
        "profile.historyBody": "Established in 1982, " + SITE_CONFIG.companyNameEn + " has grown as a dedicated producer of reinforced and non-reinforced concrete pipes, manholes, barriers, and supporting precast elements for national infrastructure.",
        "profile.expertiseTitle": "Manufacturing expertise",
        "profile.expertiseBody": "Our work is centred on repeatable factory processes, engineering supervision on the production floor, and quality systems that support tender documentation and consultant submittals.",
        "profile.capacityTitle": "Factory capabilities & capacity",
        "profile.capacityBody": "Home to Jordan's only automated rebar cage fabrication machine in the country. Automated and semi-automated lines support high-volume pipe and precast production with staging yards, lifting equipment, and dispatch coordination for programme-scale deliveries.",
        "profile.specializationTitle": "Infrastructure specialization",
        "profile.specializationBody": "We supply buried pipe networks, access structures, road safety elements, and precast units for drainage, sewerage, storm water, and utility corridors across Jordan.",
        "profile.supervisionTitle": "Engineering supervision",
        "profile.supervisionBody": "Technical staff coordinate reinforcement detailing, mould setup, concrete proportioning, curing regimes, and release criteria in line with project specifications and referenced standards.",
        "profile.qcTitle": "Quality control systems",
        "profile.qcBody": "Incoming material checks, in-process dimensional verification, cube sampling, and finished-product inspection provide traceability suitable for public-sector and utility employers.",
        "profile.standardsTitle": "Manufacturing standards",
        "profile.standardsBody": "Production is aligned with Jordanian requirements and with British and American standards when cited in contract documents.",
        "profile.reputationTitle": "Market reputation",
        "profile.reputationBody": "The company is positioned as a long-standing industrial supplier for ministry programmes, Water Authority networks, municipal authorities, Greater Amman Municipality (GAM) works, and contractor-led infrastructure packages.",
        "profile.clientsTitle": "Who we serve",
        "profile.c1": "Government ministries & public authorities",
        "profile.c2": "Water Authority & utility owners",
        "profile.c3": "Municipalities nationwide",
        "profile.c4": "Greater Amman Municipality (GAM)",
        "profile.c5": "Consultants & engineering offices",
        "profile.c6": "Infrastructure & EPC contractors",
        "process.overline": "Industrial workflow",
        "process.title": "Manufacturing process",
        "process.subtitle": "Controlled stages from material acceptance through laboratory verification, storage, and dispatch — designed for specification-driven infrastructure production.",
        "process.galleryOverline": "On the factory floor",
        "process.galleryTitle": "Manufacturing in action",
        "process.gallerySubtitle": "A glimpse of controlled production — materials, reinforcement, casting, and quality checks at our plant.",
        "process.galleryPhoto1Title": "Pipe & precast production line",
        "process.galleryPhoto1Caption": "Automated and semi-automated casting lines for reinforced concrete pipes and precast elements.",
        "process.galleryPhoto2Title": "Steel reinforcement fabrication",
        "process.galleryPhoto2Caption": "Reinforcement cages prepared to structural drawings before concrete placement.",
        "lab.overline": "Quality assurance",
        "lab.title": "Laboratory test results",
        "lab.subtitle": "Documented testing and quality assurance aligned with Jordanian practice and Royal Scientific Society (RSS) protocols where project requirements specify independent verification.",
        "lab.rssBadge": "RSS coordination where specified",
        "lab.jordanBadge": "Jordanian standards orientation",
        "lab.qaBadge": "Quality-controlled manufacturing",
        "lab.disclaimer": "Specific test values and certificates are issued per project and product batch. Request official reports for tender submittals.",
        "lab.requestBtn": "Request test documentation",
        "lab.downloadHint": "PDF reports available on request",
        "projects.clientsTitle": "Clients & sectors",
        "projects.clientsSubtitle": "Long-term supply relationships across public infrastructure, utilities, and contractor programmes.",
        "clients.ministry": "Ministries",
        "clients.water": "Water Authority",
        "clients.municipal": "Municipalities",
        "clients.gam": "GAM",
        "clients.contractors": "Contractors",
        "clients.consultants": "Consultants",
        "hero.kicker": "Concrete pipes & precast infrastructure since 1982",
        "hero.bgAlt": "Delta Cement Products factory — industrial precast and pipe production",
        "hero.headline": "Leading concrete pipe & infrastructure solutions since 1982",
        "hero.subhead": SITE_CONFIG.companyNameEn,
        "hero.lead": "Reinforced and non-reinforced concrete pipes, manholes, barriers, and precast infrastructure—manufactured for Jordanian utilities, municipalities, and major contractors.",
        "hero.ctaProducts": "View products",
        "hero.ctaQuote": "Request quotation",
        "hero.title": "Built to last",
        "hero.description": "High-quality concrete pipes, manholes, barriers, and precast concrete solutions for infrastructure and construction projects.",
        "hero.ctaContact": "Get in touch",
        "stats.sectionTitle": "Company milestones",
        "stats.foundedLabel": "Year founded",
        "stats.experienceLabel": "Years of manufacturing experience",
        "stats.productsLabel": "Concrete products manufactured",
        "stats.projectsLabel": "Public & utility sector projects supplied",
        "products.overline": "Factory product range",
        "products.title": "Concrete pipes & precast for national infrastructure",
        "products.subtitle": "Production aligned with our catalogue: reinforced and non-reinforced pipes, manholes, barriers, and supporting precast—engineered for specifications, standards, and site logistics.",
        "products.modalKicker": "Product sheet",
        "products.viewDetails": "View details",
        "products.specs": "Specifications and details",
        "products.flipHint": "Hover for details",
        "filter.all": "All",
        "filter.rcp": "Reinforced pipes",
        "filter.nrcp": "Non-reinforced pipes",
        "filter.manhole": "Manholes",
        "filter.barrier": "Barriers",

        "projects.overline": "Markets we serve",
        "projects.title": "Infrastructure programmes",
        "projects.subtitle": "Our products support ministry-led works, Water Authority networks, municipalities across Jordan, and Greater Amman Municipality (GAM) projects—where documented quality and schedule matter.",
        "cert.overline": "Standards & quality",
        "cert.title": "Standards & quality assurance",
        "cert.subtitle": "Manufacturing is organised around Jordanian requirements and referenced British and American standards, with systematic quality control through production.",
        "cert.card1Title": "Jordanian standards",
        "cert.card1Body": "Production and documentation aligned to Jordanian codes and tender requirements for public infrastructure and utilities.",
        "cert.card2Title": "British standards (BS)",
        "cert.card2Body": "Where projects reference BS specifications, materials and dimensional controls follow the cited standard and consultant submittals.",
        "cert.card3Title": "American standards (ASTM / AASHTO)",
        "cert.card3Body": "When employers specify US-referenced standards, applicable requirements are incorporated into QC checks and product release documentation.",
        "cert.card4Title": "Quality-controlled manufacturing",
        "cert.card4Body": "Systematic batching, curing, dimensional verification, and traceability across automated and semi-automated production lines.",
        "why.overline": "Why partner with us",
        "why.title": "Government-contractor grade manufacturing",
        "why.f1Title": "Since 1982 — deep sector experience",
        "why.f1Body": "Long-running production of pipes, manholes, and barriers for Jordan’s infrastructure sector.",
        "why.f2Title": "Engineering-led quality",
        "why.f2Body": "Work is executed against Jordanian requirements and referenced British and American standards, with QC integrated into automated and semi-automated lines.",
        "why.f3Title": "Major programme readiness",
        "why.f3Body": "Trusted supply chain positioning for ministry works, Water Authority programmes, municipalities, and Greater Amman Municipality (GAM) projects.",
        "why.f4Title": "Coordinated logistics",
        "why.f4Body": "Staging and delivery aligned to contractor schedules on large public packages.",
        "why.f5Title": "Jordan's only rebar cage machine",
        "why.f5Body": "Our automated steel reinforcement cage line is not available at any other plant in Jordan — exclusive in-house fabrication for reinforced pipes and precast to drawing.",
        "why.f6Title": "Transparent communication",
        "why.f6Body": "Commercial and technical teams support BOQs, drawings, and tender documentation with clear handover to site teams.",
        "aboutPage.overline": "Manufacturing since 1982",
        "aboutPage.title": "About " + SITE_CONFIG.companyNameEn,
        "aboutPage.tagline": "Founded in 1982, " + SITE_CONFIG.companyNameEn + " specialises in reinforced and non-reinforced concrete pipes, manholes, concrete barriers, and precast concrete infrastructure products for Jordan.",
        "aboutPage.historyTitle": "Infrastructure expertise & plant capabilities",
        "aboutPage.historyBody": "Our manufacturing programme is built for national infrastructure: automated and semi-automated production, engineering-controlled quality, and logistics suited to ministry, Water Authority, municipal, and Greater Amman Municipality (GAM) project environments.",
        "aboutPage.li1": "Reinforced and non-reinforced pipe lines with dimensional and materials discipline",
        "aboutPage.li2": "Precast manholes and barriers from factory-controlled processes",
        "aboutPage.li3": "Compliance orientation to Jordanian standards and referenced British and American standards as specified by employers and consultants",
        "aboutPage.li4": "Jordan's only automated rebar cage machine — not available at any other facility in the country",
        "aboutPage.imageCaption": "Industrial production: pipes, manholes, barriers, and precast infrastructure",
        "aboutPage.missionTitle": "Mission",
        "aboutPage.missionBody": "Deliver dependable concrete pipe and precast infrastructure products that meet specification, schedule, and safety expectations—supported by engineering discipline and transparent communication.",
        "aboutPage.visionTitle": "Vision",
        "aboutPage.visionBody": "To remain a trusted Jordanian manufacturer for public-sector utilities, municipalities, contractors, and consultants who require quality-controlled concrete infrastructure at national scale.",
        "contact.title": "Contact and quotations",
        "contact.subtitle": "Reach our commercial and technical team for BOQs, drawings, delivery schedules, and tender support.",
        "contact.formTitle": "Request information",
        "contact.formHint": "We typically respond within one business day.",
        "contact.name": "Full name",
        "contact.email": "Work email",
        "contact.subject": "Subject or project",
        "contact.message": "Message",
        "contact.send": "Send message",
        "contact.success": "Thank you. Our team will contact you shortly.",
        "contact.errorRequired": "Please complete all required fields (name, email, and message).",
        "contact.errorEmail": "Please enter a valid email address.",
        "contact.whatsapp": "WhatsApp",
        "contact.callNow": "Call now",
        "contact.infoTitle": "Office and plant access",
        "contact.addressLabel": "Address",
        "contact.emailLabel": "Email",
        "contact.phoneLabel": "Phone",
        "contact.mapTitle": "Google Maps",
        "location.title": "Our location",
        "location.subtitle": "Visit our office or get directions.",
        "location.addressLabel": "Address",
        "location.addressLine1": SITE_CONFIG.companyNameEn,
        "location.addressLine2": "Amman, Jordan",
        "location.emailLabel": "Email",
        "location.phoneLabel": "Phone",
        "location.getDirections": "Get directions",
        "footer.summary": "Since 1982 — Jordanian manufacturer of reinforced and non-reinforced concrete pipes, manholes, barriers, and precast infrastructure for ministry, Water Authority, municipal, and GAM programmes.",
        "footer.quickLinks": "Explore",
        "footer.productsTitle": "Products",
        "footer.linkRcp": "Reinforced concrete pipes",
        "footer.linkNrcp": "Non-reinforced pipes",
        "footer.linkManhole": "Manholes",
        "footer.linkBarrier": "Concrete barriers",

        "footer.contact": "Contact",
        "footer.follow": "Social",
        "footer.socialFacebook": "Facebook",
        "footer.socialLinkedin": "LinkedIn",
        "footer.companyName": SITE_CONFIG.companyNameEn,
        "footer.rights": "All rights reserved.",
        "footer.legal": "Jordanian, British, and American standards orientation · Quality-controlled manufacturing · Tender-ready documentation",
        "a11y.menu": "Open menu",
        "a11y.closeDialog": "Close dialog",
        "a11y.whatsappFloat": "WhatsApp",
        "a11y.scrollTop": "Back to top",
        "a11y.mapEmbed": "Office location map",
        "aboutSummary.title": "About " + SITE_CONFIG.companyNameEn,
        "aboutSummary.body": SITE_CONFIG.companyNameEn + " has manufactured concrete infrastructure since 1982, including reinforced and non-reinforced pipes, manholes, and barriers for Jordanian utilities and public works.",
        "aboutSummary.bullet1": "Pipes and manholes for drainage and utilities",
        "aboutSummary.bullet2": "Barriers for roads and public works",
        "aboutSummary.bullet3": "Supporting precast elements for networked infrastructure",
        "aboutSummary.link": "Learn our story",
        "featured.title": "Featured products",
        "featured.subtitle": "Core factory lines for national infrastructure programmes.",
        "featured.viewAll": "View all products",
        "featured.viewDetails": "View details"
      },
      ar: {
        "nav.skip": "تخطي إلى المحتوى",
        "nav.brand": SITE_CONFIG.companyNameAr,
        "nav.home": "الرئيسية",
        "nav.products": "المنتجات",
        "nav.projects": "المشاريع",
        "nav.certifications": "المواصفات والجودة",
        "nav.why": "لماذا نحن",
        "nav.about": "من نحن",
        "nav.contact": "اتصل بنا",
        "nav.location": "الموقع",
        "nav.profile": "الملف التعريفي",
        "nav.process": "الإنتاج",
        "nav.laboratory": "نتائج المختبر",
        "profile.overline": "الملف التعريفي للشركة",
        "profile.title": SITE_CONFIG.companyNameAr,
        "profile.subtitle": "مصنع أردني للأنابيب الخرسانية والبنية التحتية المسبقة الصب منذ 1982 — يخدم البرامج الحكومية والمرافق والبلديات والمقاولين الكبار.",
        "profile.historyTitle": "تاريخ الشركة",
        "profile.historyBody": "تأسست عام 1982، ونمت " + SITE_CONFIG.companyNameAr + " كمنتج متخصص للأنابيب الخرسانية المسلحة وغير المسلحة، والمناهل، والحواجز، وعناصر مسبقة داعمة للبنية التحتية الوطنية.",
        "profile.expertiseTitle": "خبرة التصنيع",
        "profile.expertiseBody": "يرتكز عملنا على عمليات مصنعية متكررة، وإشراف هندسي على خط الإنتاج، وأنظمة جودة تدعم وثائق المناقصات ومستندات تقديم الاستشاريين.",
        "profile.capacityTitle": "قدرات المصنع والطاقة الإنتاجية",
        "profile.capacityBody": "نمتلك ماكينة تصنيع أقفاص التسليح الآلية الوحيدة من نوعها في الأردن. خطوط آلية وشبه آلية تدعم إنتاجاً عالياً للأنابيب والمسبق مع ساحات تخزين ومعدات رفع وتنسيق تسليم للبرامج الكبرى.",
        "profile.specializationTitle": "تخصص البنية التحتية",
        "profile.specializationBody": "نورد شبكات أنابيب مدفونة، وهياكل وصول، وعناصر أمان طرقي، ومنتجات مسبقة للتصريف والصرف وممرات المرافق في أنحاء الأردن.",
        "profile.supervisionTitle": "الإشراف الهندسي",
        "profile.supervisionBody": "ينسق الفريق الفني تفاصيل التسليح، وتجهيز القوالب، وتجانس الخرسانة، وأنظمة المعالجة، ومعايير الإطلاق بما يتوافق مع مواصفات المشروع والمعايير المرجعية.",
        "profile.qcTitle": "أنظمة مراقبة الجودة",
        "profile.qcBody": "فحص المواد الواردة، والتحقق الأبعادي أثناء الإنتاج، وأخذ عينات المكعبات، وفحص المنتج النهائي — لتوفير تتبع مناسب لجهات القطاع العام والمرافق.",
        "profile.standardsTitle": "معايير التصنيع",
        "profile.standardsBody": "يُنسق الإنتاج مع المتطلبات الأردنية ومع المعايير البريطانية والأمريكية عند الإشارة إليها في عقود المشاريع.",
        "profile.reputationTitle": "السمعة في السوق",
        "profile.reputationBody": "تتموضع الشركة كمورّد صناعي قائم لبرامج الوزارات، وشبكات هيئة المياه، والسلطات البلدية، وأعمال أمانة عمان الكبرى، وحزم المقاولين للبنية التحتية.",
        "profile.clientsTitle": "من نخدم",
        "profile.c1": "الوزارات والجهات العامة",
        "profile.c2": "هيئة المياه ومالكو الشبكات",
        "profile.c3": "البلديات على مستوى المملكة",
        "profile.c4": "أمانة عمان الكبرى",
        "profile.c5": "المكاتب الاستشارية والهندسية",
        "profile.c6": "مقاولو البنية التحتية وEPC",
        "process.overline": "سير العمل الصناعي",
        "process.title": "مراحل الإنتاج",
        "process.subtitle": "مراحل مضبوطة من قبول المواد حتى الفحص المخبري والتخزين والتسليم — لإنتاج بنية تحتية وفق المواصفات.",
        "process.galleryOverline": "في خط الإنتاج",
        "process.galleryTitle": "صور من عملية التصنيع",
        "process.gallerySubtitle": "لمحة عن الإنتاج المضبوط — المواد والتسليح والصب وفحوص الجودة في مصنعنا.",
        "process.galleryPhoto1Title": "خط إنتاج الأنابيب والمسبق",
        "process.galleryPhoto1Caption": "خطوط صب آلية وشبه آلية للأنابيب الخرسانية المسلحة وعناصر المسبق.",
        "process.galleryPhoto2Title": "تصنيع أقفاص التسليح",
        "process.galleryPhoto2Caption": "أقفاص تسليح مُجهّزة حسب الرسومات الإنشائية قبل صب الخرسانة.",
        "lab.overline": "ضمان الجودة",
        "lab.title": "نتائج الفحوصات المخبرية",
        "lab.subtitle": "فحوص وثائقية وضمان جودة بما يتوافق مع الممارسة الأردنية وبروتوكولات الجمعية العلمية الملكية (RSS) عندما يتطلب المشروع تحققاً مستقلاً.",
        "lab.rssBadge": "تنسيق RSS عند التحديد",
        "lab.jordanBadge": "توجه المواصفات الأردنية",
        "lab.qaBadge": "تصنيع بمراقبة جودة",
        "lab.disclaimer": "تُصدر قيم الاختبار والشهادات حسب المشروع والدفعة. اطلب التقارير الرسمية لتقديم المناقصات.",
        "lab.requestBtn": "طلب وثائق الفحص",
        "lab.downloadHint": "تقارير PDF متاحة عند الطلب",
        "projects.clientsTitle": "العملاء والقطاعات",
        "projects.clientsSubtitle": "علاقات توريد طويلة الأمد عبر البنية التحتية العامة والمرافق وبرامج المقاولين.",
        "clients.ministry": "الوزارات",
        "clients.water": "هيئة المياه",
        "clients.municipal": "البلديات",
        "clients.gam": "أمانة عمان",
        "clients.contractors": "المقاولون",
        "clients.consultants": "الاستشاريون",
        "hero.kicker": "أنابيب خرسانية للبنية التحتية منذ 1982",
        "hero.bgAlt": "مصنع " + SITE_CONFIG.companyNameAr + " — إنتاج الأنابيب والمسبق الصناعي",
        "hero.headline": "حلول رائدة للأنابيب الخرسانية والبنية التحتية منذ 1982",
        "hero.subhead": SITE_CONFIG.companyNameAr,
        "hero.lead": "أنابيب خرسانية مسلحة وغير مسلحة، مناهل، حواجز، ومنتجات بنية تحتية مسبقة الصب — مصنعة لمرافق الأردن والبلديات والمقاولين الكبار.",
        "hero.ctaProducts": "استعراض المنتجات",
        "hero.ctaQuote": "طلب عرض سعر",
        "home.intro.overline": "نظرة شركاتية",
        "home.products.overline": "مجال المنتجات",
        "home.products.subtitle": "عينة من الكتالوج — المواصفات الكاملة في صفحة المنتجات.",
        "home.products.viewAll": "عرض الكتالوج الكامل",
        "home.cert.subtitle": "مواءمة مع المواصفات الأردنية والمراجع الدولية عند ذكرها في العقود.",
        "home.cert.viewAll": "عرض جميع المعايير",
        "home.cta.title": "جاهزون لحزمة البنية التحتية القادمة؟",
        "home.cta.subtitle": "اطلب جداول كميات أو تقديمات فنية أو حدد موعداً لزيارة منشأة الإنتاج.",
        "hero.title": "مصمم ليدوم",
        "hero.description": "أنابيب خرسانية ومناهل وحواجز وحلول مسبقة الصب عالية الجودة للبنية التحتية والمشاريع الإنشائية.",
        "hero.ctaContact": "تواصل معنا",
        "stats.sectionTitle": "محطات الشركة",
        "stats.foundedLabel": "سنة التأسيس",
        "stats.experienceLabel": "سنة خبرة في التصنيع",
        "stats.productsLabel": "منتج خرساني تم تصنيعه",
        "stats.projectsLabel": "مشروع تم توريده للقطاع العام والمرافق",
        "products.overline": "مجموعة منتجات المصنع",
        "products.title": "أنابيب خرسانية للبنية التحتية الوطنية",
        "products.subtitle": "إنتاج بما يتوافق مع كتالوج الشركة: أنابيب مسلحة وغير مسلحة، مناهل، حواجز—بهندسة للمواصفات والمعايير ولوجستيات الموقع.",
        "products.modalKicker": "بيان المنتج",
        "products.viewDetails": "عرض التفاصيل",
        "products.specs": "المواصفات والتفاصيل",
        "products.flipHint": "مرّر الماوس لعرض التفاصيل",
        "filter.all": "الكل",
        "filter.rcp": "أنابيب مسلحة",
        "filter.nrcp": "أنابيب غير مسلحة",
        "filter.manhole": "مناهل",
        "filter.barrier": "حواجز",

        "projects.overline": "الأسواق التي نخدمها",
        "projects.title": "برامج البنية التحتية",
        "projects.subtitle": "تدعم منتجاتنا أعمال الوزارات وشبكات هيئة المياه والبلديات في أنحاء الأردن ومشاريع أمانة عمان الكبرى—حيث تهم الجودة الموثقة والجدول الزمني.",
        "cert.overline": "المواصفات والجودة",
        "cert.title": "المواصفات وضمان الجودة",
        "cert.subtitle": "ينظم الإنتاج وفق المتطلبات الأردنية والمعايير البريطانية والأمريكية المرجعية، مع مراقبة جودة منهجية عبر خطوط التصنيع.",
        "cert.card1Title": "المواصفات الأردنية",
        "cert.card1Body": "إنتاج وتوثيق بما يتوافق مع الأكواد الأردنية ومتطلبات العطاءات للبنية التحتية والمرافق العامة.",
        "cert.card2Title": "المعايير البريطانية (BS)",
        "cert.card2Body": "عند الإشارة إلى مواصفات BS في المشاريع، تُطبّق ضوابط المواد والأبعاد وفق المعيار المذكور ومستندات التقديم للاستشاري.",
        "cert.card3Title": "المعايير الأمريكية (ASTM / AASHTO)",
        "cert.card3Body": "عندما يحدد صاحب العمل معايير أمريكية مرجعية، تُدمج المتطلبات المناسبة في فحوص الجودة ووثائق إطلاق المنتج.",
        "cert.card4Title": "تصنيع بمراقبة جودة",
        "cert.card4Body": "خلط ومعالجة وفحوص أبعاد وتتبع عبر خطوط إنتاج آلية وشبه آلية.",
        "why.overline": "لماذا تتعامل معنا",
        "why.title": "تصنيع بمستوى مقاولي الحكومة",
        "why.f1Title": "منذ 1982 — خبرة قطاعية عميقة",
        "why.f1Body": "إنتاج طويل الأمد للأنابيب والمناهل والحواجز لقطاع البنية التحتية في الأردن.",
        "why.f2Title": "جودة بقيادة هندسية",
        "why.f2Body": "تنفيذ العمل وفق المتطلبات الأردنية والمعايير البريطانية والأمريكية المرجعية، مع دمج مراقبة الجودة في خطوط آلية وشبه آلية.",
        "why.f3Title": "جاهزية للبرامج الكبرى",
        "why.f3Body": "موقع توريد موثوق لمشاريع الوزارات وهيئة المياه والبلديات وأمانة عمان الكبرى.",
        "why.f4Title": "لوجستيات منسقة",
        "why.f4Body": "تخزين مؤقت وتسليم متوافق مع جداول المقاولين في الحزم العامة الكبيرة.",
        "why.f5Title": "ماكينة أقفاص الحديد — حصراً في دلتا",
        "why.f5Body": "خط تصنيع أقفاص التسليح الآلي غير موجود في الأردن إلا في مصنعنا — إنتاج داخلي للتسليح للأنابيب المسلحة والمسبق وفق الرسومات.",
        "why.f6Title": "تواصل شفاف",
        "why.f6Body": "فرق تجارية وفنية تدعم جداول الكميات والرسومات ووثائق المناقصات مع تسليم واضح لفرق الموقع.",
        "aboutPage.overline": "تصنيع منذ 1982",
        "aboutPage.title": "عن " + SITE_CONFIG.companyNameAr,
        "aboutPage.tagline": "تأسست عام 1982، وتتخصص " + SITE_CONFIG.companyNameAr + " في الأنابيب الخرسانية المسلحة وغير المسلحة، والمناهل، والحواجز الخرسانية، ومنتجات البنية التحتية الخرسانية المسبقة الصب في الأردن.",
        "aboutPage.historyTitle": "الخبرة في البنية التحتية وقدرات المصنع",
        "aboutPage.historyBody": "برنامج التصنيع لدينا مُهيأ للبنية التحتية الوطنية: إنتاج آلي وشبه آلي، وجودة بضبط هندسي، ولوجستيات تناسب بيئة مشاريع الوزارات وهيئة المياه والبلديات وأمانة عمان الكبرى.",
        "aboutPage.li1": "خطوط أنابيب مسلحة وغير مسلحة بضبط للأبعاد والمواد",
        "aboutPage.li2": "مناهل مسبقة الصب وحواجز بعمليات مصنعية مضبوطة",
        "aboutPage.li3": "التزام بالمواصفات الأردنية والمعايير البريطانية والأمريكية المرجعية كما يحددها صاحب العمل والاستشاري",
        "aboutPage.li4": "ماكينة أقفاص الحديد الآلية — غير متوفرة في الأردن إلا لدى دلتا",
        "aboutPage.imageCaption": "إنتاج صناعي: أنابيب ومناهل وحواجز للبنية التحتية",
        "aboutPage.missionTitle": "المهمة",
        "aboutPage.missionBody": "تقديم منتجات أنابيب خرسانية للبنية التحتية موثوقة تلبي المواصفات والجدول الزمني ومتطلبات السلامة—بدعم هندسي منضبط وتواصل شفاف.",
        "aboutPage.visionTitle": "الرؤية",
        "aboutPage.visionBody": "أن نبقى مصنعاً أردنياً موثوقاً لمرافق القطاع العام والبلديات والمقاولين والاستشاريين الذين يحتاجون بنية تحتية خرسانية بمراقبة جودة على المستوى الوطني.",
        "contact.title": "الاتصال وعروض الأسعار",
        "contact.subtitle": "تواصل مع فريقنا التجاري والفني لجداول الكميات، الرسومات، جداول التسليم، ودعم المناقصات.",
        "contact.formTitle": "طلب معلومات",
        "contact.formHint": "نرد عادة خلال يوم عمل واحد.",
        "contact.name": "الاسم الكامل",
        "contact.email": "البريد الإلكتروني للعمل",
        "contact.subject": "الموضوع أو المشروع",
        "contact.message": "الرسالة",
        "contact.send": "إرسال الرسالة",
        "contact.success": "شكراً لكم. سيتواصل فريقنا معكم قريباً.",
        "contact.errorRequired": "يرجى تعبئة جميع الحقول المطلوبة (الاسم والبريد والرسالة).",
        "contact.errorEmail": "يرجى إدخال بريد إلكتروني صالح.",
        "contact.whatsapp": "واتساب",
        "contact.callNow": "اتصل الآن",
        "contact.infoTitle": "المكتب والمصنع",
        "contact.addressLabel": "العنوان",
        "contact.emailLabel": "البريد الإلكتروني",
        "contact.phoneLabel": "الهاتف",
        "contact.mapTitle": "خريطة جوجل",
        "location.title": "موقعنا",
        "location.subtitle": "زر مكتبنا أو احصل على الاتجاهات.",
        "location.addressLabel": "العنوان",
        "location.addressLine1": SITE_CONFIG.companyNameAr,
        "location.addressLine2": "عمان، الأردن",
        "location.emailLabel": "البريد الإلكتروني",
        "location.phoneLabel": "الهاتف",
        "location.getDirections": "الحصول على الاتجاهات",
        "footer.summary": "منذ 1982 — مصنع أردني للأنابيب الخرسانية المسلحة وغير المسلحة، والمناهل، والحواجز للبنية التحتية لمشاريع الوزارات وهيئة المياه والبلديات وأمانة عمان الكبرى.",
        "footer.quickLinks": "استكشف",
        "footer.productsTitle": "المنتجات",
        "footer.linkRcp": "أنابيب خرسانية مسلحة",
        "footer.linkNrcp": "أنابيب غير مسلحة",
        "footer.linkManhole": "مناهل",
        "footer.linkBarrier": "حواجز خرسانية",

        "footer.contact": "اتصل",
        "footer.follow": "وسائل التواصل",
        "footer.socialFacebook": "فيسبوك",
        "footer.socialLinkedin": "لينكد إن",
        "footer.companyName": SITE_CONFIG.companyNameAr,
        "footer.rights": "جميع الحقوق محفوظة.",
        "footer.legal": "توجه نحو المواصفات الأردنية والبريطانية والأمريكية · تصنيع بمراقبة جودة · وثائق جاهزة للمناقصات",
        "a11y.menu": "فتح القائمة",
        "a11y.closeDialog": "إغلاق النافذة",
        "a11y.whatsappFloat": "واتساب",
        "a11y.scrollTop": "العودة للأعلى",
        "a11y.mapEmbed": "خريطة موقع المكتب",
        "aboutSummary.title": "عن " + SITE_CONFIG.companyNameAr,
        "aboutSummary.body": "تصنع " + SITE_CONFIG.companyNameAr + " بنية تحتية خرسانية منذ 1982، بما في ذلك أنابيب مسلحة وغير مسلحة، ومناهل، وحواجز، لمرافق الأردن والأعمال العامة.",
        "aboutSummary.bullet1": "أنابيب ومناهل للتصريف والمرافق",
        "aboutSummary.bullet2": "حواجز للطرق والأعمال العامة",
        "aboutSummary.bullet3": "ملحقات مسبقة للشبكات",
        "aboutSummary.link": "تعرّف على قصتنا",
        "featured.title": "منتجات مميزة",
        "featured.subtitle": "خطوط المصنع الأساسية للبرامج الوطنية للبنية التحتية.",
        "featured.viewAll": "عرض كل المنتجات",
        "featured.viewDetails": "عرض التفاصيل"
      }
    };
    let currentLang = localStorage.getItem("delta-lang") || "en";

    function setMobileMenuOpen(open) {
      var menu = document.getElementById("mobile-menu");
      var btn = document.getElementById("mobile-menu-btn");
      var overlay = document.getElementById("menu-overlay");
      if (!menu) return;
      menu.classList.toggle("hidden", !open);
      if (btn) btn.setAttribute("aria-expanded", open ? "true" : "false");
      if (overlay) {
        overlay.classList.toggle("hidden", !open);
        overlay.setAttribute("aria-hidden", open ? "false" : "true");
      }
      document.body.classList.toggle("overflow-hidden", open);
    }

    function applyLanguage(lang) {
      currentLang = lang;
      localStorage.setItem("delta-lang", lang);
      var bundle = (TRANSLATIONS[lang] && TRANSLATIONS[lang]) || TRANSLATIONS.en;
      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        var key = el.getAttribute("data-i18n");
        var text = bundle[key];
        if (text !== undefined && text !== null) el.textContent = text;
      });
      document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
        var attr = el.getAttribute("data-i18n-attr");
        var key = el.getAttribute("data-i18n-attr-key");
        if (!attr || !key) return;
        var val = bundle[key];
        if (val !== undefined && val !== null) el.setAttribute(attr, String(val));
      });
      document.documentElement.lang = lang === "ar" ? "ar" : "en";
      document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
      var pageId = document.body.getAttribute("data-page") || "home";
      if (typeof PAGE_META !== "undefined" && PAGE_META[pageId]) {
        document.title = lang === "ar" ? PAGE_META[pageId].titleAr : PAGE_META[pageId].titleEn;
      } else {
        document.title = lang === "ar" ? SITE_CONFIG.titleSuffixAr : SITE_CONFIG.titleSuffixEn;
      }
      var metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        var pageIdMeta = document.body.getAttribute("data-page") || "home";
        if (typeof PAGE_META !== "undefined" && PAGE_META[pageIdMeta]) {
          metaDesc.setAttribute("content", lang === "ar" ? PAGE_META[pageIdMeta].descAr : PAGE_META[pageIdMeta].descEn);
        } else {
          metaDesc.setAttribute("content", lang === "ar" ? SITE_CONFIG.metaDescAr : SITE_CONFIG.metaDescEn);
        }
      }
      var ogDesc = document.querySelector('meta[property="og:description"]');
      if (ogDesc) ogDesc.setAttribute("content", lang === "ar" ? SITE_CONFIG.metaDescAr : SITE_CONFIG.metaDescEn);
      var modalPanel = document.getElementById("product-modal-panel");
      var modalContent = document.getElementById("modal-content");
      var dirVal = lang === "ar" ? "rtl" : "ltr";
      if (modalPanel) modalPanel.setAttribute("dir", dirVal);
      if (modalContent) modalContent.setAttribute("dir", dirVal);
      document.querySelectorAll(".lang-btn").forEach(function (btn) {
        var isActive = btn.getAttribute("data-lang") === lang;
        btn.setAttribute("aria-pressed", isActive);
        btn.classList.toggle("border-white/50", isActive);
        btn.classList.toggle("bg-white/20", isActive);
        btn.classList.toggle("text-white", isActive);
        btn.classList.toggle("border-white/25", !isActive);
        btn.classList.toggle("bg-white/10", !isActive);
        btn.classList.toggle("text-slate-300", !isActive);
      });
      if (typeof renderProductSections === "function") renderProductSections();
      if (typeof renderProcessTimeline === "function") renderProcessTimeline();
      if (typeof renderLabResults === "function") renderLabResults();
      if (typeof renderClientsGrid === "function") renderClientsGrid();
      if (typeof renderProjects === "function") renderProjects();
      if (typeof renderHomeFeaturedProducts === "function") renderHomeFeaturedProducts();
      if (typeof bindRevealAnimations === "function") bindRevealAnimations();
    }

    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLanguage(btn.getAttribute("data-lang"));
      });
    });

    function productLocaleContent(p) {
      if (p && p.en && p.ar) return currentLang === "ar" ? p.ar : p.en;
      return null;
    }
    function productTitle(p) {
      var loc = productLocaleContent(p);
      if (loc && loc.title) return loc.title;
      return (p && p.title) || "";
    }
    function productDescription(p) {
      var loc = productLocaleContent(p);
      if (loc && loc.description) return loc.description;
      return (p && p.description) || "";
    }
    function productSpecs(p) {
      var loc = productLocaleContent(p);
      if (loc && Array.isArray(loc.specifications)) return loc.specifications;
      if (p && Array.isArray(p.specifications)) return p.specifications;
      return [];
    }
    function productCurrencyLabel(p) {
      var loc = productLocaleContent(p);
      if (loc && loc.currencyLabel) return loc.currencyLabel;
      return (p && p.currency) || "Quote";
    }
    function escapeHtml(str) {
      if (str == null) return "";
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }

    
    function renderHomeFeaturedProducts() {
      var el = document.getElementById("home-products-grid");
      if (!el) return;
      var featured = PRODUCTS;
      var viewDetails = (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang]["products.viewDetails"]) || "View Details";
      el.innerHTML = featured.map(function (p) { return renderProductCard(p, viewDetails); }).join("");
    }

    function renderProductCard(p, viewDetailsText) {
      var t = productTitle(p);
      var d = productDescription(p);
      var specs = productSpecs(p);
      var b = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
      var specsLabel = b["products.specs"] || "Specifications and details";
      var flipHint = b["products.flipHint"] || "Hover for details";
      var specsHtml = specs
        .map(function (s) {
          return (
            '<li class="flex items-start gap-2 text-sm leading-relaxed text-slate-600 rtl:flex-row-reverse">' +
            '<span class="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-600" aria-hidden="true"></span>' +
            '<span class="min-w-0">' + escapeHtml(s) + "</span></li>"
          );
        })
        .join("");
      return (
        '<article class="product-flip-card h-full outline-none" tabindex="0">' +
        '<div class="product-flip-card__inner">' +
        '<div class="product-flip-card__face product-flip-card__face--front flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-sm ring-1 ring-slate-900/[0.04] backdrop-blur-sm">' +
        '<div class="aspect-[4/3] shrink-0 overflow-hidden bg-slate-100">' +
        '<img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(t) + '" class="h-full w-full object-cover" loading="lazy" decoding="async" />' +
        "</div>" +
        '<div class="flex flex-1 flex-col p-6">' +
        '<h3 class="text-lg font-semibold leading-snug text-slate-900">' + escapeHtml(t) + "</h3>" +
        '<p class="mt-2 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-2">' + escapeHtml(d) + "</p>" +
        '<p class="mt-3 text-xs font-medium text-primary-600/80">' + escapeHtml(flipHint) + "</p>" +
        "</div></div>" +
        '<div class="product-flip-card__face product-flip-card__face--back flex flex-col rounded-2xl border border-primary-200/80 bg-gradient-to-br from-white via-primary-50/40 to-slate-50 p-6 shadow-sm ring-1 ring-primary-900/[0.06]">' +
        '<h3 class="text-base font-bold leading-snug text-slate-900">' + escapeHtml(t) + "</h3>" +
        '<p class="mt-4 text-xs font-bold uppercase tracking-wider text-primary-700">' + escapeHtml(specsLabel) + "</p>" +
        '<ul class="mt-3 min-h-0 flex-1 space-y-2.5 overflow-y-auto overscroll-contain">' + specsHtml + "</ul>" +
        '<button type="button" class="product-detail-btn mt-4 inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-primary-royal px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-primary-900/15 transition hover:bg-primary-800" data-product-id="' +
        escapeHtml(p.id) +
        '">' + escapeHtml(viewDetailsText) + "</button>" +
        "</div></div></article>"
      );
    }

    var gridEl = document.getElementById("products-grid");
    var currentProductFilter = "all";

    function setProductFilterButtonsActive(filter) {
      document.querySelectorAll(".product-filter").forEach(function (btn) {
        var isActive = btn.getAttribute("data-filter") === filter;
        btn.setAttribute("aria-pressed", isActive ? "true" : "false");
        btn.classList.toggle("border-primary-royal", isActive);
        btn.classList.toggle("bg-primary-royal", isActive);
        btn.classList.toggle("text-white", isActive);
        btn.classList.toggle("border-slate-200", !isActive);
        btn.classList.toggle("bg-slate-50", !isActive);
        btn.classList.toggle("text-slate-700", !isActive);
      });
    }

    function productsForCurrentFilter() {
      if (currentProductFilter === "all") return PRODUCTS;
      return PRODUCTS.filter(function (p) { return p.category === currentProductFilter; });
    }

    function renderProductSections() {
      var viewDetailsProducts = (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang]["products.viewDetails"]) || "View Details";
      if (gridEl) {
        gridEl.innerHTML = productsForCurrentFilter().map(function (p) { return renderProductCard(p, viewDetailsProducts); }).join("");
      }
      setProductFilterButtonsActive(currentProductFilter);
    }

    function projectLocalized(proj, key) {
      var arKey = key + "Ar";
      return currentLang === "ar" && proj[arKey] ? proj[arKey] : proj[key];
    }

    function renderProjects() {
      var el = document.getElementById("projects-grid");
      if (!el) return;
      el.innerHTML = PROJECTS.map(function (proj, i) {
        var title = projectLocalized(proj, "title");
        var loc = projectLocalized(proj, "loc");
        var desc = projectLocalized(proj, "desc");
        var delay = (i % 4) * 70;
        return (
          '<article class="reveal card-3d group overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-sm ring-1 ring-slate-900/[0.04] backdrop-blur-sm" style="transition-delay:' + delay + 'ms">' +
          '<div class="aspect-[16/10] overflow-hidden bg-slate-100">' +
          '<img src="' + proj.image + '" alt="" class="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]" loading="lazy" decoding="async" />' +
          "</div>" +
          '<div class="p-6">' +
          '<p class="text-xs font-bold uppercase tracking-wider text-primary-600">' + loc.replace(/</g, "&lt;") + "</p>" +
          '<h3 class="mt-2 text-xl font-bold text-slate-900">' + title.replace(/</g, "&lt;") + "</h3>" +
          '<p class="mt-2 text-sm leading-relaxed text-slate-600">' + desc.replace(/</g, "&lt;") + "</p>" +
          "</div></article>"
        );
      }).join("");
    }

    function stepLocale(step) {
      return currentLang === "ar" && step.ar ? step.ar : step.en;
    }

    function renderProcessTimeline() {
      var el = document.getElementById("process-timeline");
      if (!el) return;
      el.innerHTML = MANUFACTURING_STEPS.map(function (step, i) {
        var loc = stepLocale(step);
        var photoHtml = step.image
          ? '<div class="process-step-photo overflow-hidden"><img src="' + escapeHtml(step.image) + '" alt="' + escapeHtml(loc.title) + '" class="h-40 w-full object-cover sm:h-44" loading="lazy" decoding="async" /></div>'
          : "";
        var cardPad = step.image ? " process-step-card--photo" : "";
        var bodyPad = step.image ? "p-5 sm:p-6" : "";
        return (
          '<div class="process-step reveal" style="transition-delay:' + (i * 50) + 'ms">' +
          '<div class="process-step-num" aria-hidden="true">' + escapeHtml(step.icon) + "</div>" +
          '<div class="process-step-card overflow-hidden' + cardPad + '">' +
          photoHtml +
          '<div class="' + bodyPad + '">' +
          '<p class="text-xs font-bold uppercase tracking-wider text-sky-400">' + String(i + 1).padStart(2, "0") + "</p>" +
          '<h3 class="mt-2 text-lg font-bold text-slate-900">' + escapeHtml(loc.title) + "</h3>" +
          '<p class="mt-2 text-sm leading-relaxed text-slate-600">' + escapeHtml(loc.body) + "</p>" +
          "</div></div></div>"
        );
      }).join("");
    }

    function renderManufacturingGallery() {
      var el = document.getElementById("manufacturing-gallery-grid");
      if (!el) return;
      el.innerHTML = MANUFACTURING_PHOTOS.map(function (photo, i) {
        var title = currentLang === "ar" ? photo.titleAr : photo.titleEn;
        var caption = currentLang === "ar" ? photo.captionAr : photo.captionEn;
        var delay = (i % 4) * 70;
        return (
          '<figure class="mfg-gallery-card reveal group overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm ring-1 ring-slate-900/[0.04]" style="transition-delay:' + delay + 'ms">' +
          '<div class="aspect-[16/10] overflow-hidden bg-slate-100">' +
          '<img src="' + escapeHtml(photo.image) + '" alt="' + escapeHtml(title) + '" class="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04]" loading="lazy" decoding="async" />' +
          "</div>" +
          '<figcaption class="p-5 sm:p-6">' +
          '<h3 class="text-lg font-bold text-slate-900">' + escapeHtml(title) + "</h3>" +
          '<p class="mt-2 text-sm leading-relaxed text-slate-600">' + escapeHtml(caption) + "</p>" +
          "</figcaption></figure>"
        );
      }).join("");
    }

    function renderLabResults() {
      var el = document.getElementById("lab-results-grid");
      if (!el) return;
      var hint = (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang]["lab.downloadHint"]) || "PDF on request";
      el.innerHTML = LAB_TESTS.map(function (test, i) {
        var loc = currentLang === "ar" && test.ar ? test.ar : test.en;
        return (
          '<article class="lab-card reveal card-3d flex flex-col rounded-2xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 p-6 shadow-sm" style="transition-delay:' + (i * 60) + 'ms">' +
          '<div class="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-100 text-2xl" aria-hidden="true">' + escapeHtml(test.icon) + "</div>" +
          '<h3 class="mt-4 text-lg font-bold text-slate-900">' + escapeHtml(loc.title) + "</h3>" +
          '<p class="mt-2 flex-1 text-sm leading-relaxed text-slate-600">' + escapeHtml(loc.body) + "</p>" +
          '<a href="contact.html" class="mt-5 inline-flex items-center gap-2 rounded-lg border border-primary-200 bg-primary-50 px-3 py-2 text-xs font-bold text-primary-royal transition hover:bg-primary-100">' +
          '<span>' + escapeHtml(hint) + "</span></a></article>"
        );
      }).join("");
    }

    function renderClientsGrid() {
      var el = document.getElementById("clients-grid");
      if (!el) return;
      var b = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
      el.innerHTML = CLIENT_SECTORS.map(function (c) {
        var label = b[c.key] || c.key;
        return '<div class="client-logo-slot reveal">' + escapeHtml(label) + "</div>";
      }).join("");
    }

    function openProductModal(productId) {
      setMobileMenuOpen(false);
      var product = PRODUCTS.find(function (p) {
        return String(p.id) === String(productId);
      });
      if (!product) return;
      var specs = productSpecs(product);
      var specsHtml = specs
        .map(function (s) {
          return (
            '<li class="flex items-start gap-2 text-slate-700 rtl:flex-row-reverse">' +
            '<span class="shrink-0 text-primary-600" aria-hidden="true">✓</span>' +
            '<span class="min-w-0 leading-relaxed">' +
            escapeHtml(s) +
            "</span></li>"
          );
        })
        .join("");
      var specsLabel = (TRANSLATIONS[currentLang] && TRANSLATIONS[currentLang]["products.specs"]) || "Specifications / Details";
      var t = productTitle(product);
      var d = productDescription(product);
      var cur = productCurrencyLabel(product);
      var mc = document.getElementById("modal-content");
      if (!mc) return;
      mc.innerHTML =
        '<div class="aspect-video max-h-[52vh] overflow-hidden rounded-xl bg-slate-100 sm:max-h-none">' +
        '<img src="' +
        escapeHtml(product.image) +
        '" alt="' +
        escapeHtml(t) +
        '" class="h-full w-full object-cover" /></div>' +
        '<h2 id="modal-title" class="mt-4 text-2xl font-bold leading-tight text-slate-900">' +
        escapeHtml(t) +
        "</h2>" +
        '<p class="mt-2 leading-relaxed text-slate-600">' +
        escapeHtml(d) +
        "</p>" +
        '<p class="mt-4 text-2xl font-bold text-primary-royal">' +
        escapeHtml(product.price) +
        ' <span class="text-base font-normal text-slate-500">' +
        escapeHtml(cur) +
        "</span></p>" +
        '<h3 class="mt-6 text-sm font-semibold uppercase tracking-wider text-slate-500">' +
        escapeHtml(specsLabel) +
        "</h3>" +
        '<ul class="mt-3 list-none space-y-2 ps-0">' +
        specsHtml +
        "</ul>";
      var modal = document.getElementById("product-modal");
      if (!modal) return;
      modal.classList.remove("hidden");
      modal.classList.add("flex");
      document.body.style.overflow = "hidden";
    }

    function closeModal() {
      var modal = document.getElementById("product-modal");
      if (!modal) return;
      if (!modal.classList.contains("flex")) return;
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      document.body.style.overflow = "";
    }

    document.body.addEventListener("click", function (e) {
      var btn = e.target.closest(".product-detail-btn");
      if (btn) {
        e.preventDefault();
        openProductModal(btn.getAttribute("data-product-id"));
        return;
      }
      var card = e.target.closest(".product-flip-card");
      if (card && window.matchMedia("(hover: none) and (pointer: coarse)").matches) {
        var wasFlipped = card.classList.contains("product-flip-card--flipped");
        document.querySelectorAll(".product-flip-card--flipped").forEach(function (c) {
          c.classList.remove("product-flip-card--flipped");
        });
        if (!wasFlipped) card.classList.add("product-flip-card--flipped");
      }
    });

    var modalCloseBtn = document.getElementById("modal-close");
    if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
    var modalBackdrop = document.getElementById("modal-backdrop");
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      var modal = document.getElementById("product-modal");
      if (modal && modal.classList.contains("flex")) closeModal();
    });

    function wireContactLinks() {
      var mail = "mailto:" + SITE_CONFIG.email;
      ["contact-email-link", "location-email-link", "footer-email-link"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) {
          el.href = mail;
          el.textContent = SITE_CONFIG.email;
        }
      });
      var tel = "tel:" + SITE_CONFIG.phoneTel;
      ["contact-phone-link", "location-phone-link", "footer-phone-link"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.href = tel;
      });
      var phoneDisplay = document.getElementById("contact-phone-display");
      if (phoneDisplay) {
        phoneDisplay.href = tel;
        phoneDisplay.textContent = SITE_CONFIG.phoneDisplay;
      }
      var footerPhone = document.getElementById("footer-phone-link");
      if (footerPhone) footerPhone.textContent = SITE_CONFIG.phoneDisplay;
      var waFloat = document.getElementById("whatsapp-float");
      var waCta = document.getElementById("whatsapp-cta");
      if (waFloat) waFloat.href = SITE_CONFIG.whatsappUrl;
      if (waCta) waCta.href = SITE_CONFIG.whatsappUrl;
      var dir = document.getElementById("location-directions-link");
      if (dir) dir.href = SITE_CONFIG.mapsDirectionsUrl;
    }

    function i18nText(key) {
      var b = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
      var t = b && b[key];
      if (t !== undefined && t !== null && String(t).length) return String(t);
      var fb = TRANSLATIONS.en;
      return (fb && fb[key]) || "";
    }

    var contactForm = document.getElementById("contact-form");
    if (contactForm) {
      function hideFormError() {
        var errEl = document.getElementById("form-error");
        if (errEl) {
          errEl.textContent = "";
          errEl.classList.add("hidden");
        }
      }
      contactForm.querySelectorAll("input, textarea").forEach(function (field) {
        field.addEventListener("input", hideFormError);
        field.addEventListener("change", hideFormError);
      });
      contactForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var success = document.getElementById("form-success");
        var name = document.getElementById("contact-name");
        var email = document.getElementById("contact-email-input");
        var message = document.getElementById("contact-message");
        var errEl = document.getElementById("form-error");
        hideFormError();
        if (success) success.classList.add("hidden");
        if (!name || !email || !message) return;
        if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
          if (errEl) {
            errEl.textContent = i18nText("contact.errorRequired");
            errEl.classList.remove("hidden");
          }
          return;
        }
        var em = email.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
          if (errEl) {
            errEl.textContent = i18nText("contact.errorEmail");
            errEl.classList.remove("hidden");
          }
          return;
        }
        contactForm.reset();
        if (success) {
          success.classList.remove("hidden");
          success.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
    }

    var mobileMenuBtn = document.getElementById("mobile-menu-btn");
    var mobileMenuEl = document.getElementById("mobile-menu");
    if (mobileMenuBtn && mobileMenuEl) {
      mobileMenuBtn.addEventListener("click", function () {
        setMobileMenuOpen(mobileMenuEl.classList.contains("hidden"));
      });
    }
    var menuOverlay = document.getElementById("menu-overlay");
    if (menuOverlay) {
      menuOverlay.addEventListener("click", function () {
        setMobileMenuOpen(false);
      });
    }
    document.querySelectorAll(".nav-mobile-link").forEach(function (link) {
      link.addEventListener("click", function () {
        setMobileMenuOpen(false);
      });
    });

    var revealObserver = null;
    function bindRevealAnimations() {
      if (revealObserver) {
        revealObserver.disconnect();
        revealObserver = null;
      }
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        document.querySelectorAll(".reveal").forEach(function (el) {
          el.classList.add("reveal-visible");
        });
        return;
      }
      if (!("IntersectionObserver" in window)) {
        document.querySelectorAll(".reveal").forEach(function (el) {
          el.classList.add("reveal-visible");
        });
        return;
      }
      revealObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add("reveal-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { root: null, rootMargin: "0px 0px 48px 0px", threshold: 0 }
      );
      document.querySelectorAll(".reveal").forEach(function (el) {
        if (!el.classList.contains("reveal-visible")) revealObserver.observe(el);
      });
    }

    function formatCounterValue(value, format) {
      var n = Math.floor(value);
      if (format === "comma") {
        return n.toLocaleString("en-US");
      }
      return String(n);
    }

    function renderCounterValue(el, value) {
      var prefix = el.getAttribute("data-prefix") || "";
      var suffix = el.getAttribute("data-suffix") || "";
      var format = el.getAttribute("data-format") || "";
      el.textContent = prefix + formatCounterValue(value, format) + suffix;
    }

    function bindStatsCounters() {
      var statsEl = document.getElementById("stats");
      if (!statsEl) return;
      var ran = false;
      var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      function animateCounters() {
        if (ran) return;
        ran = true;
        statsEl.querySelectorAll(".counter").forEach(function (el) {
          var target = parseInt(el.getAttribute("data-target"), 10);
          if (isNaN(target)) return;
          if (reduced) {
            renderCounterValue(el, target);
            return;
          }
          var duration = parseInt(el.getAttribute("data-duration"), 10) || (target > 1000 ? 2000 : 1400);
          var t0 = performance.now();
          function frame(now) {
            var p = Math.min(1, (now - t0) / duration);
            var eased = 1 - Math.pow(1 - p, 3);
            renderCounterValue(el, target * eased);
            if (p < 1) requestAnimationFrame(frame);
            else renderCounterValue(el, target);
          }
          requestAnimationFrame(frame);
        });
      }
      if (reduced) {
        animateCounters();
        return;
      }
      if (!("IntersectionObserver" in window)) {
        animateCounters();
        return;
      }
      var obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateCounters();
              obs.disconnect();
            }
          });
        },
        { threshold: 0.2 }
      );
      obs.observe(statsEl);
    }

    function initHeroParallax() {
      var wrap = document.getElementById("hero-parallax-wrap");
      var hero = document.getElementById("home");
      if (!wrap || !hero) return;
      var reduceMq = window.matchMedia("(prefers-reduced-motion: reduce)");
      var narrowMq = window.matchMedia("(max-width: 767px)");
      function enabled() {
        return !reduceMq.matches && !narrowMq.matches;
      }
      var ticking = false;
      function applyParallax() {
        ticking = false;
        if (!enabled()) {
          wrap.style.removeProperty("transform");
          return;
        }
        var rect = hero.getBoundingClientRect();
        var vh = window.innerHeight || 1;
        var span = rect.height + vh;
        var progress = span > 0 ? 1 - Math.max(0, Math.min(1, rect.bottom / span)) : 0;
        var y = (progress - 0.45) * 32;
        var x = (progress - 0.5) * 12;
        wrap.style.transform =
          "translate3d(calc(-50% + " + x.toFixed(1) + "px), calc(-50% + " + y.toFixed(1) + "px), 0)";
      }
      function onScroll() {
        if (!enabled()) return;
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(applyParallax);
        }
      }
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      reduceMq.addEventListener("change", applyParallax);
      narrowMq.addEventListener("change", applyParallax);
      applyParallax();
    }

    var scrollTopBtn = document.getElementById("scroll-top-btn");
    if (scrollTopBtn) {
      window.addEventListener(
        "scroll",
        function () {
          scrollTopBtn.classList.toggle("hidden", window.scrollY < 420);
        },
        { passive: true }
      );
      scrollTopBtn.addEventListener("click", function () {
        var instant = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: instant ? "auto" : "smooth" });
      });
    }

    var productFiltersEl = document.getElementById("product-filters");
    if (productFiltersEl) {
      productFiltersEl.addEventListener("click", function (e) {
        var btn = e.target.closest(".product-filter");
        if (!btn) return;
        currentProductFilter = btn.getAttribute("data-filter") || "all";
        renderProductSections();
        bindRevealAnimations();
      });
    }

    function initSite() {
      var footerYear = document.getElementById("footer-year");
      if (footerYear) footerYear.textContent = String(new Date().getFullYear());
      wireContactLinks();
      initHeroParallax();
      bindStatsCounters();
      renderProcessTimeline();
      renderLabResults();
      renderClientsGrid();
      renderProjects();
      renderProductSections();
      renderHomeFeaturedProducts();
      applyLanguage(currentLang);
      bindRevealAnimations();
      document.querySelectorAll(".nav-link, .nav-mobile-link").forEach(function (link) {
        var href = link.getAttribute("href");
        if (!href) return;
        var page = document.body.getAttribute("data-page");
        var match =
          (page === "home" && (href === "index.html" || href === "./index.html" || href === "/")) ||
          (page !== "home" && href.indexOf(page + ".html") !== -1);
        if (match) link.classList.add("nav-link-active");
      });
    }
    initSite();
