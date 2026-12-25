import type { QuizQuestionItem, StageId, SubjectId } from './curriculum';

type StageQuizMap = Record<StageId, Record<SubjectId, QuizQuestionItem[]>>;

/**
 * Curated bilingual starter interactive quizzes organized by stage and subject.
 * Works immediately offline and pairs every question with an explanation.
 */
const STARTER_QUIZZES: StageQuizMap = {
  primary: {
    math: [
      {
        id: 'pri-q-math-1',
        prompt: {
          ar: 'إذا كان طول ضلع مربع 6 سم، فما محيطه؟',
          en: 'A square has a side length of 6 cm. What is its perimeter?',
        },
        options: [
          { ar: '12 سم', en: '12 cm' },
          { ar: '24 سم', en: '24 cm' },
          { ar: '36 سم', en: '36 cm' },
          { ar: '18 سم', en: '18 cm' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'محيط المربع = طول الضلع × 4 = 6 × 4 = 24 سم.',
          en: 'Perimeter of a square = side × 4 = 6 × 4 = 24 cm.',
        },
      },
      {
        id: 'pri-q-math-2',
        prompt: {
          ar: 'ما مساحة مستطيل طوله 8 م وعرضه 5 م؟',
          en: 'What is the area of a rectangle with length 8 m and width 5 m?',
        },
        options: [
          { ar: '13 م²', en: '13 m²' },
          { ar: '26 م²', en: '26 m²' },
          { ar: '40 م²', en: '40 m²' },
          { ar: '35 م²', en: '35 m²' },
        ],
        correctOptionIndex: 2,
        explanation: {
          ar: 'مساحة المستطيل = الطول × العرض = 8 × 5 = 40 مترًا مربعًا.',
          en: 'Area of a rectangle = length × width = 8 × 5 = 40 square meters.',
        },
      },
      {
        id: 'pri-q-math-3',
        prompt: {
          ar: 'أيٌّ من الكسور التالية يكافئ الكسر 1/2؟',
          en: 'Which fraction is equivalent to 1/2?',
        },
        options: [
          { ar: '2/3', en: '2/3' },
          { ar: '3/6', en: '3/6' },
          { ar: '2/5', en: '2/5' },
          { ar: '3/8', en: '3/8' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'عند ضرب البسط والمقام في 3 نحصل على 3/6 وهو يكافئ 1/2.',
          en: 'Multiplying numerator and denominator by 3 gives 3/6, which equals 1/2.',
        },
      },
      {
        id: 'pri-q-math-4',
        prompt: {
          ar: 'ما قياس الزاوية القائمة بالدرجات؟',
          en: 'What is the measure of a right angle in degrees?',
        },
        options: [
          { ar: '45 درجة', en: '45°' },
          { ar: '60 درجة', en: '60°' },
          { ar: '90 درجة', en: '90°' },
          { ar: '180 درجة', en: '180°' },
        ],
        correctOptionIndex: 2,
        explanation: {
          ar: 'الزاوية القائمة قياسها 90 درجة تمامًا كما في زوايا المربع.',
          en: 'A right angle measures exactly 90°, like each corner of a square.',
        },
      },
    ],
    english: [
      {
        id: 'pri-q-en-1',
        prompt: {
          ar: 'اختر الكلمة الصحيحة لإكمال الجملة: "I read books in the ____."',
          en: 'Choose the correct word: "I read books in the ____."',
        },
        options: [
          { ar: 'kitchen', en: 'kitchen' },
          { ar: 'library', en: 'library' },
          { ar: 'garage', en: 'garage' },
          { ar: 'river', en: 'river' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'كلمة Library تعني المكتبة، وهي المكان المخصص لقراءة واستعارة الكتب.',
          en: 'A library is the quiet place where students read and borrow books.',
        },
      },
      {
        id: 'pri-q-en-2',
        prompt: {
          ar: 'ما جمع كلمة "notebook" في اللغة الإنجليزية؟',
          en: 'What is the plural form of "notebook"?',
        },
        options: [
          { ar: 'notebookes', en: 'notebookes' },
          { ar: 'notebooks', en: 'notebooks' },
          { ar: 'noteboks', en: 'noteboks' },
          { ar: 'notebookies', en: 'notebookies' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'نضيف حرف s مباشرة في نهاية الأسماء المنتظمة مثل notebook → notebooks.',
          en: 'Regular nouns take -s to form the plural: notebook → notebooks.',
        },
      },
      {
        id: 'pri-q-en-3',
        prompt: {
          ar: 'اختر الفعل المناسب: "She ____ to school every morning."',
          en: 'Choose the correct verb: "She ____ to school every morning."',
        },
        options: [
          { ar: 'walk', en: 'walk' },
          { ar: 'walking', en: 'walking' },
          { ar: 'walks', en: 'walks' },
          { ar: 'walked', en: 'walked' },
        ],
        correctOptionIndex: 2,
        explanation: {
          ar: 'مع الفاعل المفرد الغائب (She) في المضارع البسيط نضيف s للفعل.',
          en: 'With third-person singular "she" in the present simple, add -s to the verb.',
        },
      },
      {
        id: 'pri-q-en-4',
        prompt: {
          ar: 'ما معنى كلمة "healthy" باللغة العربية؟',
          en: 'Which word means "in good physical condition"?',
        },
        options: [
          { ar: 'نائم', en: 'sleepy' },
          { ar: 'صحي', en: 'healthy' },
          { ar: 'ثقيل', en: 'heavy' },
          { ar: 'بعيد', en: 'far' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'كلمة healthy تعني صحي، وتصف الجسم القوي أو الطعام المفيد.',
          en: '"Healthy" describes being strong and well through good food and habits.',
        },
      },
    ],
    arabic: [
      {
        id: 'pri-q-ar-1',
        prompt: {
          ar: 'ما نوع الجملة: "السماءُ صافيةٌ"؟',
          en: 'What type of Arabic sentence is "السماءُ صافيةٌ" (The sky is clear)?',
        },
        options: [
          { ar: 'جملة فعلية', en: 'Verbal sentence' },
          { ar: 'جملة اسمية', en: 'Nominal sentence' },
          { ar: 'جملة استفهامية', en: 'Question sentence' },
          { ar: 'جملة نداء', en: 'Vocative sentence' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'لأنها تبدأ باسم (السماءُ) فهي جملة اسمية تتكون من مبتدأ وخبر.',
          en: 'It starts with a noun (السماءُ), making it a nominal sentence with subject and predicate.',
        },
      },
      {
        id: 'pri-q-ar-2',
        prompt: {
          ar: 'أيٌّ من الكلمات التالية تُعد من حروف الجر؟',
          en: 'Which of the following is an Arabic preposition (حرف جر)?',
        },
        options: [
          { ar: 'كتبَ', en: 'كتبَ (wrote)' },
          { ar: 'إلى', en: 'إلى (to)' },
          { ar: 'قلمٌ', en: 'قلمٌ (pen)' },
          { ar: 'جميلٌ', en: 'جميلٌ (beautiful)' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'من حروف الجر الأساسية: من، إلى، عن، على، في.',
          en: 'Common prepositions include من (from), إلى (to), عن (about), على (on), and في (in).',
        },
      },
      {
        id: 'pri-q-ar-3',
        prompt: {
          ar: 'ما علامة الترقيم المناسبة في نهاية سؤال: "متى يبدأ الدرس"؟',
          en: 'Which punctuation mark belongs at the end of a question in Arabic?',
        },
        options: [
          { ar: 'النقطة (.)', en: 'Period (.)' },
          { ar: 'الفاصلة (،)', en: 'Comma (،)' },
          { ar: 'علامة الاستفهام (؟)', en: 'Arabic question mark (؟)' },
          { ar: 'علامة التعجب (!)', en: 'Exclamation mark (!)' },
        ],
        correctOptionIndex: 2,
        explanation: {
          ar: 'توضع علامة الاستفهام (؟) في نهاية كل جملة استفهامية.',
          en: 'The Arabic question mark (؟) closes every interrogative sentence.',
        },
      },
      {
        id: 'pri-q-ar-4',
        prompt: {
          ar: 'ما مثنى كلمة "كتابٌ"؟',
          en: 'What is the dual form (مثنى) of "كتابٌ" (book)?',
        },
        options: [
          { ar: 'كتبٌ', en: 'كتبٌ' },
          { ar: 'كتابان', en: 'كتابان' },
          { ar: 'مكتبةٌ', en: 'مكتبةٌ' },
          { ar: 'كاتبٌ', en: 'كاتبٌ' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'نكوّن المثنى بزيادة ألف ونون (ان) أو ياء ونون (ين) على المفرد.',
          en: 'The dual form adds -ān (ان) or -ayn (ين) to the singular noun.',
        },
      },
    ],
    science: [
      {
        id: 'pri-q-sci-1',
        prompt: {
          ar: 'ما العملية التي يصنع بها النبات غذاءه باستخدام ضوء الشمس؟',
          en: 'What process do plants use to make food using sunlight?',
        },
        options: [
          { ar: 'التبخر', en: 'Evaporation' },
          { ar: 'البناء الضوئي', en: 'Photosynthesis' },
          { ar: 'التجمد', en: 'Freezing' },
          { ar: 'الصدأ', en: 'Rusting' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'يستخدم النبات ضوء الشمس والماء وثاني أكسيد الكربون لصنع غذائه في البناء الضوئي.',
          en: 'In photosynthesis, plants combine sunlight, water, and CO₂ to make food.',
        },
      },
      {
        id: 'pri-q-sci-2',
        prompt: {
          ar: 'ما سبب تعاقب الليل والنهار على سطح الأرض؟',
          en: 'What causes day and night on Earth?',
        },
        options: [
          { ar: 'دوران الأرض حول محورها', en: 'Earth rotating on its axis' },
          { ar: 'حركة الرياح', en: 'Wind movement' },
          { ar: 'ذوبان الجليد', en: 'Melting ice' },
          { ar: 'سقوط الأمطار', en: 'Rainfall' },
        ],
        correctOptionIndex: 0,
        explanation: {
          ar: 'تدور الأرض حول محورها دورة كاملة كل 24 ساعة فينتج الليل والنهار.',
          en: 'Earth completes one rotation on its axis every 24 hours, creating day and night.',
        },
      },
      {
        id: 'pri-q-sci-3',
        prompt: {
          ar: 'أيٌّ من المواد التالية يُعد موصلًا جيدًا للحرارة؟',
          en: 'Which material is a good thermal conductor?',
        },
        options: [
          { ar: 'الخشب', en: 'Wood' },
          { ar: 'البلاستيك', en: 'Plastic' },
          { ar: 'النحاس', en: 'Copper' },
          { ar: 'الصوف', en: 'Wool' },
        ],
        correctOptionIndex: 2,
        explanation: {
          ar: 'المعادن مثل النحاس والحديد تنقل الحرارة بسرعة أكبر من الخشب والبلاستيك.',
          en: 'Metals such as copper and iron transfer heat rapidly compared with insulators.',
        },
      },
      {
        id: 'pri-q-sci-4',
        prompt: {
          ar: 'ما الخطوة التي يتحول فيها بخار الماء إلى سائل في الغيوم؟',
          en: 'In the water cycle, what turns water vapor into liquid clouds?',
        },
        options: [
          { ar: 'التبخر', en: 'Evaporation' },
          { ar: 'التكاثف', en: 'Condensation' },
          { ar: 'التجمع', en: 'Collection' },
          { ar: 'الاحتراق', en: 'Combustion' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'عندما يبرد بخار الماء في الطبقات العليا يتكاثف ويتحول إلى قطرات ماء تكوّن السحب.',
          en: 'Cooling water vapor condenses into tiny liquid droplets that form clouds.',
        },
      },
    ],
  },
  intermediate: {
    math: [
      {
        id: 'int-q-math-1',
        prompt: {
          ar: 'في مثلث قائم الزاوية ضلعا القائمة 3 سم و 4 سم، ما طول الوتر؟',
          en: 'A right triangle has legs of 3 cm and 4 cm. What is the hypotenuse?',
        },
        options: [
          { ar: '5 سم', en: '5 cm' },
          { ar: '6 سم', en: '6 cm' },
          { ar: '7 سم', en: '7 cm' },
          { ar: '12 سم', en: '12 cm' },
        ],
        correctOptionIndex: 0,
        explanation: {
          ar: 'بحسب نظرية فيثاغورس: جـ² = 3² + 4² = 9 + 16 = 25، إذن جـ = 5 سم.',
          en: 'By the Pythagorean theorem: c² = 3² + 4² = 25, so c = 5 cm.',
        },
      },
      {
        id: 'int-q-math-2',
        prompt: {
          ar: 'ما ميل المستقيم المار بالنقطتين (1، 2) و (3، 8)؟',
          en: 'What is the slope of the line passing through (1, 2) and (3, 8)?',
        },
        options: [
          { ar: '2', en: '2' },
          { ar: '3', en: '3' },
          { ar: '4', en: '4' },
          { ar: '6', en: '6' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'الميل = (8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3.',
          en: 'Slope = (8 − 2) ÷ (3 − 1) = 6 ÷ 2 = 3.',
        },
      },
      {
        id: 'int-q-math-3',
        prompt: {
          ar: 'ما المتوسط الحسابي للأعداد: 4، 6، 8، 10، 12؟',
          en: 'What is the arithmetic mean of 4, 6, 8, 10, and 12?',
        },
        options: [
          { ar: '6', en: '6' },
          { ar: '7', en: '7' },
          { ar: '8', en: '8' },
          { ar: '9', en: '9' },
        ],
        correctOptionIndex: 2,
        explanation: {
          ar: 'مجموع القيم = 40، وعند قسمته على عددها (5) نحصل على 8.',
          en: 'Sum = 40; dividing by 5 values gives a mean of 8.',
        },
      },
      {
        id: 'int-q-math-4',
        prompt: {
          ar: 'إذا ارتفع سعر كتاب من 40 ريالًا إلى 50 ريالًا، فما نسبة الزيادة؟',
          en: 'A book price increases from 40 to 50 SAR. What is the percent increase?',
        },
        options: [
          { ar: '10%', en: '10%' },
          { ar: '20%', en: '20%' },
          { ar: '25%', en: '25%' },
          { ar: '50%', en: '50%' },
        ],
        correctOptionIndex: 2,
        explanation: {
          ar: 'نسبة التغير = (50 − 40) ÷ 40 × 100% = 10 ÷ 40 × 100% = 25%.',
          en: 'Percent change = (50 − 40) ÷ 40 × 100% = 25%.',
        },
      },
    ],
    english: [
      {
        id: 'int-q-en-1',
        prompt: {
          ar: 'اختر الكلمة التي تعني "الاستخدام المستدام للموارد":',
          en: 'Choose the best word: "Solar energy is a ____ power source."',
        },
        options: [
          { ar: 'fragile', en: 'fragile' },
          { ar: 'sustainable', en: 'sustainable' },
          { ar: 'careless', en: 'careless' },
          { ar: 'noisy', en: 'noisy' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'sustainable تعني مستدام، أي قابل للاستمرار دون استنزاف الموارد.',
          en: '"Sustainable" means able to continue without depleting natural resources.',
        },
      },
      {
        id: 'int-q-en-2',
        prompt: {
          ar: 'أي جملة مكتوبة بصيغة الماضي البسيط الصحيحة؟',
          en: 'Which sentence is written in the correct past simple tense?',
        },
        options: [
          { ar: 'They visit Diriyah last week.', en: 'They visit Diriyah last week.' },
          { ar: 'They visited Diriyah last week.', en: 'They visited Diriyah last week.' },
          { ar: 'They visiting Diriyah last week.', en: 'They visiting Diriyah last week.' },
          { ar: 'They visits Diriyah last week.', en: 'They visits Diriyah last week.' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'وجود عبارة "last week" يدل على الماضي البسيط لذلك نستخدم visited.',
          en: '"Last week" signals past simple, requiring the past verb "visited".',
        },
      },
      {
        id: 'int-q-en-3',
        prompt: {
          ar: 'ما المرادف الأقرب لكلمة "evidence"؟',
          en: 'Which word is closest in meaning to "evidence"?',
        },
        options: [
          { ar: 'proof', en: 'proof' },
          { ar: 'rumor', en: 'rumor' },
          { ar: 'guess', en: 'guess' },
          { ar: 'habit', en: 'habit' },
        ],
        correctOptionIndex: 0,
        explanation: {
          ar: 'evidence تعني دليل أو برهان، وهي مرادفة لكلمة proof.',
          en: '"Evidence" means facts supporting a claim, synonymous with "proof".',
        },
      },
      {
        id: 'int-q-en-4',
        prompt: {
          ar: 'أكمل الجملة: "Saudi ____ includes rich traditions and history."',
          en: 'Complete the sentence: "Saudi ____ includes rich traditions and history."',
        },
        options: [
          { ar: 'traffic', en: 'traffic' },
          { ar: 'heritage', en: 'heritage' },
          { ar: 'receipt', en: 'receipt' },
          { ar: 'shadow', en: 'shadow' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'heritage تعني التراث الذي يشمل العادات والتقاليد والتاريخ.',
          en: '"Heritage" refers to culture, traditions, and history passed down across generations.',
        },
      },
    ],
    arabic: [
      {
        id: 'int-q-ar-1',
        prompt: {
          ar: 'ما إعراب كلمة "الدرسُ" في جملة: "كُتِبَ الدرسُ"؟',
          en: 'What is the grammatical role of "الدرسُ" in "كُتِبَ الدرسُ" (The lesson was written)?',
        },
        options: [
          { ar: 'فاعل مرفوع', en: 'Subject (فاعل)' },
          { ar: 'نائب فاعل مرفوع', en: 'Deputy subject (نائب فاعل)' },
          { ar: 'مفعول به منصوب', en: 'Direct object (مفعول به)' },
          { ar: 'مضاف إليه مجرور', en: 'Genitive noun (مضاف إليه)' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'الفعل "كُتِبَ" مبني للمجهول، والاسم المرفوع بعده يكون نائب فاعل.',
          en: 'Because the verb كُتِبَ is passive, the nominative noun following it is نائب فاعل.',
        },
      },
      {
        id: 'int-q-ar-2',
        prompt: {
          ar: 'أيٌّ من الأدوات التالية تنصب الفعل المضارع؟',
          en: 'Which particle puts a present tense verb into the subjunctive (منصوب)?',
        },
        options: [
          { ar: 'لَمْ', en: 'لَمْ (did not)' },
          { ar: 'لَنْ', en: 'لَنْ (will not)' },
          { ar: 'في', en: 'في (in)' },
          { ar: 'هل', en: 'هل (question)' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'من أدوات نصب المضارع: أن، لن، كي، إذن، لام التعليل.',
          en: 'Subjunctive particles include أن, لن, كي, إذن, and لام التعليل.',
        },
      },
      {
        id: 'int-q-ar-3',
        prompt: {
          ar: 'في جملة "اجتهدتُ طلبًا للنجاح"، ما إعراب كلمة "طلبًا"؟',
          en: 'In "اجتهدتُ طلبًا للنجاح", what is the role of "طلبًا" (seeking)?',
        },
        options: [
          { ar: 'نعت', en: 'Adjective (نعت)' },
          { ar: 'مفعول لأجله', en: 'Object of purpose (مفعول لأجله)' },
          { ar: 'مبتدأ', en: 'Subject (مبتدأ)' },
          { ar: 'اسم مجرور', en: 'Prepositional object' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'كلمة "طلبًا" مصدر منصوب يبيّن سبب وقوع الفعل فهي مفعول لأجله.',
          en: '"طلبًا" explains why the action occurred, so it is an adverbial object of purpose.',
        },
      },
      {
        id: 'int-q-ar-4',
        prompt: {
          ar: 'ما علامة رفع الأفعال الخمسة؟',
          en: 'How are the Five Verbs (الأفعال الخمسة) marked in the nominative state?',
        },
        options: [
          { ar: 'الضمة الظاهرة', en: 'Visible damma' },
          { ar: 'ثبوت النون', en: 'Keeping the nun (ثبوت النون)' },
          { ar: 'الألف', en: 'Alif' },
          { ar: 'السكون', en: 'Sukun' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'تُرفع الأفعال الخمسة بثبوت النون مثل: يكتبون، وتُنصب وتُجزم بحذفها.',
          en: 'The Five Verbs keep their final nun when nominative and drop it when subjunctive or jussive.',
        },
      },
    ],
    science: [
      {
        id: 'int-q-sci-1',
        prompt: {
          ar: 'أي عضية مسؤولة عن إنتاج الطاقة في الخلية؟',
          en: 'Which organelle is responsible for producing energy (ATP) in a cell?',
        },
        options: [
          { ar: 'الفجوة', en: 'Vacuole' },
          { ar: 'الميتوكندريا', en: 'Mitochondria' },
          { ar: 'الجدار الخلوي', en: 'Cell wall' },
          { ar: 'الليسوسوم', en: 'Lysosome' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'تعمل الميتوكندريا على تحويل الغذاء إلى طاقة قابلة للاستخدام عبر التنفس الخلوي.',
          en: 'Mitochondria convert nutrients into usable ATP through cellular respiration.',
        },
      },
      {
        id: 'int-q-sci-2',
        prompt: {
          ar: 'قطعت سيارة مسافة 180 كم خلال 3 ساعات. ما متوسط سرعتها؟',
          en: 'A car travels 180 km in 3 hours. What is its average speed?',
        },
        options: [
          { ar: '45 كم/س', en: '45 km/h' },
          { ar: '60 كم/س', en: '60 km/h' },
          { ar: '90 كم/س', en: '90 km/h' },
          { ar: '54 كم/س', en: '54 km/h' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'السرعة = المسافة ÷ الزمن = 180 ÷ 3 = 60 كم/ساعة.',
          en: 'Speed = Distance ÷ Time = 180 ÷ 3 = 60 km/h.',
        },
      },
      {
        id: 'int-q-sci-3',
        prompt: {
          ar: 'ما نوع الرابطة المتكونة نتيجة انتقال إلكترون بين أيون موجب وسالب؟',
          en: 'Which bond forms from electron transfer between positive and negative ions?',
        },
        options: [
          { ar: 'رابطة أيونية', en: 'Ionic bond' },
          { ar: 'رابطة تساهمية', en: 'Covalent bond' },
          { ar: 'رابطة هيدروجينية', en: 'Hydrogen bond' },
          { ar: 'رابطة معدنية', en: 'Metallic bond' },
        ],
        correctOptionIndex: 0,
        explanation: {
          ar: 'الرابطة الأيونية تنشأ عن تجاذب كهربائي بين أيون موجب وآخر سالب.',
          en: 'Ionic bonds result from electrostatic attraction between oppositely charged ions.',
        },
      },
      {
        id: 'int-q-sci-4',
        prompt: {
          ar: 'ماذا ينص عليه قانون حفظ الكتلة في التفاعلات الكيميائية؟',
          en: 'What does the Law of Conservation of Mass state?',
        },
        options: [
          { ar: 'الكتلة تزداد دائمًا', en: 'Mass always increases' },
          { ar: 'الكتلة لا تُفنى ولا تُستحدث', en: 'Mass is neither created nor destroyed' },
          { ar: 'الكتلة تختفي مع الحرارة', en: 'Mass disappears when heated' },
          { ar: 'الكتلة تتضاعف بالضغط', en: 'Mass doubles under pressure' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'مجموع كتل المواد المتفاعلة يساوي دائمًا مجموع كتل المواد الناتجة.',
          en: 'Total mass of reactants always equals total mass of products.',
        },
      },
    ],
  },
  secondary: {
    math: [
      {
        id: 'sec-q-math-1',
        prompt: {
          ar: 'ما مشتقة الدالة f(x) = x⁴؟',
          en: 'What is the derivative of f(x) = x⁴?',
        },
        options: [
          { ar: 'x³', en: 'x³' },
          { ar: '4x³', en: '4x³' },
          { ar: '4x⁴', en: '4x⁴' },
          { ar: '3x⁴', en: '3x⁴' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'بتطبيق قاعدة القوة n·xⁿ⁻¹ نحصل على 4x³.',
          en: 'By the power rule d/dx(xⁿ) = n·xⁿ⁻¹, we get 4x³.',
        },
      },
      {
        id: 'sec-q-math-2',
        prompt: {
          ar: 'ما قيمة جا²(θ) + جتا²(θ) لأي زاوية θ؟',
          en: 'What is the value of sin²(θ) + cos²(θ) for any angle θ?',
        },
        options: [
          { ar: '0', en: '0' },
          { ar: '1', en: '1' },
          { ar: '2', en: '2' },
          { ar: '−1', en: '−1' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'الهوية المثلثية الفيثاغورية الأساسية تنص على أن جا²(θ) + جتا²(θ) = 1 دائمًا.',
          en: 'The fundamental Pythagorean identity guarantees sin²(θ) + cos²(θ) = 1.',
        },
      },
      {
        id: 'sec-q-math-3',
        prompt: {
          ar: 'أي عبارة تكافئ لو(أ × ب)؟',
          en: 'Which expression is equivalent to log(a · b)?',
        },
        options: [
          { ar: 'لو(أ) × لو(ب)', en: 'log(a) · log(b)' },
          { ar: 'لو(أ) + لو(ب)', en: 'log(a) + log(b)' },
          { ar: 'لو(أ) − لو(ب)', en: 'log(a) − log(b)' },
          { ar: 'لو(أ) ÷ لو(ب)', en: 'log(a) ÷ log(b)' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'من خصائص اللوغاريتمات تحويل ضرب المقادير إلى جمع لوغاريتماتها.',
          en: 'The product rule for logarithms turns multiplication into addition.',
        },
      },
      {
        id: 'sec-q-math-4',
        prompt: {
          ar: 'متى تكون المصفوفة "مربعة"؟',
          en: 'When is a matrix classified as a square matrix?',
        },
        options: [
          { ar: 'عندما تكون جميع عناصرها متساوية', en: 'When all entries are equal' },
          { ar: 'عندما يتساوى عدد الصفوف مع عدد الأعمدة', en: 'When rows equal columns' },
          { ar: 'عندما تكون عناصرها أصفارًا', en: 'When all entries are zero' },
          { ar: 'عندما تحتوي على صف واحد فقط', en: 'When it has only one row' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'المصفوفة المربعة هي من الرتبة n × n أي يتساوى فيها عدد الصفوف والأعمدة.',
          en: 'A square matrix has dimensions n × n, with the same number of rows and columns.',
        },
      },
    ],
    english: [
      {
        id: 'sec-q-en-1',
        prompt: {
          ar: 'اختر الكلمة الأكاديمية الأنسب: "Scientists test a ____ through experiments."',
          en: 'Choose the best academic word: "Scientists test a ____ through experiments."',
        },
        options: [
          { ar: 'hypothesis', en: 'hypothesis' },
          { ar: 'souvenir', en: 'souvenir' },
          { ar: 'recipe', en: 'recipe' },
          { ar: 'excuse', en: 'excuse' },
        ],
        correctOptionIndex: 0,
        explanation: {
          ar: 'hypothesis تعني فرضية علمية قابلة للاختبار والتحقق عبر التجارب.',
          en: 'A hypothesis is a testable proposed explanation verified by experiments.',
        },
      },
      {
        id: 'sec-q-en-2',
        prompt: {
          ar: 'ما معنى الفعل الأكاديمي "evaluate"؟',
          en: 'What does it mean to "evaluate" an argument?',
        },
        options: [
          { ar: 'تجاهل الفكرة تمامًا', en: 'Ignore it completely' },
          { ar: 'تقييمها وفق معايير وأدلة', en: 'Judge its value using clear criteria' },
          { ar: 'نسخها حرفيًا', en: 'Copy it word for word' },
          { ar: 'ترجمتها فقط', en: 'Translate it only' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'evaluate تعني إصدار حكم علمي مبني على الأدلة والمعايير الواضحة.',
          en: 'To evaluate means to assess strength or quality using evidence and criteria.',
        },
      },
      {
        id: 'sec-q-en-3',
        prompt: {
          ar: 'أكمل الجملة الشرطية: "If we ____ earlier, we would have caught the train."',
          en: 'Complete the conditional: "If we ____ earlier, we would have caught the train."',
        },
        options: [
          { ar: 'leave', en: 'leave' },
          { ar: 'had left', en: 'had left' },
          { ar: 'will leave', en: 'will leave' },
          { ar: 'leaving', en: 'leaving' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'في الشرط من النوع الثالث نستخدم الماضي التام (had + V3) في جملة الشرط.',
          en: 'Third conditionals pair "had + past participle" with "would have + past participle".',
        },
      },
      {
        id: 'sec-q-en-4',
        prompt: {
          ar: 'أي كلمة تعني "تطوير أفكار أو حلول جديدة تضيف قيمة"؟',
          en: 'Which noun refers to introducing new ideas or solutions that create value?',
        },
        options: [
          { ar: 'innovation', en: 'innovation' },
          { ar: 'hesitation', en: 'hesitation' },
          { ar: 'repetition', en: 'repetition' },
          { ar: 'delay', en: 'delay' },
        ],
        correctOptionIndex: 0,
        explanation: {
          ar: 'innovation تعني الابتكار وتطوير حلول متقدمة تضيف أثرًا إيجابيًا.',
          en: '"Innovation" means introducing original methods, products, or ideas.',
        },
      },
    ],
    arabic: [
      {
        id: 'sec-q-ar-1',
        prompt: {
          ar: 'كم عدد أركان التشبيه التام؟',
          en: 'How many elements make up a complete Arabic simile (التشبيه التام)?',
        },
        options: [
          { ar: 'ركنان', en: 'Two' },
          { ar: 'ثلاثة أركان', en: 'Three' },
          { ar: 'أربعة أركان', en: 'Four' },
          { ar: 'خمسة أركان', en: 'Five' },
        ],
        correctOptionIndex: 2,
        explanation: {
          ar: 'الأركان الأربعة هي: المشبه، المشبه به، أداة التشبيه، ووجه الشبه.',
          en: 'The four parts are the tenor, vehicle, comparison tool, and shared trait.',
        },
      },
      {
        id: 'sec-q-ar-2',
        prompt: {
          ar: 'في عبارة "ابتسمتِ الشمسُ لنا"، ما نوع الصورة البلاغية؟',
          en: 'What rhetorical figure appears in "ابتسمتِ الشمسُ" (The sun smiled)?',
        },
        options: [
          { ar: 'استعارة مكنية', en: 'Implicit metaphor (استعارة مكنية)' },
          { ar: 'جناس تام', en: 'Complete paronomasia (جناس تام)' },
          { ar: 'طباق', en: 'Antithesis (طباق)' },
          { ar: 'تمييز', en: 'Specification (تمييز)' },
        ],
        correctOptionIndex: 0,
        explanation: {
          ar: 'شُبّهت الشمس بإنسان فحُذف المشبه به ورُمز إليه بصفة من لوازمه (الابتسام).',
          en: 'The human vehicle is omitted and hinted through the verb "smiled".',
        },
      },
      {
        id: 'sec-q-ar-3',
        prompt: {
          ar: 'ما الجناس التام؟',
          en: 'What defines complete paronomasia (الجناس التام)?',
        },
        options: [
          { ar: 'تضاد كلمتين في المعنى', en: 'Two words with opposite meanings' },
          { ar: 'اتفاق لفظين شكلًا ونطقًا واختلافهما معنىً', en: 'Identical form and sound with different meanings' },
          { ar: 'تكرار الكلمة بنفس المعنى', en: 'Repeating a word with the same meaning' },
          { ar: 'انتهاء جملتين بنفس الحرف', en: 'Rhyming sentence endings' },
        ],
        correctOptionIndex: 1,
        explanation: {
          ar: 'في الجناس التام تتطابق الكلمتان في الحروف والحركات ويختلف المعنى.',
          en: 'Complete paronomasia pairs two words alike in letters and pronunciation but distinct in meaning.',
        },
      },
      {
        id: 'sec-q-ar-4',
        prompt: {
          ar: 'ما وظيفة التمييز في الجملة العربية؟',
          en: 'What is the function of تمييز (specification) in Arabic grammar?',
        },
        options: [
          { ar: 'إزالة الغموض عن مفرد أو جملة قبله', en: 'Clarifying an ambiguous quantity or statement' },
          { ar: 'ربط جملتين متضادتين', en: 'Joining two contrasting clauses' },
          { ar: 'توكيد الفعل الماضي', en: 'Emphasizing a past verb' },
          { ar: 'بناء الفعل للمجهول', en: 'Making a verb passive' },
        ],
        correctOptionIndex: 0,
        explanation: {
          ar: 'التمييز اسم نكرة منصوب يوضح المقصود من اسم مبهم أو جملة سابقة.',
          en: 'تمييز is an indefinite accusative noun that removes ambiguity from a preceding phrase.',
        },
      },
    ],
    science: [
      {
        id: 'sec-q-sci-1',
        prompt: {
          ar: 'بحسب قانون أوم، إذا كانت المقاومة 5 أوم والتيار 2 أمبير، فما فرق الجهد؟',
          en: 'By Ohm’s Law, if resistance is 5 Ω and current is 2 A, what is the voltage?',
        },
        options: [
          { ar: '2.5 فولت', en: '2.5 V' },
          { ar: '7 فولت', en: '7 V' },
          { ar: '10 فولت', en: '10 V' },
          { ar: '25 فولت', en: '25 V' },
        ],
        correctOptionIndex: 2,
        explanation: {
          ar: 'فرق الجهد V = I × R = 2 × 5 = 10 فولت.',
          en: 'Voltage V = I × R = 2 × 5 = 10 volts.',
        },
      },
      {
        id: 'sec-q-sci-2',
        prompt: {
          ar: 'ماذا يعني محلول ذو رقم هيدروجيني pH = 3؟',
          en: 'How is a solution with pH = 3 classified?',
        },
        options: [
          { ar: 'حمضي', en: 'Acidic' },
          { ar: 'متعادل', en: 'Neutral' },
          { ar: 'قاعدي', en: 'Basic' },
          { ar: 'ملحي متعادل', en: 'Neutral salt' },
        ],
        correctOptionIndex: 0,
        explanation: {
          ar: 'المحاليل الأقل من 7 حمضية، وعند 7 متعادلة، والأكبر من 7 قاعدية.',
          en: 'Values below 7 are acidic, 7 is neutral, and above 7 are basic.',
        },
      },
      {
        id: 'sec-q-sci-3',
        prompt: {
          ar: 'ما القوة المحصلة اللازمة لتسريع جسم كتلته 4 كجم بمعدل 3 م/ث²؟',
          en: 'What net force accelerates a 4 kg object at 3 m/s²?',
        },
        options: [
          { ar: '1.3 نيوتن', en: '1.3 N' },
          { ar: '7 نيوتن', en: '7 N' },
          { ar: '12 نيوتن', en: '12 N' },
          { ar: '16 نيوتن', en: '16 N' },
        ],
        correctOptionIndex: 2,
        explanation: {
          ar: 'بحسب قانون نيوتن الثاني: F = m × a = 4 × 3 = 12 نيوتن.',
          en: 'By Newton’s second law: F = m × a = 4 × 3 = 12 N.',
        },
      },
      {
        id: 'sec-q-sci-4',
        prompt: {
          ar: 'أي قاعدة نيتروجينية ترتبط بالقاعدة (A) في شريط الحمض النووي DNA؟',
          en: 'In a DNA double helix, which nitrogenous base pairs with Adenine (A)?',
        },
        options: [
          { ar: 'السيتوسين (C)', en: 'Cytosine (C)' },
          { ar: 'الجوانين (G)', en: 'Guanine (G)' },
          { ar: 'الثايمين (T)', en: 'Thymine (T)' },
          { ar: 'الأدينين (A)', en: 'Adenine (A)' },
        ],
        correctOptionIndex: 2,
        explanation: {
          ar: 'في جزيء DNA ترتبط A دائمًا مع T، وترتبط C مع G.',
          en: 'In DNA base pairing, A always pairs with T and C pairs with G.',
        },
      },
    ],
  },
};

export function getStarterQuizQuestions(stageId: StageId, subjectId: SubjectId): QuizQuestionItem[] {
  return STARTER_QUIZZES[stageId][subjectId];
}
