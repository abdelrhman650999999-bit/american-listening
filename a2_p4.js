window.A2_DATA.push(
  {
    n: 31, ar: "الانتقال إلى شقة جديدة", en: "Moving to a New Apartment",
    traps: [
      { p: "right around the corner", t: "تعني (قريب جداً / على ناصية الشارع)." },
      { p: "need a hand", t: "تعني (تحتاج مساعدة)." }
    ],
    lines: [
      ["F", "Hey Tom! I heard you finally moved into your new apartment!", "أهلاً توم! سمعت أنك انتقلت أخيراً لشقتك الجديدة!"],
      ["M", "Yes! I moved everything in over the weekend, and I'm exhausted.", "نعم! نقلت كل شيء في عطلة نهاية الأسبوع، وأنا منهك."],
      ["F", "I bet! Moving is always way more work than you expect.", "أكيد! النقل دائماً متعب أكثر مما تتوقع بكثير."],
      ["M", "Totally. I still have about ten boxes left to unpack in the living room.", "تماماً. ما زال لدي حوالي عشر كراتين لأفرغها في غرفة المعيشة."],
      ["F", "How do you like the new neighborhood so far?", "كيف تجد الحي الجديد حتى الآن؟"],
      ["M", "I love it! There's a great coffee shop and a gym right around the corner.", "أحبه جداً! يوجد مقهى رائع وجيم على ناصية الشارع مباشرة."],
      ["F", "That's awesome! Is it bigger than your old place?", "هذا رائع! هل هي أكبر من مكانك القديم؟"],
      ["M", "Much bigger, and it gets tons of natural sunlight in the morning.", "أكبر بكثير، وتدخلها الكثير من أشعة الشمس الطبيعية في الصباح."],
      ["F", "Let me know if you need a hand setting up any furniture.", "أخبرني إذا كنت تحتاج مساعدة في تركيب أي أثاث."],
      ["M", "Thanks! Once I unpack, I'll have you over for dinner.", "شكراً! بمجرد أن أفرغ الكراتين، سأدعوكِ للعشاء."]
    ],
    shadow: ["Right around the corner.", "Need a hand.", "Have you over for dinner."],
    quiz: [{ q: "كم كرتونة ما زالت تحتاج للتفريغ؟", o: ["خمس كراتين", "عشر كراتين تقريباً", "لا شيء"], a: 1, e: "قال: about ten boxes left to unpack." }]
  },
  {
    n: 32, ar: "تبنّي حيوان أليف", en: "Adopting a Pet",
    traps: [
      { p: "Guess what?", t: "تعني (خمّن إيه؟ / عندي خبر حلو!)." },
      { p: "leaning toward", t: "تعني (أميل أكثر لاختيار كذا)." }
    ],
    lines: [
      ["M", "Guess what? I'm thinking about adopting a cat from the local shelter.", "خمني ماذا؟ أفكر في تبني قطة من الملجأ المحلي."],
      ["F", "Oh, that's so sweet! Have you ever had a pet before?", "أوه، هذا لطيف جداً! هل امتلكت حيواناً أليفاً من قبل؟"],
      ["M", "We had a dog when I was a kid, so I know it takes responsibility.", "كان لدينا كلب عندما كنت طفلاً، لذا أعرف أن الأمر يحتاج لمسؤولية."],
      ["F", "Definitely, but cats are usually a bit more independent than dogs.", "بالتأكيد، لكن القطط عادةً أكثر استقلالية قليلاً من الكلاب."],
      ["M", "That's why I'm leaning toward a cat, since I work full time.", "لهذا السبب أميل للقطة، بما أنني أعمل بدوام كامل."],
      ["F", "Smart choice. Have you checked if your apartment building allows pets?", "اختيار ذكي. هل تأكدت أن عمارتك تسمح بالحيوانات الأليفة؟"],
      ["M", "Yeah, I asked my landlord yesterday, and he said cats are totally fine.", "نعم، سألت المالك أمس، وقال إن القطط مسموحة تماماً."],
      ["F", "Awesome! Are you looking for a kitten or an older cat?", "رائع! هل تبحث عن قطة صغيرة أم قطة كبيرة؟"],
      ["M", "Probably an adult cat that's already calm and house-trained.", "على الأرجح قطة بالغة هادئة ومدربة على المنزل بالفعل."],
      ["F", "I love that! Let me come with you to the shelter this weekend.", "أحببت ذلك! دعني آتي معك للملجأ في العطلة."]
    ],
    shadow: ["Guess what?", "Leaning toward a cat.", "Totally fine."],
    quiz: [{ q: "لماذا يميل الرجل لتبني قطة بدلاً من كلب؟", o: ["لأنه يعمل بدوام كامل والقطط أكثر استقلالية", "لأنه يخاف من الكلاب", "لأنها أرخص"], a: 0, e: "قال: since I work full time." }]
  },
  {
    n: 33, ar: "التعامل مع جار مزعج", en: "Dealing with a Noisy Neighbor",
    traps: [
      { p: "Not a wink!", t: "تعبير أمريكي يعني (لم أنم ولو للحظة واحدة!)." },
      { p: "That's a fair point", t: "تعني (وجهة نظر منطقية وعادلة)." }
    ],
    lines: [
      ["F", "You look super tired today, Mark. Couldn't sleep again?", "تبدو متعباً جداً اليوم يا مارك. لم تستطع النوم مجدداً؟"],
      ["M", "Not a wink! My upstairs neighbor was blasting music until two in the morning.", "ولا لحظة! جاري في الطابق العلوي كان يشغل الموسيقى بصوت عالٍ حتى الثانية فجراً."],
      ["F", "Ugh, that's the worst! Does that happen a lot?", "أوف، هذا أسوأ شيء! هل يحدث ذلك كثيراً؟"],
      ["M", "It's the third time this week. I have to wake up at six for work!", "إنها المرة الثالثة هذا الأسبوع. وعليّ الاستيقاظ الساعة السادسة للعمل!"],
      ["F", "Have you tried talking to them politely about it yet?", "هل جربت التحدث معهم بأدب حول الأمر بعد؟"],
      ["M", "Not yet, I didn't want to start an argument or make things awkward.", "ليس بعد، لم أرد افتعال جدال أو جعل الأمور محرجة."],
      ["F", "Honestly, they might not even realize how thin the walls are.", "بصراحة، ربما لا يدركون حتى مدى رقة الجدران."],
      ["M", "That's a fair point. Maybe I'll knock on their door tonight and mention it.", "وجهة نظر منطقية. ربما أطرق بابهم الليلة وأذكر الأمر."],
      ["F", "Just keep it friendly, and if it keeps happening, tell the building manager.", "فقط اجعل الحديث ودوداً، وإن استمر الأمر أخبر مدير المبنى."],
      ["M", "Good plan. Hopefully, I'll finally get some peace and quiet tonight.", "خطة جيدة. آمل أن أحصل أخيراً على بعض الهدوء الليلة."]
    ],
    shadow: ["Not a wink!", "That's a fair point.", "Peace and quiet."],
    quiz: [{ q: "كم مرة حدث هذا الإزعاج هذا الأسبوع؟", o: ["مرة واحدة", "ثلاث مرات", "كل يوم"], a: 1, e: "قال: It's the third time this week." }]
  },
  {
    n: 34, ar: "تعلم مهارة جديدة", en: "Learning a New Skill",
    traps: [
      { p: "teaching myself", t: "تعني (أتعلم بنفسي / تعليم ذاتي)." },
      { p: "put on a mini concert", t: "تعني (أعملك حفلة صغيرة)." }
    ],
    lines: [
      ["M", "Hey Lisa, what's that guitar doing in the corner of your room?", "أهلاً ليزا، ما الذي يفعله ذلك الجيتار في زاوية غرفتك؟"],
      ["F", "Oh! I decided to start learning how to play guitar last month.", "أوه! قررت أن أبدأ تعلم العزف على الجيتار الشهر الماضي."],
      ["M", "No way! Are you taking lessons with a teacher?", "مستحيل! هل تأخذين دروساً مع معلم؟"],
      ["F", "Mostly I'm teaching myself using free videos and apps online.", "غالباً أعلم نفسي باستخدام فيديوهات وتطبيقات مجانية أونلاين."],
      ["M", "That's impressive! How is it going so far?", "هذا مثير للإعجاب! كيف تسير الأمور حتى الآن؟"],
      ["F", "My fingers hurt a little at first, and switching chords is still tricky.", "أصابعي آلمتني قليلاً في البداية، وتبديل النغمات ما زال صعباً."],
      ["M", "I heard the first month is always the hardest part.", "سمعت أن الشهر الأول دائماً هو الجزء الأصعب."],
      ["F", "Definitely, but yesterday I finally played my first full song!", "بالتأكيد، لكنني بالأمس عزفت أخيراً أول أغنية كاملة!"],
      ["M", "Whoa, that's awesome! You have to play it for me sometime.", "واو، هذا رائع! يجب أن تعزفيها لي يوماً ما."],
      ["F", "Give me two more weeks to practice, and I'll put on a mini concert!", "أعطني أسبوعين إضافيين للتدريب، وسأقيم لك حفلة صغيرة!"]
    ],
    shadow: ["Teaching myself.", "The hardest part.", "Put on a mini concert."],
    quiz: [{ q: "كيف تتعلم ليزا العزف على الجيتار؟", o: ["مع معلم خاص", "تعليم ذاتي من فيديوهات وتطبيقات مجانية", "في الجامعة"], a: 1, e: "قالت: teaching myself using free videos and apps online." }]
  },
  {
    n: 35, ar: "العمل التطوعي في الحي", en: "Volunteering in the Community",
    traps: [
      { p: "What are you up to?", t: "سؤال أمريكي شائع جداً يعني (هتعمل إيه؟ / ناوي على إيه؟)." },
      { p: "tag along", t: "تعبير ودود يعني (آجي معاكم)." }
    ],
    lines: [
      ["F", "What are you up to this Saturday morning, David?", "ماذا ستفعل صباح هذا السبت يا ديفيد؟"],
      ["M", "I'm actually volunteering at the neighborhood park cleanup.", "في الحقيقة سأتطوع في حملة تنظيف حديقة الحي."],
      ["F", "Oh, that sounds really cool! What do you guys do?", "أوه، يبدو رائعاً جداً! ماذا تفعلون؟"],
      ["M", "We pick up litter, plant new flowers, and paint the old benches.", "نجمع القمامة، نزرع زهوراً جديدة، وندهن المقاعد القديمة."],
      ["F", "How did you get involved with that?", "كيف شاركت في هذا الأمر؟"],
      ["M", "A friend invited me last spring, and it turned out to be super fun.", "دعاني صديق الربيع الماضي، واتضح أنه ممتع جداً."],
      ["F", "It sounds like a great way to meet people in the neighborhood too.", "تبدو طريقة رائعة للتعرف على أهل الحي أيضاً."],
      ["M", "It really is! Plus, they always bring free donuts and coffee for everyone.", "إنها كذلك حقاً! بالإضافة لأنهم يحضرون دائماً دوناتس وقهوة مجانية للجميع."],
      ["F", "Haha, you had me at free coffee! Can I tag along this Saturday?", "هاها، أقنعتني عند القهوة المجانية! هل يمكنني المجيء معكم هذا السبت؟"],
      ["M", "Of course! Just wear old clothes and meet us at the main gate at nine.", "بالطبع! فقط ارتدي ملابس قديمة وقابلينا عند البوابة الرئيسية الساعة التاسعة."]
    ],
    shadow: ["What are you up to?", "Turned out to be.", "Can I tag along?"],
    quiz: [{ q: "في أي ساعة سيتقابلون عند البوابة الرئيسية؟", o: ["الثامنة", "التاسعة", "العاشرة"], a: 1, e: "قال: meet us at the main gate at nine." }]
  },
  {
    n: 36, ar: "الحديث عن مسلسل رائع", en: "Talking About a Great Series",
    traps: [
      { p: "right up my alley", t: "تعبير أمريكي يعني (على مزاجي بالظبط / ده نوعي المفضل)." },
      { p: "blew my mind", t: "يعني (أذهلتني تماماً / صدمتني من روعتها)." }
    ],
    lines: [
      ["M", "Have you watched anything good on TV lately, Emma?", "هل شاهدتِ أي شيء جيد على التلفاز مؤخراً يا إيما؟"],
      ["F", "Yes! I just finished a mystery series last night, and I'm obsessed.", "نعم! أنهيت للتو مسلسل غموض الليلة الماضية، وأنا مهووسة به."],
      ["M", "Ooh, I'm looking for a new show! What's it about?", "أوه، أبحث عن مسلسل جديد! عمّ يتحدث؟"],
      ["F", "It's about a small-town detective trying to solve a twenty-year-old case.", "يتحدث عن محقق في بلدة صغيرة يحاول حل قضية عمرها عشرون عاماً."],
      ["M", "That sounds right up my alley! How many seasons are there?", "يبدو على ذوقي تماماً! كم موسماً يوجد منه؟"],
      ["F", "Just two seasons, with eight episodes each, so it's super easy to binge.", "موسمان فقط، كل موسم 8 حلقات، لذا يسهل مشاهدته متواصلاً."],
      ["M", "Does it have a good ending? I hate shows that end on a cliffhanger.", "هل له نهاية جيدة؟ أكره المسلسلات التي تنتهي بنهاية مفتوحة."],
      ["F", "No spoilers, but the ending totally blew my mind!", "بدون حرق، لكن النهاية أذهلتني تماماً!"],
      ["M", "Alright, I'm sold. I'll start the first episode tonight.", "حسناً، اقتنعت. سأبدأ الحلقة الأولى الليلة."],
      ["F", "Text me after episode three—you're going to freak out!", "راسلني بعد الحلقة الثالثة—ستنصدم!"]
    ],
    shadow: ["Right up my alley.", "No spoilers.", "Blew my mind!"],
    quiz: [{ q: "كم عدد مواسم المسلسل؟", o: ["موسم واحد", "موسمان", "خمسة مواسم"], a: 1, e: "قالت: Just two seasons." }]
  },
  {
    n: 37, ar: "حياة المدينة مقابل الريف", en: "City Life vs. Country Life",
    traps: [
      { p: "make a strong case", t: "تعني (قدمتِ حجة قوية ومقنعة)." },
      { p: "the best of both worlds", t: "تعبير شهير يعني (الجمع بين مميزات العالمين)." }
    ],
    lines: [
      ["F", "If you could live anywhere, would you pick a big city or the countryside?", "لو استطعت العيش في أي مكان، هل تختار مدينة كبيرة أم الريف؟"],
      ["M", "Hmm, right now I love the city because everything is so convenient.", "همم، حالياً أحب المدينة لأن كل شيء قريب ومريح."],
      ["F", "True, having restaurants and public transit everywhere is awesome.", "صحيح، وجود المطاعم والمواصلات في كل مكان أمر رائع."],
      ["M", "Exactly. What about you? Do you prefer the city too?", "بالضبط. وماذا عنكِ؟ هل تفضلين المدينة أيضاً؟"],
      ["F", "I like visiting the city, but I think I'd rather live somewhere quieter.", "أحب زيارة المدينة، لكن أعتقد أنني أفضل العيش في مكان أهدأ."],
      ["M", "Like a small town with lots of trees and fresh air?", "مثل بلدة صغيرة بها الكثير من الأشجار والهواء النقي؟"],
      ["F", "Yes! Less traffic, lower rent, and you can actually see the stars at night.", "نعم! زحام أقل، إيجار أرخص، ويمكنك فعلاً رؤية النجوم ليلاً."],
      ["M", "You make a strong case. Maybe when I'm older, I'll move to the suburbs.", "حجتك قوية. ربما عندما أكبر، أنتقل للضواحي."],
      ["F", "The suburbs are a nice middle ground—close to the city, but peaceful.", "الضواحي حل وسط لطيف—قريبة من المدينة، لكنها هادئة."],
      ["M", "Yeah, getting the best of both worlds is definitely the dream.", "نعم، الحصول على أفضل ما في العالمين هو الحلم بالتأكيد."]
    ],
    shadow: ["You make a strong case.", "Middle ground.", "The best of both worlds."],
    quiz: [{ q: "ما الحل الوسط الذي اتفقا عليه؟", o: ["السكن في الضواحي", "السكن في وسط البلد", "السفر الدائم"], a: 0, e: "قالت: The suburbs are a nice middle ground." }]
  },
  {
    n: 38, ar: "ادخار المال لهدف كبير", en: "Saving Money for a Big Goal",
    traps: [
      { p: "cut back on", t: "تعني (أقلل من المصاريف)." },
      { p: "Tell me about it!", t: "تعبير أمريكي للتأكيد والموافقة الشديدة (قولي أنا! / فعلاً جداً!)." }
    ],
    lines: [
      ["M", "Hey Sarah, I noticed you've been bringing your own lunch to work every day.", "أهلاً سارة، لاحظت أنكِ تحضرين غداءك معك للعمل كل يوم."],
      ["F", "Yeah, I'm trying to cut back on my spending this year.", "نعم، أحاول تقليل مصاريفي هذا العام."],
      ["M", "Good for you! Are you saving up for something special?", "برافو عليكِ! هل تدخرين لشيء مميز؟"],
      ["F", "I am! I want to buy a reliable used car by next summer.", "نعم! أريد شراء سيارة مستعملة موثوقة بحلول الصيف القادم."],
      ["M", "That's a great goal. Is bringing lunch making a big difference?", "هدف رائع. هل إحضار الغداء يصنع فرقاً كبيراً؟"],
      ["F", "Huge! I used to spend at least fifteen dollars a day eating out.", "فرق ضخم! كنت أنفق 15 دولاراً يومياً على الأقل في الأكل بالخارج."],
      ["M", "Whoa, that really adds up over a whole month!", "واو، هذا يتراكم ليصبح مبلغاً كبيراً على مدار الشهر!"],
      ["F", "Tell me about it! I'm saving almost three hundred dollars a month now.", "أخبرني بذلك! أنا أوفر حوالي 300 دولار شهرياً الآن."],
      ["M", "You're inspiring me to finally start cooking more at home too.", "أنتِ تلهمينني لأبدأ أخيراً بالطبخ أكثر في المنزل أيضاً."],
      ["F", "Start small! Even cooking three days a week helps a ton.", "ابدأ صغيراً! حتى الطبخ 3 أيام في الأسبوع يساعد كثيراً."]
    ],
    shadow: ["Cut back on my spending.", "Really adds up.", "Tell me about it!"],
    quiz: [{ q: "كم توفر سارة شهرياً الآن تقريباً؟", o: ["100 دولار", "300 دولار", "500 دولار"], a: 1, e: "قالت: almost three hundred dollars a month." }]
  },
  {
    n: 39, ar: "التخطيط لرحلة بالسيارة", en: "Planning a Road Trip",
    traps: [
      { p: "still down for", t: "تعبير شبابي أمريكي يعني (ما زلت متحمس وموافق على...؟)." },
      { p: "lock it in", t: "يعني (نؤكد الحجز فوراً قبل ما يروح علينا)." }
    ],
    lines: [
      ["F", "Are you still down for our road trip to the coast next month?", "هل ما زلت موافقاً على رحلتنا بالسيارة للساحل الشهر القادم؟"],
      ["M", "One hundred percent! I already requested the days off from work.", "مئة بالمئة! لقد طلبت أيام الإجازة من العمل بالفعل."],
      ["F", "Awesome! How long is the drive from here?", "رائع! كم تستغرق القيادة من هنا؟"],
      ["M", "About five hours if we leave early and beat the morning rush.", "حوالي خمس ساعات إذا غادرنا مبكراً وتفادينا زحام الصباح."],
      ["F", "Let's leave at seven a.m. and stop halfway for breakfast.", "لنغادر الساعة السابعة صباحاً ونتوقف في منتصف الطريق للإفطار."],
      ["M", "Sounds perfect. I'll make a killer playlist for the drive.", "يبدو مثالياً. سأجهز قائمة أغاني رائعة للطريق."],
      ["F", "And I'll pack a cooler with snacks and cold drinks.", "وسأجهز صندوق تبريد بالوجبات الخفيفة والمشروبات الباردة."],
      ["M", "Should we book a small cabin near the beach tonight before prices go up?", "هل نحجز كوخاً صغيراً قرب الشاطئ الليلة قبل ارتفاع الأسعار؟"],
      ["F", "Yes, let's lock it in tonight so we don't have to worry about it.", "نعم، لنؤكد الحجز الليلة حتى لا نقلق بشأنه."],
      ["M", "I can't wait! This is going to be the best trip of the year.", "لا أطيق الانتظار! ستكون أفضل رحلة في العام."]
    ],
    shadow: ["Still down for...?", "Beat the morning rush.", "Lock it in tonight."],
    quiz: [{ q: "كم تستغرق الرحلة بالسيارة إلى الساحل؟", o: ["ساعتين", "خمس ساعات تقريباً", "ثماني ساعات"], a: 1, e: "قال: About five hours." }]
  },
  {
    n: 40, ar: "الاحتفال بإنهاء مستوى A2", en: "A2 Level Celebration and Next Steps",
    traps: [
      { p: "how far I've come", t: "تعني (المسافة الكبيرة اللي قطعتها والتطور اللي وصلتله)." },
      { p: "keep the momentum going", t: "تعني (نحافظ على الحماس والاستمرارية)." }
    ],
    lines: [
      ["F", "Can you believe it? You just reached lesson forty of Level A2!", "هل تصدق ذلك؟ لقد وصلت للتو للدرس الأربعين من مستوى A2!"],
      ["M", "Honestly, it's wild to think about how far I've come since A1.", "بصراحة، إنه أمر مذهل أن أفكر في مدى التطور الذي وصلت إليه منذ A1."],
      ["F", "Right? Now you can follow real stories, travel situations, and daily conversations.", "صحيح؟ الآن يمكنك متابعة قصص حقيقية، مواقف سفر، ومحادثات يومية."],
      ["M", "Yeah, and I don't panic anymore when Americans speak fast!", "نعم، ولم أعد أتوتر عندما يتحدث الأمريكان بسرعة!"],
      ["F", "That's because your ear is finally used to how words connect naturally.", "هذا لأن أذنك اعتادت أخيراً على طريقة ربط الكلمات بشكل طبيعي."],
      ["M", "Doing the shadowing out loud really helped my confidence too.", "وممارسة الترديد بصوت عالٍ ساعدت ثقتي بنفسي كثيراً أيضاً."],
      ["F", "So, what's the next big step on your English journey?", "إذن، ما هي الخطوة الكبيرة القادمة في رحلتك مع الإنجليزية؟"],
      ["M", "I'm ready to jump into Level B1 and start understanding movies and podcasts.", "أنا مستعد للانتقال لمستوى B1 والبدء في فهم الأفلام والبودكاست."],
      ["F", "You've built an amazing foundation. Be proud of your consistency!", "لقد بنيت أساساً مذهلاً. كن فخوراً باستمراريتك!"],
      ["M", "Thank you! Let's keep the momentum going!", "شكراً! لنحافظ على هذا الحماس!"]
    ],
    shadow: ["How far I've come.", "Don't panic anymore.", "Keep the momentum going!"],
    quiz: [{ q: "ما المستوى القادم الذي يستعد له المتحدث؟", o: ["A1", "B1", "C2"], a: 1, e: "قال: I'm ready to jump into Level B1." }]
  }
);
