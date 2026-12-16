/* Voca English — حوارات ودلائل الوحدات لمسارَي الكبار والعام. */
(function () {
  var T = window.TRACKS || {};
  function lv(track, id) {
    var t = T[track]; if (!t) return null;
    for (var i = 0; i < t.levels.length; i++) if (t.levels[i].id === id) return t.levels[i];
    return null;
  }
  var GUIDES = {
    "a-l1": {
      title: "أساسيات المحادثة في سطرين",
      points: [
        "بتعرّف بنفسك بالاسم والوظيفة في جملة واحدة قصيرة.",
        "للسؤال بأدب استخدم صيغة الطلب المهذبة بدل الأمر المباشر.",
        "الرد القصير كفاية: موافقة سريعة، أو اعتذار مهذب.",
        "اقفل الكلام بجملة وداع واضحة واذكر ميعاد اللقاء الجاي."
      ],
      phrases: [
        { en: "Nice to meet you.", ar: "تشرّفت بمعرفتك." },
        { en: "I work as a designer.", ar: "بشتغل مصمم." },
        { en: "Could you say that again?", ar: "ممكن تعيد تاني؟" },
        { en: "See you tomorrow.", ar: "أشوفك بكرة." }
      ]
    },
    "a-l2": {
      title: "كلمات التسويق والاجتماعات",
      points: [
        "كلمات الحملة: الجمهور المستهدف، وعدد الناس اللي شافوا الإعلان، وإطلاق المنتج.",
        "اسم العلامة التجارية بيتقال زي ما هو، من غير ترجمة.",
        "في الاجتماع، اطلب مراجعة الأرقام بجملة واحدة واضحة.",
        "للموافقة قول إن ده مناسب ليك، وللاعتراض قول إنك شايفها بشكل مختلف."
      ],
      phrases: [
        { en: "Let us go over the numbers.", ar: "خلينا نراجع الأرقام." },
        { en: "The campaign goes live on Monday.", ar: "الحملة تبدأ الاثنين." },
        { en: "That works for me.", ar: "ده مناسب ليّا." },
        { en: "I see it differently.", ar: "أنا شايفها بشكل مختلف." }
      ]
    },
    "a-l3": {
      title: "محادثات الشغل",
      points: [
        "طلب التمديد بيبدأ بسؤال مهذب عن يومين كمان، مش باعتذار طويل.",
        "قول مين هياخد كل مهمة، عشان مفيش حاجة تضيع.",
        "لو النقاش طال، أجل النقطة لوقت تاني بدل ما تقطع الكلام.",
        "اقفل المكالمة بجملة واحدة: هبعت ملخص بالإيميل."
      ],
      phrases: [
        { en: "Could we have two more days?", ar: "ممكن يومين كمان؟" },
        { en: "I will take care of the contract.", ar: "هتولّى العقد." },
        { en: "Let us come back to this after lunch.", ar: "نرجع للنقطة دي بعد الغدا." },
        { en: "I will send a summary by email.", ar: "هبعت ملخص بالإيميل." }
      ]
    },
    "a-l4": {
      title: "قواعد ونطق في الشغل",
      points: [
        "المضارع التام للحاجة اللي أثرها لسه موجود، مش لميعاد انتهى.",
        "الشرط الأول للخطط: شرط في المضارع ونتيجة في المستقبل.",
        "في التليفون، اطلب الشخص باسمه وبصيغة مهذبة.",
        "في الكلام السريع بنخفف الحروف، وده طبيعي، بس في الشغل الرسمي انطق واضح."
      ],
      phrases: [
        { en: "I have sent it already.", ar: "أنا بعتّه خلاص." },
        { en: "Could I speak to Sara, please?", ar: "ممكن أكلم سارة؟" },
        { en: "If the client agrees, we will start.", ar: "لو العميل وافق، هنبدأ." },
        { en: "Sorry, the line is not clear.", ar: "معلش، الخط مش واضح." }
      ]
    },
    "g-l1": {
      title: "أول كلمات وكلام تعارف",
      points: [
        "بتعرّف باسمك ومكانك في جملة واحدة.",
        "السؤال عن الحال بيتقابل برد قصير: كويس، شكرًا.",
        "المشاعر بتتقال بعد فعّل الكينونة: أنا مبسوط، أنا تعبان.",
        "الوداع: جملة قصيرة، ووعد بلقاء جاي."
      ],
      phrases: [
        { en: "My name is Mona.", ar: "اسمي منى." },
        { en: "How are you?", ar: "إزيك؟" },
        { en: "I am fine, thanks.", ar: "أنا كويس، شكرًا." },
        { en: "See you later.", ar: "أشوفك بعدين." }
      ]
    },
    "g-l2": {
      title: "الطريق والأفعال اليومية",
      points: [
        "اسأل عن المكان بسؤال مباشر، واسمع الرد بالاتجاه.",
        "الاتجاهات: خد شمال، خد يمين، وامشي على طول.",
        "أفعال اليوم بالترتيب: تصحى، تروح الشغل، ترجع.",
        "قول بتنقل إزاي: مشي، أو بالأتوبيس."
      ],
      phrases: [
        { en: "Where is the bank?", ar: "البنك فين؟" },
        { en: "Turn left at the corner.", ar: "خد شمال عند الناصية." },
        { en: "I go to work by bus.", ar: "بروح الشغل بالأتوبيس." },
        { en: "It is next to the pharmacy.", ar: "جنب الصيدلية." }
      ]
    },
    "g-l3": {
      title: "الشراء والصحة",
      points: [
        "السعر بيتسأل عنه بجملة قصيرة، والرد بيذكر الرقم والعملة.",
        "الطلب المهذب بيبدأ بـ I would like، مش بـ I want.",
        "عند الصيدلية: قول الأعراض، واسأل عن حاجة ليها.",
        "الدفع: اسأل عن الكارت، والرد بيقول كاش ولا كارت."
      ],
      phrases: [
        { en: "How much is it?", ar: "ده بكام؟" },
        { en: "I would like a box of painkillers.", ar: "عايز علبة مسكن." },
        { en: "I have a headache.", ar: "عندي صداع." },
        { en: "Can I pay by card?", ar: "ممكن أدفع بالكارت؟" }
      ]
    },
    "g-l4": {
      title: "السفر والخطط والرأي",
      points: [
        "الخطط: نية قريبة بصيغة going to، وقرار بصيغة will.",
        "الحجز بيبدأ بطلب مهذب لعدد الليالي.",
        "الرأي بيبدأ بـ In my opinion أو I think، وبعده السبب.",
        "الربط: because للسبب، but للاختلاف، so للنتيجة."
      ],
      phrases: [
        { en: "I am going to visit Alexandria.", ar: "هزور الإسكندرية." },
        { en: "I would like to book a room.", ar: "عايز أحجز أوضة." },
        { en: "In my opinion, the train is better.", ar: "في رأيي القطر أحسن." },
        { en: "It is cheap, but it is slow.", ar: "رخيص، بس بطيء." }
      ]
    }
  };
  var DIALOGUES = {
    "a1-1": {
      title: "First day at the office",
      lines: [
        { who: "Sara", text: "Hi, you must be the new account manager.", ar: "أهلًا، إنت أكيد مدير الحسابات الجديد." },
        { who: "Peter", text: "Yes, I am Peter. Nice to meet you.", ar: "أيوه، أنا بيتر. تشرّفت بمعرفتك." },
        { who: "Sara", text: "I am Sara, I handle the design team.", ar: "أنا سارة، مسؤولة فريق التصميم." },
        { who: "Peter", text: "Great. Could you show me where the meeting room is?", ar: "تمام. ممكن توريني قاعة الاجتماعات فين؟" },
        { who: "Sara", text: "Sure, it is on the second floor, next to the kitchen.", ar: "أكيد، في الدور التاني جنب المطبخ." },
        { who: "Peter", text: "Thank you. See you at the ten o'clock meeting.", ar: "شكرًا. أشوفك في اجتماع العشرة." }
      ]
    },
    "a2-1": {
      title: "Planning a campaign",
      lines: [
        { who: "Karim", text: "Let us go over the numbers before the client call.", ar: "خلينا نراجع الأرقام قبل مكالمة العميل." },
        { who: "Peter", text: "Last month we reached forty thousand people on Instagram.", ar: "الشهر اللي فات وصلنا لأربعين ألف على إنستجرام." },
        { who: "Karim", text: "Good. What is the target for the launch?", ar: "كويس. الهدف للإطلاق إيه؟" },
        { who: "Peter", text: "We want sixty thousand, and a five percent click rate.", ar: "عايزين ستين ألف، ونسبة ضغط خمسة في المية." },
        { who: "Karim", text: "That works for me. I will prepare the budget.", ar: "ده مناسب ليّا. هجهز الميزانية." },
        { who: "Peter", text: "Perfect. I will send the plan by email tonight.", ar: "تمام. هبعت الخطة بالإيميل النهاردة بالليل." }
      ]
    },
    "a3-1": {
      title: "Asking for more time",
      lines: [
        { who: "Client", text: "We expected the report on Sunday.", ar: "كنا مستنيين التقرير يوم الحد." },
        { who: "Peter", text: "I am sorry. We found a problem with the sales figures.", ar: "أنا آسف. لقينا مشكلة في أرقام المبيعات." },
        { who: "Client", text: "How long do you need?", ar: "محتاجين قد إيه؟" },
        { who: "Peter", text: "Could we have two more days? We will send it on Wednesday.", ar: "ممكن يومين كمان؟ هبعته الأربع." },
        { who: "Client", text: "Wednesday is fine, but no later than that.", ar: "الأربع تمام، بس مش بعد كده." },
        { who: "Peter", text: "Understood. I will send a short summary tomorrow to keep you updated.", ar: "مفهوم. هبعت ملخص قصير بكرة عشان تفضلوا متابعين." }
      ]
    },
    "a4-1": {
      title: "On the phone with a client",
      lines: [
        { who: "Peter", text: "Good morning, this is Peter from Voca Marketing.", ar: "صباح الخير، أنا بيتر من فوكا ماركتنج." },
        { who: "Client", text: "Good morning. Is this a good time?", ar: "صباح النور. الوقت مناسب؟" },
        { who: "Peter", text: "Yes, go ahead. Have you received the contract?", ar: "أيوه، اتفضل. وصل حضرتك العقد؟" },
        { who: "Client", text: "I have, but I have one question about the payment date.", ar: "وصل، بس عندي سؤال عن ميعاد الدفع." },
        { who: "Peter", text: "Of course. If we sign this week, payment is due in thirty days.", ar: "طبعًا. لو وقّعنا الأسبوع ده، الدفع بعد تلاتين يوم." },
        { who: "Client", text: "That is clear. I will send the signed copy tomorrow.", ar: "ده واضح. هبعت النسخة الموقعة بكرة." }
      ]
    },
    "g1-1": {
      title: "Meeting a neighbour",
      lines: [
        { who: "Mona", text: "Hello, are you new in this building?", ar: "أهلًا، إنت جديد في العمارة دي؟" },
        { who: "Ali", text: "Yes, I moved here last week. My name is Ali.", ar: "أيوه، اتنقلت هنا الأسبوع اللي فات. اسمي علي." },
        { who: "Mona", text: "Nice to meet you, Ali. I am Mona, from the third floor.", ar: "تشرّفت يا علي. أنا منى، من الدور التالت." },
        { who: "Ali", text: "Nice to meet you too. How are you today?", ar: "تشرّفت. إزيك النهاردة؟" },
        { who: "Mona", text: "I am fine, thanks. A little tired, but happy.", ar: "أنا كويسة، شكرًا. تعبانة شوية، بس مبسوطة." },
        { who: "Ali", text: "See you later. Welcome to the building!", ar: "أشوفك بعدين. أهلًا بيك في العمارة!" }
      ]
    },
    "g2-1": {
      title: "Asking for directions",
      lines: [
        { who: "Tourist", text: "Excuse me, where is the bank?", ar: "لو سمحت، البنك فين؟" },
        { who: "Ali", text: "Go straight, then turn left at the corner.", ar: "امشي على طول، وبعدين خد شمال عند الناصية." },
        { who: "Tourist", text: "Is it far?", ar: "بعيد؟" },
        { who: "Ali", text: "No, it is five minutes on foot. It is next to the pharmacy.", ar: "لأ، خمس دقايق مشي. جنب الصيدلية." },
        { who: "Tourist", text: "Thank you. And where is the bus stop?", ar: "شكرًا. ومحطة الأتوبيس فين؟" },
        { who: "Ali", text: "In front of the bank. I go to work by bus every day.", ar: "قدام البنك. أنا بروح الشغل بالأتوبيس كل يوم." }
      ]
    },
    "g3-1": {
      title: "At the pharmacy",
      lines: [
        { who: "Mona", text: "Good evening. I have a headache and a sore throat.", ar: "مساء الخير. عندي صداع والتهاب في الزور." },
        { who: "Pharmacist", text: "How long have you had it?", ar: "بقالك قد إيه؟" },
        { who: "Mona", text: "Since yesterday morning.", ar: "من صباح امبارح." },
        { who: "Pharmacist", text: "Take this twice a day after food.", ar: "خدي ده مرتين في اليوم بعد الأكل." },
        { who: "Mona", text: "How much is it?", ar: "ده بكام؟" },
        { who: "Pharmacist", text: "Seventy pounds. Cash or card?", ar: "سبعين جنيه. كاش ولا كارت؟" }
      ]
    },
    "g4-1": {
      title: "Planning a weekend",
      lines: [
        { who: "Ali", text: "What are you going to do this weekend?", ar: "هتعمل إيه الويك إند ده؟" },
        { who: "Mona", text: "I am going to visit my sister in Alexandria.", ar: "هزور أختي في الإسكندرية." },
        { who: "Ali", text: "Nice. Are you going by train?", ar: "جميل. هتروحي بالقطر؟" },
        { who: "Mona", text: "Yes, I would like to book a ticket for Friday morning.", ar: "أيوه، عايزة أحجز تذكرة صباح الجمعة." },
        { who: "Ali", text: "In my opinion, the train is better than the bus.", ar: "في رأيي القطر أحسن من الأتوبيس." },
        { who: "Mona", text: "I agree. It is cheaper, but it is also faster.", ar: "موافقة. أرخص، وكمان أسرع." }
      ]
    }
  };

  Object.keys(GUIDES).forEach(function (id) {
    var t = id.charAt(0) === "a" ? "adult" : "general";
    var level = lv(t, id);
    if (level) level.guide = GUIDES[id];
  });
  Object.keys(DIALOGUES).forEach(function (id) {
    var t = id.charAt(0) === "a" ? "adult" : "general";
    var track = T[t]; if (!track) return;
    track.levels.forEach(function (level) {
      level.lessons.forEach(function (ls) { if (ls.id === id) ls.dialogue = DIALOGUES[id]; });
    });
  });
})();
