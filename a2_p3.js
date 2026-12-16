window.A2_DATA.push(
  {
    n: 21, ar: "تأخر رحلة الطيران", en: "Dealing with a Flight Delay",
    traps: [
      { p: "connecting flight", t: "تعني (رحلة الترانزيت / الطائرة الثانية)." },
      { p: "huge relief", t: "تعني (راحة نفسية كبيرة جداً)." }
    ],
    lines: [
      ["M", "Excuse me, is flight four oh five to Chicago still on time?", "عذراً، هل رحلة 405 إلى شيكاغو ما زالت في موعدها؟"],
      ["F", "Let me check the screen... Actually, it's been delayed by two hours.", "دعني أتفقد الشاشة... في الحقيقة، تأخرت لمدة ساعتين."],
      ["M", "Oh no! What's causing the delay?", "يا إلهي! ما سبب التأخير؟"],
      ["F", "There's a heavy thunderstorm in Chicago right now, so planes can't land.", "توجد عاصفة رعدية شديدة في شيكاغو الآن، لذا لا يمكن للطائرات الهبوط."],
      ["M", "I have a connecting flight there. Will I miss it?", "لدي رحلة ترانزيت هناك. هل ستفوتني؟"],
      ["F", "Don't worry, let me look up your booking and see our options.", "لا تقلق، دعني أبحث عن حجزك وأرى الخيارات المتاحة."],
      ["M", "Thank you so much. I really need to get there tonight.", "شكراً جزيلاً. أحتاج حقاً للوصول إلى هناك الليلة."],
      ["F", "Good news! There's a later connection at nine, and I can move you onto it for free.", "أخبار جيدة! توجد رحلة لاحقة الساعة التاسعة، ويمكنني نقلك إليها مجاناً."],
      ["M", "That's a huge relief! Do I need a new boarding pass?", "يا للراحة! هل أحتاج لبطاقة صعود جديدة؟"],
      ["F", "Yes, I'm printing it right now. Here you go!", "نعم، أطبعها الآن. تفضل!"]
    ],
    shadow: ["Delayed by two hours.", "Connecting flight.", "That's a huge relief!"],
    quiz: [{ q: "ما سبب تأخر الرحلة إلى شيكاغو؟", o: ["عطل فني", "عاصفة رعدية شديدة", "زحام في المطار"], a: 1, e: "قالت: There's a heavy thunderstorm in Chicago right now." }]
  },
  {
    n: 22, ar: "استئجار سيارة", en: "Renting a Car",
    traps: [
      { p: "rather be safe than sorry", t: "مثل أمريكي شهير يعني (الوقاية خير من الندم / الأمان أفضل)." },
      { p: "full tank of gas", t: "تعني (خزان بنزين ممتلئ على الآخر)." }
    ],
    lines: [
      ["F", "Welcome to Fast Drive Rentals! How can I help you today?", "مرحباً بك في فاست درايف لتأجير السيارات! كيف أساعدك اليوم؟"],
      ["M", "Hi! I booked a compact car online under the name David Brooks.", "أهلاً! حجزت سيارة صغيرة أونلاين باسم ديفيد بروكس."],
      ["F", "Great, I see your reservation. May I see your driver's license and credit card?", "رائع، أرى حجزك. هل أرى رخصة قيادتك وبطاقتك الائتمانية؟"],
      ["M", "Sure, here they are.", "بالتأكيد، تفضلي."],
      ["F", "Would you like to add full insurance coverage for fifteen dollars a day?", "هل تود إضافة تأمين شامل مقابل 15 دولاراً يومياً؟"],
      ["M", "Yes, I'd rather be safe than sorry. Let's add it.", "نعم، الأمان أفضل من الندم. لنضفه."],
      ["F", "Smart choice. Also, please return the car with a full tank of gas.", "اختيار ذكي. أيضاً، يرجى إعادة السيارة بخزان وقود ممتلئ."],
      ["M", "Got it. Is there a gas station near the airport?", "فهمت. هل توجد محطة بنزين قريبة من المطار؟"],
      ["F", "Yes, there's one right across the street from our drop-off lane.", "نعم، توجد واحدة في الجهة المقابلة تماماً لمسار تسليم السيارات."],
      ["M", "Perfect! Here are my keys? Awesome, thanks a lot!", "ممتاز! هل هذه مفاتيحي؟ رائع، شكراً جزيلاً!"]
    ],
    shadow: ["Rather be safe than sorry.", "Full tank of gas.", "Right across the street."],
    quiz: [{ q: "كم تكلفة التأمين الشامل يومياً؟", o: ["10 دولارات", "15 دولاراً", "25 دولاراً"], a: 1, e: "قالت: for fifteen dollars a day." }]
  },
  {
    n: 23, ar: "الإبلاغ عن حقيبة مفقودة", en: "Reporting Lost Luggage",
    traps: [
      { p: "never came out", t: "مع الحقائب تعني (لم تخرج على سير الحقائب)." },
      { p: "at the latest", t: "تعني (على أقصى تقدير / بالكتير)." }
    ],
    lines: [
      ["M", "Hi, my flight just landed from Miami, and my suitcase never came out.", "أهلاً، رحلتي من ميامي هبطت للتو، وحقيبتي لم تخرج على السير."],
      ["F", "I'm so sorry about that! Do you have your baggage claim ticket?", "آسفة جداً لذلك! هل معك إيصال استلام الأمتعة؟"],
      ["M", "Yes, it's stuck right here on the back of my boarding pass.", "نعم، ملصق هنا على ظهر بطاقة الصعود."],
      ["F", "Thanks. Let me scan it and track where your bag is.", "شكراً. دعني أمسحه ضوئياً وأتتبع مكان حقيبتك."],
      ["M", "Can you tell if it's still in Miami?", "هل يظهر إذا كانت ما زالت في ميامي؟"],
      ["F", "Actually, yes, it missed the transfer, so it's coming on the next flight tonight.", "في الحقيقة نعم، فاتها النقل، لذا ستصل على الرحلة القادمة الليلة."],
      ["M", "Do I have to come back to the airport to pick it up?", "هل يجب أن أعود للمطار لاستلامها؟"],
      ["F", "Not at all! Just give me your hotel address and we'll deliver it directly to you.", "أبداً! فقط أعطني عنوان فندقك وسنوصلها إليك مباشرة."],
      ["M", "Oh, that's awesome. When do you think it'll arrive?", "أوه، هذا رائع. متى تعتقدين أنها ستصل؟"],
      ["F", "By ten o'clock tonight at the latest. We'll text you when it's on the way.", "بحلول العاشرة مساءً على أقصى تقدير. سنراسلك عندما تكون في الطريق."]
    ],
    shadow: ["Never came out.", "Baggage claim ticket.", "At the latest."],
    quiz: [{ q: "كيف سيستلم المسافر حقيبته؟", o: ["سيعود للمطار غداً", "سيوصلونها له للفندق", "سيشتري غيرها"], a: 1, e: "قالت: we'll deliver it directly to you." }]
  },
  {
    n: 24, ar: "سؤال شخص محلي عن أفضل مطعم", en: "Asking a Local for Food Tips",
    traps: [
      { p: "in the mood for", t: "تعني (نفسي آكل إيه / مزاجي رايح لإيه)." },
      { p: "out of this world", t: "تعبير أمريكي يعني (طعمه خيالي / مش من العالم ده!)." }
    ],
    lines: [
      ["F", "Excuse me! We're just visiting for the weekend. Could you recommend a good place to eat?", "عذراً! نحن في زيارة لعطلة نهاية الأسبوع. هل يمكنك ترشيح مطعم جيد؟"],
      ["M", "Welcome to town! What kind of food are you in the mood for?", "مرحباً بكم في المدينة! أي نوع من الطعام تشتهون؟"],
      ["F", "Honestly, we'd love to try something local—not a tourist trap.", "بصراحة، نود تجربة شيء محلي—وليس مكاناً سياحياً غالياً."],
      ["M", "In that case, you have to try Joe's Diner on Main Street.", "في هذه الحالة، يجب أن تجربوا مطعم جو في الشارع الرئيسي."],
      ["F", "Oh, what are they famous for?", "أوه، بمَ يشتهرون؟"],
      ["M", "Their homemade burgers and milkshakes are out of this world!", "البرجر المنزلي والميلك شيك لديهم طعمهما خيالي!"],
      ["F", "That sounds amazing! Is it usually super crowded on Saturday nights?", "يبدو مذهلاً! هل يكون مزدحماً جداً ليلة السبت عادة؟"],
      ["M", "Yeah, it gets pretty busy after seven, so I'd go around six if you can.", "نعم، يزدحم بعد السابعة، لذا أنصح بالذهاب حوالي السادسة إن أمكن."],
      ["F", "Great tip! Is it within walking distance from here?", "نصيحة رائعة! هل هو على مسافة مشي من هنا؟"],
      ["M", "Totally, just walk three blocks north and you can't miss it.", "تماماً، فقط امشوا 3 شوارع شمالاً ولن تخطئوه."]
    ],
    shadow: ["In the mood for.", "Out of this world!", "Within walking distance."],
    quiz: [{ q: "في أي ساعة نصحهم بالذهاب لتجنب الزحام؟", o: ["السادسة", "الثامنة", "التاسعة"], a: 0, e: "قال: I'd go around six if you can." }]
  },
  {
    n: 25, ar: "تسجيل الخروج من الفندق", en: "Checking Out of a Hotel",
    traps: [
      { p: "all settled", t: "مع الفواتير تعني (تم سدادها بالكامل وخالصة)." },
      { p: "work expenses", t: "تعني (مصاريف العمل اللي الشركة بتعوضها)." }
    ],
    lines: [
      ["M", "Good morning! I'd like to check out of room three twelve, please.", "صباح الخير! أود تسجيل الخروج من غرفة 312 من فضلك."],
      ["F", "Good morning! Did you enjoy your stay with us?", "صباح الخير! هل استمتعت بإقامتك معنا؟"],
      ["M", "Yes, everything was wonderful. The bed was super comfortable.", "نعم، كل شيء كان رائعاً. السرير كان مريحاً جداً."],
      ["F", "I'm so glad to hear that! Did you use anything from the minibar?", "يسعدني سماع ذلك! هل استخدمت شيئاً من الميني بار؟"],
      ["M", "No, nothing at all. Just the free bottled water.", "لا، لا شيء على الإطلاق. فقط زجاجات الماء المجانية."],
      ["F", "Alright, your final bill is all settled on the card you used at check-in.", "حسناً، فاتورتك النهائية مسددة بالكامل على البطاقة التي استخدمتها عند الدخول."],
      ["M", "Great. Could you email me a copy of the receipt for my work expenses?", "رائع. هل يمكنك إرسال نسخة من الإيصال لبريدي الإلكتروني لمصاريف العمل؟"],
      ["F", "Of course! I just sent it to your email address.", "بالطبع! أرسلتها للتو إلى بريدك الإلكتروني."],
      ["M", "Awesome. Also, can I leave my suitcase here until my flight at five?", "ممتاز. أيضاً، هل يمكنني ترك حقيبتي هنا حتى رحلتي الساعة الخامسة؟"],
      ["F", "Definitely! We'll keep it safe in the luggage room for you.", "بالتأكيد! سنحفظها بأمان في غرفة الأمتعة لك."]
    ],
    shadow: ["Check out of room three twelve.", "All settled.", "Keep it safe."],
    quiz: [{ q: "أين سيترك النزيل حقيبته حتى الساعة الخامسة؟", o: ["في غرفته", "في غرفة الأمتعة بالفندق", "في المطار"], a: 1, e: "قالت: in the luggage room for you." }]
  },
  {
    n: 26, ar: "شراء هاتف ذكي جديد", en: "Buying a New Smartphone",
    traps: [
      { p: "I hear you!", t: "تعبير أمريكي يعني (فاهمك جداً / عندك حق!)." },
      { p: "barely lasts", t: "تعني (بالكاد تصمد / تخلص بسرعة)." }
    ],
    lines: [
      ["F", "Hi! Are you looking to upgrade your phone today?", "أهلاً! هل تبحث عن ترقية هاتفك اليوم؟"],
      ["M", "Yeah, my old phone's battery barely lasts half a day anymore.", "نعم، بطارية هاتفي القديم بالكاد تصمد نصف يوم الآن."],
      ["F", "I hear you! What's most important to you in a new phone?", "أفهمك تماماً! ما أهم شيء بالنسبة لك في الهاتف الجديد؟"],
      ["M", "Definitely battery life, a good camera, and plenty of storage.", "بالتأكيد عمر البطارية، كاميرا جيدة، ومساحة تخزين كبيرة."],
      ["F", "Then I'd recommend this model. It has a huge battery and takes sharp photos.", "إذن أنصحك بهذا الموديل. بطاريته ضخمة ويلتقط صوراً واضحة جداً."],
      ["M", "Nice! How much storage does it come with?", "جميل! كم مساحة التخزين فيه؟"],
      ["F", "The base model has two hundred fifty-six gigabytes.", "النسخة الأساسية تأتي بـ 256 جيجابايت."],
      ["M", "That's more than enough for me. Can you help me transfer my old data?", "هذا أكثر من كافٍ لي. هل يمكنك مساعدتي في نقل بياناتي القديمة؟"],
      ["F", "Sure thing! It only takes about fifteen minutes to move everything over.", "بالتأكيد! يستغرق الأمر 15 دقيقة فقط لنقل كل شيء."],
      ["M", "Awesome, let's do it! I'll take the black one.", "رائع، لنفعلها! سآخذ اللون الأسود."]
    ],
    shadow: ["Barely lasts.", "Plenty of storage.", "Move everything over."],
    quiz: [{ q: "كم مساحة التخزين في الهاتف الجديد؟", o: ["128 جيجا", "256 جيجا", "512 جيجا"], a: 1, e: "قالت: two hundred fifty-six gigabytes." }]
  },
  {
    n: 27, ar: "مشكلة توصيل طلب أونلاين", en: "Online Shopping Delivery Issue",
    traps: [
      { p: "mixed up", t: "تعني (لخبطوا بين رقمين)." },
      { p: "forty percent off", t: "تعني (عليه خصم 40%)." }
    ],
    lines: [
      ["M", "Hey, did a package arrive for me while I was at work?", "أهلاً، هل وصل طرد لي أثناء وجودي في العمل؟"],
      ["F", "No, I was home all afternoon and nobody rang the doorbell.", "لا، كنت في المنزل طوال العصر ولم يرن أحد الجرس."],
      ["M", "That's weird. The tracking app says it was delivered at two thirty!", "هذا غريب. تطبيق التتبع يقول إنه تم التسليم الساعة 2:30!"],
      ["F", "Wait, check if the driver left a delivery photo on the app.", "انتظر، تفقد إذا كان السائق ترك صورة للتسليم على التطبيق."],
      ["M", "Let me look... Oh! That's not our front door! That's the neighbor's porch!", "دعيني أرى... أوه! هذا ليس بابنا! هذه شرفة الجيران!"],
      ["F", "Haha, classic delivery mistake! They mixed up the house numbers again.", "هاها، خطأ توصيل كلاسيكي! لخبطوا أرقام المنازل مجدداً."],
      ["M", "Let me walk next door and grab it before it rains.", "دعيني أذهب للبيت المجاور وأحضره قبل أن تمطر."],
      ["F", "Good idea. What did you order anyway?", "فكرة جيدة. ماذا طلبت على أي حال؟"],
      ["M", "A new pair of running shoes. They were forty percent off!", "حذاء جري جديد. كان عليه خصم 40%!"],
      ["F", "Nice deal! Go rescue your shoes.", "صفقة رائعة! اذهب وأنقذ حذاءك."]
    ],
    shadow: ["That's weird.", "Mixed up the house numbers.", "Forty percent off!"],
    quiz: [{ q: "أين ترك سائق التوصيل الطرد بالخطأ؟", o: ["في البريد", "عند باب الجيران", "في العمل"], a: 1, e: "قال: That's the neighbor's porch!" }]
  },
  {
    n: 28, ar: "أخذ استراحة من السوشيال ميديا", en: "Taking a Break from Social Media",
    traps: [
      { p: "missing out on", t: "تعني (فاتني حاجات كتير)." },
      { p: "way less stressed", t: "كلمة way قبل المقارنة تعني (بكتير جداً)." }
    ],
    lines: [
      ["F", "Hey Mark, I noticed you haven't posted anything online all month!", "أهلاً مارك، لاحظت أنك لم تنشر أي شيء أونلاين طوال الشهر!"],
      ["M", "Yeah, I actually deleted my social media apps three weeks ago.", "نعم، في الحقيقة حذفت تطبيقات التواصل الاجتماعي منذ ثلاثة أسابيع."],
      ["F", "Whoa, really? What made you decide to do that?", "واو، حقاً؟ ما الذي جعلك تقرر فعل ذلك؟"],
      ["M", "I realized I was wasting almost three hours a day just scrolling.", "أدركت أنني أضيع ما يقرب من ثلاث ساعات يومياً في التصفح فقط."],
      ["F", "Ouch, I'm definitely guilty of that too. How does it feel without it?", "أوتش، أنا مذنبة بذلك أيضاً بالتأكيد. كيف الشعور بدونها؟"],
      ["M", "The first few days felt strange, like I was missing out on things.", "الأيام الأولى كانت غريبة، كأن أشياءً كثيرة تفوتني."],
      ["F", "And now? Do you miss it at all?", "والآن؟ هل تفتقدها إطلاقاً؟"],
      ["M", "Not really! I feel way less stressed, and I've already read two books.", "ليس حقاً! أشعر بتوتر أقل بكثير، وقرأت كتابين بالفعل."],
      ["F", "That's honestly inspiring. Maybe I should try a one-week break.", "هذا ملهم بصراحة. ربما يجب أن أجرب استراحة لأسبوع واحد."],
      ["M", "Do it! You'll be amazed at how much free time you suddenly have.", "افعليها! ستندهشين من كمية وقت الفراغ الذي ستجدينه فجأة."]
    ],
    shadow: ["Guilty of that.", "Missing out on things.", "Way less stressed."],
    quiz: [{ q: "كم كتاباً قرأ مارك منذ أن حذف التطبيقات؟", o: ["كتاب واحد", "كتابان", "خمسة كتب"], a: 1, e: "قال: I've already read two books." }]
  },
  {
    n: 29, ar: "التخطيط لحفلة مفاجئة", en: "Planning a Surprise Party",
    traps: [
      { p: "spill the beans", t: "تعبير أمريكي شهير يعني (تفضح السر / تبوظ المفاجأة)." },
      { p: "Count me in!", t: "يعني (احسبني معاكم / أنا جاهز!)." }
    ],
    lines: [
      ["M", "Psst! Is Sarah around? I need to talk to you about her birthday.", "بسسست! هل سارة موجودة؟ أحتاج للحديث معكِ عن عيد ميلادها."],
      ["F", "No, she just stepped out to get lunch. What's the plan?", "لا، خرجت للتو لإحضار الغداء. ما هي الخطة؟"],
      ["M", "I want to throw her a surprise party this Saturday at my place.", "أريد أن أقيم لها حفلة مفاجئة هذا السبت في منزلي."],
      ["F", "Oh, she's going to love that! How many people are you inviting?", "أوه، ستحب ذلك جداً! كم شخصاً ستدعو؟"],
      ["M", "About fifteen close friends. Can you help me keep her busy until seven?", "حوالي 15 صديقاً مقرباً. هل يمكنك مساعدتي في إشغالها حتى السابعة؟"],
      ["F", "Sure! I'll invite her to go shopping and bring her over at seven sharp.", "بالتأكيد! سأدعوها للتسوق وأحضرها الساعة السابعة تماماً."],
      ["M", "Perfect! Make sure you don't accidentally spill the beans.", "ممتاز! تأكدي ألا تفضحي السر بالخطأ."],
      ["F", "My lips are sealed! Should I bring anything, like snacks or drinks?", "سرك في بئر! هل أحضر شيئاً، مثل وجبات خفيفة أو مشروبات؟"],
      ["M", "I've got the food covered, just bring yourself and the birthday girl.", "لقد تكفلت بالطعام، فقط أحضري نفسك وصاحبة عيد الميلاد."],
      ["F", "Count me in! This is going to be epic.", "احسبني معكم! ستكون حفلة أسطورية."]
    ],
    shadow: ["Throw a surprise party.", "Don't spill the beans.", "Count me in!"],
    quiz: [{ q: "في أي ساعة ستحضر سارة إلى الحفلة؟", o: ["السادسة", "السابعة تماماً", "الثامنة"], a: 1, e: "قالت: bring her over at seven sharp." }]
  },
  {
    n: 30, ar: "إعطاء نصيحة لصديق", en: "Giving Advice to a Friend",
    traps: [
      { p: "holding you back", t: "تعني (إيه اللي مانعك / مخليك متردد؟)." },
      { p: "It never hurts to ask", t: "مثل أمريكي يعني (السؤال مش هيضر / مش هتخسر حاجة لو سألت)." }
    ],
    lines: [
      ["F", "Hey Alex, can I ask your advice about something?", "أهلاً أليكس، هل يمكنني طلب نصيحتك في أمر ما؟"],
      ["M", "Of course! What's going on?", "بالطبع! ما الأمر؟"],
      ["F", "I got offered a new job, but it's a forty-minute drive from my house.", "عُرضت عليّ وظيفة جديدة، لكنها تبعد 40 دقيقة بالسيارة عن منزلي."],
      ["M", "Hmm, that's a tough one. Does it pay better than your current job?", "همم، قرار صعب. هل راتبها أفضل من وظيفتك الحالية؟"],
      ["F", "Yes, the salary is twenty percent higher, and the team seems super nice.", "نعم، الراتب أعلى بـ 20%، والفريق يبدو لطيفاً جداً."],
      ["M", "What's holding you back then? Just the commute?", "ما الذي يمنعك إذن؟ مجرد مشوار الطريق؟"],
      ["F", "Yeah, I hate sitting in traffic every morning and evening.", "نعم، أكره الجلوس في الزحام كل صباح ومساء."],
      ["M", "If I were you, I'd ask if you can work from home two days a week.", "لو كنت مكانك، لسألت إن كان يمكنك العمل من المنزل يومين في الأسبوع."],
      ["F", "Oh! I didn't even think of asking that! That would solve everything.", "أوه! لم أفكر حتى في سؤال ذلك! هذا سيحل كل شيء."],
      ["M", "It never hurts to ask! Good luck!", "السؤال لا يضر أبداً! بالتوفيق!"]
    ],
    shadow: ["That's a tough one.", "What's holding you back?", "It never hurts to ask!"],
    quiz: [{ q: "ماذا اقترح أليكس لحل مشكلة المشوار؟", o: ["شراء سيارة جديدة", "طلب العمل من المنزل يومين أسبوعياً", "رفض الوظيفة"], a: 1, e: "قال: ask if you can work from home two days a week." }]
  }
);
