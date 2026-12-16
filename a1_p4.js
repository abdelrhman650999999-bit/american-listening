window.A1_DATA.push(
  {
    n: 31, ar: "إجراء مكالمة هاتفية", en: "Making a Phone Call",
    traps: [
      { p: "What's going on?", t: "تحية أمريكية شائعة تعني (إيه الأخبار؟)." },
      { p: "eight thirty sharp", t: "كلمة sharp بعد الوقت تعني (بالثانية / بالظبط بدون تأخير)." }
    ],
    lines: [
      ["F", "Hello? This is Sarah speaking.", "ألو؟ معك سارة."],
      ["M", "Hi Sarah! It's Mike. How are you doing?", "أهلاً سارة! أنا مايك. كيف حالك؟"],
      ["F", "Hey Mike! I'm good, thanks. What's going on?", "أهلاً مايك! أنا بخير شكراً. ما الأخبار؟"],
      ["M", "I'm calling to ask about tomorrow's class.", "أتصل لأسأل عن محاضرة الغد."],
      ["F", "Oh, it starts at nine o'clock instead of ten.", "أوه، تبدأ الساعة التاسعة بدلاً من العاشرة."],
      ["M", "Good thing I called! I almost forgot.", "جيد أنني اتصلت! كدت أنسى."],
      ["F", "No worries. Do you need a ride there?", "لا تقلق. هل تحتاج توصيلة إلى هناك؟"],
      ["M", "That would be awesome, thank you!", "سيكون ذلك رائعاً، شكراً لكِ!"],
      ["F", "I'll pick you up at eight thirty sharp.", "سأمر لأخذك الساعة 8:30 تماماً."],
      ["M", "Perfect! Talk to you tomorrow.", "ممتاز! أكلمك غداً."]
    ],
    shadow: ["This is Sarah speaking.", "What's going on?", "Eight thirty sharp."],
    quiz: [{ q: "في أي ساعة تبدأ محاضرة الغد؟", o: ["التاسعة", "العاشرة", "الثامنة والنصف"], a: 0, e: "قالت: it starts at nine o'clock." }]
  },
  {
    n: 32, ar: "ترك رسالة صوتية", en: "Leaving a Voicemail",
    traps: [
      { p: "if you can make it", t: "تعبير أمريكي يعني (لو تقدر تحضر / تيجي)." },
      { p: "get a chance", t: "يعني (لما تفضى / تلاقي فرصة)." }
    ],
    lines: [
      ["F", "Hi, you've reached David. Please leave a message.", "مرحباً، لقد وصلت لديفيد. يرجى ترك رسالة."],
      ["M", "Hey David, this is Sam calling.", "أهلاً ديفيد، معك سام."],
      ["M", "Sorry I missed you! I'm calling about Friday night.", "آسف لعدم اللحاق بك! أتصل بخصوص ليلة الجمعة."],
      ["M", "A few of us are going out for dinner at seven.", "بعضنا سيخرج للعشاء الساعة السابعة."],
      ["M", "We're trying that new burger place downtown.", "سنجرب مطعم البرجر الجديد في وسط البلد."],
      ["M", "Let me know if you can make it.", "أخبرني إذا كنت تستطيع الحضور."],
      ["M", "Just text me back whenever you get a chance.", "فقط راسلني متى وجدت فرصة."],
      ["M", "If you're busy, no problem at all.", "إذا كنت مشغولاً، لا مشكلة على الإطلاق."],
      ["M", "Hope you're having a great week so far!", "أتمنى أن يكون أسبوعك رائعاً حتى الآن!"],
      ["M", "Alright, talk soon. Bye!", "حسناً، نتحدث قريباً. سلام!"]
    ],
    shadow: ["Please leave a message.", "Let me know if you can make it.", "Whenever you get a chance."],
    quiz: [{ q: "أين سيذهبون للعشاء ليلة الجمعة؟", o: ["مطعم بيتزا", "مطعم برجر جديد", "مقهى"], a: 1, e: "قال: that new burger place downtown." }]
  },
  {
    n: 33, ar: "التعبير عن المشاعر", en: "Expressing Feelings",
    traps: [
      { p: "I bet!", t: "تعبير أمريكي يعني (أكيد طبعاً / أراهن على ذلك)." },
      { p: "It's on me", t: "يعني (الحساب عليّ أنا / عزومتي)." }
    ],
    lines: [
      ["M", "Hey Lisa, you look really happy today!", "أهلاً ليزا، تبدين سعيدة جداً اليوم!"],
      ["F", "I am! I just passed my driving test!", "أنا كذلك! لقد نجحت للتو في اختبار القيادة!"],
      ["M", "Congratulations! That's amazing news!", "مبروك! هذه أخبار مذهلة!"],
      ["F", "Thank you! I was so nervous this morning.", "شكراً! كنت متوترة جداً هذا الصباح."],
      ["M", "I bet! Driving tests can be really stressful.", "أكيد! اختبارات القيادة قد تكون موترة جداً."],
      ["F", "Yeah, my hands were shaking at first.", "نعم، كانت يداي ترتجفان في البداية."],
      ["M", "Well, you did it! You should be proud of yourself.", "حسناً، لقد فعلتها! يجب أن تكوني فخورة بنفسك."],
      ["F", "Thanks, I feel so relieved now.", "شكراً، أشعر براحة كبيرة الآن."],
      ["M", "Let's celebrate with some ice cream later.", "لنحتفل ببعض الآيس كريم لاحقاً."],
      ["F", "Sounds awesome! It's on me today.", "يبدو رائعاً! الحساب عليّ اليوم."]
    ],
    shadow: ["Congratulations!", "Proud of yourself.", "It's on me today."],
    quiz: [{ q: "لماذا ليزا سعيدة اليوم؟", o: ["حصلت على وظيفة", "نجحت في اختبار القيادة", "اشترت سيارة"], a: 1, e: "قالت: I just passed my driving test!" }]
  },
  {
    n: 34, ar: "إبداء الرأي ببساطة", en: "Giving Simple Opinions",
    traps: [
      { p: "Same here", t: "رد أمريكي سريع يعني (وأنا كمان / نفس الشيء)." },
      { p: "usual spot", t: "كلمة spot في الأمريكية تعني (مكاننا المعتاد)." }
    ],
    lines: [
      ["F", "So, what did you think of the new coffee shop?", "إذن، ما رأيك في المقهى الجديد؟"],
      ["M", "Honestly, I really liked it! The coffee was great.", "بصراحة، أعجبني جداً! القهوة كانت رائعة."],
      ["F", "Really? I thought it was a little too noisy.", "حقاً؟ ظننته صاخباً أكثر من اللازم."],
      ["M", "Yeah, that's true, it was pretty crowded.", "نعم هذا صحيح، كان مزدحماً جداً."],
      ["F", "What about the prices? Did you think they were fair?", "وماذا عن الأسعار؟ هل ظننتها عادلة؟"],
      ["M", "In my opinion, they are a bit expensive.", "في رأيي، هي غالية قليلاً."],
      ["F", "I agree. I still prefer our usual spot.", "أتفق. ما زلت أفضل مكاننا المعتاد."],
      ["M", "Same here. The usual place is much more relaxing.", "وأنا أيضاً. المكان المعتاد أكثر هدوءاً بكثير."],
      ["F", "Let's go back there next time.", "لنعد إلى هناك في المرة القادمة."],
      ["M", "Deal! Good coffee and a quiet table.", "اتفقنا! قهوة جيدة وطاولة هادئة."]
    ],
    shadow: ["What did you think of...?", "In my opinion.", "Same here."],
    quiz: [{ q: "ما رأي المتحدث في أسعار المقهى الجديد؟", o: ["رخيصة", "غالية قليلاً", "مجانية"], a: 1, e: "قال: they are a bit expensive." }]
  },
  {
    n: 35, ar: "طلب المساعدة بأدب", en: "Asking for Help Politely",
    traps: [
      { p: "Could you help me", t: "تُدمج Could مع you فتُسمع: (Coo-ja help me)." },
      { p: "You're a lifesaver", t: "تعبير أمريكي لطيف يعني (أنت منقذي / أنقذتني)." }
    ],
    lines: [
      ["M", "Excuse me, could you help me for a second?", "عذراً، هل يمكنك مساعدتي لثانية؟"],
      ["F", "Of course! What do you need help with?", "بالطبع! بماذا تحتاج المساعدة؟"],
      ["M", "My suitcase is really heavy. Can you hold the door?", "حقيبتي ثقيلة جداً. هل يمكنك إمساك الباب؟"],
      ["F", "Sure thing! Let me keep it open for you.", "بالتأكيد! دعني أبقيه مفتوحاً لك."],
      ["M", "Thank you so much. I really appreciate it.", "شكراً جزيلاً. أُقدّر ذلك حقاً."],
      ["F", "No problem at all. Are you going to the third floor?", "لا مشكلة أبداً. هل أنت ذاهب للطابق الثالث؟"],
      ["M", "Yes, I am. Could you press number three, please?", "نعم. هل يمكنك الضغط على رقم 3 من فضلك؟"],
      ["F", "Got it! There you go.", "تم! تفضل."],
      ["M", "You're a lifesaver. Have a great day!", "أنتِ منقذتي. أتمنى لكِ يوماً رائعاً!"],
      ["F", "You too! Take care.", "وأنت أيضاً! اعتنِ بنفسك."]
    ],
    shadow: ["Could you help me?", "I really appreciate it.", "You're a lifesaver."],
    quiz: [{ q: "إلى أي طابق يذهب الرجل؟", o: ["الأول", "الثاني", "الثالث"], a: 2, e: "قال: Could you press number three, please?" }]
  },
  {
    n: 36, ar: "حجز غرفة فندق", en: "Booking a Hotel Room",
    traps: [
      { p: "including tax", t: "تعني (شامل الضريبة)." },
      { p: "ninety dollars", t: "حرف t في ninety يُخفف في الأمريكية: (nine-dee)." }
    ],
    lines: [
      ["F", "Grand Hotel, how may I help you today?", "فندق جراند، كيف يمكنني مساعدتك اليوم؟"],
      ["M", "Hi, I'd like to book a room for this weekend.", "أهلاً، أود حجز غرفة لعطلة نهاية الأسبوع."],
      ["F", "Sure! For how many nights?", "بالتأكيد! لكم ليلة؟"],
      ["M", "Just two nights, Friday and Saturday.", "ليلتان فقط، الجمعة والسبت."],
      ["F", "Would you like a single bed or two double beds?", "هل تريد سريراً فردياً أم سريرين مزدوجين؟"],
      ["M", "A single bed is fine. Is breakfast included?", "سرير فردي مناسب. هل الإفطار مشمول؟"],
      ["F", "Yes, free breakfast is served from seven to ten.", "نعم، الإفطار المجاني يُقدم من السابعة للعاشرة."],
      ["M", "Awesome! How much is it per night?", "رائع! بكم الليلة؟"],
      ["F", "It's ninety dollars a night, including tax.", "90 دولاراً لليلة، شامل الضريبة."],
      ["M", "Great, I'd like to confirm the reservation, please.", "ممتاز، أود تأكيد الحجز من فضلك."]
    ],
    shadow: ["I'd like to book a room.", "Is breakfast included?", "Confirm the reservation."],
    quiz: [{ q: "بكم سعر الليلة الواحدة؟", o: ["70 دولاراً", "90 دولاراً", "100 دولار"], a: 1, e: "قالت: It's ninety dollars a night." }]
  },
  {
    n: 37, ar: "إنهاء إجراءات المطار", en: "At the Airport Check-in",
    traps: [
      { p: "checking any bags", t: "تعني (هل ستشحن حقائب في بطن الطائرة؟)." },
      { p: "You're all set!", t: "تعبير أمريكي شائع جداً يعني (كده كله تمام وخلصنا!)." }
    ],
    lines: [
      ["F", "Good afternoon! May I see your passport and ticket?", "مساء الخير! هل أرى جواز سفرك وتذكرتك؟"],
      ["M", "Here you go. I'm flying to New York.", "تفضلي. أنا مسافر إلى نيويورك."],
      ["F", "Thank you. Are you checking any bags today?", "شكراً. هل ستشحن أي حقائب اليوم؟"],
      ["M", "Just this one suitcase. I have a small backpack too.", "هذه الحقيبة فقط. ولدي حقيبة ظهر صغيرة أيضاً."],
      ["F", "Please place your suitcase on the scale.", "يرجى وضع حقيبتك على الميزان."],
      ["M", "Sure. Is it under the weight limit?", "بالتأكيد. هل هي ضمن الوزن المسموح؟"],
      ["F", "Yes, it's totally fine. Window or aisle seat?", "نعم، مناسبة تماماً. مقعد بجانب النافذة أم الممر؟"],
      ["M", "A window seat, please, if you have one.", "مقعد بجانب النافذة من فضلك، إن وجد."],
      ["F", "You're all set! Boarding starts at gate twelve.", "كل شيء جاهز! الصعود يبدأ من بوابة 12."],
      ["M", "Thank you so much!", "شكراً جزيلاً!"]
    ],
    shadow: ["Checking any bags?", "Window or aisle seat?", "You're all set!"],
    quiz: [{ q: "من أي بوابة يبدأ صعود الطائرة؟", o: ["بوابة 2", "بوابة 10", "بوابة 12"], a: 2, e: "قالت: Boarding starts at gate twelve." }]
  },
  {
    n: 38, ar: "تسجيل الدخول في الفندق", en: "Checking into a Hotel",
    traps: [
      { p: "four oh two", t: "الأمريكان يقرؤون الصفر في أرقام الغرف كحرف O: (4-oh-2)." },
      { p: "pull up your booking", t: "يعني (أفتح بيانات حجزك على الكمبيوتر)." }
    ],
    lines: [
      ["M", "Hi! I have a reservation under the name Alex Brown.", "أهلاً! لدي حجز باسم أليكس براون."],
      ["F", "Welcome, Mr. Brown! Let me pull up your booking.", "مرحباً سيد براون! دعني أفتح حجزك."],
      ["M", "Thanks. Is my room ready?", "شكراً. هل غرفتي جاهزة؟"],
      ["F", "Yes, you're in room four oh two on the fourth floor.", "نعم، أنت في غرفة 402 في الطابق الرابع."],
      ["M", "Great! What's the Wi-Fi password?", "رائع! ما كلمة سر الواي فاي؟"],
      ["F", "It's written right here on your key card folder.", "مكتوبة هنا على حافظة بطاقة المفتاح."],
      ["M", "Awesome. What time is check-out on Sunday?", "ممتاز. متى موعد المغادرة يوم الأحد؟"],
      ["F", "Check-out is at eleven o'clock in the morning.", "المغادرة الساعة الحادية عشرة صباحاً."],
      ["M", "Perfect. Where are the elevators?", "ممتاز. أين المصاعد؟"],
      ["F", "Right down the hall to your left. Enjoy your stay!", "في آخر الممر على يسارك. إقامة سعيدة!"]
    ],
    shadow: ["I have a reservation.", "What time is check-out?", "Enjoy your stay!"],
    quiz: [{ q: "ما رقم غرفة أليكس؟", o: ["402", "204", "400"], a: 0, e: "قالت: room four oh two (402)." }]
  },
  {
    n: 39, ar: "الحديث عن الأهداف المستقبلية", en: "Talking About Future Goals",
    traps: [
      { p: "not going to", t: "تُقرأ في الأمريكية السريعة: (not gonna)." },
      { p: "give up", t: "تُربط الكلمتان: (gi-vup) وتعني يستسلم." }
    ],
    lines: [
      ["F", "So, what are your goals for this year, Omar?", "إذن، ما هي أهدافك لهذا العام يا عمر؟"],
      ["M", "My biggest goal is to speak English fluently.", "أكبر أهدافي هو التحدث بالإنجليزية بطلاقة."],
      ["F", "That's awesome! How are you practicing?", "هذا رائع! كيف تتدرب؟"],
      ["M", "I listen to American English every single day.", "أستمع للإنجليزية الأمريكية كل يوم."],
      ["F", "Do you also practice speaking out loud?", "هل تتدرب أيضاً على التحدث بصوت عالٍ؟"],
      ["M", "Yes, I repeat sentences right after the audio.", "نعم، أردد الجمل مباشرة بعد الصوت."],
      ["F", "That's the best way to build confidence!", "هذه أفضل طريقة لبناء الثقة!"],
      ["M", "I already feel much better than last month.", "أشعر بالفعل أنني أفضل بكثير من الشهر الماضي."],
      ["F", "I'm sure you'll reach your goal very soon.", "أنا متأكدة أنك ستصل لهدفك قريباً جداً."],
      ["M", "Thanks! I'm not going to give up.", "شكراً! لن أستسلم أبداً."]
    ],
    shadow: ["My biggest goal.", "Build confidence.", "I'm not going to give up."],
    quiz: [{ q: "كيف يتدرب عمر على التحدث؟", o: ["يكتب فقط", "يردد الجمل بعد الصوت", "يحفظ قواميس"], a: 1, e: "قال: I repeat sentences right after the audio." }]
  },
  {
    n: 40, ar: "الاحتفال بإنهاء مستوى A1", en: "A1 Level Celebration",
    traps: [
      { p: "Can you believe", t: "تُقرأ سريعة: (Can-ya believe) وتعني (هل تصدق؟)." },
      { p: "You earned this!", t: "تعبير تشجيعي أمريكي يعني (أنت تستحق هذا عن جدارة!)." }
    ],
    lines: [
      ["F", "Hey! Can you believe you finished forty lessons?", "أهلاً! هل تصدق أنك أنهيت أربعين درساً؟"],
      ["M", "Honestly, it feels amazing! I'm so proud.", "بصراحة، الشعور مذهل! أنا فخور جداً."],
      ["F", "Think about how much easier English sounds now.", "فكّر كم أصبحت الإنجليزية أسهل الآن."],
      ["M", "Yeah! At first, natural speed sounded super fast.", "نعم! في البداية كانت السرعة الطبيعية تبدو سريعة جداً."],
      ["F", "And now you can catch the words without stressing.", "والآن يمكنك التقاط الكلمات دون توتر."],
      ["M", "Definitely! Practicing a little every day really works.", "بالتأكيد! التدرب قليلاً كل يوم ينجح حقاً."],
      ["F", "Are you ready to move up to the next level?", "هل أنت مستعد للانتقال للمستوى التالي؟"],
      ["M", "One hundred percent! I'm excited for A2.", "مئة بالمئة! أنا متحمس لمستوى A2."],
      ["F", "You earned this! Take a moment to celebrate.", "أنت تستحق هذا! خذ لحظة للاحتفال."],
      ["M", "Thank you! Let's keep going!", "شكراً! لنستمر!"]
    ],
    shadow: ["Can you believe...?", "One hundred percent!", "Let's keep going!"],
    quiz: [{ q: "ما المستوى الذي يستعد المتحدث للانتقال إليه؟", o: ["A1", "A2", "B2"], a: 1, e: "قال: I'm excited for A2." }]
  }
);
