/* Voca English — المسار العام: من المبتدئ لما قبل المتوسط. مش مربوط بمدرسة ولا شغل. */
window.TRACKS = window.TRACKS || {};
window.TRACKS.general = {
  id: "general",
  name: "المسار العام",
  short: "عام",
  emoji: "🧭",
  tagline: "من الصفر لما قبل المتوسط، لأي حد يبدأ من هنا",
  levels: [
    {
      id: "g-l1",
      title: "مبتدئ 1 · أول الكلمات",
      note: "كلمات تحتاجها كل يوم + مشاعر",
      lessons: [
        {
          id: "g1-1",
          title: "أول ٨ كلمات",
          goal: "تسمي حاجات حواليك وتعرّف نفسك",
          minutes: 9,
          words: [
            { w: "water", ar: "ميّة", ex: "I drink water every morning.", exAr: "بشرب مية كل صباح." },
            { w: "food", ar: "أكل", ex: "The food here is very good.", exAr: "الأكل هنا حلو جدًا." },
            { w: "house", ar: "بيت", ex: "My house is near the school.", exAr: "بيتي قريب من المدرسة." },
            { w: "friend", ar: "صاحب", ex: "He is my best friend.", exAr: "هو أعز أصحابي." },
            { w: "name", ar: "اسم", ex: "My name is Peter.", exAr: "اسمي بيتر." },
            { w: "day", ar: "يوم", ex: "Today is a good day.", exAr: "النهاردة يوم حلو." },
            { w: "night", ar: "ليل", ex: "I read at night.", exAr: "بقرأ بالليل." },
            { w: "home", ar: "البيت (مكان السكن)", ex: "I am at home now.", exAr: "أنا في البيت دلوقتي." }
          ],
          quiz: [
            { q: "friend معناها إيه؟", o: ["صاحب", "بيت", "اسم", "أكل"], a: 0 },
            { q: "أكمل: My … is Peter.", o: ["name", "night", "food", "water"], a: 0 },
            { q: "I am at home now. معناها إيه؟", o: ["أنا في البيت دلوقتي.", "أنا في الشغل.", "أنا في السوق.", "أنا في المدرسة."], a: 0 },
            { q: "أكمل: I drink … every morning.", o: ["water", "house", "friend", "name"], a: 0 },
            { q: "عكس day إيه؟", o: ["night", "home", "food", "friend"], a: 0 },
            { q: "He is my best friend. معناها إيه؟", o: ["هو أعز أصحابي.", "هو أخويا.", "هو جاري.", "هو مديري."], a: 0 }
          ],
          speak: [
            { text: "My name is Peter and I am at home now.", ar: "اسمي بيتر وأنا في البيت دلوقتي." },
            { text: "friend", ar: "صاحب" }
          ]
        },
        {
          id: "g1-2",
          title: "المشاعر",
          goal: "تقول إحساسك وإحساس غيرك",
          minutes: 9,
          words: [
            { w: "happy", ar: "مبسوط", ex: "I am happy today.", exAr: "أنا مبسوط النهاردة." },
            { w: "tired", ar: "تعبان", ex: "She is tired after work.", exAr: "هي تعبانة بعد الشغل." },
            { w: "hungry", ar: "جعان", ex: "The children are hungry.", exAr: "الأطفال جعانين." },
            { w: "angry", ar: "غضبان", ex: "He is angry about the delay.", exAr: "هو غضبان بسبب التأخير." },
            { w: "beautiful", ar: "جميل", ex: "The weather is beautiful today.", exAr: "الجو جميل النهاردة." },
            { w: "friendly", ar: "ودود", ex: "The people here are friendly.", exAr: "الناس هنا ودودين." },
            { w: "sad", ar: "زعلان", ex: "The film made me sad.", exAr: "الفيلم خلاني زعلان." },
            { w: "excited", ar: "متحمس", ex: "I am excited about the trip.", exAr: "أنا متحمس للرحلة." }
          ],
          quiz: [
            { q: "tired معناها إيه؟", o: ["تعبان", "مبسوط", "جعان", "غضبان"], a: 0 },
            { q: "أكمل: The children are …", o: ["hungry", "friendly", "beautiful", "sad"], a: 0 },
            { q: "excited معناها إيه؟", o: ["متحمس", "زعلان", "غضبان", "تعبان"], a: 0 },
            { q: "أكمل: The weather is … today.", o: ["beautiful", "angry", "hungry", "tired"], a: 0 },
            { q: "عكس happy إيه؟", o: ["sad", "friendly", "excited", "beautiful"], a: 0 },
            { q: "The people here are friendly. معناها إيه؟", o: ["الناس هنا ودودين.", "الناس هنا غضبانين.", "الناس هنا تعبانين.", "الناس هنا جعانين."], a: 0 }
          ],
          speak: [
            { text: "I am happy today, but I am a little tired.", ar: "أنا مبسوط النهاردة، بس تعبان شوية." },
            { text: "friendly", ar: "ودود" }
          ]
        }
      ]
    },
    {
      id: "g-l2",
      title: "مبتدئ 2 · التنقل والأفعال",
      note: "تمشي في البلد وتتكلم بأفعال أساسية",
      lessons: [
        {
          id: "g2-1",
          title: "الطريق والتنقل",
          goal: "تسأل عن مكان وتشتري تذكرة",
          minutes: 10,
          words: [
            { w: "street", ar: "شارع", ex: "The hotel is on this street.", exAr: "الفندق في الشارع ده." },
            { w: "station", ar: "محطة", ex: "Where is the metro station?", exAr: "فين محطة المترو؟" },
            { w: "ticket", ar: "تذكرة", ex: "I need two tickets, please.", exAr: "محتاج تذكرتين، لو سمحت." },
            { w: "bus", ar: "أتوبيس", ex: "The bus stops here.", exAr: "الأتوبيس بيقف هنا." },
            { w: "taxi", ar: "تاكسي", ex: "Let us take a taxi to the airport.", exAr: "خلينا ناخد تاكسي للمطار." },
            { w: "airport", ar: "مطار", ex: "The airport is far from here.", exAr: "المطار بعيد من هنا." },
            { w: "hotel", ar: "فندق", ex: "My hotel is near the station.", exAr: "الفندق بتاعي قريب من المحطة." },
            { w: "address", ar: "عنوان", ex: "Can you write the address, please?", exAr: "ممكن تكتب العنوان، لو سمحت؟" }
          ],
          quiz: [
            { q: "station معناها إيه؟", o: ["محطة", "شارع", "تذكرة", "فندق"], a: 0 },
            { q: "أكمل: Where is the metro …?", o: ["station", "ticket", "address", "hotel"], a: 0 },
            { q: "I need two tickets, please. معناها إيه؟", o: ["محتاج تذكرتين، لو سمحت.", "محتاج تاكسي.", "فين الفندق؟", "العنوان إيه؟"], a: 0 },
            { q: "أكمل: Let us take a … to the airport.", o: ["taxi", "ticket", "street", "address"], a: 0 },
            { q: "address معناها إيه؟", o: ["عنوان", "مطار", "محطة", "شارع"], a: 0 },
            { q: "لو عايز تعرف مكان الفندق تسأل إزاي؟", o: ["Where is the hotel?", "How much is the hotel?", "When is the hotel?", "Who is the hotel?"], a: 0 }
          ],
          speak: [
            { text: "Where is the metro station, please?", ar: "فين محطة المترو، لو سمحت؟" },
            { text: "I need two tickets, please.", ar: "محتاج تذكرتين، لو سمحت." }
          ]
        },
        {
          id: "g2-2",
          title: "أفعال تحتاجها كل يوم",
          goal: "تكوّن جمل بسيطة بـ ٨ أفعال",
          minutes: 10,
          words: [
            { w: "go", ar: "يروح", ex: "I go to work by bus.", exAr: "بروح الشغل بالأتوبيس." },
            { w: "come", ar: "يجي", ex: "Come with me, please.", exAr: "تعالى معايا، لو سمحت." },
            { w: "take", ar: "ياخد", ex: "I take my coffee without sugar.", exAr: "باخد قهوتي بدون سكر." },
            { w: "give", ar: "يدي", ex: "Give me your phone number.", exAr: "اديني رقم تليفونك." },
            { w: "make", ar: "يعمل / يصنع", ex: "She makes good tea.", exAr: "هي بتعمل شاي حلو." },
            { w: "need", ar: "يحتاج", ex: "I need more time.", exAr: "محتاج وقت أكتر." },
            { w: "want", ar: "عايز", ex: "I want to learn English.", exAr: "عايز أتعلم إنجليزي." },
            { w: "like", ar: "يحب / يعجبه", ex: "I like this song.", exAr: "الأغنية دي عاجباني." }
          ],
          quiz: [
            { q: "need معناها إيه؟", o: ["يحتاج", "ياخد", "يدي", "يجي"], a: 0 },
            { q: "أكمل: I want to … English.", o: ["learn", "give", "take", "come"], a: 0 },
            { q: "Give me your phone number. معناها إيه؟", o: ["اديني رقم تليفونك.", "خد رقمي.", "رقمك إيه؟", "اتصل بيا."], a: 0 },
            { q: "أكمل: I … to work by bus.", o: ["go", "make", "give", "want"], a: 0 },
            { q: "أكمل: She … good tea.", o: ["makes", "gives", "takes", "needs"], a: 0, why: "مع she الفعل بياخد s: she makes." },
            { q: "I like this song. معناها إيه؟", o: ["الأغنية دي عاجباني.", "الأغنية صعبة.", "مش بحب الأغاني.", "عايز أغنية."], a: 0 }
          ],
          speak: [
            { text: "I want to learn English and I need more time.", ar: "عايز أتعلم إنجليزي ومحتاج وقت أكتر." },
            { text: "I go to work by bus.", ar: "بروح الشغل بالأتوبيس." }
          ]
        }
      ]
    },
    {
      id: "g-l3",
      title: "ما قبل المتوسط · حياة يومية",
      note: "شراء وفلوس وصحة",
      lessons: [
        {
          id: "g3-1",
          title: "الشراء والفلوس",
          goal: "تسأل عن سعر وتفهم فاتورة واسترجاع",
          minutes: 11,
          words: [
            { w: "price", ar: "سعر", ex: "What is the price of this bag?", exAr: "سعر الشنطة دي كام؟" },
            { w: "cheap", ar: "رخيص", ex: "This one is cheaper.", exAr: "ده أرخص." },
            { w: "discount", ar: "خصم", ex: "Is there a discount on cash?", exAr: "فيه خصم على الكاش؟" },
            { w: "receipt", ar: "إيصال", ex: "Keep the receipt, please.", exAr: "خد الإيصال، لو سمحت." },
            { w: "cash", ar: "كاش", ex: "I will pay in cash.", exAr: "هدفع كاش." },
            { w: "card", ar: "كارت", ex: "Can I pay by card?", exAr: "ممكن أدفع بالكارت؟" },
            { w: "change", ar: "الباقي (فكة)", ex: "Here is your change.", exAr: "اتفضل الباقي." },
            { w: "refund", ar: "استرجاع فلوس", ex: "I would like a refund, please.", exAr: "عايز أرجّع الفلوس، لو سمحت." }
          ],
          quiz: [
            { q: "receipt معناها إيه؟", o: ["إيصال", "خصم", "سعر", "كارت"], a: 0 },
            { q: "أكمل: Can I pay by …?", o: ["card", "receipt", "change", "price"], a: 0 },
            { q: "discount معناها إيه؟", o: ["خصم", "سعر", "إيصال", "باقي"], a: 0 },
            { q: "Here is your change. معناها إيه؟", o: ["اتفضل الباقي.", "اتفضل الإيصال.", "اتفضل الكارت.", "اتفضل الخصم."], a: 0 },
            { q: "عايز ترجّع حاجة وتاخد فلوسك تقول إيه؟", o: ["I would like a refund.", "I would like a discount.", "I would like a receipt.", "I would like a card."], a: 0 },
            { q: "أكمل: What is the … of this bag?", o: ["price", "cash", "change", "refund"], a: 0 }
          ],
          speak: [
            { text: "Can I pay by card, please?", ar: "ممكن أدفع بالكارت، لو سمحت؟" },
            { text: "I would like a refund, please.", ar: "عايز أرجّع الفلوس، لو سمحت." }
          ]
        },
        {
          id: "g3-2",
          title: "الصحة والجسم",
          goal: "تقول تعبان فين وتفهم نصيحة الدكتور",
          minutes: 11,
          words: [
            { w: "headache", ar: "صداع", ex: "I have a bad headache.", exAr: "عندي صداع شديد." },
            { w: "doctor", ar: "دكتور", ex: "You should see a doctor.", exAr: "لازم تروح لدكتور." },
            { w: "medicine", ar: "دوا", ex: "Take the medicine after food.", exAr: "خد الدوا بعد الأكل." },
            { w: "pain", ar: "وجع", ex: "I have pain in my back.", exAr: "عندي وجع في ضهري." },
            { w: "rest", ar: "يرتاح / راحة", ex: "You need to rest for two days.", exAr: "محتاج ترتاح يومين." },
            { w: "healthy", ar: "صحي", ex: "I try to eat healthy food.", exAr: "بحاول آكل أكل صحي." },
            { w: "exercise", ar: "رياضة", ex: "I do exercise three times a week.", exAr: "بعمل رياضة تلات مرات في الأسبوع." },
            { w: "sleep", ar: "ينام / نوم", ex: "I sleep seven hours a night.", exAr: "بنام سبع ساعات في الليل." }
          ],
          quiz: [
            { q: "medicine معناها إيه؟", o: ["دوا", "دكتور", "وجع", "راحة"], a: 0 },
            { q: "أكمل: You should see a …", o: ["doctor", "medicine", "pain", "rest"], a: 0 },
            { q: "headache معناها إيه؟", o: ["صداع", "وجع ضهر", "سخونية", "كحة"], a: 0 },
            { q: "أكمل: Take the medicine … food.", o: ["after", "on", "at", "from"], a: 0 },
            { q: "I do exercise three times a week. معناها إيه؟", o: ["بعمل رياضة ٣ مرات في الأسبوع.", "بعمل رياضة كل يوم.", "مش بعمل رياضة.", "بعمل رياضة مرة في الشهر."], a: 0 },
            { q: "لو عندك وجع في ضهرك تقول إيه؟", o: ["I have pain in my back.", "I have a headache.", "I have a cold.", "I have a cough."], a: 0 }
          ],
          speak: [
            { text: "I have a bad headache and I need to rest.", ar: "عندي صداع شديد ومحتاج أرتاح." },
            { text: "Take the medicine after food.", ar: "خد الدوا بعد الأكل." }
          ]
        }
      ]
    },
    {
      id: "g-l4",
      title: "متوسط · سفر ورأي",
      note: "تخطط لسفرة وتقول رأيك بأدب",
      lessons: [
        {
          id: "g4-1",
          title: "السفر والخطط",
          goal: "تحجز وتلغي وتفهم تفاصيل رحلة",
          minutes: 12,
          words: [
            { w: "trip", ar: "رحلة", ex: "How was your trip?", exAr: "رحلتك كانت عاملة إيه؟" },
            { w: "book", ar: "يحجز", ex: "I booked the room online.", exAr: "حجزت الأوضة أونلاين." },
            { w: "passport", ar: "باسبور", ex: "Do not forget your passport.", exAr: "متنساش الباسبور بتاعك." },
            { w: "luggage", ar: "شنط السفر", ex: "My luggage is very heavy.", exAr: "شنط سفري تقيلة جدًا." },
            { w: "arrive", ar: "يوصل", ex: "We arrive at six in the morning.", exAr: "بنوصل الساعة ستة الصبح." },
            { w: "depart", ar: "يغادر", ex: "The flight departs at nine.", exAr: "الطيّارة بتقلع الساعة تسعة." },
            { w: "cancel", ar: "يلغي", ex: "I had to cancel the booking.", exAr: "اضطريت ألغي الحجز." },
            { w: "reservation", ar: "حجز", ex: "I have a reservation for two nights.", exAr: "عندي حجز لليلتين." }
          ],
          quiz: [
            { q: "luggage معناها إيه؟", o: ["شنط السفر", "باسبور", "تذكرة", "حجز"], a: 0 },
            { q: "أكمل: The flight … at nine.", o: ["departs", "arrives", "books", "cancels"], a: 0 },
            { q: "reservation معناها إيه؟", o: ["حجز", "رحلة", "شنطة", "باسبور"], a: 0 },
            { q: "لو رحلتك اتلغت، إيه اللي حصل؟", o: ["The trip was cancelled.", "The trip was booked.", "The trip was long.", "The trip was cheap."], a: 0 },
            { q: "أكمل: We … at six in the morning.", o: ["arrive", "depart", "book", "cancel"], a: 0 },
            { q: "book هنا فعل معناه إيه؟", o: ["يحجز", "يقرأ كتاب", "يلغي", "يوصل"], a: 0, why: "book كفعل = يحجز، وكتاب كاسم." }
          ],
          speak: [
            { text: "I have a reservation for two nights.", ar: "عندي حجز لليلتين." },
            { text: "Do not forget your passport.", ar: "متنساش الباسبور بتاعك." }
          ]
        },
        {
          id: "g4-2",
          title: "الرأي والربط",
          goal: "تتفق وتختلف وتقول رأيك بجملة مترابطة",
          minutes: 13,
          words: [
            { w: "because", ar: "لأن", ex: "I like it because it is simple.", exAr: "بحبها لأنها بسيطة." },
            { w: "however", ar: "لكن / مع ذلك", ex: "It is cheap. However, the quality is low.", exAr: "هي رخيصة. لكن الجودة ضعيفة." },
            { w: "actually", ar: "في الحقيقة", ex: "Actually, I disagree with you.", exAr: "في الحقيقة، أنا مش متفق معاك." },
            { w: "agree", ar: "يتفق", ex: "I agree with your point.", exAr: "أنا متفق مع نقطتك." },
            { w: "disagree", ar: "يختلف", ex: "I disagree, but I understand you.", exAr: "أنا مش متفق، بس فاهمك." },
            { w: "prefer", ar: "يفضّل", ex: "I prefer tea to coffee.", exAr: "أنا بفضّل الشاي على القهوة." },
            { w: "probably", ar: "غالبًا", ex: "It will probably rain tonight.", exAr: "غالبًا هتمطر الليلة." },
            { w: "opinion", ar: "رأي", ex: "In my opinion, the first option is better.", exAr: "في رأيي، الاختيار الأول أحسن." }
          ],
          read: {
            title: "Two ways to travel",
            text: "Some people prefer to travel by plane because it is fast. However, it is usually more expensive, and you cannot see the country on the way. Others prefer the train. It is slower, but it is cheaper and more comfortable, and you can read or sleep. In my opinion, the train is better for short trips. For long trips, I probably choose the plane, because time is money.",
            q: [
              { q: "ليه ناس بتفضل الطيارة؟", o: ["لأنها سريعة", "لأنها رخيصة", "لأنها مريحة أكتر", "لأنها أهدى"], a: 0 },
              { q: "ميزة القطر إيه حسب القطعة؟", o: ["أرخص وأريح", "أسرع", "أغلى", "أقصر"], a: 0 },
              { q: "كاتب القطعة بيفضل إيه للرحلات الطويلة؟", o: ["الطيارة", "القطر", "العربية", "مش محدد"], a: 0 }
            ]
          },
          quiz: [
            { q: "أكمل: I like it … it is simple.", o: ["because", "however", "actually", "probably"], a: 0 },
            { q: "however معناها إيه؟", o: ["لكن / مع ذلك", "لأن", "غالبًا", "في الحقيقة"], a: 0 },
            { q: "أكمل: In my … , the first option is better.", o: ["opinion", "because", "agree", "prefer"], a: 0 },
            { q: "أكمل: I … tea to coffee.", o: ["prefer", "agree", "disagree", "probably"], a: 0 },
            { q: "إزاي تقول رأيك وتختلف بأدب؟", o: ["I disagree, but I understand you.", "You are wrong.", "No.", "I do not know."], a: 0 },
            { q: "It will … rain tonight. (غالبًا)", o: ["probably", "however", "because", "actually"], a: 0 }
          ],
          speak: [
            { text: "In my opinion, the first option is better.", ar: "في رأيي، الاختيار الأول أحسن." },
            { text: "I disagree, but I understand you.", ar: "أنا مش متفق، بس فاهمك." }
          ]
        }
      ]
    }
  ]
};
