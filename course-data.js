window.ALP_MASTER_COURSE = {
  levels: [
    { id: 'A1', name: 'المستوى 1 • A1: تأسيس الأذن وفك الشفرة', color: '#10b981', desc: 'ازاي تفهم الأمريكان لما الحروف تختفي وتندمج' },
    { id: 'A2', name: 'المستوى 2 • A2: الأصوات المخفية وإيقاع الجملة', color: '#f5c542', desc: 'اختصارات الأفلام، الوقفة الحنجرية، والـ R و L الأمريكي' },
    { id: 'B1', name: 'المستوى 3 • B1: طلاقة الشارع والأفلام', color: '#38bdf8', desc: 'تفاعلات الأصوات، تعبيرات الشارع، وفهم الأفلام بدون ترجمة' },
    { id: 'B2', name: 'المستوى 4 • B2: الاحتراف والشغل والكول سنتر', color: '#a855f7', desc: 'اجتماعات الريموت، لقط الأرقام، وإنترفيو الكول سنتر' }
  ],
  lectures: [
    {
      id: 'l1', num: 1, level: 'A1', free: true,
      shortTitle: 'سر الـ Flap T والدمج',
      title: 'المحاضرة 1: سر اختفاء الحروف (Flap T & Reductions)',
      sub: 'المستوى A1 • مجانية بالكامل • 4 لوحات مشروحة على السبورة الحية',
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
      sub: 'المستوى A1 • 3 أسرار للسرعة الأمريكية على السبورة الحية',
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
      sub: 'المستوى A1 • حل المشكلة اللي بتغلط 95% من العرب',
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
      id: 'l4', num: 4, level: 'A2', free: false,
      shortTitle: 'Coulda / Shoulda / Outta',
      title: 'المحاضرة 4: اختصارات الأفلام (Coulda / Shoulda / Woulda)',
      sub: 'المستوى A2 • مفتاح فهم الأفلام والمسلسلات الأمريكية',
      audio: 'audio/course/l4.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 4: لغة الأفلام الحقيقية 🎬' },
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
      id: 'l5', num: 5, level: 'A2', free: false,
      shortTitle: 'الـ Glottal T الحنجرية',
      title: 'المحاضرة 5: الوقفة الحنجرية السرية (Glottal T)',
      sub: 'المستوى A2 • الصوت اللي محدش بيشرحه في المدارس',
      audio: 'audio/course/l5_glottal.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 5: الـ Glottal T (الوقفة الحنجرية)' },
        { t: 10.0, dur: 2.6, type: 'note', text: 'لما T تيجي قبل N في آخر الكلمة: بتتحبس في الزور!', color: '#fbbf24' },
        { t: 21.0, dur: 2.8, type: 'pair', book: 'mountain / button / certain', street: "mou'n / bu'n / cer'n", ar: 'وقف النفس نص ثانية وانطق الـ N فوراً' },
        { t: 31.0, dur: 2.5, type: 'pair', book: 'important', street: "impor'n", ar: 'أكتر كلمة بتتسمع غلط في الاجتماعات!' },
        { t: 38.0, dur: 2.8, type: 'pair', book: 'that man / hot dog', street: "tha' man / ho' dog", ar: 'T في آخر الكلمة قبل ساكن بتتحبس بدون هوا' }
      ],
      dictation: [
        { street: "It's an impor'n mou'n", answer: "it's an important mountain", alt: 'it is an important mountain', hint: 'رجّع حروف الـ T المحبوسة' }
      ],
      quiz: [
        { q: '1) كلمة "mountain" في النطق الأمريكي اليومي بتتسمع:', opts: ['ماونتن بـ T واضحة', "mou'n (وقفة حنجرية بدون T)", 'مونت'], ans: 1, rule: 'Glottal T: mountain ➔ mou\'n' },
        { q: '2) "button" و "important" مشتركين في إيه؟', opts: ['الـ T قبل الـ N بتتحول لوقفة حنجرية', 'الـ T بتتحول لـ S', 'مفيش علاقة'], ans: 0, rule: 'T before N = Glottal Stop' },
        { q: '3) في جملة "hot dog" حرف الـ T:', opts: ['بيطلع بهوا قوي', 'بيتحبس في الحلق بدون هوا (ho\' dog)', 'بيتحول لـ R'], ans: 1, rule: 'Final T before consonant is held (unreleased)' }
      ]
    },
    {
      id: 'l6', num: 6, level: 'A2', free: false,
      shortTitle: 'American R & Dark L',
      title: 'المحاضرة 6: سر حرف الـ R الأمريكي والـ Dark L',
      sub: 'المستوى A2 • ليه كلمات زي world و girl بتتلخبط في الودن؟',
      audio: 'audio/course/l6_rl.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 6: American R + Dark L' },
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
      id: 'l7', num: 7, level: 'B1', free: false,
      shortTitle: 'تفاعلات D+Y و T+Y',
      title: 'المحاضرة 7: المعادلة السرية (D+Y ➔ J | T+Y ➔ CH)',
      sub: 'المستوى B1 • سر فهم الأسئلة السريعة في المحادثات',
      audio: 'audio/course/l7_palatal.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 7: معادلة D+Y و T+Y ⚡' },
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
      id: 'l8', num: 8, level: 'B1', free: false,
      shortTitle: 'أهم 6 تعبيرات شارع',
      title: 'المحاضرة 8: تعبيرات الشارع الأمريكي اليومية (Idioms)',
      sub: 'المستوى B1 • الكلمات اللي بتسمعها كل يوم في الأفلام والشغل',
      audio: 'audio/course/l8_idioms.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 8: أهم 6 Idioms يومية 🔥' },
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
      id: 'l9', num: 9, level: 'B1', free: false,
      shortTitle: 'الأفلام بدون ترجمة',
      title: 'المحاضرة 9: فهم الأفلام والبودكاست بدون ترجمة (Shadowing)',
      sub: 'المستوى B1 • قاعدة الـ Content Words وطريقة الـ 3 خطوات',
      audio: 'audio/course/l9_movies.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 9: فهم الأفلام بدون ترجمة 🍿' },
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
      id: 'l10', num: 10, level: 'B2', free: false,
      shortTitle: 'إنجليزي الشغل والريموت',
      title: 'المحاضرة 10: إنجليزي الاجتماعات والشغل الريموت',
      sub: 'المستوى B2 • أهم 5 عبارات في كل شركة أجنبية',
      audio: 'audio/course/l10_work.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 10: إنجليزي الشغل والاجتماعات 💼' },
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
      id: 'l11', num: 11, level: 'B2', free: false,
      shortTitle: 'الأرقام و NATO Spelling',
      title: 'المحاضرة 11: لقط الأرقام السريعة والتهجئة الصوتية (NATO)',
      sub: 'المستوى B2 • خطة النجاة في المكالمات المشوشة',
      audio: 'audio/course/l11_numbers.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 11: الأرقام و NATO Spelling 📞' },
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
      id: 'l12', num: 12, level: 'B2', free: false,
      shortTitle: 'إنترفيو الكول سنتر 🏆',
      title: 'المحاضرة 12: الكول سنتر والإنترفيو الحقيقي + التخرج',
      sub: 'المستوى B2 • محاضرة التخرج ومواجهة العميل الغاضب',
      audio: 'audio/course/l12_callcenter.mp3',
      strokes: [
        { t: 0.5, dur: 2.4, type: 'header', text: 'المحاضرة 12: الكول سنتر والإنترفيو 🏆' },
        { t: 24.0, dur: 2.8, type: 'pair', book: '405 / 13 vs 30', street: 'four-oh-five / thirTEEN vs THIRdy', ar: 'الفرق بين 13 و 30 في الضغط والـ Flap T!' },
        { t: 45.0, dur: 2.8, type: 'pair', book: 'العميل الغاضب 😤', street: 'on hold 20 mins / waive the fee', ar: 'waive the fee = تشيل الرسوم الإضافية' },
        { t: 60.0, dur: 3.2, type: 'box', text: 'Empathy: "I completely understand your frustration, let me look into this right away."' },
        { t: 70.0, dur: 2.5, type: 'note', text: '🎓 حل الاختبار النهائي لفتح شهادة التخرج الرسمية!', color: '#fbbf24' }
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
