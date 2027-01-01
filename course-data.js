window.ALP_MASTER_COURSE = {
  levels: [
    { id: 'A1', name: 'المستوى 1 • A1: تأسيس الأذن من الصفر (5 محاضرات)', color: '#10b981', desc: 'فك شفرة الحروف المختفية، المتحركات، الأرقام، والأسعار بسرعة الأمريكي' },
    { id: 'A2', name: 'المستوى 2 • A2: إيقاع الجملة وأسئلة الشارع (5 محاضرات)', color: '#f5c542', desc: 'اختصارات الأفلام، الـ Glottal T، الـ R/L الأمريكي، الأزمنة والأسئلة السريعة' },
    { id: 'B1', name: 'المستوى 3 • B1: طلاقة الشارع والأفلام (5 محاضرات)', color: '#38bdf8', desc: 'تفاعل الأصوات، تعبيرات الشارع، فهم الأفلام بدون ترجمة، النبرة والـ Phrasal Verbs' },
    { id: 'B2+', name: 'المستوى 4 • B2+: الاحتراف والشغل والكول سنتر (5 محاضرات)', color: '#a855f7', desc: 'الاجتماعات الريموت، لقط الأرقام وNATO، البودكاست السريع، اللهجات، وإنترفيو الكول سنتر' }
  ],
  lectures: [
    /* ===================== LEVEL 1: A1 (5 Lectures) ===================== */
    {
      id: 'l1', num: 1, level: 'A1', free: true,
      shortTitle: 'سر الـ Flap T والدمج',
      title: 'المحاضرة 1: سر اختفاء الحروف (Flap T & Reductions)',
      sub: 'A1 • مجانية بالكامل • 4 لوحات مشروحة على السبورة الحية',
      scenes: [
        {
          label: '1. المقدمة', audio: 'audio/course/l1_s1.mp3',
          strokes: [
            { t: 0.5, dur: 2.2, type: 'header', text: 'المحاضرة 1: ليه مش بتفهم الأمريكان؟' },
            { t: 5.5, dur: 2.4, type: 'note', text: 'السبب: إنجليزي الكتب ≠ الكلام المتصل (Connected Speech)', color: '#fbbf24' },
            { t: 16.0, dur: 2.6, type: 'pair', book: 'What are you doing?', street: "Whatcha doin'?", ar: '4 كلمات بتدوب في صوتين بس!' },
            { t: 23.0, dur: 2.5, type: 'pair', book: 'Did you eat yet?', street: 'Jeet yet?', ar: 'حروف كاملة بتختفي في الكلام السريع' },
            { t: 28.0, dur: 2.2, type: 'box', text: 'النهاردة هنفك أول سرّين هيغيّروا ودنك للأبد!' }
          ]
        },
        {
          label: '2. Flap T', audio: 'audio/course/l1_s2.mp3',
          strokes: [
            { t: 0.4, dur: 2.2, type: 'header', text: 'السر 1: قاعدة الـ Flap T (T ➔ D خفيفة)' },
            { t: 6.0, dur: 2.5, type: 'note', text: 'أي T بين حرفين متحركين = دال سريعة خفيفة', color: '#6ee7b7' },
            { t: 15.0, dur: 2.4, type: 'pair', book: 'water / better / little', street: 'wader / bedder / liddle', ar: 'التي اتحولت لدال خفيفة جداً' },
            { t: 26.0, dur: 2.6, type: 'pair', book: 'What a great idea', street: 'Whadda great idea', ar: 'بتحصل كمان بين كلمتين ورا بعض!' },
            { t: 33.5, dur: 2.5, type: 'pair', book: 'Get out of here', street: 'Ged oudda here', ar: 'كررها بصوت عالي ورا الأستاذ دلوقتي' }
          ]
        },
        {
          label: '3. الدمج', audio: 'audio/course/l1_s3.mp3',
          strokes: [
            { t: 0.4, dur: 2.2, type: 'header', text: 'السر 2: الدمج السريع (Reductions)' },
            { t: 11.0, dur: 2.6, type: 'pair', book: 'What are you doing?', street: "Whatcha doin'?", ar: 'أسهل وأسرع حركة للسان الأمريكي' },
            { t: 20.0, dur: 2.4, type: 'pair', book: 'going to / want to', street: 'gonna / wanna', ar: 'بتتقال كده في 95% من الكلام اليومي' },
            { t: 26.5, dur: 2.0, type: 'pair', book: 'got to', street: 'gotta', ar: 'لازم / مضطر' },
            { t: 31.5, dur: 3.0, type: 'box', text: 'تحدي: "I gotta go, I wanna grab some wader."' }
          ]
        },
        {
          label: '4. الملخص', audio: 'audio/course/l1_s4.mp3',
          strokes: [
            { t: 0.4, dur: 2.0, type: 'header', text: 'ملخص المحاضرة الأولى 🎯' },
            { t: 4.5, dur: 2.2, type: 'note', text: '1) Flap T: water ➔ wader | what a ➔ whadda', color: '#fbbf24' },
            { t: 9.5, dur: 2.2, type: 'note', text: '2) Reductions: gonna / wanna / gotta / whatcha', color: '#6ee7b7' },
            { t: 14.5, dur: 2.2, type: 'box', text: 'انقل لتبويب الإملاء والاختبار فوق لتثبيت الدرس!' }
          ]
        }
      ],
      dictation: [
        { street: 'Whadda great idea!', answer: 'what a great idea', hint: 'فك Whadda لأصلها (4 كلمات)' },
        { street: 'I wanna grab some water', answer: 'i want to grab some water', hint: 'اكتب الجملة كاملة بدون اختصار' }
      ],
      quiz: [
        { q: '1) لما أمريكي يقول بسرعة "Whadda great idea" يقصد:', opts: ['What a great idea', 'Where is the idea', 'Why a great idea'], ans: 0, rule: 'What a ➔ Whadda (Flap T)' },
        { q: '2) حرف الـ T في "water" بيتنطق في الأمريكي كأنه:', opts: ['T تقيلة واضحة', 'دال سريعة خفيفة (Flap T)', 'حرف S'], ans: 1, rule: 'water ➔ wader (Flap T)' },
        { q: '3) "Whatcha doin?" أصلها:', opts: ['What are you doing?', 'Where are you going?', 'Who are you calling?'], ans: 0, rule: 'What are you ➔ Whatcha' }
      ]
    },
    {
      id: 'l2', num: 2, level: 'A1', free: false,
      shortTitle: 'الربط واختفاء H و T',
      title: 'المحاضرة 2: ربط الكلمات، اختفاء H، والتي الصامتة',
      sub: 'A1 • 3 أسرار للسرعة الأمريكية على السبورة الحية',
      audio: 'audio/course/l2.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 2: الربط + اختفاء H + Silent T' },
        { t: 12.0, dur: 2.8, type: 'pair', book: 'check it out / turn it off', street: 'chekidaout / turnidoff', ar: '1) ربط الساكن بالمتحرك = كلمة واحدة!' },
        { t: 28.0, dur: 2.8, type: 'pair', book: 'tell him / ask her / give them', street: 'tellim / asker / givem', ar: '2) اختفاء حرف الـ H في الضمائر' },
        { t: 43.0, dur: 2.6, type: 'note', text: 'مثال: Callim an tellim I saw-er!', color: '#fbbf24' },
        { t: 52.0, dur: 2.8, type: 'pair', book: 'internet / interview / twenty', street: 'innernet / innerview / twenny', ar: '3) سقوط الـ T بعد حرف N + I dunno!' }
      ],
      dictation: [
        { street: "Callim an' tellim I saw-er", answer: 'call him and tell him i saw her', hint: 'رجّع حروف الـ H المختفية' },
        { street: 'I dunno where it is', answer: 'i do not know where it is', alt: "i don't know where it is", hint: 'فك I dunno' }
      ],
      quiz: [
        { q: '1) لما تسمع "Tellim to wait" المقصود:', opts: ['Tell him to wait', 'Tell them to wait', 'Tell me to wait'], ans: 0, rule: 'Tell him ➔ Tellim (اختفاء H)' },
        { q: '2) الأمريكان غالباً بينطقوا كلمة "interview" إزاي؟', opts: ['إنترفيو بـ T تقيلة', 'innerview (بتسقط الـ T)', 'underview'], ans: 1, rule: 'Silent T after N: interview ➔ innerview' },
        { q: '3) جملة "Chekidaout" أصلها:', opts: ['Check it out', 'Take it out', 'Shake it out'], ans: 0, rule: 'Linking: check it out ➔ chekidaout' }
      ]
    },
    {
      id: 'l3', num: 3, level: 'A1', free: false,
      shortTitle: 'Weak Forms & Can/Can\'t',
      title: 'المحاضرة 3: الكلمات الضعيفة والفرق السري بين Can و Can\'t',
      sub: 'A1 • حل المشكلة اللي بتغلط 95% من العرب',
      audio: 'audio/course/l3.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 3: الـ Weak Forms & Can vs Can\'t' },
        { t: 16.0, dur: 2.6, type: 'pair', book: 'cup of coffee / kind of', street: 'cuppa coffee / kinda', ar: 'كلمة of بتتحول لصوت قصير جداً (a)' },
        { t: 28.0, dur: 2.6, type: 'pair', book: 'rock and roll / bread and butter', street: "rock 'n roll / bread 'n budder", ar: 'كلمة and بتتحول لحرف N خفيف' },
        { t: 38.0, dur: 2.4, type: 'pair', book: 'wait for me', street: 'wait fer me', ar: 'كلمة for بتتسمع fer' },
        { t: 50.0, dur: 3.0, type: 'box', text: 'السر: I kn do it (سريعة=CAN) ≠ I CAN\'T do it (طويلة ومضغوطة)' }
      ],
      dictation: [
        { street: 'I want a cuppa coffee', answer: 'i want a cup of coffee', hint: 'فك cuppa لأصلها' },
        { street: 'Wait fer me', answer: 'wait for me', hint: 'فك fer لأصلها' }
      ],
      quiz: [
        { q: '1) إزاي تفرق في السمع الأمريكي بين I can و I can\'t؟', opts: ['حرف الـ T دايماً واضح جداً', 'can مخطوفة وسريعة (kn)، و can\'t طويلة ومضغوطة', 'مفيش فرق'], ans: 1, rule: 'Can (kn سريعة) vs Can\'t (مضغوطة وطويلة)' },
        { q: '2) "Cuppa coffee" أصلها:', opts: ['Cup of coffee', 'Couple of coffees', 'Keep a coffee'], ans: 0, rule: 'cup of ➔ cuppa' },
        { q: '3) كلمة "and" في "rock \'n roll" بتتسمع:', opts: ['كاملة أند', 'حرف N خفيف بس', 'بتتحول لـ or'], ans: 1, rule: 'and ➔ \'n' }
      ]
    },
    {
      id: 'l4', num: 4, level: 'A1', free: false,
      shortTitle: 'المتحركات القصيرة والطويلة',
      title: 'المحاضرة 4: الأصوات المتحركة المخادعة (Short vs Long Vowels)',
      sub: 'A1 • الفرق السمعي بين ship/sheep و live/leave و full/fool',
      audio: 'audio/course/a1_vowels.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 4: المتحركات القصيرة vs الطويلة 🔤' },
        { t: 13.0, dur: 2.8, type: 'pair', book: 'ship / live (قصيرة مخطوفة)', street: 'sheep / leave (طويلة مشدودة)', ar: 'الفرق في طول الصوت وشد الشفايف!' },
        { t: 29.0, dur: 2.6, type: 'pair', book: 'full (مرتاحة قصيرة)', street: 'fool (طويلة مضمومة)', ar: 'full = مليان | fool = أحمق' },
        { t: 39.0, dur: 2.6, type: 'pair', book: 'bit (شوية)', street: 'beat (يغلب / إيقاع)', ar: 'أكتر كلمتين بيتلخبطوا في السمع' },
        { t: 48.0, dur: 2.8, type: 'box', text: 'الـ A المفتوحة (cat / man / fast) ≠ الـ E القصيرة (men / bed)' }
      ],
      dictation: [
        { street: 'I live here and I will leave soon', answer: 'i live here and i will leave soon', hint: 'اكتب الجملة بالفرق بين live و leave' }
      ],
      quiz: [
        { q: '1) الفرق السمعي بين "ship" و "sheep" هو:', opts: ['ship قصيرة ومخطوفة و sheep طويلة ومشدودة', 'نفس النطق تماماً', 'الفرق في حرف P'], ans: 0, rule: 'Short /ɪ/ (ship/live) vs Long /iː/ (sheep/leave)' },
        { q: '2) لما أمريكي يقول "I\'m full" بصوت قصير ومرتاح يقصد:', opts: ['أنا أحمق', 'أنا شبعان / مليان', 'أنا ماشي'], ans: 1, rule: 'full (short) ≠ fool (long)' },
        { q: '3) حرف الـ A في "man / cat" في الأمريكي بيكون:', opts: ['مضموم', 'مفتوح وواضح عكس men / bed', 'صامت'], ans: 1, rule: 'Open American /æ/ (man/cat) vs /ɛ/ (men/bed)' }
      ]
    },
    {
      id: 'l5', num: 5, level: 'A1', free: false,
      shortTitle: 'الأرقام والوقت والأسعار',
      title: 'المحاضرة 5: الأرقام والوقت والأسعار بسرعة الشارع (ختام A1)',
      sub: 'A1 • 15 vs 50 + الأسعار (bucks) + الوقت اليومي',
      audio: 'audio/course/a1_time.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 5: الأرقام والوقت والأسعار 💵' },
        { t: 13.0, dur: 2.8, type: 'pair', book: 'fifTEEN (الضغط في الآخر)', street: 'FIFty (الضغط في الأول)', ar: 'نفس القاعدة: 14/40 و 16/60!' },
        { t: 28.0, dur: 2.8, type: 'pair', book: '$19.99 / 5 dollars', street: 'nineteen ninety-nine / five bucks', ar: 'buck = دولار في الشارع الأمريكي' },
        { t: 45.0, dur: 2.8, type: 'pair', book: '3:15 / 2:45 / 3:30', street: 'quarter after 3 / quarter to 3 / 3:30', ar: 'الوقت في المحادثات اليومية السريعة' },
        { t: 56.0, dur: 2.4, type: 'box', text: '🎉 حل الاختبار لتقفيل المستوى الأول A1 بالكامل!' }
      ],
      dictation: [
        { street: 'It costs five bucks', answer: 'it costs five bucks', hint: 'اكتب الجملة الأمريكية للسعر' }
      ],
      quiz: [
        { q: '1) إزاي تفرق في السمع بين fifteen (15) و fifty (50)؟', opts: ['fifteen الضغط في الآخر و fifty الضغط في الأول', 'مفيش فرق', 'الضغط دايماً في الأول'], ans: 0, rule: 'fifTEEN (stress end) vs FIFty (stress start)' },
        { q: '2) لما كاشير أمريكي يقولك "That\'s ten bucks" يقصد:', opts: ['عشرة صناديق', 'عشرة دولار', 'عشرة دقايق'], ans: 1, rule: 'buck = dollar in American slang' },
        { q: '3) "Quarter to three" يعني الساعة كام؟', opts: ['تلاتة وربع', 'تلاتة إلا ربع (2:45)', 'تلاتة ونص'], ans: 1, rule: 'quarter to 3 = 2:45 | quarter after 3 = 3:15' }
      ]
    },

    /* ===================== LEVEL 2: A2 (5 Lectures) ===================== */
    {
      id: 'l6', num: 6, level: 'A2', free: false,
      shortTitle: 'Coulda / Shoulda / Outta',
      title: 'المحاضرة 6: اختصارات الأفلام (Coulda / Shoulda / Woulda)',
      sub: 'A2 • مفتاح فهم الأفلام والمسلسلات الأمريكية',
      audio: 'audio/course/l4.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 6: لغة الأفلام الحقيقية 🎬' },
        { t: 15.0, dur: 2.8, type: 'pair', book: 'should have / could have / would have', street: 'shoulda / coulda / woulda', ar: 'كلمة have بتدوب لصوت "أه" خفيف!' },
        { t: 33.0, dur: 2.6, type: 'pair', book: 'out of / a lot of / sort of', street: 'outta / alotta / sorta', ar: "مثال: I'm outta here = أنا ماشي!" },
        { t: 46.0, dur: 2.4, type: 'pair', book: 'give me / let me', street: 'gimme / lemme', ar: 'اختصارات يومية في كل مكالمة' },
        { t: 54.0, dur: 3.0, type: 'box', text: '"Lemme tell ya, you shoulda been there, it was alotta fun!"' }
      ],
      dictation: [
        { street: 'You shoulda told me', answer: 'you should have told me', hint: 'فك shoulda لأصلها' },
        { street: 'Lemme check that', answer: 'let me check that', hint: 'فك Lemme لأصلها' }
      ],
      quiz: [
        { q: '1) "I\'m outta here" معناها:', opts: ['أنا خارج من هنا / ماشي', 'أنا قاعد هنا', 'أنا وصلت دلوقتي'], ans: 0, rule: 'out of ➔ outta' },
        { q: '2) "You shoulda been there" أصلها:', opts: ['You should have been there', 'You should go there', 'You shall be there'], ans: 0, rule: 'should have ➔ shoulda' },
        { q: '3) "Gimme a second" أصلها:', opts: ['Give me a second', 'Get me a second', 'Go in a second'], ans: 0, rule: 'give me ➔ gimme' }
      ]
    },
    {
      id: 'l7', num: 7, level: 'A2', free: false,
      shortTitle: 'الـ Glottal T الحنجرية',
      title: 'المحاضرة 7: الوقفة الحنجرية السرية (Glottal T)',
      sub: 'A2 • الصوت اللي محدش بيشرحه في المدارس',
      audio: 'audio/course/l5_glottal.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 7: الـ Glottal T (الوقفة الحنجرية)' },
        { t: 10.0, dur: 2.6, type: 'note', text: 'لما T تيجي قبل N في آخر الكلمة: بتتحبس في الزور!', color: '#fbbf24' },
        { t: 21.0, dur: 2.8, type: 'pair', book: 'mountain / button / certain', street: "mou'n / bu'n / cer'n", ar: 'وقف النفس نص ثانية وانطق الـ N فوراً' },
        { t: 31.0, dur: 2.5, type: 'pair', book: 'important', street: "impor'n", ar: 'أكتر كلمة بتتسمع غلط في الاجتماعات!' },
        { t: 38.0, dur: 2.8, type: 'pair', book: 'that man / hot dog', street: "tha' man / ho' dog", ar: 'T في آخر الكلمة قبل ساكن بتتحبس بدون هوا' }
      ],
      dictation: [
        { street: "It's an impor'n mou'n", answer: "it's an important mountain", alt: 'it is an important mountain', hint: 'رجّع حروف الـ T المحبوسة' }
      ],
      quiz: [
        { q: '1) كلمة "mountain" في النطق الأمريكي اليومي بتتسمع:', opts: ['ماونتن بـ T واضحة', "mou'n (وقفة حنجرية بدون T)", 'مونت'], ans: 1, rule: "Glottal T: mountain ➔ mou'n" },
        { q: '2) "button" و "important" مشتركين في إيه؟', opts: ['الـ T قبل الـ N بتتحول لوقفة حنجرية', 'الـ T بتتحول لـ S', 'مفيش علاقة'], ans: 0, rule: 'T before N = Glottal Stop' },
        { q: '3) في جملة "hot dog" حرف الـ T:', opts: ['بيطلع بهوا قوي', "بيتحبس في الحلق بدون هوا (ho' dog)", 'بيتحول لـ R'], ans: 1, rule: 'Final T before consonant is held' }
      ]
    },
    {
      id: 'l8', num: 8, level: 'A2', free: false,
      shortTitle: 'American R & Dark L',
      title: 'المحاضرة 8: سر حرف الـ R الأمريكي والـ Dark L',
      sub: 'A2 • ليه كلمات زي world و girl بتتلخبط في الودن؟',
      audio: 'audio/course/l6_rl.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 8: American R + Dark L' },
        { t: 13.0, dur: 2.8, type: 'note', text: '1) American R: اللسان يرجع لورا بدون لمس سقف البق!', color: '#6ee7b7' },
        { t: 23.0, dur: 2.4, type: 'pair', book: 'really / right / car', street: 'r-eally / r-ight / ca-r', ar: 'عمره ما بيلف زي الراء العربي' },
        { t: 31.0, dur: 2.8, type: 'pair', book: 'feel / world / girl', street: 'fee-ul / wer-uld / ger-ul', ar: '2) Dark L في الآخر بيتنطق عميق بصوت "أو" قبله' },
        { t: 48.0, dur: 3.0, type: 'box', text: 'مثال: "That girl really wants to travel the world."' }
      ],
      dictation: [
        { street: 'That ger-ul wants to travel the wer-uld', answer: 'that girl wants to travel the world', hint: 'اكتب الجملة بالإنجليزي السليم' }
      ],
      quiz: [
        { q: '1) إيه السر في نطق الـ R الأمريكي الصح؟', opts: ['اللسان يضرب سقف البق زي العربي', 'اللسان يرجع لورا من غير ما يلمس سقف البق', 'نطقه زي الواو'], ans: 1, rule: 'American R: tongue curls back without touching roof' },
        { q: '2) لما الـ L تيجي في آخر كلمة زي "feel" بتتسمع:', opts: ['خفيفة جداً', 'عميقة (Dark L) كأنها fee-ul', 'صامتة'], ans: 1, rule: 'Dark L at end of words: feel ➔ fee-ul' },
        { q: '3) كلمة "world" بتتسمع في الأمريكي أقرب لـ:', opts: ['وارلد', 'wer-uld', 'وولد'], ans: 1, rule: 'world ➔ wer-uld (R + Dark L)' }
      ]
    },
    {
      id: 'l9', num: 9, level: 'A2', free: false,
      shortTitle: 'أزمنة الشارع (-ed / \'ve / \'d)',
      title: 'المحاضرة 9: أزمنة الشارع السريعة (-ed و \'ll و \'ve و \'d)',
      sub: 'A2 • إزاي تلقط زمن أي جملة أمريكية من أول ثانية',
      audio: 'audio/course/a2_tenses.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 9: أزمنة الشارع السريعة ⏱️' },
        { t: 15.0, dur: 2.8, type: 'pair', book: 'worked / played / wanted', street: 'workt (T) / playd (D) / want-id', ar: '1) الـ ed بتتقال id بس بعد T أو D!' },
        { t: 33.0, dur: 2.8, type: 'pair', book: 'I will see you / I have been', street: "I'll see ya / I've been", ar: '2) الـ ll والـ v همسات سريعة جداً في الكلام' },
        { t: 48.0, dur: 2.8, type: 'pair', book: "I'd love to vs I'd already left", street: 'I would (مصدر) ≠ I had (تصريف 3)', ar: '3) السياق اللي بعدها بيكشف أصل I\'d فوراً' },
        { t: 60.0, dur: 2.4, type: 'box', text: 'ركّز في صوت آخر الفعل عشان ما تتلخبطش بين الماضي والمضارع!' }
      ],
      dictation: [
        { street: "I'll see ya tomorrow", answer: 'i will see you tomorrow', alt: "i'll see you tomorrow", hint: 'فك الاختصار لإنجليزي سليم' }
      ],
      quiz: [
        { q: '1) كلمة "worked" في الماضي الأمريكي بتتنطق آخرها بصوت:', opts: ['work-id', 'workt (صوت T)', 'work-ed طويلة'], ans: 1, rule: '-ed after k/p/s/f = /t/ (worked ➔ workt)' },
        { q: '2) في جملة "I\'d already left"، اختصار I\'d أصله:', opts: ['I would', 'I had (لأن بعدها تصريف تالت)', 'I did'], ans: 1, rule: "I'd + V3 = I had | I'd + base verb = I would" },
        { q: '3) إمتى الـ -ed بتتنطق "id" واضحة؟', opts: ['بعد حرف T أو D بس (wanted / needed)', 'في كل الأفعال', 'بعد حرف K'], ans: 0, rule: '-ed = /ɪd/ only after T or D' }
      ]
    },
    {
      id: 'l10', num: 10, level: 'A2', free: false,
      shortTitle: 'أسئلة الشارع السريعة',
      title: 'المحاضرة 10: أسرع 5 أسئلة في الشارع الأمريكي (ختام A2)',
      sub: 'A2 • Howzit goin / Whaddaya think / Wheredja go',
      audio: 'audio/course/a2_questions.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 10: أسرع 5 أسئلة أمريكية ❓' },
        { t: 13.0, dur: 2.5, type: 'pair', book: "How's it going?", street: "Howzit goin'?", ar: '1) إزيك وأخبارك إيه؟' },
        { t: 21.0, dur: 2.5, type: 'pair', book: 'What do you think?', street: 'Whaddaya think?', ar: '2) إيه رأيك؟' },
        { t: 28.0, dur: 2.5, type: 'pair', book: 'Where did you go?', street: 'Wheredja go?', ar: '3) روحت فين؟' },
        { t: 35.0, dur: 2.8, type: 'pair', book: 'Do you want to... / Are you ready?', street: 'Wanna grab lunch? / You ready? ↗', ar: '4 و 5) حذف الفعل المساعد والاعتماد على نبرة السؤال ↗' }
      ],
      dictation: [
        { street: 'Whaddaya think?', answer: 'what do you think', hint: 'فك Whaddaya لأصلها (4 كلمات)' }
      ],
      quiz: [
        { q: '1) لما أمريكي يسألك بسرعة "Wheredja go?" يقصد:', opts: ['Where did you go?', 'Where are you going?', 'When did you go?'], ans: 0, rule: 'Where did you ➔ Wheredja' },
        { q: '2) "Howzit goin\'?" معناها:', opts: ['رايح فين؟', 'إزيك / الدنيا ماشية إزاي؟', 'الساعة كام؟'], ans: 1, rule: "How's it going? ➔ Howzit goin'?" },
        { q: '3) في الشارع الأمريكي، بدل "Do you want to grab lunch?" غالباً بيقولوا:', opts: ['Wanna grab lunch?', 'Wanting lunch?', 'Do grab lunch?'], ans: 0, rule: 'Casual US questions drop "Do you"' }
      ]
    },

    /* ===================== LEVEL 3: B1 (5 Lectures) ===================== */
    {
      id: 'l11', num: 11, level: 'B1', free: false,
      shortTitle: 'تفاعلات D+Y و T+Y',
      title: 'المحاضرة 11: المعادلة السرية (D+Y ➔ J | T+Y ➔ CH)',
      sub: 'B1 • سر فهم الأسئلة السريعة في المحادثات',
      audio: 'audio/course/l7_palatal.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 11: معادلة D+Y و T+Y ⚡' },
        { t: 13.0, dur: 2.8, type: 'pair', book: 'did you / could you / would you', street: 'dija / couja / wouja', ar: 'المعادلة 1: D + Y = صوت J' },
        { t: 25.0, dur: 2.2, type: 'note', text: 'مثال: Dija see that? (شفت ده؟)', color: '#fbbf24' },
        { t: 30.0, dur: 2.8, type: 'pair', book: "don't you / got you / meet you", street: 'dontcha / gotcha / meetcha', ar: 'المعادلة 2: T + Y = صوت CH (تش)' },
        { t: 44.0, dur: 2.8, type: 'box', text: 'جملة الشارع: "Gotcha! Couja call me later?"' }
      ],
      dictation: [
        { street: 'Couja call me later?', answer: 'could you call me later', hint: 'فك Couja لأصلها' },
        { street: 'Nice to meetcha', answer: 'nice to meet you', hint: 'فك meetcha لأصلها' }
      ],
      quiz: [
        { q: '1) لما تسمع "Dija see that?" معناها:', opts: ['Did you see that?', 'Do you see that?', 'Can you see that?'], ans: 0, rule: 'Did you ➔ Dija (D+Y=J)' },
        { q: '2) "Gotcha!" أصلها:', opts: ['Got you! (فهمتك / مسكتك)', 'Go out', 'Good job'], ans: 0, rule: 'Got you ➔ Gotcha (T+Y=CH)' },
        { q: '3) "Wouja help me?" أصلها:', opts: ['Will you help me?', 'Would you help me?', 'Why help me?'], ans: 1, rule: 'Would you ➔ Wouja' }
      ]
    },
    {
      id: 'l12', num: 12, level: 'B1', free: false,
      shortTitle: 'أهم 6 تعبيرات شارع',
      title: 'المحاضرة 12: تعبيرات الشارع الأمريكي اليومية (Idioms)',
      sub: 'B1 • الكلمات اللي بتسمعها كل يوم في الأفلام والشغل',
      audio: 'audio/course/l8_idioms.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 12: أهم 6 Idioms يومية 🔥' },
        { t: 13.0, dur: 2.4, type: 'pair', book: 'My bad / No biggie', street: 'غلطتي / ولا يهمك', ar: 'اعتذار ورد سريع بالطريقة الأمريكية' },
        { t: 25.0, dur: 2.4, type: 'pair', book: 'Figure it out', street: 'أحلها / ألاقي حل', ar: "We'll figure it out" },
        { t: 33.0, dur: 2.4, type: 'pair', book: 'Hang in there', street: 'استمر ومتستسلمش', ar: 'للتشجيع في وقت صعب' },
        { t: 41.0, dur: 2.8, type: 'pair', book: 'On the same page / Make sense', street: 'متفقين / كلام منطقي', ar: 'Does that make sense?' }
      ],
      dictation: [
        { street: "We'll figure it out", answer: "we'll figure it out", alt: 'we will figure it out', hint: 'اكتب التعبير الإنجليزي' }
      ],
      quiz: [
        { q: '1) لما زميلك الأمريكي يقولك "My bad!" يقصد:', opts: ['أنت غلطان', 'غلطتي / حقك عليا', 'يومي وحش'], ans: 1, rule: 'My bad = غلطتي / آسف' },
        { q: '2) "We are on the same page" معناها:', opts: ['بنقرأ نفس الكتاب', 'إحنا متفقين وفاهمين بعض', 'إحنا مختلفين'], ans: 1, rule: 'On the same page = متفقين' },
        { q: '3) "Hang in there!" بتتقال لما:', opts: ['تتشجع وتكمل ومتستسلمش', 'تقفل السكة', 'تعلق هدومك'], ans: 0, rule: 'Hang in there = شد حيلك واستمر' }
      ]
    },
    {
      id: 'l13', num: 13, level: 'B1', free: false,
      shortTitle: 'الأفلام بدون ترجمة',
      title: 'المحاضرة 13: فهم الأفلام والبودكاست بدون ترجمة (Shadowing)',
      sub: 'B1 • قاعدة الـ Content Words وطريقة الـ 3 خطوات',
      audio: 'audio/course/l9_movies.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 13: فهم الأفلام بدون ترجمة 🍿' },
        { t: 13.0, dur: 2.6, type: 'note', text: 'أكبر غلطة: الترجمة كلمة بكلمة في دماغك!', color: '#fb7185' },
        { t: 26.0, dur: 2.8, type: 'box', text: 'السر: القط الـ Content Words بس (أسماء + أفعال + صفات)' },
        { t: 45.0, dur: 2.8, type: 'note', text: '1) اسمع بدون ترجمة  ➔  2) اسمع بالنص الإنجليزي', color: '#fbbf24' },
        { t: 62.0, dur: 2.8, type: 'note', text: '3) اقفل النص وقلّد النبرة فوراً (Shadowing 10 دقائق يومياً)', color: '#6ee7b7' }
      ],
      dictation: [
        { street: 'Content Words carry the meaning', answer: 'content words carry the meaning', hint: 'اكتب القاعدة الذهبية' }
      ],
      quiz: [
        { q: '1) إيه أكبر غلطة بتخليك تتوه أثناء سماع فيلم؟', opts: ['التركيز على الفكرة العامة', 'محاولة ترجمة كل كلمة للعربي في دماغك', 'سماع المقطع 3 مرات'], ans: 1, rule: 'وقف الترجمة الفورية والقط Content Words' },
        { q: '2) الكلمات اللي المتحدث بيضغط عليها وبتشيل المعنى هي:', opts: ['حروف الجر', 'الأسماء والأفعال الأساسية والصفات (Content Words)', 'أدوات التعريف'], ans: 1, rule: 'Content Words = Nouns, Main Verbs, Adjectives' },
        { q: '3) في خطوة الـ Shadowing بتعمل إيه؟', opts: ['بتقفل النص وتقلّد الصوت والنبرة في نفس اللحظة', 'بتقرأ بصمت', 'بتشغل ترجمة عربي'], ans: 0, rule: 'Shadowing = تقليد فوري بدون نص' }
      ]
    },
    {
      id: 'l14', num: 14, level: 'B1', free: false,
      shortTitle: 'النبرة والسخرية (Intonation)',
      title: 'المحاضرة 14: النبرة والضغط الصوتي والسخرية (Intonation)',
      sub: 'B1 • المعنى الخفي ورا نغمة الصوت مش الكلمات بس',
      audio: 'audio/course/l13_tone.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 14: النبرة والسخرية (Intonation) 🎭' },
        { t: 15.0, dur: 2.8, type: 'pair', book: 'Yeah, right! (نغمة نازلة)', street: 'آه طبعاً! (سخرية = مش مصدقك)', ar: 'المعنى في نغمة الصوت مش في الكلمة!' },
        { t: 28.0, dur: 2.8, type: 'pair', book: 'Oh, great! ↗ vs ↘', street: 'خبر حلو ↗  |  يا دي المصيبة ↘', ar: 'اتجاه الصوت بيقلب المعنى 180 درجة' },
        { t: 40.0, dur: 2.8, type: 'note', text: "I didn't say HE stole it (حد تاني سرقها)", color: '#fbbf24' },
        { t: 49.0, dur: 2.8, type: 'box', text: "I didn't say he STOLE it (ممكن استلفها مش سرقها!)" }
      ],
      dictation: [
        { street: 'I did not say he stole the money', answer: 'i did not say he stole the money', alt: "i didn't say he stole the money", hint: 'اكتب جملة تغيير المعنى بالضغط' }
      ],
      quiz: [
        { q: '1) لما أمريكي يقول "Yeah, right" بنغمة نازلة وبطيئة يقصد:', opts: ['موافقك تماماً', 'سخرية (مش مصدق كلامك)', 'بيسألك سؤال'], ans: 1, rule: 'Intonation: falling tone on "Yeah, right" = sarcasm' },
        { q: '2) لما يضغط على كلمة STOLE في "I didn\'t say he STOLE it" يقصد:', opts: ['مش هو اللي عمل كده', 'ممكن أخدها بسلف أو طريقة تانية مش سرقة', 'مفيش فلوس أصلاً'], ans: 1, rule: 'Sentence Stress shifts exact implied meaning' },
        { q: '3) إمتى "Oh, great!" بتبقى معناها "يا دي المصيبة"؟', opts: ['لما النبرة تبقى مسطحة أو نازلة لتحت', 'لما النبرة تطلع لفوق بحماس', 'في كل الأحوال'], ans: 0, rule: 'Flat/falling tone turns positive words sarcastic' }
      ]
    },
    {
      id: 'l15', num: 15, level: 'B1', free: false,
      shortTitle: 'أقوى 6 Phrasal Verbs',
      title: 'المحاضرة 15: أقوى 6 Phrasal Verbs في المحادثات والأخبار (ختام B1)',
      sub: 'B1 • التعبيرات اللي بتتكرر في كل بودكاست واجتماع',
      audio: 'audio/course/l15_c1vocab.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 15: أقوى 6 Phrasal Verbs 🔥' },
        { t: 15.0, dur: 2.6, type: 'pair', book: 'Boil down to', street: 'الخلاصة بتتلخص في', ar: 'It boils down to trust' },
        { t: 23.0, dur: 2.6, type: 'pair', book: 'Come across as / Get across', street: 'يبدو كـ / يوصّل الفكرة', ar: 'Did I get my point across?' },
        { t: 39.0, dur: 2.6, type: 'pair', book: 'Call someone out', street: 'يكشف غلطة حد أو ينتقده صراحة', ar: 'شائعة جداً في الأخبار والنقاشات' },
        { t: 47.0, dur: 2.8, type: 'box', text: "Play it by ear (حسب الظروف) • Devil's advocate (الرأي المعارض للاختبار)" }
      ],
      dictation: [
        { street: 'It boils down to trust', answer: 'it boils down to trust', hint: 'اكتب الجملة كما سمعتها' }
      ],
      quiz: [
        { q: '1) "It all boils down to money" معناها:', opts: ['الفلوس بتغلي', 'الموضوع كله بيتلخص في الفلوس', 'مفيش فلوس'], ans: 1, rule: 'Boil down to = يتلخص في' },
        { q: '2) لما حد يقولك "Let\'s play it by ear" يقصد:', opts: ['نسمع مزيكا', 'نمشيها حسب الظروف بدون خطة جامدة', 'نتكلم في التليفون'], ans: 1, rule: 'Play it by ear = نمشيها حسب الظروف' },
        { q: '3) "He comes across as confident" معناها:', opts: ['بيدي انطباع إنه واثق في نفسه', 'جه متأخر', 'عدّى الشارع'], ans: 0, rule: 'Come across as = يبدو / يدي انطباع إنه' }
      ]
    },

    /* ===================== LEVEL 4: B2+ (5 Lectures) ===================== */
    {
      id: 'l16', num: 16, level: 'B2+', free: false,
      shortTitle: 'إنجليزي الشغل والريموت',
      title: 'المحاضرة 16: إنجليزي الاجتماعات والشغل الريموت',
      sub: 'B2+ • أهم 5 عبارات في كل شركة أجنبية',
      audio: 'audio/course/l10_work.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 16: إنجليزي الشغل والاجتماعات 💼' },
        { t: 15.0, dur: 2.6, type: 'pair', book: 'Touch base', street: 'نتواصل نطمن على التطورات', ar: "Let's touch base tomorrow" },
        { t: 25.0, dur: 2.6, type: 'pair', book: 'Loop someone in', street: 'ندخله معانا في الإيميل/الاجتماع', ar: "I'll loop Sarah in" },
        { t: 35.0, dur: 2.6, type: 'pair', book: 'Follow up / Wrap up', street: 'نتابع الموضوع / نختم الاجتماع', ar: "Let's wrap this up" },
        { t: 48.0, dur: 2.6, type: 'box', text: 'Tight deadline = ميعاد تسليم ضيق ومستعجل جداً!' }
      ],
      dictation: [
        { street: "Let's wrap this up", answer: "let's wrap this up", alt: 'let us wrap this up', hint: 'اكتب جملة ختام الاجتماع' }
      ],
      quiz: [
        { q: '1) لما مديرك يقولك "Let\'s touch base tomorrow" يقصد:', opts: ['نلعب ماتش', 'نتواصل بسرعة نتابع آخر التطورات', 'نلغي الشغل'], ans: 1, rule: 'Touch base = تواصل سريع للمتابعة' },
        { q: '2) "I\'ll loop Sarah in" معناها:', opts: ['هطرد سارة', 'هدخل سارة معانا في الإيميل أو الاجتماع', 'هتجاهل سارة'], ans: 1, rule: 'Loop in = إشراك شخص في التواصل' },
        { q: '3) "Let\'s wrap this up" بتتقال إمتى؟', opts: ['في بداية الاجتماع', 'لما نيجي نختم ونخلص الاجتماع', 'وقت الغدا'], ans: 1, rule: 'Wrap up = إنهاء/ختم الاجتماع' }
      ]
    },
    {
      id: 'l17', num: 17, level: 'B2+', free: false,
      shortTitle: 'الأرقام و NATO Spelling',
      title: 'المحاضرة 17: لقط الأرقام السريعة والتهجئة الصوتية (NATO)',
      sub: 'B2+ • خطة النجاة في المكالمات المشوشة',
      audio: 'audio/course/l11_numbers.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 17: الأرقام و NATO Spelling 📞' },
        { t: 14.0, dur: 2.8, type: 'pair', book: '555-234-8901', street: 'double five five • 234 • 89-oh-1', ar: 'إيقاع التليفون الأمريكي: 3 - 3 - 4 | الصفر = Oh' },
        { t: 31.0, dur: 2.8, type: 'pair', book: 'B / P / M / N / S', street: 'Bravo / Papa / Mike / November / Sierra', ar: 'التهجئة الصوتية عشان الخط لو وشوش!' },
        { t: 49.0, dur: 3.0, type: 'box', text: 'إياك تقول What! قول: "Could you please spell that for me?"' },
        { t: 57.0, dur: 2.4, type: 'note', text: 'وللتأكيد: "Let me read that back to confirm."', color: '#6ee7b7' }
      ],
      dictation: [
        { street: 'Could you please spell that for me?', answer: 'could you please spell that for me', hint: 'اكتب جملة طلب التهجئة بأدب' }
      ],
      quiz: [
        { q: '1) إزاي تفرق بين B و P على خط تليفون فيه دوشة؟', opts: ['تعلّي صوتك بس', 'تستخدم NATO: B as in Bravo, P as in Papa', 'تخمن الحرف'], ans: 1, rule: 'NATO: B=Bravo, P=Papa, M=Mike, N=November' },
        { q: '2) رقم التليفون الأمريكي بيتقسم صوتياً إزاي؟', opts: ['رقم رقم', '3 أرقام - 3 أرقام - 4 أرقام', '5 أرقام - 5 أرقام'], ans: 1, rule: 'US phone rhythm: 3 - 3 - 4' },
        { q: '3) لو ما سمعتش الإيميل كويس تقول للعميل:', opts: ['What?!', 'Could you please spell that for me?', 'Repeat!'], ans: 1, rule: 'Polite request: Could you please spell that for me?' }
      ]
    },
    {
      id: 'l18', num: 18, level: 'B2+', free: false,
      shortTitle: 'البودكاست السريع 1.25x',
      title: 'المحاضرة 18: فلترة الحشو وإشارات المرور (Discourse Markers)',
      sub: 'B2+ • فهم البودكاست والمناظرات السريعة على سرعة 1.25x',
      audio: 'audio/course/l14_fast.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 18: فلترة الحشو وإشارات B2+ ⚡' },
        { t: 10.0, dur: 2.8, type: 'pair', book: 'you know / I mean / like / basically', street: 'حشو كلامي (فلتره فوراً)', ar: 'اسمع الكلام كـ Thought Groups مش كلمات منفردة' },
        { t: 29.0, dur: 2.6, type: 'pair', book: 'To be fair...', street: 'هيدافع عن الرأي التاني', ar: 'إشارة مرور لدماغك تجهزك للي جاي' },
        { t: 36.0, dur: 2.6, type: 'pair', book: 'Long story short / That being said', street: 'الخلاصة / ولكن (استثناء جاي)', ar: 'أهم إشارتين في البودكاست والاجتماعات' },
        { t: 47.0, dur: 3.0, type: 'box', text: '"To be fair, he worked hard; that being said, long story short, we missed it."' }
      ],
      dictation: [
        { street: 'Long story short, we missed the target', answer: 'long story short we missed the target', hint: 'اكتب جملة الخلاصة' }
      ],
      quiz: [
        { q: '1) لما متحدث يقول "That being said..." تتوقع إيه بعدها؟', opts: ['استثناء أو فكرة معاكسة (ولكن)', 'نفس الفكرة متكررة', 'نهاية المكالمة'], ans: 0, rule: 'That being said = ومع ذلك / استثناء قادم' },
        { q: '2) "Long story short" بتفيد ودنك في إيه؟', opts: ['إنه هيحكي قصة طويلة', 'إنه هيديك الخلاصة في جملة واحدة دلوقتي', 'إنه نسي الموضوع'], ans: 1, rule: 'Long story short = الخلاصة' },
        { q: '3) إزاي تتعامل مع كلمات زي "you know / basically / like"؟', opts: ['تترجمها كلها', 'تفلترها كحشو وتركز على الـ Thought Groups', 'تقف تعيد الجملة'], ans: 1, rule: 'Filter filler words and track Thought Groups' }
      ]
    },
    {
      id: 'l19', num: 19, level: 'B2+', free: false,
      shortTitle: 'اللهجات الأمريكية المختلفة',
      title: 'المحاضرة 19: فك شفرة اللهجات الأمريكية (تكساس، نيويورك، كاليفورنيا)',
      sub: 'B2+ • عشان تفهم أي عميل من أي ولاية أمريكية',
      audio: 'audio/course/l16_accents.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 19: اللهجات الأمريكية المختلفة 🗺️' },
        { t: 16.0, dur: 2.8, type: 'pair', book: 'Southern (تكساس والجنوب)', street: "y'all / fixin' to", ar: "مط الحروف المتحركة | y'all = you all" },
        { t: 31.0, dur: 2.8, type: 'pair', book: 'New York (الساحل الشرقي)', street: 'car ➔ cah | coffee ➔ caw-fee', ar: 'إسقاط حرف الـ R في آخر الكلمة أحياناً' },
        { t: 45.0, dur: 2.6, type: 'pair', book: 'California (لهجة الشباب)', street: 'totally / literally / dude / stoked', ar: 'سريعة جداً | stoked = متحمس جداً' },
        { t: 58.0, dur: 2.8, type: 'box', text: 'فاضلك محاضرة واحدة بس على التخرج من مستوى B2+!' }
      ],
      dictation: [
        { street: "Y'all ready to go?", answer: "y'all ready to go", alt: 'you all ready to go', hint: 'اكتب الجملة الجنوبية أو أصلها' }
      ],
      quiz: [
        { q: '1) في اللهجة الجنوبية (تكساس)، "fixin\' to" معناها:', opts: ['بيصلح عربية', 'going to (رايح يعمل حاجة)', 'خلص شغله'], ans: 1, rule: "Southern US: fixin' to = going to" },
        { q: '2) في لهجة نيويورك التقليدية، كلمة "car" ممكن تتسمع:', opts: ['cah (بإسقاط الـ R في الآخر)', 'cor', 'curt'], ans: 0, rule: 'NYC non-rhotic R: car ➔ cah' },
        { q: '3) في لهجة كاليفورنيا، لما حد يقولك "I\'m stoked!" معناها:', opts: ['أنا زعلان', 'أنا متحمس وفرحان جداً', 'أنا تعبان'], ans: 1, rule: 'California slang: stoked = super excited' }
      ]
    },
    {
      id: 'l20', num: 20, level: 'B2+', free: false,
      shortTitle: 'إنترفيو الكول سنتر والتخرج B2+ 🏆',
      title: 'المحاضرة 20: الكول سنتر والإنترفيو الحقيقي + التخرج B2+',
      sub: 'B2+ • المحاضرة الختامية ومواجهة العميل الأمريكي الغاضب',
      audio: 'audio/course/l12_callcenter.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 20: الكول سنتر والتخرج B2+ 🏆' },
        { t: 24.0, dur: 2.8, type: 'pair', book: '405 / 13 vs 30', street: 'four-oh-five / thirTEEN vs THIRdy', ar: 'الفرق بين 13 و 30 في الضغط والـ Flap T!' },
        { t: 45.0, dur: 2.8, type: 'pair', book: 'العميل الغاضب 😤', street: 'on hold 20 mins / waive the fee', ar: 'waive the fee = تشيل الرسوم الإضافية' },
        { t: 60.0, dur: 3.2, type: 'box', text: 'Empathy: "I completely understand your frustration, let me look into this right away."' },
        { t: 70.0, dur: 2.5, type: 'note', text: '🎓 حل الاختبار النهائي لفتح شهادة إتقان B2+ الرسمية!', color: '#fbbf24' }
      ],
      dictation: [
        { street: 'Can you waive the fee?', answer: 'can you waive the fee', hint: 'اكتب جملة إلغاء الرسوم' },
        { street: 'Let me look into this right away', answer: 'let me look into this right away', hint: 'اكتب جملة التحرك الفوري' }
      ],
      quiz: [
        { q: '1) لما عميل أمريكي يمليك رقم الغرفة 405 غالباً هيقوله:', opts: ['four-oh-five', 'four-null-five', 'forty-five'], ans: 0, rule: 'الرقم 0 بيتقال Oh' },
        { q: '2) لما عميل يقولك "Can you waive the fee?" عايز إيه؟', opts: ['يسألك عن اسمك', 'يلغي أو يشيل الرسوم الإضافية', 'يقفل المكالمة'], ans: 1, rule: 'waive the fee = إلغاء الرسوم' },
        { q: '3) إيه أفضل رد احترافي على عميل متعصب؟', opts: ['Calm down please', 'I completely understand your frustration, let me look into this right away', 'Not my problem'], ans: 1, rule: 'قاعدة الكول سنتر: Empathy + Action' }
      ]
    }
  ]
};