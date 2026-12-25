import type { LocalizedText, StageId, SubjectId } from './curriculum';

export interface FlashcardItem {
  id: string;
  front: LocalizedText;
  back: LocalizedText;
  hint?: LocalizedText;
  isCustom?: boolean;
}

type StageDeckMap = Record<StageId, Record<SubjectId, FlashcardItem[]>>;

/**
 * Curated bilingual starter flashcard decks organized by stage and subject.
 * Works immediately offline and can be extended by students with custom cards.
 */
const STARTER_DECKS: StageDeckMap = {
  primary: {
    math: [
      {
        id: 'pri-math-1',
        front: { ar: 'محيط المربع', en: 'Perimeter of a Square' },
        back: { ar: 'طول الضلع × 4', en: 'Side length × 4' },
        hint: { ar: 'مجموع أطوال الأضلاع الأربعة المتساوية', en: 'Sum of all four equal sides' },
      },
      {
        id: 'pri-math-2',
        front: { ar: 'مساحة المستطيل', en: 'Area of a Rectangle' },
        back: { ar: 'الطول × العرض', en: 'Length × Width' },
        hint: { ar: 'تُقاس بالوحدات المربعة', en: 'Measured in square units' },
      },
      {
        id: 'pri-math-3',
        front: { ar: 'العدد الزوجي', en: 'Even Number' },
        back: {
          ar: 'عدد يقبل القسمة على 2 دون باقٍ مثل 2، 4، 6، 8',
          en: 'A number divisible by 2 with no remainder (2, 4, 6, 8)',
        },
      },
      {
        id: 'pri-math-4',
        front: { ar: 'الكسر المتكافئ لنصف (1/2)', en: 'Fraction Equivalent to 1/2' },
        back: { ar: '2/4 أو 3/6 أو 5/10', en: '2/4, 3/6, or 5/10' },
        hint: { ar: 'اضرب البسط والمقام في نفس العدد', en: 'Multiply numerator and denominator by the same number' },
      },
      {
        id: 'pri-math-5',
        front: { ar: 'الزاوية القائمة', en: 'Right Angle' },
        back: { ar: 'زاوية قياسها 90 درجة بالضبط', en: 'An angle measuring exactly 90 degrees' },
      },
      {
        id: 'pri-math-6',
        front: { ar: 'مجموع قياسات زوايا المثلث', en: 'Sum of Angles in a Triangle' },
        back: { ar: '180 درجة', en: '180 degrees' },
      },
    ],
    english: [
      {
        id: 'pri-en-1',
        front: { ar: 'Library', en: 'Library' },
        back: { ar: 'مكتبة — مكان لاستعارة الكتب والقراءة', en: 'A place to read and borrow books (مكتبة)' },
        hint: { ar: 'يوجد فيها الكثير من الكتب الهادئة', en: 'Quiet room filled with shelves of books' },
      },
      {
        id: 'pri-en-2',
        front: { ar: 'Morning', en: 'Morning' },
        back: { ar: 'الصباح — بداية اليوم عند شروق الشمس', en: 'The early part of the day after sunrise (الصباح)' },
      },
      {
        id: 'pri-en-3',
        front: { ar: 'Friend', en: 'Friend' },
        back: { ar: 'صديق — شخص تحبه وتلعب وتتعلم معه', en: 'Someone you know well and enjoy spending time with (صديق)' },
      },
      {
        id: 'pri-en-4',
        front: { ar: 'Notebook', en: 'Notebook' },
        back: { ar: 'دفتر ملاحظات — للكتابة وحل الواجبات', en: 'A book of blank or lined pages for writing notes (دفتر)' },
      },
      {
        id: 'pri-en-5',
        front: { ar: 'Weather', en: 'Weather' },
        back: { ar: 'الطقس — حالة الجو من مطر أو شمس أو رياح', en: 'The condition of the sky and air such as sunny or rainy (الطقس)' },
      },
      {
        id: 'pri-en-6',
        front: { ar: 'Healthy', en: 'Healthy' },
        back: { ar: 'صحي — جسم قوي بطعام متوازن ورياضة', en: 'In good physical condition with balanced food and exercise (صحي)' },
      },
    ],
    arabic: [
      {
        id: 'pri-ar-1',
        front: { ar: 'الجملة الاسمية', en: 'Nominal Sentence (الجملة الاسمية)' },
        back: { ar: 'جملة تبدأ باسم وتتكون من مبتدأ وخبر', en: 'A sentence starting with a noun (subject + predicate)' },
        hint: { ar: 'مثال: السماءُ صافيةٌ', en: 'Example: The sky is clear' },
      },
      {
        id: 'pri-ar-2',
        front: { ar: 'حروف الجر الأساسية', en: 'Common Prepositions (حروف الجر)' },
        back: { ar: 'مِن، إلى، عن، على، في، الباء، الكاف، اللام', en: 'From, to, about, on, in, by, like, for' },
      },
      {
        id: 'pri-ar-3',
        front: { ar: 'همزة الوصل', en: 'Connecting Hamza (همزة الوصل)' },
        back: { ar: 'تُنطق في أول الكلام ولا تُنطق عند وصله بما قبله', en: 'Pronounced at the start of speech, silent when connected' },
        hint: { ar: 'تُكتب ألفًا دون همزة فوقها أو تحتها', en: 'Written as plain alif (ا) without a hamza mark' },
      },
      {
        id: 'pri-ar-4',
        front: { ar: 'الاسم المفرد والمثنى والجمع', en: 'Singular, Dual & Plural' },
        back: { ar: 'المفرد: واحد · المثنى: اثنان · الجمع: ثلاثة فأكثر', en: 'Singular: 1 · Dual: 2 · Plural: 3 or more' },
      },
      {
        id: 'pri-ar-5',
        front: { ar: 'علامات الترقيم عند السؤال', en: 'Question Punctuation' },
        back: { ar: 'علامة الاستفهام (؟) وتوضع في نهاية السؤال', en: 'Question mark (?) placed at the end of a question' },
      },
      {
        id: 'pri-ar-6',
        front: { ar: 'الفعل الماضي', en: 'Past Tense Verb (الفعل الماضي)' },
        back: { ar: 'يدل على حدث وقع وانتهى في الزمن الماضي مثل: كتبَ', en: 'Describes an action completed in the past (e.g., wrote)' },
      },
    ],
    science: [
      {
        id: 'pri-sci-1',
        front: { ar: 'البناء الضوئي', en: 'Photosynthesis' },
        back: {
          ar: 'عملية تصنع فيها النباتات غذاءها باستخدام ضوء الشمس والماء وثاني أكسيد الكربون',
          en: 'Process where plants make food using sunlight, water, and CO₂',
        },
      },
      {
        id: 'pri-sci-2',
        front: { ar: 'حالات المادة الثلاث', en: 'Three States of Matter' },
        back: { ar: 'الصلبة، السائلة، والغازية', en: 'Solid, Liquid, and Gas' },
      },
      {
        id: 'pri-sci-3',
        front: { ar: 'دورة الماء', en: 'Water Cycle' },
        back: { ar: 'التبخر ← التكاثف ← الهطول ← التجمع', en: 'Evaporation → Condensation → Precipitation → Collection' },
      },
      {
        id: 'pri-sci-4',
        front: { ar: 'المنتجات في السلسلة الغذائية', en: 'Producers in a Food Chain' },
        back: { ar: 'كائنات حية تصنع غذاءها بنفسها كالنباتات', en: 'Living things that make their own food, like plants' },
      },
      {
        id: 'pri-sci-5',
        front: { ar: 'سبب تعاقب الليل والنهار', en: 'Cause of Day and Night' },
        back: { ar: 'دوران الأرض حول محورها كل 24 ساعة', en: 'Earth rotating on its axis once every 24 hours' },
      },
      {
        id: 'pri-sci-6',
        front: { ar: 'الموصل الحراري الجيد', en: 'Good Thermal Conductor' },
        back: { ar: 'مادة تنقل الحرارة بسرعة مثل المعادن (الحديد والنحاس)', en: 'A material that transfers heat easily, such as metals' },
      },
    ],
  },
  intermediate: {
    math: [
      {
        id: 'int-math-1',
        front: { ar: 'نظرية فيثاغورس', en: 'Pythagorean Theorem' },
        back: { ar: 'جـ² = أ² + ب² (للمثلث قائم الزاوية)', en: 'c² = a² + b² (for right-angled triangles)' },
        hint: { ar: 'جـ هو الوتر المقابل للزاوية القائمة', en: 'c is the hypotenuse opposite the right angle' },
      },
      {
        id: 'int-math-2',
        front: { ar: 'ميل المستقيم', en: 'Slope of a Line' },
        back: { ar: 'التغير الرأسي ÷ التغير الأفقي = (ص₂ − ص₁) / (س₂ − س₁)', en: 'Rise ÷ Run = (y₂ − y₁) / (x₂ − x₁)' },
      },
      {
        id: 'int-math-3',
        front: { ar: 'النسبة المئوية للتغير', en: 'Percent Change' },
        back: { ar: '(القيمة الجديدة − الأصلية) ÷ القيمة الأصلية × 100%', en: '(New − Original) ÷ Original × 100%' },
      },
      {
        id: 'int-math-4',
        front: { ar: 'حجم الأسطوانة', en: 'Volume of a Cylinder' },
        back: { ar: 'ط × نق² × ع', en: 'π × r² × h' },
        hint: { ar: 'مساحة القاعدة الدائرية × الارتفاع', en: 'Area of circular base × height' },
      },
      {
        id: 'int-math-5',
        front: { ar: 'المتوسط الحسابي', en: 'Arithmetic Mean' },
        back: { ar: 'مجموع القيم ÷ عددها', en: 'Sum of values ÷ number of values' },
      },
      {
        id: 'int-math-6',
        front: { ar: 'مساحة الدائرة', en: 'Area of a Circle' },
        back: { ar: 'ط × نق²', en: 'π × r²' },
      },
    ],
    english: [
      {
        id: 'int-en-1',
        front: { ar: 'Environment', en: 'Environment' },
        back: { ar: 'البيئة — الطبيعة والمحيط الذي نعيش فيه', en: 'The natural world and surroundings we live in (البيئة)' },
      },
      {
        id: 'int-en-2',
        front: { ar: 'Evidence', en: 'Evidence' },
        back: { ar: 'دليل أو برهان يثبت صحة فكرة أو حقيقة', en: 'Facts or information proving something is true (دليل)' },
      },
      {
        id: 'int-en-3',
        front: { ar: 'Heritage', en: 'Heritage' },
        back: { ar: 'التراث — العادات والتقاليد والتاريخ الموروث', en: 'Traditions, culture, and history passed down (التراث)' },
      },
      {
        id: 'int-en-4',
        front: { ar: 'Discover', en: 'Discover' },
        back: { ar: 'يكتشف شيئًا لم يكن معروفًا من قبل', en: 'To find or learn something for the first time (يكتشف)' },
      },
      {
        id: 'int-en-5',
        front: { ar: 'Sustainable', en: 'Sustainable' },
        back: { ar: 'مستدام — يحافظ على الموارد للأجيال القادمة', en: 'Able to continue without exhausting resources (مستدام)' },
      },
      {
        id: 'int-en-6',
        front: { ar: 'Achievement', en: 'Achievement' },
        back: { ar: 'إنجاز — نجاح يتحقق بالجهد والمثابرة', en: 'Something done successfully through effort (إنجاز)' },
      },
    ],
    arabic: [
      {
        id: 'int-ar-1',
        front: { ar: 'نائب الفاعل', en: 'Deputy Subject (نائب الفاعل)' },
        back: { ar: 'اسم مرفوع يحل محل الفاعل بعد بناء الفعل للمجهول', en: 'Nominative noun replacing the subject in passive voice' },
      },
      {
        id: 'int-ar-2',
        front: { ar: 'أدوات نصب الفعل المضارع', en: 'Present Verb Subjunctive Particles' },
        back: { ar: 'أن، لن، كي، إذن، لام التعليل', en: 'Particles like an, lan, kay that trigger mansub ending' },
      },
      {
        id: 'int-ar-3',
        front: { ar: 'المفعول لأجله', en: 'Adverbial Object of Purpose' },
        back: { ar: 'مصدر منصوب يبين سبب حدوث الفعل (مثل: اجتهدتُ طلبًا للنجاح)', en: 'Accusative noun explaining why an action occurred' },
      },
      {
        id: 'int-ar-4',
        front: { ar: 'النعت (الصفة)', en: 'Adjective (النعت)' },
        back: { ar: 'تابع يوضح صفة في المتبوع ويتبعه في الإعراب والتعريف', en: 'Modifier matching its noun in case, gender, and definiteness' },
      },
      {
        id: 'int-ar-5',
        front: { ar: 'الهمزة المتوسطة على ياء (ئـ)', en: 'Medial Hamza on Ya' },
        back: { ar: 'تُكتب على ياء إذا كانت مكسورة أو كان ما قبلها مكسورًا', en: 'Written on ya when it or the preceding letter carries kasra' },
      },
      {
        id: 'int-ar-6',
        front: { ar: 'الأفعال الخمسة', en: 'The Five Verbs (الأفعال الخمسة)' },
        back: { ar: 'كل فعل مضارع اتصلت به ألف الاثنين أو واو الجماعة أو ياء المخاطبة', en: 'Present verbs attached to dual, plural, or feminine you suffixes' },
      },
    ],
    science: [
      {
        id: 'int-sci-1',
        front: { ar: 'الوحدة الأساسية لبناء الكائن الحي', en: 'Basic Unit of Life' },
        back: { ar: 'الخلية (Cell)', en: 'The Cell' },
      },
      {
        id: 'int-sci-2',
        front: { ar: 'قانون حفظ الكتلة', en: 'Law of Conservation of Mass' },
        back: { ar: 'الكتلة لا تُستحدث ولا تُفنى أثناء التفاعل الكيميائي', en: 'Mass is neither created nor destroyed in a chemical reaction' },
      },
      {
        id: 'int-sci-3',
        front: { ar: 'المعادلة الرياضية للسرعة', en: 'Speed Formula' },
        back: { ar: 'السرعة = المسافة ÷ الزمن', en: 'Speed = Distance ÷ Time' },
      },
      {
        id: 'int-sci-4',
        front: { ar: 'الرابطة الأيونية', en: 'Ionic Bond' },
        back: { ar: 'تجاذب كهربائي بين أيون موجب وأيون سالب نتيجة انتقال الإلكترونات', en: 'Attraction between opposite ions formed by electron transfer' },
      },
      {
        id: 'int-sci-5',
        front: { ar: 'الطاقة الحركية', en: 'Kinetic Energy' },
        back: { ar: 'طاقة يمتلكها الجسم بسبب حركته = ½ × الكتلة × مربع السرعة', en: 'Energy of motion = ½ × m × v²' },
      },
      {
        id: 'int-sci-6',
        front: { ar: 'وظيفة الميتوكندريا', en: 'Function of Mitochondria' },
        back: { ar: 'إنتاج الطاقة اللازمة للخلية من خلال التنفس الخلوي', en: 'Generates cellular energy (ATP) via cellular respiration' },
      },
    ],
  },
  secondary: {
    math: [
      {
        id: 'sec-math-1',
        front: { ar: 'القانون العام للمعادلة التربيعية', en: 'Quadratic Formula' },
        back: { ar: 'س = (−ب ± √(ب² − 4أجـ)) / 2أ', en: 'x = (−b ± √(b² − 4ac)) / 2a' },
      },
      {
        id: 'sec-math-2',
        front: { ar: 'مشتقة الدالة القوية (سⁿ)', en: 'Power Rule Derivative' },
        back: { ar: 'ن × سⁿ⁻¹', en: 'd/dx (xⁿ) = n · xⁿ⁻¹' },
      },
      {
        id: 'sec-math-3',
        front: { ar: 'الهوية المثلثية الأساسية', en: 'Pythagorean Trig Identity' },
        back: { ar: 'جا²(θ) + جتا²(θ) = 1', en: 'sin²(θ) + cos²(θ) = 1' },
      },
      {
        id: 'sec-math-4',
        front: { ar: 'خاصية ضرب اللوغاريتمات', en: 'Product Rule for Logarithms' },
        back: { ar: 'لو(أ × ب) = لو(أ) + لو(ب)', en: 'log(a · b) = log(a) + log(b)' },
      },
      {
        id: 'sec-math-5',
        front: { ar: 'مجموع المتسلسلة الحسابية', en: 'Sum of Arithmetic Series' },
        back: { ar: 'جـₙ = (ن/2) × (أ₁ + أₙ)', en: 'Sₙ = (n/2) × (a₁ + aₙ)' },
      },
      {
        id: 'sec-math-6',
        front: { ar: 'تعريف المصفوفة المربعة', en: 'Square Matrix' },
        back: { ar: 'مصفوفة يتساوى فيها عدد الصفوف مع عدد الأعمدة', en: 'A matrix with an equal number of rows and columns' },
      },
    ],
    english: [
      {
        id: 'sec-en-1',
        front: { ar: 'Hypothesis', en: 'Hypothesis' },
        back: { ar: 'فرضية — تفسير مبدئي قابل للاختبار العلمي', en: 'A testable proposed explanation for an observation (فرضية)' },
      },
      {
        id: 'sec-en-2',
        front: { ar: 'Analyze', en: 'Analyze' },
        back: { ar: 'يحلل — يفكك الموضوع إلى عناصر لفهمه بعمق', en: 'To examine in detail to understand structure or meaning (يحلل)' },
      },
      {
        id: 'sec-en-3',
        front: { ar: 'Evaluate', en: 'Evaluate' },
        back: { ar: 'يقيّم — يصدر حكمًا مستندًا إلى معايير وأدلة', en: 'To assess value or quality based on clear criteria (يقيّم)' },
      },
      {
        id: 'sec-en-4',
        front: { ar: 'Inevitably', en: 'Inevitably' },
        back: { ar: 'حتمًا — بشكل لا يمكن تجنبه أو تفاديه', en: 'As is certain to happen; unavoidably (حتمًا)' },
      },
      {
        id: 'sec-en-5',
        front: { ar: 'Perspective', en: 'Perspective' },
        back: { ar: 'منظور أو وجهة نظر محددة نحو قضية ما', en: 'A particular attitude or point of view toward something (منظور)' },
      },
      {
        id: 'sec-en-6',
        front: { ar: 'Innovation', en: 'Innovation' },
        back: { ar: 'ابتكار — تطوير فكرة أو حل جديد يضيف قيمة', en: 'The introduction of new ideas, methods, or solutions (ابتكار)' },
      },
    ],
    arabic: [
      {
        id: 'sec-ar-1',
        front: { ar: 'أركان التشبيه التام', en: 'Elements of a Full Simile' },
        back: { ar: 'المشبه، المشبه به، أداة التشبيه، وجه الشبه', en: 'Tenor, vehicle, comparison tool, and shared trait' },
      },
      {
        id: 'sec-ar-2',
        front: { ar: 'الاستعارة المكنية', en: 'Implicit Metaphor (الاستعارة المكنية)' },
        back: { ar: 'تشبيه حُذف منه المشبه به ورُمز إليه بشيء من لوازمه', en: 'A metaphor where the vehicle is omitted and hinted by a trait' },
      },
      {
        id: 'sec-ar-3',
        front: { ar: 'الجناس التام', en: 'Complete Paronomasia (الجناس التام)' },
        back: { ar: 'اتفاق لفظين في الشكل والنطق واختلافهما في المعنى', en: 'Two words identical in form and sound with different meanings' },
      },
      {
        id: 'sec-ar-4',
        front: { ar: 'أسلوب الشرط الجازم', en: 'Conditional Sentence (أسلوب الشرط)' },
        back: { ar: 'أداة شرط + فعل الشرط + جواب الشرط', en: 'Conditional particle + condition clause + result clause' },
      },
      {
        id: 'sec-ar-5',
        front: { ar: 'الكناية', en: 'Metonymy / Allusion (الكناية)' },
        back: { ar: 'لفظ أُريد به لازم معناه مع جواز إرادة المعنى الأصلي', en: 'An expression implying a related meaning beyond the literal' },
      },
      {
        id: 'sec-ar-6',
        front: { ar: 'التمييز الملفوظ والملحوظ', en: 'Specification (التمييز)' },
        back: { ar: 'اسم نكرة منصوب يزيل الغموض عن مفرد أو جملة قبله', en: 'Accusative indefinite noun clarifying a preceding quantity or statement' },
      },
    ],
    science: [
      {
        id: 'sec-sci-1',
        front: { ar: 'قانون أوم', en: "Ohm's Law" },
        back: { ar: 'فرق الجهد (V) = شدة التيار (I) × المقاومة (R)', en: 'Voltage (V) = Current (I) × Resistance (R)' },
      },
      {
        id: 'sec-sci-2',
        front: { ar: 'قانون نيوتن الثاني للحركة', en: "Newton's Second Law" },
        back: { ar: 'القوة المحصلة (F) = الكتلة (m) × التسارع (a)', en: 'Net Force (F) = Mass (m) × Acceleration (a)' },
      },
      {
        id: 'sec-sci-3',
        front: { ar: 'معادلة الغاز المثالي', en: 'Ideal Gas Law' },
        back: { ar: 'PV = nRT', en: 'PV = nRT' },
        hint: { ar: 'الضغط × الحجم = عدد المولات × ثابت الغاز × درجة الحرارة', en: 'Pressure × Volume = moles × R × Temperature (K)' },
      },
      {
        id: 'sec-sci-4',
        front: { ar: 'الرقم الهيدروجيني (pH)', en: 'pH Scale' },
        back: { ar: 'أقل من 7: حمضي · 7: متعادل · أكبر من 7: قاعدي', en: '< 7: Acidic · 7: Neutral · > 7: Basic' },
      },
      {
        id: 'sec-sci-5',
        front: { ar: 'الحمض النووي (DNA)', en: 'DNA Structure' },
        back: { ar: 'لولب مزدوج يحمل الشفرة الوراثية عبر القواعد A، T، C، G', en: 'Double helix encoding genetic info via A, T, C, G base pairs' },
      },
      {
        id: 'sec-sci-6',
        front: { ar: 'قانون حفظ الطاقة', en: 'Conservation of Energy' },
        back: { ar: 'الطاقة لا تُفنى ولا تُستحدث ولكن تتحول من شكل إلى آخر', en: 'Energy cannot be created or destroyed, only transformed' },
      },
    ],
  },
};

export function getStarterFlashcards(stageId: StageId, subjectId: SubjectId): FlashcardItem[] {
  return STARTER_DECKS[stageId][subjectId];
}
