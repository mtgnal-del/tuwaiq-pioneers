import type { StageId, SubjectId, SummaryItem } from './curriculum';

type StageSummaryMap = Record<StageId, Record<SubjectId, SummaryItem[]>>;

/**
 * Curated bilingual starter unit summaries organized by stage, subject, and term.
 * Works immediately offline with concise key takeaways and core rules/formulas.
 */
const STARTER_SUMMARIES: StageSummaryMap = {
  primary: {
    math: [
      {
        id: 'pri-sum-math-1',
        term: 1,
        readMinutes: 3,
        title: { ar: 'العمليات الحسابية والكسور المتكافئة', en: 'Arithmetic & Equivalent Fractions' },
        description: {
          ar: 'مراجعة سريعة لقراءة الأعداد، المقارنة، وتبسيط الكسور الأساسية.',
          en: 'A concise review of place value, comparing numbers, and simplifying fractions.',
        },
        keyPoints: [
          { ar: 'لتكوين كسر مكافئ اضرب البسط والمقام في نفس العدد غير الصفر.', en: 'Multiply numerator and denominator by the same nonzero number for an equivalent fraction.' },
          { ar: 'العدد الزوجي يقبل القسمة على 2 دون باقٍ (0، 2، 4، 6، 8).', en: 'Even numbers divide evenly by 2 (ending in 0, 2, 4, 6, or 8).' },
          { ar: 'عند مقارنة كسرين لهما نفس المقام، الكسر الأكبر هو صاحب البسط الأكبر.', en: 'With equal denominators, the fraction with the larger numerator is greater.' },
        ],
        formula: { ar: '1/2 = 2/4 = 3/6 = 5/10', en: '1/2 = 2/4 = 3/6 = 5/10' },
      },
      {
        id: 'pri-sum-math-2',
        term: 2,
        readMinutes: 2,
        title: { ar: 'المحيط والمساحة للأشكال الأساسية', en: 'Perimeter & Area of Basic Shapes' },
        description: {
          ar: 'الفرق بين طول الإطار الخارجي (المحيط) والمنطقة الداخلية (المساحة).',
          en: 'Distinguishing the outer boundary (perimeter) from the inner surface (area).',
        },
        keyPoints: [
          { ar: 'المحيط يُقاس بوحدات الطول مثل سم أو م.', en: 'Perimeter is measured in linear units such as cm or m.' },
          { ar: 'المساحة تُقاس بالوحدات المربعة مثل سم² أو م².', en: 'Area is measured in square units such as cm² or m².' },
          { ar: 'للمربع أربعة أضلاع متساوية في الطول وأربع زوايا قائمة.', en: 'A square has four equal sides and four right angles.' },
        ],
        formula: { ar: 'محيط المربع = 4 × الضلع · مساحة المستطيل = الطول × العرض', en: 'Square P = 4s · Rectangle A = L × W' },
      },
      {
        id: 'pri-sum-math-3',
        term: 3,
        readMinutes: 2,
        title: { ar: 'الزوايا وخصائص المثلث', en: 'Angles & Triangle Basics' },
        description: {
          ar: 'تصنيف الزوايا الحادة والقائمة والمنفرجة ومجموع زوايا المثلث.',
          en: 'Classifying acute, right, and obtuse angles and the triangle angle sum.',
        },
        keyPoints: [
          { ar: 'الزاوية الحادة أقل من 90° والقائمة تساوي 90° والمنفرجة أكبر من 90°.', en: 'Acute < 90°, right = 90°, obtuse > 90° and < 180°.' },
          { ar: 'مجموع قياسات زوايا أي مثلث يساوي 180° دائمًا.', en: 'The three interior angles of every triangle sum to 180°.' },
        ],
        formula: { ar: 'أ + ب + جـ = 180°', en: '∠A + ∠B + ∠C = 180°' },
      },
    ],
    english: [
      {
        id: 'pri-sum-en-1',
        term: 1,
        readMinutes: 2,
        title: { ar: 'المفردات اليومية والأسماء المفردة والجمع', en: 'Daily Vocabulary & Plurals' },
        description: {
          ar: 'تنظيم الكلمات المدرسية وتكوين صيغة الجمع المنتظم بسهولة.',
          en: 'Organizing everyday school words and forming regular plurals.',
        },
        keyPoints: [
          { ar: 'أضف -s إلى معظم الأسماء المفردة لتكوين الجمع مثل book → books.', en: 'Add -s to most singular nouns: book → books, friend → friends.' },
          { ar: 'تُستخدم a قبل الصوت الساكن و an قبل الصوت المتحرك.', en: 'Use "a" before consonant sounds and "an" before vowel sounds.' },
        ],
        formula: { ar: 'Singular + s = Plural (notebook → notebooks)', en: 'Singular + s = Plural (notebook → notebooks)' },
      },
      {
        id: 'pri-sum-en-2',
        term: 2,
        readMinutes: 3,
        title: { ar: 'المضارع البسيط (Present Simple)', en: 'Present Simple Tense' },
        description: {
          ar: 'متى نضيف حرف s للفعل عند التحدث عن العادات اليومية.',
          en: 'Using base verbs and -s endings for daily routines and facts.',
        },
        keyPoints: [
          { ar: 'مع I / You / We / They يبقى الفعل بصيغته الأصلية.', en: 'Use the base verb with I, you, we, and they.' },
          { ar: 'مع He / She / It نضيف -s أو -es للفعل.', en: 'Add -s or -es with he, she, and it.' },
          { ar: 'كلمات دالة: always, usually, every day, every morning.', en: 'Time cues: always, usually, every day, every morning.' },
        ],
        formula: { ar: 'She walks to school every morning.', en: 'She walks to school every morning.' },
      },
      {
        id: 'pri-sum-en-3',
        term: 3,
        readMinutes: 2,
        title: { ar: 'مهارات القراءة السريعة والوصف', en: 'Quick Reading & Descriptions' },
        description: {
          ar: 'استخدام الصفات لوصف الطقس والأماكن والصحة.',
          en: 'Using clear adjectives to describe weather, places, and health.',
        },
        keyPoints: [
          { ar: 'توضع الصفة في الإنجليزية قبل الاسم مثل a sunny morning.', en: 'Adjectives usually come before the noun: a sunny morning.' },
          { ar: 'ابحث عن الكلمات المفتاحية عند الإجابة عن أسئلة الفهم.', en: 'Scan for keywords first when answering comprehension questions.' },
        ],
      },
    ],
    arabic: [
      {
        id: 'pri-sum-ar-1',
        term: 1,
        readMinutes: 2,
        title: { ar: 'الجملة الاسمية وأركانها', en: 'The Nominal Sentence' },
        description: {
          ar: 'التمييز بين الجملة الاسمية والفعلية وتحديد المبتدأ والخبر.',
          en: 'Identifying nominal sentences and finding the subject and predicate.',
        },
        keyPoints: [
          { ar: 'الجملة الاسمية تبدأ باسم، وركناها الأساسيان: المبتدأ والخبر.', en: 'A nominal sentence opens with a noun and contains subject + predicate.' },
          { ar: 'المبتدأ والخبر مرفوعان وعلامة الرفع الأصلية هي الضمة.', en: 'Both parts are nominative, typically marked with damma.' },
        ],
        formula: { ar: 'مبتدأ (مرفوع) + خبر (مرفوع) ← السماءُ صافيةٌ', en: 'Subject + Predicate → السماءُ صافيةٌ' },
      },
      {
        id: 'pri-sum-ar-2',
        term: 2,
        readMinutes: 2,
        title: { ar: 'حروف الجر وعلامات الترقيم', en: 'Prepositions & Punctuation' },
        description: {
          ar: 'تذكير سريع بحروف الجر الأساسية ومواضع النقطة والفاصلة وعلامة الاستفهام.',
          en: 'Core Arabic prepositions and where to place periods, commas, and question marks.',
        },
        keyPoints: [
          { ar: 'حروف الجر: مِن، إلى، عن، على، في، الباء، الكاف، اللام.', en: 'Core prepositions: من, إلى, عن, على, في, بـ, كـ, لـ.' },
          { ar: 'الاسم بعد حرف الجر يكون مجرورًا وعلامته الأصلية الكسرة.', en: 'The noun after a preposition is genitive, typically ending in kasra.' },
          { ar: 'توضع علامة (؟) نهاية السؤال والنقطة (.) نهاية الجملة التامة.', en: 'Close questions with (؟) and complete statements with (.).' },
        ],
      },
      {
        id: 'pri-sum-ar-3',
        term: 3,
        readMinutes: 2,
        title: { ar: 'المفرد والمثنى والجمع', en: 'Singular, Dual & Plural' },
        description: {
          ar: 'قواعد سريعة لتحويل الاسم بين المفرد والمثنى والجمع.',
          en: 'Simple rules for switching nouns between singular, dual, and plural.',
        },
        keyPoints: [
          { ar: 'المثنى يدل على اثنين بزيادة (ان) أو (ين) مثل كتاب → كتابان.', en: 'Dual marks two items by adding -ān (ان) or -ayn (ين).' },
          { ar: 'همزة الوصل تُنطق في أول الكلام وتُكتب ألفًا بلا همزة.', en: 'Connecting hamza is written as plain alif (ا) without a hamza sign.' },
        ],
      },
    ],
    science: [
      {
        id: 'pri-sum-sci-1',
        term: 1,
        readMinutes: 2,
        title: { ar: 'النباتات والبناء الضوئي', en: 'Plants & Photosynthesis' },
        description: {
          ar: 'كيف تصنع المنتجات غذاءها ودورها في السلسلة الغذائية.',
          en: 'How producers make food and support every food chain.',
        },
        keyPoints: [
          { ar: 'يحتاج النبات إلى ضوء الشمس والماء وثاني أكسيد الكربون.', en: 'Plants need sunlight, water, and carbon dioxide.' },
          { ar: 'ينتج البناء الضوئي الغذاء (السكريات) وغاز الأكسجين.', en: 'Photosynthesis produces sugars and releases oxygen.' },
        ],
      },
      {
        id: 'pri-sum-sci-2',
        term: 2,
        readMinutes: 2,
        title: { ar: 'حالات المادة والموصلات الحرارية', en: 'States of Matter & Conductors' },
        description: {
          ar: 'الفرق بين الصلب والسائل والغاز وانتقال الحرارة عبر المواد.',
          en: 'Comparing solids, liquids, and gases plus heat transfer in materials.',
        },
        keyPoints: [
          { ar: 'الصلب له شكل وحجم ثابتان، والسائل يأخذ شكل الوعاء.', en: 'Solids hold shape and volume; liquids take their container shape.' },
          { ar: 'المعادن مثل النحاس والحديد موصلات جيدة للحرارة.', en: 'Metals like copper and iron conduct heat easily.' },
        ],
      },
      {
        id: 'pri-sum-sci-3',
        term: 3,
        readMinutes: 2,
        title: { ar: 'دورة الماء وحركة الأرض', en: 'Water Cycle & Earth’s Rotation' },
        description: {
          ar: 'تتابع التبخر والتكاثف والهطول وسبب تعاقب الليل والنهار.',
          en: 'How water recycles around Earth and why day follows night.',
        },
        keyPoints: [
          { ar: 'تدور الأرض حول محورها كل 24 ساعة فيتعاقب الليل والنهار.', en: 'Earth rotates once every 24 hours, creating day and night.' },
          { ar: 'ترتيب دورة الماء: التبخر ← التكاثف ← الهطول ← التجمع.', en: 'Water cycle order: evaporation → condensation → precipitation → collection.' },
        ],
      },
    ],
  },
  intermediate: {
    math: [
      {
        id: 'int-sum-math-1',
        term: 1,
        readMinutes: 3,
        title: { ar: 'النسبة المئوية للتغير والإحصاء', en: 'Percent Change & Mean' },
        description: {
          ar: 'حساب نسب الزيادة والنقصان وإيجاد المتوسط الحسابي للقيم.',
          en: 'Computing percent increase/decrease and finding the arithmetic mean.',
        },
        keyPoints: [
          { ar: 'دائمًا اقسم مقدار التغير على القيمة الأصلية وليس الجديدة.', en: 'Always divide the amount of change by the original value.' },
          { ar: 'المتوسط الحسابي يمثل قيمة توازن مجموعة البيانات.', en: 'The arithmetic mean balances all values in a dataset.' },
        ],
        formula: { ar: 'نسبة التغير = (الجديد − الأصلي) ÷ الأصلي × 100%', en: 'Percent Change = (New − Original) ÷ Original × 100%' },
      },
      {
        id: 'int-sum-math-2',
        term: 2,
        readMinutes: 3,
        title: { ar: 'نظرية فيثاغورس والمستوى الإحداثي', en: 'Pythagorean Theorem & Slope' },
        description: {
          ar: 'إيجاد الضلع المجهول في المثلث القائم وحساب ميل المستقيم.',
          en: 'Finding missing sides in right triangles and computing line slope.',
        },
        keyPoints: [
          { ar: 'الوتر هو أطول ضلع في المثلث القائم ويقابل الزاوية 90°.', en: 'The hypotenuse is the longest side, opposite the 90° angle.' },
          { ar: 'الميل الموجب يصعد لأعلى من اليسار لليمين في النظام الإحداثي.', en: 'A positive slope rises upward from left to right.' },
        ],
        formula: { ar: 'جـ² = أ² + ب² · الميل = (ص₂ − ص₁) / (س₂ − س₁)', en: 'c² = a² + b² · m = (y₂ − y₁) / (x₂ − x₁)' },
      },
      {
        id: 'int-sum-math-3',
        term: 3,
        readMinutes: 2,
        title: { ar: 'مساحة الدائرة وحجم الأسطوانة', en: 'Circles & Cylinder Volume' },
        description: {
          ar: 'تطبيق الثابت ط (π) في حساب المساحات والحجوم ثلاثية الأبعاد.',
          en: 'Applying π to calculate circular areas and cylinder volumes.',
        },
        keyPoints: [
          { ar: 'نصف القطر يساوي نصف طول القطر الكامل.', en: 'Radius (r) is always half of the diameter.' },
          { ar: 'حجم الأسطوانة يساوي مساحة القاعدة الدائرية مضروبًا في الارتفاع.', en: 'Cylinder volume equals base area times height.' },
        ],
        formula: { ar: 'مساحة الدائرة = ط نق² · حجم الأسطوانة = ط نق² ع', en: 'A = πr² · V = πr²h' },
      },
    ],
    english: [
      {
        id: 'int-sum-en-1',
        term: 1,
        readMinutes: 2,
        title: { ar: 'الماضي البسيط وسرد الأحداث', en: 'Past Simple & Storytelling' },
        description: {
          ar: 'استخدام الأفعال المنتظمة وغير المنتظمة لوصف التجارب السابقة.',
          en: 'Using regular and irregular past verbs for completed events.',
        },
        keyPoints: [
          { ar: 'الكلمات الدالة تشمل yesterday و last week و ago.', en: 'Cue words: yesterday, last week, ago.' },
          { ar: 'في النفي نستخدم didn’t + الفعل المجرد.', en: 'Form negatives with didn’t + base verb.' },
        ],
      },
      {
        id: 'int-sum-en-2',
        term: 2,
        readMinutes: 2,
        title: { ar: 'مفردات البيئة والتراث', en: 'Environment & Heritage Vocabulary' },
        description: {
          ar: 'مصطلحات محورية للكتابة عن الاستدامة والثقافة السعودية.',
          en: 'Key words for writing about sustainability and heritage.',
        },
        keyPoints: [
          { ar: 'Sustainable: مستدام ويحافظ على الموارد الطبيعية.', en: 'Sustainable: able to continue without exhausting resources.' },
          { ar: 'Evidence: دليل ملموس يدعم الرأي أو النتيجة.', en: 'Evidence: concrete proof supporting an idea.' },
        ],
      },
      {
        id: 'int-sum-en-3',
        term: 3,
        readMinutes: 3,
        title: { ar: 'بناء الفقرة المتماسكة', en: 'Structured Paragraph Writing' },
        description: {
          ar: 'ربط الفكرة الرئيسية بالأمثلة باستخدام أدوات الربط.',
          en: 'Connecting a topic sentence with supporting evidence and transitions.',
        },
        keyPoints: [
          { ar: 'ابدأ بجملة رئيسية واضحة ثم جملتين أو ثلاث داعمة.', en: 'Start with a clear topic sentence followed by 2–3 supporting lines.' },
          { ar: 'استخدم أدوات ربط مثل first و however و therefore.', en: 'Link ideas smoothly using first, however, and therefore.' },
        ],
      },
    ],
    arabic: [
      {
        id: 'int-sum-ar-1',
        term: 1,
        readMinutes: 3,
        title: { ar: 'الفعل المبني للمجهول ونائب الفاعل', en: 'Passive Voice & Deputy Subject' },
        description: {
          ar: 'كيف يتحول المفعول به إلى نائب فاعل مرفوع عند حذف الفاعل.',
          en: 'How the object becomes the nominative deputy subject in passive voice.',
        },
        keyPoints: [
          { ar: 'في الماضي: ضم أوله وكسر ما قبل آخره مثل كُتِبَ.', en: 'Past passive: damma on first letter, kasra before last (كُتِبَ).' },
          { ar: 'في المضارع: ضم أوله وفتح ما قبل آخره مثل يُكتَبُ.', en: 'Present passive: damma on first letter, fatha before last (يُكتَبُ).' },
        ],
        formula: { ar: 'كُتِبَ الدرسُ (نائب فاعل مرفوع)', en: 'كُتِبَ الدرسُ (deputy subject, nominative)' },
      },
      {
        id: 'int-sum-ar-2',
        term: 2,
        readMinutes: 2,
        title: { ar: 'نصب الفعل المضارع والأفعال الخمسة', en: 'Subjunctive Present & Five Verbs' },
        description: {
          ar: 'أدوات النصب وعلامات الإعراب الفرعية في الأفعال الخمسة.',
          en: 'Subjunctive particles and nun markers in the Five Verbs.',
        },
        keyPoints: [
          { ar: 'أدوات النصب: أن، لن، كي، إذن، لام التعليل.', en: 'Subjunctive particles: أن, لن, كي, إذن, لام التعليل.' },
          { ar: 'الأفعال الخمسة تُرفع بثبوت النون وتُنصب وتُجزم بحذفها.', en: 'Five Verbs keep nun when nominative and drop it when subjunctive/jussive.' },
        ],
      },
      {
        id: 'int-sum-ar-3',
        term: 3,
        readMinutes: 2,
        title: { ar: 'المفعول لأجله والنعت', en: 'Object of Purpose & Adjective' },
        description: {
          ar: 'تحديد سبب حدوث الفعل ومطابقة النعت للمنعوت.',
          en: 'Identifying why an action occurs and matching adjectives to nouns.',
        },
        keyPoints: [
          { ar: 'المفعول لأجله مصدر منصوب يُسأل عنه بـ «لماذا؟».', en: 'Answer "Why?" with an accusative noun to locate المفعول لأجله.' },
          { ar: 'النعت يتبع المنعوت في الإعراب والتعريف والتذكير والعدد.', en: 'Adjectives agree with nouns in case, definiteness, gender, and number.' },
        ],
      },
    ],
    science: [
      {
        id: 'int-sum-sci-1',
        term: 1,
        readMinutes: 2,
        title: { ar: 'تركيب الخلية والميتوكندريا', en: 'Cell Structure & Energy' },
        description: {
          ar: 'أهم عضيات الخلية ودور الميتوكندريا في التنفس الخلوي.',
          en: 'Key cell organelles and how mitochondria supply cellular ATP.',
        },
        keyPoints: [
          { ar: 'الخلية هي الوحدة الأساسية لبناء جسم الكائن الحي.', en: 'The cell is the basic structural and functional unit of life.' },
          { ar: 'الميتوكندريا تنتج الطاقة اللازمة للأنشطة الحيوية.', en: 'Mitochondria release usable energy via cellular respiration.' },
        ],
      },
      {
        id: 'int-sum-sci-2',
        term: 2,
        readMinutes: 3,
        title: { ar: 'قانون حفظ الكتلة والروابط الكيميائية', en: 'Conservation of Mass & Bonding' },
        description: {
          ar: 'اتزان التفاعلات الكيميائية والفرق بين الرابطة الأيونية والتساهمية.',
          en: 'Balanced reactions and comparing ionic versus covalent bonds.',
        },
        keyPoints: [
          { ar: 'مجموع كتل المتفاعلات يساوي دائمًا مجموع كتل النواتج.', en: 'Total reactant mass equals total product mass.' },
          { ar: 'الرابطة الأيونية تنتج عن انتقال إلكترونات وتجاذب أيونات متعاكسة.', en: 'Ionic bonds form via electron transfer and opposite-charge attraction.' },
        ],
      },
      {
        id: 'int-sum-sci-3',
        term: 3,
        readMinutes: 2,
        title: { ar: 'السرعة والطاقة الحركية', en: 'Speed & Kinetic Energy' },
        description: {
          ar: 'العلاقات الأساسية للحركة والطاقة الميكانيكية.',
          en: 'Core equations linking distance, time, mass, and velocity.',
        },
        keyPoints: [
          { ar: 'تزداد الطاقة الحركية بسرعة عند مضاعفة سرعة الجسم.', en: 'Kinetic energy depends on the square of velocity.' },
        ],
        formula: { ar: 'السرعة = المسافة ÷ الزمن · الطاقة الحركية = ½ ك ع²', en: 'v = d / t · KE = ½mv²' },
      },
    ],
  },
  secondary: {
    math: [
      {
        id: 'sec-sum-math-1',
        term: 1,
        readMinutes: 3,
        title: { ar: 'المعادلات التربيعية والمصفوفات', en: 'Quadratics & Matrices' },
        description: {
          ar: 'تطبيق القانون العام وتصنيف المصفوفات المربعة والمستطيلة.',
          en: 'Applying the quadratic formula and identifying matrix dimensions.',
        },
        keyPoints: [
          { ar: 'المميز (ب² − 4أجـ) يحدد عدد الجذور الحقيقية للمعادلة.', en: 'The discriminant (b² − 4ac) tells how many real roots exist.' },
          { ar: 'المصفوفة المربعة يتساوى فيها عدد الصفوف مع عدد الأعمدة.', en: 'Square matrices have identical row and column counts (n × n).' },
        ],
        formula: { ar: 'س = (−ب ± √(ب² − 4أجـ)) / 2أ', en: 'x = (−b ± √(b² − 4ac)) / 2a' },
      },
      {
        id: 'sec-sum-math-2',
        term: 2,
        readMinutes: 3,
        title: { ar: 'الهويات المثلثية واللوغاريتمات', en: 'Trig Identities & Logarithms' },
        description: {
          ar: 'العلاقات الأساسية بين الجيب وجيب التمام وخصائص اللوغاريتم.',
          en: 'Fundamental sine/cosine identities and logarithm product rules.',
        },
        keyPoints: [
          { ar: 'يمكن إعادة كتابة جا²(θ) = 1 − جتا²(θ) لتبسيط المعادلات.', en: 'Rewrite sin²(θ) = 1 − cos²(θ) to simplify expressions.' },
          { ar: 'خاصية الضرب تحوّل ضرب القيم داخل اللوغاريتم إلى جمع.', en: 'Logarithms convert multiplication inside the argument to addition.' },
        ],
        formula: { ar: 'جا²θ + جتا²θ = 1 · لو(أب) = لو(أ) + لو(ب)', en: 'sin²θ + cos²θ = 1 · log(ab) = log(a) + log(b)' },
      },
      {
        id: 'sec-sum-math-3',
        term: 3,
        readMinutes: 2,
        title: { ar: 'مقدمة في التفاضل والمتسلسلات', en: 'Derivatives & Arithmetic Series' },
        description: {
          ar: 'قاعدة القوة للمشتقات وصيغة مجموع المتسلسلة الحسابية.',
          en: 'Differentiating power functions and summing arithmetic series.',
        },
        keyPoints: [
          { ar: 'لاشتقاق سⁿ نضرب في الأس ثم نطرح 1 من الأس الجديد.', en: 'Bring the exponent down as a factor and reduce the power by 1.' },
        ],
        formula: { ar: 'مشتقة سⁿ = ن·سⁿ⁻¹ · جـₙ = (ن/2)(أ₁ + أₙ)', en: 'd/dx(xⁿ) = nxⁿ⁻¹ · Sₙ = (n/2)(a₁ + aₙ)' },
      },
    ],
    english: [
      {
        id: 'sec-sum-en-1',
        term: 1,
        readMinutes: 3,
        title: { ar: 'المفردات الأكاديمية والتحليل', en: 'Academic Vocabulary & Analysis' },
        description: {
          ar: 'استخدام أفعال التحليل والتقييم في المقالات والعروض.',
          en: 'Deploying high-utility verbs such as analyze, evaluate, and hypothesize.',
        },
        keyPoints: [
          { ar: 'Analyze: تفكيك الموضوع إلى عناصر لفهم العلاقات.', en: 'Analyze: break a concept into parts to examine relationships.' },
          { ar: 'Evaluate: إصدار حكم مستند إلى معايير وأدلة موثقة.', en: 'Evaluate: weigh evidence against explicit criteria.' },
        ],
      },
      {
        id: 'sec-sum-en-2',
        term: 2,
        readMinutes: 2,
        title: { ar: 'الجمل الشرطية من النوع الثالث', en: 'Third Conditional Structures' },
        description: {
          ar: 'التعبير عن افتراضات ماضية ونتائجها المتوقعة.',
          en: 'Expressing hypothetical past situations and imagined outcomes.',
        },
        keyPoints: [
          { ar: 'نستخدم الماضي التام (had + V3) في جملة if.', en: 'Use past perfect (had + past participle) in the if-clause.' },
          { ar: 'نستخدم would have + V3 في جملة النتيجة.', en: 'Use would have + past participle in the main clause.' },
        ],
        formula: { ar: 'If + had V3, would have + V3', en: 'If + had V3, would have + V3' },
      },
      {
        id: 'sec-sum-en-3',
        term: 3,
        readMinutes: 2,
        title: { ar: 'صياغة الحجة والمنظور', en: 'Argumentation & Perspective' },
        description: {
          ar: 'تقديم وجهة نظر متوازنة مدعومة بالأمثلة.',
          en: 'Framing balanced claims supported by concrete evidence.',
        },
        keyPoints: [
          { ar: 'ابدأ بفرضية واضحة ثم تناول وجهة نظر مخالفة وردّ عليها بلباقة.', en: 'State a clear thesis, acknowledge a counter-perspective, and address it.' },
        ],
      },
    ],
    arabic: [
      {
        id: 'sec-sum-ar-1',
        term: 1,
        readMinutes: 3,
        title: { ar: 'التشبيه والاستعارة المكنية', en: 'Simile & Implicit Metaphor' },
        description: {
          ar: 'تحليل أركان التشبيه التام والتفريق بينه وبين الاستعارة.',
          en: 'Breaking down full similes and distinguishing implicit metaphors.',
        },
        keyPoints: [
          { ar: 'أركان التشبيه الأربعة: المشبه، المشبه به، الأداة، وجه الشبه.', en: 'Four simile parts: tenor, vehicle, tool, and shared trait.' },
          { ar: 'الاستعارة المكنية يُحذف فيها المشبه به ويُلمّح إليه بأحد لوازمه.', en: 'Implicit metaphor omits the vehicle and hints at one of its traits.' },
        ],
      },
      {
        id: 'sec-sum-ar-2',
        term: 2,
        readMinutes: 2,
        title: { ar: 'الجناس التام والكناية', en: 'Paronomasia & Allusion' },
        description: {
          ar: 'جماليات التوافق اللفظي والدلالات غير المباشرة في النص الأدبي.',
          en: 'Sound symmetry and implied meaning in classical and modern texts.',
        },
        keyPoints: [
          { ar: 'في الجناس التام يتفق اللفظان شكلًا ونطقًا ويختلفان معنىً.', en: 'Complete paronomasia matches form and sound while shifting meaning.' },
          { ar: 'الكناية تطلق المعنى مع جواز إرادة المعنى الأصلي الظاهر.', en: 'Allusion conveys a related implication while keeping the literal sense possible.' },
        ],
      },
      {
        id: 'sec-sum-ar-3',
        term: 3,
        readMinutes: 2,
        title: { ar: 'أسلوب الشرط والتمييز', en: 'Conditionals & Specification' },
        description: {
          ar: 'بنية الجملة الشرطية الجازمة ووظيفة التمييز في رفع الإبهام.',
          en: 'Jussive conditional structure and removing ambiguity with تمييز.',
        },
        keyPoints: [
          { ar: 'يتكون أسلوب الشرط من: أداة الشرط + فعل الشرط + جواب الشرط.', en: 'Conditional structure: particle + condition verb + result verb.' },
          { ar: 'التمييز اسم نكرة منصوب يوضح مفردًا أو نسبة غامضة.', en: 'Specification clarifies an indefinite quantity or sentence relation.' },
        ],
      },
    ],
    science: [
      {
        id: 'sec-sum-sci-1',
        term: 1,
        readMinutes: 3,
        title: { ar: 'قوانين نيوتن وقانون أوم', en: 'Newton’s Laws & Ohm’s Law' },
        description: {
          ar: 'العلاقات الأساسية في الميكانيكا والكهرباء التيارية.',
          en: 'Core quantitative formulas in mechanics and electric circuits.',
        },
        keyPoints: [
          { ar: 'يتناسب التسارع طرديًا مع القوة المحصلة وعكسيًا مع الكتلة.', en: 'Acceleration scales directly with net force and inversely with mass.' },
          { ar: 'في الدوائر الكهربائية يزداد فرق الجهد بزيادة المقاومة أو التيار.', en: 'Voltage equals the product of current and electrical resistance.' },
        ],
        formula: { ar: 'F = m × a · V = I × R', en: 'F = m × a · V = I × R' },
      },
      {
        id: 'sec-sum-sci-2',
        term: 2,
        readMinutes: 2,
        title: { ar: 'الغازات المثالية ومقياس pH', en: 'Ideal Gases & pH Scale' },
        description: {
          ar: 'ربط الضغط والحجم والحرارة وتمييز الأحماض والقواعد.',
          en: 'Linking pressure, volume, and temperature plus classifying acids and bases.',
        },
        keyPoints: [
          { ar: 'أقل من 7: حمضي · 7: متعادل · أكبر من 7: قاعدي.', en: '< 7 acidic · 7 neutral · > 7 basic.' },
          { ar: 'تُقاس درجة الحرارة في قانون الغاز المثالي بوحدة الكلفن.', en: 'Always express temperature in Kelvin in the ideal gas law.' },
        ],
        formula: { ar: 'PV = nRT', en: 'PV = nRT' },
      },
      {
        id: 'sec-sum-sci-3',
        term: 3,
        readMinutes: 2,
        title: { ar: 'بنية الحمض النووي وحفظ الطاقة', en: 'DNA Structure & Energy Conservation' },
        description: {
          ar: 'تزاوج القواعد النيتروجينية وتحولات الطاقة في الأنظمة المغلقة.',
          en: 'Base-pair rules in DNA and energy transformations in closed systems.',
        },
        keyPoints: [
          { ar: 'في الحمض النووي DNA ترتبط A مع T وترتبط C مع G.', en: 'DNA base pairs follow A–T and C–G matching.' },
          { ar: 'الطاقة لا تُفنى ولا تُستحدث بل تتحول من شكل إلى آخر.', en: 'Total energy remains constant; it only changes form.' },
        ],
      },
    ],
  },
};

export function getStarterSummaries(stageId: StageId, subjectId: SubjectId): SummaryItem[] {
  return STARTER_SUMMARIES[stageId][subjectId];
}
