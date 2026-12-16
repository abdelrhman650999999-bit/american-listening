window.A1_DATA.push(
  {
    n: 11, ar: "طلب الطعام في مطعم", en: "Ordering Food at a Restaurant",
    traps: [
      { p: "I'll have", t: "تُدمج سريعاً فتُسمع: (Ayl hav) وهي الطريقة الأشهر للطلب في المطاعم الأمريكية." },
      { p: "bottle of water", t: "حرف t يُنطق كـ d خفيفة في الأمريكية: (baddle uv wadder)." }
    ],
    lines: [
      ["F", "Hi, welcome! Are you ready to order?", "أهلاً، مرحباً! هل أنت مستعد للطلب؟"],
      ["M", "Yes, I think so. What do you recommend?", "نعم، أعتقد ذلك. بماذا تنصحين؟"],
      ["F", "Our grilled chicken sandwich is very popular today.", "ساندويتش الدجاج المشوي لدينا مطلوب جداً اليوم."],
      ["M", "That sounds great. I'll have the chicken sandwich, please.", "يبدو رائعاً. سآخذ ساندويتش الدجاج من فضلك."],
      ["F", "Would you like fries or a side salad with that?", "هل تريد بطاطس مقلية أم سلطة جانبية معه؟"],
      ["M", "I'll take the fries, please.", "سآخذ البطاطس المقلية من فضلك."],
      ["F", "Awesome. And what would you like to drink?", "رائع. وماذا تحب أن تشرب؟"],
      ["M", "Just a bottle of cold water, please.", "زجاجة ماء بارد فقط من فضلك."],
      ["F", "Got it! Your food will be out in ten minutes.", "تم! سيصل طعامك خلال عشر دقائق."],
      ["M", "Thank you so much!", "شكراً جزيلاً!"]
    ],
    shadow: ["Are you ready to order?", "I'll have the chicken sandwich.", "What would you like to drink?"],
    quiz: [{ q: "ماذا اختار الزبون بجانب الساندويتش؟", o: ["سلطة جانبية", "بطاطس مقلية", "شوربة"], a: 1, e: "قال: I'll take the fries, please." }]
  },
  {
    n: 12, ar: "التسوق في السوبر ماركت", en: "Grocery Shopping",
    traps: [
      { p: "aisle three", t: "حرف s في aisle صامت تماماً وتُنطق مثل I'll: (eye-ul)." },
      { p: "right next to", t: "تُدمج الـ t في next مع to فتُسمع: (right nex-to)." }
    ],
    lines: [
      ["M", "Excuse me, where can I find the fresh milk?", "عذراً، أين أجد الحليب الطازج؟"],
      ["F", "It's in aisle three, right next to the eggs.", "إنه في الممر الثالث، بجانب البيض مباشرة."],
      ["M", "Great, thanks! Do you also have brown bread?", "رائع، شكراً! هل لديكم خبز أسمر أيضاً؟"],
      ["F", "Yes, the bakery is in the back of the store.", "نعم، المخبز في الجزء الخلفي من المتجر."],
      ["M", "Awesome. Are the apples on sale today?", "ممتاز. هل هناك خصم على التفاح اليوم؟"],
      ["F", "Yes, they are two dollars a bag right now.", "نعم، الكيس بدولارين حالياً."],
      ["M", "Oh, that's a really good price!", "أوه، هذا سعر جيد جداً!"],
      ["F", "They are super fresh too. Anything else I can help with?", "وهو طازج جداً أيضاً. هل هناك أي شيء آخر أساعدك به؟"],
      ["M", "No, that's everything I need. Thank you!", "لا، هذا كل ما أحتاجه. شكراً لكِ!"],
      ["F", "You're welcome! Have a great day.", "على الرحب والسعة! أتمنى لك يوماً رائعاً."]
    ],
    shadow: ["Where can I find the fresh milk?", "Right next to the eggs.", "On sale today."],
    quiz: [{ q: "بكم كيس التفاح اليوم؟", o: ["دولار واحد", "دولاران", "ثلاثة دولارات"], a: 1, e: "قالت: they are two dollars a bag right now." }]
  },
  {
    n: 13, ar: "شراء الملابس والمقاسات", en: "Buying Clothes and Sizes",
    traps: [
      { p: "Let me check", t: "تُدمج Let me في الكلام الأمريكي السريع إلى: (Lemme check)." },
      { p: "try it on", t: "تُربط الكلمات الثلاث معاً: (try-i-don)." }
    ],
    lines: [
      ["F", "Hi there! Can I help you find anything?", "أهلاً بك! هل يمكنني مساعدتك في إيجاد شيء؟"],
      ["M", "Yes, I really like this black jacket.", "نعم، أعجبني هذا الجاكيت الأسود جداً."],
      ["F", "It's a great choice! What size do you wear?", "اختيار رائع! ما المقاس الذي ترتديه؟"],
      ["M", "I usually wear a medium. Do you have it?", "عادةً أرتدي مقاس وسط. هل لديكم منه؟"],
      ["F", "Let me check the rack. Yes, we have one medium left!", "دعني أتفقد الرف. نعم، بقيت لدينا قطعة واحدة وسط!"],
      ["M", "Awesome! Can I try it on?", "رائع! هل يمكنني تجربته؟"],
      ["F", "Of course! The fitting rooms are right over there.", "بالطبع! غرف القياس هناك مباشرة."],
      ["M", "Thanks! Give me just a second.", "شكراً! أعطني ثانية واحدة فقط."],
      ["F", "How does it fit?", "كيف مقاسه؟"],
      ["M", "It fits perfectly! I'll take it.", "مقاسه مثالي تماماً! سآخذه."]
    ],
    shadow: ["What size do you wear?", "Can I try it on?", "It fits perfectly!"],
    quiz: [{ q: "ما المقاس الذي يرتديه الزبون عادة؟", o: ["صغير", "وسط (Medium)", "كبير"], a: 1, e: "قال: I usually wear a medium." }]
  },
  {
    n: 14, ar: "الدفع كاش أو بالكارت", en: "Paying by Cash or Card",
    traps: [
      { p: "twenty-four", t: "الأمريكان غالباً يسقطون الـ t الثانية في twenty: (twen-nee four)." },
      { p: "Here you go!", t: "تعبير أمريكي شائع جداً عند تسليم شيء لشخص (تفضل)." }
    ],
    lines: [
      ["F", "Did you find everything you were looking for?", "هل وجدت كل ما كنت تبحث عنه؟"],
      ["M", "Yes, thank you! Just these two shirts.", "نعم، شكراً! هذين القميصين فقط."],
      ["F", "Alright, your total is twenty-four dollars.", "حسناً، إجمالي حسابك 24 دولاراً."],
      ["M", "Great. Do you accept credit cards?", "رائع. هل تقبلون بطاقات الائتمان؟"],
      ["F", "Yes, we take both cash and cards.", "نعم، نقبل الكاش والبطاقات معاً."],
      ["M", "I'll pay with cash today. Here is thirty dollars.", "سأدفع نقداً اليوم. تفضلي 30 دولاراً."],
      ["F", "Thank you. Here is your six dollars change.", "شكراً. تفضل 6 دولارات الباقي."],
      ["M", "Would you like me to put the receipt in the bag?", "هل تفضل وضع الإيصال داخل الكيس؟"],
      ["F", "Actually, yes, please put it in the bag.", "في الحقيقة نعم، ضعه في الكيس من فضلك."],
      ["M", "Here you go! Have a wonderful afternoon.", "تفضل! أتمنى لك فترة بعد ظهر رائعة."]
    ],
    shadow: ["Your total is twenty-four dollars.", "Cash or card?", "Here you go!"],
    quiz: [{ q: "كم كان الباقي الذي استلمه الزبون؟", o: ["4 دولارات", "6 دولارات", "10 دولارات"], a: 1, e: "دفع 30 دولاراً لحساب 24، فالباقي 6 دولارات (six dollars change)." }]
  },
  {
    n: 15, ar: "الوجبات اليومية والطعام المفضل", en: "Daily Meals and Favorite Food",
    traps: [
      { p: "usually", t: "تُقرأ سريعة في الأمريكية: (yoo-zhuh-lee)." },
      { p: "Nothing beats", t: "تعبير أمريكي يعني (لا شيء يضاهي / لا يوجد أفضل من)." }
    ],
    lines: [
      ["M", "What do you usually eat for breakfast, Anna?", "ماذا تأكلين عادةً على الإفطار يا آنا؟"],
      ["F", "I usually have eggs, toast, and a cup of coffee.", "عادةً أتناول البيض والتوست وكوب قهوة."],
      ["M", "That sounds healthy! What about lunch?", "يبدو صحياً! وماذا عن الغداء؟"],
      ["F", "For lunch, I eat something quick, like a turkey sandwich.", "للغداء، آكل شيئاً سريعاً مثل ساندويتش ديك رومي."],
      ["M", "Do you cook dinner at home every night?", "هل تطبخين العشاء في المنزل كل ليلة؟"],
      ["F", "Most nights, yes. I love making pasta and grilled chicken.", "معظم الليالي، نعم. أحب عمل المكرونة والدجاج المشوي."],
      ["M", "What is your absolute favorite food?", "ما هو طعامك المفضل على الإطلاق؟"],
      ["F", "Definitely pizza! I eat it every Friday night.", "بالتأكيد البيتزا! آكلها كل ليلة جمعة."],
      ["M", "Me too! Nothing beats hot pizza on the weekend.", "وأنا أيضاً! لا شيء يضاهي البيتزا الساخنة في العطلة."],
      ["F", "I totally agree with you.", "أتفق معك تماماً."]
    ],
    shadow: ["What do you usually eat for breakfast?", "Something quick.", "I totally agree with you."],
    quiz: [{ q: "متى تأكل آنا البيتزا؟", o: ["كل ليلة جمعة", "كل يوم على الغداء", "يوم الأحد"], a: 0, e: "قالت: I eat it every Friday night." }]
  },
  {
    n: 16, ar: "ركوب الأتوبيس أو المترو", en: "Taking the Bus or Subway",
    traps: [
      { p: "in front of", t: "تُقرأ متصلة وسريعة كـ (in frunt-uv)." },
      { p: "exact change", t: "تعني (فكة مضبوطة / نفس المبلغ بالظبط)." }
    ],
    lines: [
      ["F", "Excuse me, does this bus go downtown?", "عذراً، هل يذهب هذا الأتوبيس لوسط البلد؟"],
      ["M", "Yes, it does. It stops right in front of the main station.", "نعم. يتوقف أمام المحطة الرئيسية مباشرة."],
      ["F", "Great! How much is the bus ticket?", "رائع! بكم تذكرة الأتوبيس؟"],
      ["M", "It's two dollars and fifty cents.", "بدولارين وخمسين سنتاً."],
      ["F", "Can I pay the driver with cash?", "هل يمكنني الدفع للسائق نقداً؟"],
      ["M", "Yes, just make sure you have exact change.", "نعم، فقط تأكدي أن معكِ المبلغ مضبوطاً (فكة)."],
      ["F", "How many stops until we get downtown?", "كم محطة حتى نصل لوسط البلد؟"],
      ["M", "About five stops. It takes fifteen minutes.", "حوالي خمس محطات. يستغرق الأمر 15 دقيقة."],
      ["F", "That's really fast. Thank you so much!", "هذا سريع جداً. شكراً جزيلاً!"],
      ["M", "No problem! Enjoy your ride.", "لا مشكلة! استمتعي برحلتك."]
    ],
    shadow: ["Does this bus go downtown?", "Right in front of the main station.", "Exact change."],
    quiz: [{ q: "كم تستغرق الرحلة إلى وسط البلد؟", o: ["5 دقائق", "15 دقيقة", "30 دقيقة"], a: 1, e: "قال: It takes fifteen minutes." }]
  },
  {
    n: 17, ar: "طلب تاكسي للمطار", en: "Taking a Taxi to the Airport",
    traps: [
      { p: "Hop in!", t: "تعبير أمريكي ودود يعني (اركب السيارة) ويُقرأ متصلاً: (ho-pin)." },
      { p: "Not at all!", t: "تُربط الكلمات الثلاث معاً فتُسمع: (No-da-dall)." }
    ],
    lines: [
      ["M", "Hi! Can you take me to the airport, please?", "أهلاً! هل يمكنك توصيلي للمطار من فضلك؟"],
      ["F", "Sure thing! Hop in. Which terminal do you need?", "بالتأكيد! اركب. أي صالة سفر تريد؟"],
      ["M", "Terminal two, please. My flight is at six o'clock.", "صالة 2 من فضلك. رحلتي الساعة السادسة."],
      ["F", "No worries, we have plenty of time.", "لا تقلق، لدينا متسع من الوقت."],
      ["M", "Is the traffic heavy right now?", "هل الزحام شديد الآن؟"],
      ["F", "Not too bad. It should take about twenty minutes.", "ليس سيئاً جداً. سيستغرق حوالي 20 دقيقة."],
      ["M", "That's a relief! I hate being late for flights.", "يا للراحة! أكره التأخر عن الرحلات."],
      ["F", "I understand completely. Let's get you there safely.", "أتفهم ذلك تماماً. لنوصلك إلى هناك بأمان."],
      ["M", "Thank you. Do you mind if I open the window a little?", "شكراً. هل تمانعين لو فتحت النافذة قليلاً؟"],
      ["F", "Not at all! Go right ahead.", "على الإطلاق! تفضل."]
    ],
    shadow: ["Sure thing! Hop in.", "We have plenty of time.", "Go right ahead."],
    quiz: [{ q: "أي صالة سفر يريد الراكب؟", o: ["صالة 1", "صالة 2", "صالة 3"], a: 1, e: "قال: Terminal two, please." }]
  },
  {
    n: 18, ar: "الحديث عن الطقس", en: "Talking About the Weather",
    traps: [
      { p: "might rain", t: "حرف t في نهاية might يُحبس ولا يُنطق بقوة قبل r." },
      { p: "Good thing I asked!", t: "تعبير أمريكي طبيعي يعني (كويس إني سألت!)." }
    ],
    lines: [
      ["F", "Good morning! What's the weather like outside?", "صباح الخير! كيف حال الطقس في الخارج؟"],
      ["M", "It's really sunny and warm right now.", "إنه مشمس ودافئ جداً الآن."],
      ["F", "Oh, nice! So I don't need my heavy jacket?", "أوه جميل! إذن لا أحتاج جاكيتي الثقيل؟"],
      ["M", "No, a light shirt is fine for the morning.", "لا، قميص خفيف مناسب للصباح."],
      ["F", "What about tonight? Is it going to get cold?", "وماذا عن الليلة؟ هل سيصبح الجو بارداً؟"],
      ["M", "Yes, the forecast says it might rain tonight.", "نعم، النشرة الجوية تقول إنه قد تمطر الليلة."],
      ["F", "Good thing I asked! I'll take my umbrella with me.", "جيد أنني سألت! سآخذ مظلتي معي."],
      ["M", "Smart idea. The weather changes fast this month.", "فكرة ذكية. الطقس يتغير بسرعة هذا الشهر."],
      ["F", "I know! Yesterday it was super windy.", "أعلم! بالأمس كانت الرياح شديدة جداً."],
      ["M", "Hopefully, it stays nice for the weekend.", "آمل أن يبقى الجو لطيفاً لعطلة نهاية الأسبوع."]
    ],
    shadow: ["What's the weather like outside?", "It might rain tonight.", "Smart idea."],
    quiz: [{ q: "ماذا قررت المتحدثة أن تأخذ معها؟", o: ["الجاكيت الثقيل", "المظلة (الشمسية)", "نظارة شمس"], a: 1, e: "قالت: I'll take my umbrella with me." }]
  },
  {
    n: 19, ar: "خطط نهاية الأسبوع", en: "Weekend Plans",
    traps: [
      { p: "What are you doing", t: "تُدمج في الكلام الأمريكي السريع: (Wha-da-ya doin)." },
      { p: "going to", t: "تُختصر كثيراً في النطق الطبيعي إلى (gonna)." }
    ],
    lines: [
      ["M", "Hey Claire! What are you doing this weekend?", "أهلاً كلير! ماذا ستفعلين في عطلة نهاية الأسبوع؟"],
      ["F", "Not much yet. I think I'll just relax at home.", "ليس الكثير بعد. أعتقد أنني سأسترخي في المنزل فقط."],
      ["M", "That sounds nice! Are you watching any good movies?", "يبدو لطيفاً! هل ستشاهدين أفلاماً جيدة؟"],
      ["F", "Yes, I want to watch a new comedy on Saturday night.", "نعم، أريد مشاهدة فيلم كوميدي جديد ليلة السبت."],
      ["M", "What about Sunday? Do you have any plans?", "وماذا عن الأحد؟ هل لديكِ أي خطط؟"],
      ["F", "I'm going to visit my grandparents for lunch.", "سأزور جديّ لتناول الغداء."],
      ["M", "How about you? What are your plans?", "وأنت؟ ما هي خططك؟"],
      ["F", "I'm going to play soccer with my friend on Saturday morning.", "سألعب كرة القدم مع صديقي صباح السبت."],
      ["M", "Awesome! Have fun and don't get too tired.", "رائع! استمتع ولا تتعب نفسك كثيراً."],
      ["F", "Thanks! Have a great weekend!", "شكراً! عطلة نهاية أسبوع رائعة!"]
    ],
    shadow: ["What are you doing this weekend?", "I'll just relax at home.", "Have a great weekend!"],
    quiz: [{ q: "ماذا ستفعل كلير يوم الأحد؟", o: ["ستلعب كرة قدم", "ستزور جديها للغداء", "ستذهب للعمل"], a: 1, e: "قالت: I'm going to visit my grandparents for lunch." }]
  },
  {
    n: 20, ar: "مقابلة صديق في مقهى", en: "Meeting a Friend for Coffee",
    traps: [
      { p: "grab a coffee", t: "تعبير أمريكي شائع جداً يعني (نشرب قهوة سوا على السريع)." },
      { p: "catch up", t: "يعني (نتكلم ونعرف أخبار بعض بعد غياب)." }
    ],
    lines: [
      ["F", "Hey Mark! Are you free this evening?", "أهلاً مارك! هل أنت متفرغ هذا المساء؟"],
      ["M", "Yeah, I finish work at five o'clock. What's up?", "نعم، أنهي عملي الساعة الخامسة. ما الأخبار؟"],
      ["F", "Do you want to grab a coffee and catch up?", "هل تريد أن نشرب قهوة ونتبادل الأخبار؟"],
      ["M", "I'd love to! Where should we meet?", "يسعدني ذلك! أين نلتقي؟"],
      ["F", "How about that little coffee shop near the park?", "ما رأيك في ذلك المقهى الصغير قرب الحديقة؟"],
      ["M", "Perfect! What time works best for you?", "ممتاز! أي وقت يناسبك أكثر؟"],
      ["F", "Let's say six o'clock. Does that work?", "لنقل الساعة السادسة. هل هذا مناسب؟"],
      ["M", "Six o'clock is great. I'll be there on time.", "السادسة رائعة. سأكون هناك في الموعد."],
      ["F", "Awesome! I can't wait to see you.", "رائع! لا أطيق الانتظار لرؤيتك."],
      ["M", "Me too! See you at six.", "وأنا أيضاً! أراكِ في السادسة."]
    ],
    shadow: ["Are you free this evening?", "Grab a coffee and catch up.", "See you at six."],
    quiz: [{ q: "في أي ساعة سيلتقي الصديقان؟", o: ["الخامسة", "السادسة", "السابعة"], a: 1, e: "اتفقا على الساعة السادسة (Six o'clock is great)." }]
  }
);
