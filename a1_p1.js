window.A1_DATA.push(
  {
    n: 1, ar: "التعارف الأول", en: "First Introductions",
    traps: [
      { p: "Nice to meet you", t: "تُدمج في الكلام الأمريكي السريع فتُسمع: (Nice to meetcha)." },
      { p: "How about you?", t: "حرف t يُخفف وتُربط الكلمات: (How-bout-cha)." }
    ],
    lines: [
      ["F", "Hi! I'm Maya. Nice to meet you.", "أهلاً! أنا مايا. تشرفت بمعرفتك."],
      ["M", "Hi Maya! I'm David. Nice to meet you too.", "أهلاً مايا! أنا ديفيد. تشرفت بمعرفتك أيضاً."],
      ["F", "Are you new in this neighborhood?", "هل أنت جديد في هذا الحي؟"],
      ["M", "Yes, I just moved here last week.", "نعم، انتقلت إلى هنا الأسبوع الماضي فقط."],
      ["F", "Welcome! Where are you from originally?", "أهلاً بك! من أين أنت في الأصل؟"],
      ["M", "I'm from Chicago. How about you?", "أنا من شيكاغو. وأنتِ؟"],
      ["F", "I'm from Texas, but I live here now.", "أنا من تكساس، لكني أعيش هنا الآن."],
      ["M", "Do you like living in this city?", "هل تحبين العيش في هذه المدينة؟"],
      ["F", "Yes, I love it! The people are very friendly.", "نعم، أحبها جداً! الناس هنا ودودون للغاية."],
      ["M", "That's great to hear. See you around!", "رائع سماع ذلك. أراكِ قريباً!"]
    ],
    shadow: ["Nice to meet you.", "I just moved here last week.", "Where are you from originally?", "See you around!"],
    quiz: [
      { q: "من أين ديفيد في الأصل؟", o: ["تكساس", "شيكاغو", "نيويورك"], a: 1, e: "قال ديفيد: I'm from Chicago." },
      { q: "متى انتقل ديفيد إلى الحي؟", o: ["الأسبوع الماضي", "منذ شهر", "أمس"], a: 0, e: "قال: I just moved here last week." }
    ]
  },
  {
    n: 2, ar: "السؤال عن الحال", en: "How Is It Going",
    traps: [
      { p: "How's it going?", t: "تُقرأ متصلة ككلمة واحدة: (How-zit-go-in)." },
      { p: "Pretty good", t: "حرف t بين متحركين يُنطق كـ d خفيفة: (Priddy good)." }
    ],
    lines: [
      ["M", "Hey Sarah! How's it going?", "أهلاً سارة! كيف تسير الأمور؟"],
      ["F", "Pretty good, thanks! How about you?", "تمام جداً، شكراً! وأنت؟"],
      ["M", "I'm doing great, just a little busy today.", "أنا بخير جداً، مشغول قليلاً اليوم فقط."],
      ["F", "Oh really? What are you working on?", "حقاً؟ على ماذا تعمل؟"],
      ["M", "I have a big project for my English class.", "لدي مشروع كبير لحصة اللغة الإنجليزية."],
      ["F", "That sounds interesting. Is it hard?", "يبدو مثيراً للاهتمام. هل هو صعب؟"],
      ["M", "Not really, it just takes some time.", "ليس حقاً، إنه يأخذ بعض الوقت فقط."],
      ["F", "Well, good luck with your project!", "حسناً، بالتوفيق في مشروعك!"],
      ["M", "Thanks a lot, Sarah. Have a great day!", "شكراً جزيلاً سارة. أتمنى لكِ يوماً رائعاً!"],
      ["F", "You too! Talk to you later.", "وأنت أيضاً! أكلمك لاحقاً."]
    ],
    shadow: ["How's it going?", "Pretty good, thanks!", "What are you working on?", "Talk to you later."],
    quiz: [
      { q: "لماذا المتحدث مشغول اليوم؟", o: ["عنده سفر", "عنده مشروع إنجليزي", "مريض"], a: 1, e: "قال: I have a big project for my English class." }
    ]
  },
  {
    n: 3, ar: "البلدان واللغات", en: "Countries and Languages",
    traps: [
      { p: "Where are you from?", t: "تُختصر في النطق السريع إلى: (Where-ya from?)." },
      { p: "Keep it up!", t: "تُربط الكلمات الثلاث معاً: (Kee-pi-dup!)." }
    ],
    lines: [
      ["F", "Excuse me, where are you from?", "عذراً، من أين أنت؟"],
      ["M", "I'm from Egypt. I grew up in Cairo.", "أنا من مصر. نشأت في القاهرة."],
      ["F", "Wow, that's awesome! So you speak Arabic?", "واو، هذا رائع! إذن أنت تتحدث العربية؟"],
      ["M", "Yes, Arabic is my first language.", "نعم، العربية هي لغتي الأولى."],
      ["F", "Your English is really good too!", "إنجليزيتك جيدة جداً أيضاً!"],
      ["M", "Thank you! I practice listening every single day.", "شكراً لكِ! أتدرب على الاستماع كل يوم."],
      ["F", "How long do you study each day?", "كم المدة التي تدرسها كل يوم؟"],
      ["M", "Usually about one hour in the evening.", "عادةً حوالي ساعة في المساء."],
      ["F", "That's a great habit. Keep it up!", "هذه عادة رائعة. استمر!"],
      ["M", "Thanks! I want to speak fluently soon.", "شكراً! أريد أن أتحدث بطلاقة قريباً."]
    ],
    shadow: ["Where are you from?", "I practice listening every single day.", "That's a great habit.", "Keep it up!"],
    quiz: [
      { q: "كم ساعة يدرس المتحدث يومياً؟", o: ["ساعة واحدة مساءً", "ثلاث ساعات صباحاً", "نصف ساعة"], a: 0, e: "قال: Usually about one hour in the evening." }
    ]
  },
  {
    n: 4, ar: "أرقام الهواتف والتواصل", en: "Phone Numbers and Contact",
    traps: [
      { p: "Can I get", t: "تُقرأ سريعة متصلة كـ (Can-eye-get)." },
      { p: "Got it!", t: "الـ t في got تتحول إلى d خفيفة: (Gad-it!)." }
    ],
    lines: [
      ["M", "Hey Emma, can I get your phone number?", "أهلاً إيما، هل يمكنني أخذ رقم هاتفك؟"],
      ["F", "Sure! Let me tell you. Are you ready?", "بالتأكيد! دعني أخبرك. هل أنت مستعد؟"],
      ["M", "Yes, go ahead. I'm typing it now.", "نعم، تفضلي. أنا أكتبه الآن."],
      ["F", "Okay, it's five five five, zero one nine, two eight four.", "حسناً، إنه 555، 019، 284."],
      ["M", "Wait, was the last number four or five?", "انتظري، هل الرقم الأخير 4 أم 5؟"],
      ["F", "It's four. Two eight four.", "إنه أربعة. 284."],
      ["M", "Got it! Let me send you a quick message.", "فهمت! دعيني أرسل لكِ رسالة سريعة."],
      ["F", "Awesome. Oh, I just got your text!", "رائع. أوه، وصلتني رسالتك للتو!"],
      ["M", "Great, now we can stay in touch easily.", "ممتاز، الآن يمكننا البقاء على تواصل بسهولة."],
      ["F", "Definitely! Text me anytime.", "بالتأكيد! راسلني في أي وقت."]
    ],
    shadow: ["Can I get your phone number?", "Go ahead.", "Got it!", "Stay in touch."],
    quiz: [
      { q: "ما هو الرقم الأخير في هاتف إيما؟", o: ["5", "4", "9"], a: 1, e: "أكدت قائلة: It's four." }
    ]
  },
  {
    n: 5, ar: "الوداع والمواعيد", en: "Saying Goodbye",
    traps: [
      { p: "have to go", t: "حرف v يتحول إلى f فتُسمع: (haf-ta go)." },
      { p: "Sounds like a plan!", t: "تعبير أمريكي شائع جداً يعني (اتفقنا / فكرة ممتازة)." }
    ],
    lines: [
      ["F", "Oh look at the time! I have to go now.", "أوه انظر إلى الوقت! يجب أن أذهب الآن."],
      ["M", "Already? It's only four o'clock.", "بهذه السرعة؟ إنها الرابعة فقط."],
      ["F", "Yeah, I need to pick up my little brother.", "نعم، أحتاج أن أحضر أخي الصغير."],
      ["M", "No problem. Thanks for coming over today!", "لا مشكلة. شكراً لزيارتك اليوم!"],
      ["F", "Thank you for the coffee. It was delicious.", "شكراً على القهوة. كانت لذيذة."],
      ["M", "Anytime! Are you free tomorrow afternoon?", "في أي وقت! هل أنتِ متفرغة غداً بعد الظهر؟"],
      ["F", "Yes, I think I'm free around three.", "نعم، أعتقد أنني متفرغة حوالي الثالثة."],
      ["M", "Great, let's meet at the park then.", "رائع، لنلتقِ في الحديقة إذن."],
      ["F", "Sounds like a plan! Take care.", "اتفقنا! اعتنِ بنفسك."],
      ["M", "You too! See you tomorrow.", "وأنتِ أيضاً! أراكِ غداً."]
    ],
    shadow: ["I have to go now.", "Thanks for coming over!", "Sounds like a plan!", "Take care."],
    quiz: [
      { q: "لماذا يجب على المتحدثة الذهاب الآن؟", o: ["لتُحضر أخاها الصغير", "لديها عمل", "لتنام"], a: 0, e: "قالت: I need to pick up my little brother." }
    ]
  },
  {
    n: 6, ar: "الحديث عن العائلة", en: "Talking About Family",
    traps: [
      { p: "get along", t: "تُربط t بـ a فتُسمع كـ (ge-da-long) وتعني (ينسجم مع)." },
      { p: "older brother", t: "حرف r الأمريكي في نهاية الكلمتين واضح ومستدير." }
    ],
    lines: [
      ["M", "Do you have a big family, Lisa?", "هل لديكِ عائلة كبيرة يا ليزا؟"],
      ["F", "Pretty big! I have one brother and three sisters.", "كبيرة نوعاً ما! لدي أخ واحد وثلاث أخوات."],
      ["M", "Whoa, your house must be really fun!", "واو، لا بد أن منزلكم ممتع جداً!"],
      ["F", "Yes, it's never quiet at home.", "نعم، المنزل لا يكون هادئاً أبداً."],
      ["M", "Are you the oldest or the youngest?", "هل أنتِ الكبرى أم الصغرى؟"],
      ["F", "I'm right in the middle. How about you?", "أنا في المنتصف تماماً. وأنت؟"],
      ["M", "I only have one older brother.", "لدي أخ واحد أكبر مني فقط."],
      ["F", "Do you guys get along well?", "هل تنسجمان معاً بشكل جيد؟"],
      ["M", "Yeah, we're best friends. We play games together.", "نعم، نحن أعز أصدقاء. نلعب الألعاب معاً."],
      ["F", "That's so nice. Family is everything.", "هذا لطيف جداً. العائلة هي كل شيء."]
    ],
    shadow: ["Pretty big!", "Do you guys get along well?", "We're best friends.", "Family is everything."],
    quiz: [
      { q: "كم عدد إخوة ليزا؟", o: ["أخ واحد و3 أخوات", "أخوان وأخت", "وحيدة"], a: 0, e: "قالت: I have one brother and three sisters." }
    ]
  },
  {
    n: 7, ar: "الوقت والساعات", en: "Telling the Time",
    traps: [
      { p: "eight thirty", t: "حرف t في thirty يُنطق كـ d خفيفة: (thir-dee)." },
      { p: "You'll make it", t: "تعبير أمريكي يعني (ستلحق بالموعد / ستنجح في الوصول)." }
    ],
    lines: [
      ["F", "Excuse me, do you have the time?", "عذراً، هل تعرف كم الساعة؟"],
      ["M", "Sure, let me check my watch. It's eight thirty.", "بالتأكيد، دعيني أنظر لساعتي. إنها الثامنة والنصف."],
      ["F", "Oh no! My train leaves at eight forty-five!", "يا إلهي! قطاري يغادر الساعة 8:45!"],
      ["M", "Don't worry, the station is really close.", "لا تقلقي، المحطة قريبة جداً."],
      ["F", "How long does it take to walk there?", "كم يستغرق المشي إلى هناك؟"],
      ["M", "Only about five minutes from here.", "حوالي خمس دقائق فقط من هنا."],
      ["F", "Phew! So I still have ten minutes.", "يا للراحة! إذن ما زال لدي عشر دقائق."],
      ["M", "Yes, you'll make it easily. Just walk fast.", "نعم، ستلحقين به بسهولة. فقط امشي بسرعة."],
      ["F", "Thank you so much for your help!", "شكراً جزيلاً لمساعدتك!"],
      ["M", "You're welcome! Have a safe trip.", "على الرحب والسعة! رحلة آمنة."]
    ],
    shadow: ["Do you have the time?", "It's eight thirty.", "Don't worry.", "You'll make it easily."],
    quiz: [
      { q: "متى يغادر القطار؟", o: ["8:30", "8:45", "9:00"], a: 1, e: "قالت: My train leaves at eight forty-five." }
    ]
  },
  {
    n: 8, ar: "الأيام والروتين الأسبوعي", en: "Days and Weekly Routine",
    traps: [
      { p: "sleep in", t: "تعبير يعني (ينام لوقت متأخر في الصباح)، وتُربط: (slee-pin)." },
      { p: "grocery shopping", t: "تُقرأ بمرونة: (gro-shree shopping)." }
    ],
    lines: [
      ["M", "What does your normal week look like?", "كيف يبدو أسبوعك العادي؟"],
      ["F", "Well, I work from Monday to Thursday.", "حسناً، أعمل من الاثنين إلى الخميس."],
      ["M", "That's nice! What do you do on Friday?", "هذا لطيف! ماذا تفعلين يوم الجمعة؟"],
      ["F", "I sleep in late and visit my parents.", "أنام لوقت متأخر وأزور والديّ."],
      ["M", "What about the weekend?", "وماذا عن عطلة نهاية الأسبوع؟"],
      ["F", "On Saturday, I go grocery shopping and clean.", "يوم السبت أتسوق للبقالة وأنظف المنزل."],
      ["M", "And Sunday is your rest day?", "والأحد هو يوم راحتك؟"],
      ["F", "Exactly! I watch movies and drink hot coffee.", "بالضبط! أشاهد الأفلام وأشرب القهوة الساخنة."],
      ["M", "That sounds like a very balanced week.", "يبدو أسبوعاً متوازناً جداً."],
      ["F", "It really is. I love my routine.", "إنه كذلك حقاً. أحب روتيني."]
    ],
    shadow: ["I work from Monday to Thursday.", "I sleep in late.", "Grocery shopping.", "I love my routine."],
    quiz: [
      { q: "ما هو يوم الراحة للمتحدثة؟", o: ["السبت", "الأحد", "الخميس"], a: 1, e: "أكدت أن الأحد (Sunday) هو يوم الراحة." }
    ]
  },
  {
    n: 9, ar: "طلب القهوة والأسعار", en: "Ordering Coffee and Prices",
    traps: [
      { p: "What can I get you?", t: "السؤال الأشهر في المقاهي الأمريكية (ماذا أُحضر لك؟)." },
      { p: "Sure thing!", t: "رد أمريكي ودود يعني (بالتأكيد / من عيوني)." }
    ],
    lines: [
      ["F", "Hi! Welcome to Sunrise Coffee. What can I get you?", "أهلاً! مرحباً بك في مقهى صن رايز. ماذا أُحضر لك؟"],
      ["M", "Hi! Can I get a medium iced coffee, please?", "أهلاً! هل يمكنني الحصول على قهوة مثلجة وسط من فضلك؟"],
      ["F", "Sure thing! Would you like milk or sugar in that?", "بالتأكيد! هل تريد حليباً أو سكراً فيها؟"],
      ["M", "Yes, a little milk and two sugars, please.", "نعم، قليل من الحليب وملعقتين سكر من فضلك."],
      ["F", "Got it. Anything to eat today?", "تم. هل تريد أي شيء للأكل اليوم؟"],
      ["M", "No, just the coffee. How much is that?", "لا، القهوة فقط. بكم الحساب؟"],
      ["F", "Your total is four dollars and fifty cents.", "الإجمالي 4 دولارات و50 سنتاً."],
      ["M", "Here is five dollars. Keep the change.", "تفضلي خمسة دولارات. احتفظي بالباقي."],
      ["F", "Thank you! Your coffee will be ready in a minute.", "شكراً لك! قهوتك ستكون جاهزة خلال دقيقة."],
      ["M", "Awesome, thank you so much.", "رائع، شكراً جزيلاً."]
    ],
    shadow: ["What can I get you?", "Can I get a medium iced coffee?", "Sure thing!", "Keep the change."],
    quiz: [
      { q: "كم كان إجمالي سعر القهوة؟", o: ["4.50 دولار", "5 دولارات", "3 دولارات"], a: 0, e: "قالت: Your total is four dollars and fifty cents." }
    ]
  },
  {
    n: 10, ar: "الاتجاهات البسيطة", en: "Simple Street Directions",
    traps: [
      { p: "two blocks away", t: "الـ block في أمريكا هو مربع سكني (شارع/تقاطع)." },
      { p: "Have a good one!", t: "طريقة أمريكية طبيعية جداً لقول (أتمنى لك يوماً سعيداً)." }
    ],
    lines: [
      ["M", "Excuse me, is there a pharmacy near here?", "عذراً، هل توجد صيدلية بالقرب من هنا؟"],
      ["F", "Yes, there's a big one just two blocks away.", "نعم، توجد واحدة كبيرة على بُعد شارعين فقط."],
      ["M", "Great! How do I get there?", "رائع! كيف أصل إلى هناك؟"],
      ["F", "Go straight down this street until the traffic light.", "سر للأمام في هذا الشارع حتى إشارة المرور."],
      ["M", "Okay, straight to the traffic light. Then what?", "حسناً، للأمام حتى الإشارة. ثم ماذا؟"],
      ["F", "Turn left at the corner, right next to the bank.", "انعطف يساراً عند الزاوية، بجانب البنك مباشرة."],
      ["M", "Is it on the right side or the left side?", "هل هي على الجانب الأيمن أم الأيسر؟"],
      ["F", "You'll see it on your right. It has a big green sign.", "ستراها على يمينك. عليها لافتة خضراء كبيرة."],
      ["M", "That sounds super easy to find. Thanks!", "يبدو من السهل جداً إيجادها. شكراً!"],
      ["F", "No problem at all. Have a good one!", "لا مشكلة على الإطلاق. أتمنى لك يوماً سعيداً!"]
    ],
    shadow: ["Two blocks away.", "Go straight down this street.", "Turn left at the corner.", "Have a good one!"],
    quiz: [
      { q: "ما لون اللافتة على الصيدلية؟", o: ["زرقاء", "خضراء", "حمراء"], a: 1, e: "قالت: It has a big green sign." }
    ]
  }
);
