// city-config.js — إعدادات الجزر الـ 5 والمباني الـ 30 والزينات (بدون إيموجيز)
window.MEDICAL_CITY_CONFIG = {
  baseCosts: { 1: 200, 2: 400, 3: 800 },
  unlockRequirement: 15,

  islands: [
    {
      id: 'island_1', index: 0, name: 'الحرم الجامعي', subtitle: 'بداية رحلتك الطبية', multiplier: 1,
      mapPos: { x: 260, y: 260 },
      biome: { grass1: '#86bf45', grass2: '#73ab38', grass3: '#5f942c', shore: '#dfc48d', cliff: '#6b533e' },
      buildings: [
        { id: 'dorm', name: 'السكن الطلابي', freeLv1: true, plotIdx: 0, roof: '#c95238', wall: '#5e524e', accent: '#f5b942', icon: 'dorm',
          levels: [
            { title: 'غرفة سكنية (دور واحد)', desc: 'سكن طلابي دافئ من دور واحد بسقف قرميد أحمر ومدخنة، مجاني في البداية.' },
            { title: 'مبنى دورين مع شرفة', desc: 'توسعة لدورين مع شرفة خشبية وحديدية مزينة بالنباتات ومصباحي مدخل.' },
            { title: 'برج سكني بحديقة سطح', desc: 'برج من 3 أدوار بحديقة سطح مشمسة وبرجولة خشبية مضيئة.' }
          ] },
        { id: 'cafe', name: 'الكافيه الطلابي', freeLv1: true, plotIdx: 1, roof: '#9c6236', wall: '#6e4e37', accent: '#ffcf70', icon: 'cafe',
          levels: [
            { title: 'كشك خشبي دافئ', desc: 'كشك قهوة خشبي صغير لتجديد النشاط بين المحاضرات، مجاني في البداية.' },
            { title: 'مقهى بطاولات خارجية', desc: 'مقهى أوسع بمظلة مخططة وطاولات خارجية على الرصيف الحجري.' },
            { title: 'كافيه دورين مضيء', desc: 'مقهى فاخر من دورين بشرفة علوية وأضواء دافئة للمذاكرة الليلية.' }
          ] },
        { id: 'lecture_hall', name: 'المدرج الجامعي', freeLv1: true, plotIdx: 2, roof: '#46748c', wall: '#78716a', accent: '#99d6f0', icon: 'lecture',
          levels: [
            { title: 'قاعة محاضرات صغيرة', desc: 'مبنى قاعة محاضرات أساسي بسقف أزرق رمادي، مجاني في البداية.' },
            { title: 'مدرج بأعمدة كلاسيكية', desc: 'مدرج جامعي واسع بواجهة أعمدة حجرية ومدخل رسمي.' },
            { title: 'مجمع مدرجات بقبة زجاجية', desc: 'مجمع محاضرات ضخم تعلوه قبة زجاجية مضيئة وساحة استقبال.' }
          ] },
        { id: 'library', name: 'المكتبة المركزية', freeLv1: false, plotIdx: 3, roof: '#3a6658', wall: '#877863', accent: '#f7d37e', icon: 'library',
          levels: [
            { title: 'غرفة كتب ومراجع', desc: 'مكتبة هادئة للمراجع الطبية الأساسية والملخصات.' },
            { title: 'مكتبة دورين بنوافذ واسعة', desc: 'مبنى من دورين بنوافذ بانورامية دافئة وقاعات قراءة.' },
            { title: 'برج المعرفة بقبة', desc: 'برج مكتبة مهيب بقبة خضراء نحاسية ومنارة علم مضيئة ليلاً.' }
          ] },
        { id: 'playground', name: 'الملعب الجامعي', freeLv1: false, plotIdx: 4, roof: '#4f9c42', wall: '#5b6659', accent: '#fff2a8', icon: 'playground',
          levels: [
            { title: 'ملعب صغير', desc: 'ملعب عشبي مخطط لتفريغ التوتر بين جلسات المذاكرة.' },
            { title: 'ملعب بمدرجات', desc: 'ملعب متكامل بمدرجات جانبية ومقاعد للمشجعين.' },
            { title: 'نادي رياضي بأبراج إنارة', desc: 'نادي رياضي متكامل بأبراج كشافات ليلية مضيئة وسقف حديث.' }
          ] },
        { id: 'mosque', name: 'مسجد الحرم', freeLv1: false, plotIdx: 5, roof: '#2d7a72', wall: '#cbb997', accent: '#f6d67a', icon: 'mosque',
          levels: [
            { title: 'مصلى صغير', desc: 'مصلى هادئ بحجر رملي دافئ وبوابة مقوسة.' },
            { title: 'مسجد بمئذنة واحدة', desc: 'مسجد أوسع بقبة فيروزية ومئذنة واحدة مضاءة.' },
            { title: 'مسجد جامع بقبة ومئذنتين وصحن', desc: 'مسجد جامع كبير بقبة ذهبية ومئذنتين وصحن حجري فسيح.' }
          ] }
      ]
    },
    {
      id: 'island_2', index: 1, name: 'العلوم الأساسية', subtitle: 'أساس الفهم الطبي العميق', multiplier: 1.5,
      mapPos: { x: 820, y: 210 },
      biome: { grass1: '#80ba52', grass2: '#6ba43f', grass3: '#588c31', shore: '#d9c396', cliff: '#5e5043' },
      buildings: [
        { id: 'anatomy', name: 'مبنى التشريح', freeLv1: false, plotIdx: 0, roof: '#8c4343', wall: '#786c66', accent: '#f2b8a2', icon: 'anatomy',
          levels: [{ title: 'قاعة مشرحة صغيرة', desc: 'قاعة دراسة تشريح أساسية.' }, { title: 'مبنى تشريح دورين', desc: 'قاعات عرض مجسمات وطاولات تشريح.' }, { title: 'أكاديمية التشريح الرقمي', desc: 'صرح علمي بقبة زجاجية وشاشات ثلاثية الأبعاد.' }] },
        { id: 'physiology', name: 'معمل الفسيولوجي', freeLv1: false, plotIdx: 1, roof: '#3a758c', wall: '#6e7378', accent: '#7ce3ff', icon: 'lab',
          levels: [{ title: 'مختبر وظائف أعضاء', desc: 'مختبر لقياس المؤشرات الحيوية.' }, { title: 'مختبر أجهزة قياس', desc: 'دورين مجهزين بأجهزة تخطيط القلب والتنفس.' }, { title: 'مركز محاكاة فسيولوجي', desc: 'مجمع حديث بواجهة زجاجية.' }] },
        { id: 'biochem', name: 'معمل الكيمياء الحيوية', freeLv1: false, plotIdx: 2, roof: '#6d4c8c', wall: '#66606e', accent: '#d1a3ff', icon: 'biochem',
          levels: [{ title: 'وحدة تحاليل كيميائية', desc: 'مختبر صغير لدراسة الإنزيمات.' }, { title: 'مبنى مختبرات دورين', desc: 'مختبرات تحليل طيفي بأنابيب تهوية.' }, { title: 'برج الكيمياء الجزيئية', desc: 'برج بحثي بواجهات زجاجية مضيئة.' }] },
        { id: 'histology', name: 'قسم الهستولوجي', freeLv1: false, plotIdx: 3, roof: '#a65d7a', wall: '#75686d', accent: '#ffb5d2', icon: 'histology',
          levels: [{ title: 'غرفة مجاهر ضوئية', desc: 'قاعة مجاهر تقليدية لفحص الأنسجة.' }, { title: 'معمل شرائح دورين', desc: 'معمل واسع بشاشات عرض مجهرية.' }, { title: 'مركز المجهر الإلكتروني', desc: 'مبنى متطور بقبة دائرية.' }] },
        { id: 'med_museum', name: 'المتحف الطبي', freeLv1: false, plotIdx: 4, roof: '#9e7a3b', wall: '#948368', accent: '#ffe18f', icon: 'museum',
          levels: [{ title: 'قاعة عرض تاريخية', desc: 'معرض صغير للأدوات الطبية الكلاسيكية.' }, { title: 'متحف بأعمدة رخامية', desc: 'واجهة كلاسيكية تعرض تاريخ الطب.' }, { title: 'المتحف الطبي الكبير', desc: 'صرح ثقافي بقبة ذهبية وساحة تماثيل.' }] },
        { id: 'herb_garden', name: 'حديقة الأعشاب الطبية', freeLv1: false, plotIdx: 5, roof: '#3f8f54', wall: '#6a7a5e', accent: '#9df5b0', icon: 'garden',
          levels: [{ title: 'صوبة أعشاب صغيرة', desc: 'صوبة زجاجية للنباتات الطبية.' }, { title: 'حديقة نباتات علاجية', desc: 'أحواض منظمة وممشى حجري.' }, { title: 'القبة النباتية الزجاجية', desc: 'قبة زجاجية فاخرة محاطة بحدائق طبية.' }] }
      ]
    },
    {
      id: 'island_3', index: 2, name: 'المرحلة الإكلينيكية', subtitle: 'التطبيق العملي ورعاية المرضى', multiplier: 2,
      mapPos: { x: 1380, y: 310 },
      biome: { grass1: '#78b856', grass2: '#63a043', grass3: '#518735', shore: '#d4c39c', cliff: '#524b45' },
      buildings: [
        { id: 'clinic', name: 'العيادات الخارجية', freeLv1: false, plotIdx: 0, roof: '#2d7a9c', wall: '#8f969c', accent: '#8ee3ff', icon: 'clinic',
          levels: [{ title: 'عيادة فحص أولي', desc: 'عيادة خارجية منظمة.' }, { title: 'مجمع عيادات تخصصية', desc: 'مبنى دورين يضم عيادات متعددة.' }, { title: 'مركز العيادات الشامل', desc: 'مجمع طبي حديث من 3 أدوار.' }] },
        { id: 'pharmacy', name: 'الصيدلية المركزية', freeLv1: false, plotIdx: 1, roof: '#27875c', wall: '#8b918c', accent: '#6effb0', icon: 'pharmacy',
          levels: [{ title: 'صيدلية صغيرة', desc: 'صيدلية بعلامة صليب أخضر مميزة.' }, { title: 'صيدلية دورين ومخزن', desc: 'صيدلية واسعة مع وحدة تركيب دوائي.' }, { title: 'برج الصيدلة الإكلينيكية', desc: 'مركز دوائي متكامل بصليب أخضر مضيء.' }] },
        { id: 'lab', name: 'معمل التحاليل', freeLv1: false, plotIdx: 2, roof: '#3f6e9c', wall: '#7b848c', accent: '#9ecbff', icon: 'lab',
          levels: [{ title: 'وحدة سحب عينات', desc: 'معمل تحاليل أساسي سريع.' }, { title: 'معمل تحاليل آلي', desc: 'مبنى دورين بأجهزة تحليل دم.' }, { title: 'المعمل المرجعي المركزي', desc: 'مجمع مختبرات متطور.' }] },
        { id: 'radiology', name: 'مركز الأشعة', freeLv1: false, plotIdx: 3, roof: '#495a7a', wall: '#7c828f', accent: '#9bb8ff', icon: 'radiology',
          levels: [{ title: 'غرفة أشعة سينية', desc: 'وحدة أشعة مجهزة بجدران واقية.' }, { title: 'مركز أشعة مقطعية', desc: 'مبنى أوسع يضم أجهزة الأشعة المقطعية.' }, { title: 'مجمع الرنين المغناطيسي', desc: 'مركز تصوير طبي متكامل.' }] },
        { id: 'emergency', name: 'قسم الطوارئ', freeLv1: false, plotIdx: 4, roof: '#b83737', wall: '#8c8380', accent: '#ff7a7a', icon: 'emergency',
          levels: [{ title: 'نقطة إسعاف أولي', desc: 'وحدة استقبال طوارئ سريعة.' }, { title: 'قسم طوارئ متكامل', desc: 'مدخل إسعاف واسع وغرف إنعاش.' }, { title: 'مركز الطوارئ والحوادث', desc: 'مجمع طوارئ ضخم بمدخل مزدوج.' }] },
        { id: 'ambulance', name: 'محطة الإسعاف', freeLv1: false, plotIdx: 5, roof: '#c94a38', wall: '#87817c', accent: '#ffcf66', icon: 'ambulance',
          levels: [{ title: 'جراج سيارة إسعاف', desc: 'موقف مغطى لسيارة إسعاف.' }, { title: 'محطة أسطول إسعاف', desc: 'محطة بـ 3 بوابات خروج.' }, { title: 'مركز الإسعاف والطوارئ الجوي', desc: 'مجمع إسعاف متكامل.' }] }
      ]
    },
    {
      id: 'island_4', index: 3, name: 'المستشفى الجامعي', subtitle: 'صرح التخصصات الطبية الكبرى', multiplier: 2.5,
      mapPos: { x: 540, y: 780 },
      biome: { grass1: '#72b05c', grass2: '#5f994a', grass3: '#4c7f3b', shore: '#cfc4a6', cliff: '#4d4a47' },
      buildings: [
        { id: 'internal', name: 'الباطنة العامة', freeLv1: false, plotIdx: 0, roof: '#3b738f', wall: '#8f9499', accent: '#99e0ff', icon: 'hospital', levels: [{ title: 'جناح باطنة', desc: 'مبنى تنويم هادئ.' }, { title: 'مبنى الباطنة التخصصي', desc: 'أجنحة قلب وصدر وجهاز هضمي.' }, { title: 'برج الباطنة والعناية', desc: 'برج طبي متكامل بوحدة عناية.' }] },
        { id: 'surgery', name: 'قسم الجراحة', freeLv1: false, plotIdx: 1, roof: '#2d8280', wall: '#869191', accent: '#7afff5', icon: 'hospital', levels: [{ title: 'جناح جراحة عامة', desc: 'وحدة جراحية منظمة.' }, { title: 'مبنى الجراحات الدقيقة', desc: 'تجهيزات تعقيم متقدمة.' }, { title: 'برج الجراحة المتطور', desc: 'صرح جراحي من 3 أدوار.' }] },
        { id: 'pediatrics', name: 'مستشفى الأطفال', freeLv1: false, plotIdx: 2, roof: '#d4863b', wall: '#9c8f80', accent: '#ffe17d', icon: 'pediatrics', levels: [{ title: 'عيادة أطفال ملونة', desc: 'مبنى دافئ وساحة لعب.' }, { title: 'جناح أطفال وحضّانات', desc: 'وحدة حضّانات وحديقة أطفال.' }, { title: 'مستشفى الأطفال التخصصي', desc: 'مبنى فسيح وحديقة ألعاب مضاءة.' }] },
        { id: 'obstetrics', name: 'النساء والتوليد', freeLv1: false, plotIdx: 3, roof: '#a85978', wall: '#94868b', accent: '#ffc2dc', icon: 'hospital', levels: [{ title: 'وحدة رعاية الأمومة', desc: 'مبنى هادئ لمتابعة الحمل.' }, { title: 'جناح الولادة والرعاية', desc: 'غرف مجهزة وحديقة استشفاء.' }, { title: 'مركز صحة الأم والطفل', desc: 'مجمع طبي راقٍ بواجهات دافئة.' }] },
        { id: 'neurology', name: 'المخ والأعصاب', freeLv1: false, plotIdx: 4, roof: '#5a528c', wall: '#828091', accent: '#c2b8ff', icon: 'neuro', levels: [{ title: 'وحدة أعصاب', desc: 'جناح تخطيط أعصاب أساسي.' }, { title: 'مركز السكتة الدماغية', desc: 'عناية عصبية فائقة.' }, { title: 'معهد العلوم العصبية', desc: 'برج علمي حديث.' }] },
        { id: 'or_suite', name: 'مجمع العمليات', freeLv1: false, plotIdx: 5, roof: '#2b6f7a', wall: '#8c9699', accent: '#80f5ff', icon: 'or_suite', levels: [{ title: 'غرفتا عمليات', desc: 'وحدة عمليات معقمة.' }, { title: 'جناح عمليات متكامل', desc: '6 غرف عمليات ووحدة إفاقة.' }, { title: 'مجمع العمليات الهجين', desc: 'صرح جراحي بمعايير عالمية.' }] }
      ]
    },
    {
      id: 'island_5', index: 4, name: 'مدينة المستقبل', subtitle: 'قمة الابتكار والبحث الطبي', multiplier: 3,
      mapPos: { x: 1120, y: 820 },
      biome: { grass1: '#6cb373', grass2: '#559c5f', grass3: '#43804d', shore: '#c9c6b4', cliff: '#3f4552' },
      buildings: [
        { id: 'research', name: 'مركز الأبحاث', freeLv1: false, plotIdx: 0, roof: '#2d689c', wall: '#828e9c', accent: '#75d6ff', icon: 'research', levels: [{ title: 'مختبر أبحاث ناشئ', desc: 'مبنى للأبحاث السريرية.' }, { title: 'معهد أبحاث دورين', desc: 'مجمع مختبرات وقاعات مؤتمرات.' }, { title: 'مجمع الأبحاث العالمي', desc: 'برج أبحاث زجاجي بطاقة شمسية.' }] },
        { id: 'robotics', name: 'الجراحة الروبوتية', freeLv1: false, plotIdx: 1, roof: '#387d8c', wall: '#7e8b91', accent: '#6efffa', icon: 'robotics', levels: [{ title: 'وحدة ذراع روبوتية', desc: 'مبنى تقني للتدريب الجراحي.' }, { title: 'مركز الجراحة الذكية', desc: 'مجمع تحكم عن بُعد.' }, { title: 'برج الروبوتات الطبية', desc: 'صرح مستقبلي بقبة زرقاء.' }] },
        { id: 'genelab', name: 'معمل الجينات', freeLv1: false, plotIdx: 2, roof: '#6a469c', wall: '#7d788c', accent: '#d89eff', icon: 'genelab', levels: [{ title: 'مختبر تسلسل جيني', desc: 'وحدة تحليل DNA.' }, { title: 'مركز العلاج الجيني', desc: 'مبنى دورين بمجسم لولبي.' }, { title: 'قبة الجينوم البشري', desc: 'قبة علمية كبرى متوهجة.' }] },
        { id: 'airfield', name: 'مهبط الإسعاف الجوي', freeLv1: false, plotIdx: 3, roof: '#4b5563', wall: '#737a82', accent: '#ffd54f', icon: 'airfield', levels: [{ title: 'مهبط مروحية واحد', desc: 'منصة هبوط دائرية بعلامة H.' }, { title: 'مهبط وبرج مراقبة', desc: 'مهبط مزدوج مع برج اتصال.' }, { title: 'مطار الإسعاف الجوي', desc: 'محطة طيران طبي متكاملة.' }] },
        { id: 'observatory', name: 'المرصد العلمي', freeLv1: false, plotIdx: 4, roof: '#3a4b75', wall: '#858999', accent: '#ffe699', icon: 'observatory', levels: [{ title: 'قبة رصد صغيرة', desc: 'مرصد علمي هادئ.' }, { title: 'مرصد ببرج تلسكوب', desc: 'مرصد دورين بقبة دوارة.' }, { title: 'المرصد الفلكي العظيم', desc: 'قبة رصد ضخمة وشرفة نجوم.' }] },
        { id: 'achievement', name: 'برج الإنجاز', freeLv1: false, plotIdx: 5, roof: '#c98e27', wall: '#8f8470', accent: '#fff099', icon: 'achievement', levels: [{ title: 'نُصُب التميز', desc: 'برج تذكاري أنيق.' }, { title: 'برج التفوق الطبي', desc: 'برج شامخ بإضاءة ذهبية.' }, { title: 'برج النبض الأسطوري', desc: 'أعلى صرح في المدينة الطبية.' }] }
      ]
    }
  ],

  // المرحلة 4: الزينات (زراعة الشجرة أصبحت بـ 20 نقطة فقط، ويمكن زراعة أكثر من شجرة!)
  decorations: [
    { id: 'dec_tree', name: 'زراعة شجرة وارفة', cost: 20, icon: 'tree', repeatable: true, maxPerIsland: 6, desc: 'شجرة دائرية كثيفة بظل ناعم ترفع حيوية الجزيرة (يمكنك زراعة حتى 6 أشجار).' },
    { id: 'dec_flowers', name: 'حوض زهور', cost: 40, icon: 'flower', repeatable: false, desc: 'أحواض زهور ملونة تبهج ممرات الجزيرة.' },
    { id: 'dec_bench', name: 'مقعد ومصباح', cost: 55, icon: 'bench', repeatable: false, desc: 'مقعد استراحة بجانب مصباح شوارع دافئ.' },
    { id: 'dec_fountain', name: 'نافورة مياه', cost: 70, icon: 'fountain', repeatable: false, desc: 'نافورة حجرية متدفقة في الساحة الرئيسية.' },
    { id: 'dec_car', name: 'سيارة طبية', cost: 80, icon: 'car', repeatable: false, desc: 'تضيف حركة سيارات إسعاف إضافية في الشوارع.' },
    { id: 'dec_kiosk', name: 'كشك مراجع', cost: 95, icon: 'book', repeatable: false, desc: 'كشك ملخصات وكتب طبية للطلاب.' }
  ],

  milestones: [
    { id: 'ms_ibnsina', name: 'نُصُب ابن سينا الذهبي', requiredTotal: 1000, icon: 'landmark', desc: 'معلم نادر يفتح مجاناً عند وصول إجمالي نقاطك لـ 1,000 نقطة.' },
    { id: 'ms_arch', name: 'بوابة النبض التذكارية', requiredTotal: 3000, icon: 'award', desc: 'بوابة ذهبية فاخرة تفتح عند 3,000 نقطة مكتسبة.' },
    { id: 'ms_spire', name: 'منارة الطبيب الأسطوري', requiredTotal: 6000, icon: 'star', desc: 'منارة مضيئة نادرة تفتح عند 6,000 نقطة مكتسبة.' }
  ],

  seasons: [
    { id: 'normal', name: 'أجواء عادية', icon: 'sun' },
    { id: 'ramadan', name: 'زينة رمضان', icon: 'moon' },
    { id: 'exams', name: 'خيمة الامتحانات', icon: 'tent' }
  ]
};
