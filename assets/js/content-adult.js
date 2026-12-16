/* Voca English — مسار الكبار: شغل، محادثة، قواعد، نطق. */
window.TRACKS = window.TRACKS || {};
window.TRACKS.adult = {
  id: "adult",
  name: "للكبار · شغل ومحادثة",
  short: "الكبار",
  emoji: "💼",
  tagline: "إنجليزي الشغل والتسويق والمحادثة اليومية، من A1 لـ B1",
  levels: [
    {
      id: "a-l1",
      title: "A1 · أساسيات المحادثة",
      note: "تعريف بالنفس، كلام صغير، ويوم العمل",
      lessons: [
        {
          id: "a1-1",
          title: "التعريف والكلام الصغير",
          goal: "تعرف نفسك، تبدأ كلام مع زميل، وتسأل أسئلة قصيرة",
          minutes: 10,
          words: [
            { w: "meet", ar: "يقابل / يتعرف على", ex: "Nice to meet you.", exAr: "تشرّفت بمعرفتك." },
            { w: "introduce", ar: "يقدّم (شخص)", ex: "Let me introduce my colleague, Sara.", exAr: "خليني أعرّفك بزميلي سارة." },
            { w: "colleague", ar: "زميل شغل", ex: "She is a colleague from the marketing team.", exAr: "دي زميلة من فريق التسويق." },
            { w: "catch up", ar: "يتكلم مع حد بعد فترة", ex: "Let us catch up after the meeting.", exAr: "خلينا نتكلم بعد الاجتماع." },
            { w: "small talk", ar: "كلام عابر", ex: "He is good at small talk.", exAr: "هو شاطر في الكلام العابر مع الناس." },
            { w: "break", ar: "استراحة", ex: "I will take a short break at eleven.", exAr: "هاخد استراحة قصيرة الساعة حداشر." },
            { w: "busy", ar: "مشغول", ex: "Sorry, I am busy right now.", exAr: "معلش، أنا مشغول دلوقتي." },
            { w: "available", ar: "متاح", ex: "Are you available at three?", exAr: "إنت متاح الساعة تلاتة؟" }
          ],
          quiz: [
            { q: "زميل شغل بالإنجليزي إيه؟", o: ["colleague", "client", "manager", "cousin"], a: 0 },
            { q: "أكمل: Nice to … you.", o: ["meet", "make", "take", "give"], a: 0 },
            { q: "Are you available at three? معناها إيه؟", o: ["إنت متاح الساعة تلاتة؟", "إنت مشغول النهاردة؟", "هتيجي معايا؟", "خلصت الشغل؟"], a: 0 },
            { q: "small talk يعني إيه؟", o: ["كلام عابر ودود", "محاضرة", "اجتماع رسمي", "مكالمة عمل"], a: 0 },
            { q: "أكمل: Let me … my colleague.", o: ["introduce", "catch", "break", "busy"], a: 0 },
            { q: "أدبًا، لما حد يقولك Nice to meet you، ترد بإيه؟", o: ["Nice to meet you too.", "I am busy.", "No, thanks.", "You are welcome."], a: 0 }
          ],
          speak: [
            { text: "Nice to meet you. Let me introduce my colleague, Sara.", ar: "تشرّفت بمعرفتك. خليني أعرّفك بزميلي سارة." },
            { text: "Are you available at three?", ar: "إنت متاح الساعة تلاتة؟" }
          ]
        },
        {
          id: "a1-2",
          title: "يوم العمل",
          goal: "تحكي عن يومك وتتكلم عن مواعيد ومهام بالظبط",
          minutes: 10,
          words: [
            { w: "wake up", ar: "يصحى", ex: "I wake up at six every day.", exAr: "بصحى الساعة ستة كل يوم." },
            { w: "commute", ar: "مشوار الرواح والجيّ", ex: "My commute takes forty minutes.", exAr: "مشواري بياخد أربعين دقيقة." },
            { w: "schedule", ar: "جدول", ex: "My schedule is full this week.", exAr: "جدولي مليان الأسبوع ده." },
            { w: "deadline", ar: "آخر ميعاد للتسليم", ex: "The deadline is Thursday at noon.", exAr: "آخر ميعاد التسليم الخميس الضهر." },
            { w: "meeting", ar: "اجتماع", ex: "The meeting starts at nine.", exAr: "الاجتماع بيبدأ الساعة تسعة." },
            { w: "inbox", ar: "صندوق الإيميل", ex: "I have thirty emails in my inbox.", exAr: "عندي تلاتين إيميل في الصندوق." },
            { w: "follow up", ar: "يتابع", ex: "I will follow up with the client tomorrow.", exAr: "هتابع مع العميل بكرة." },
            { w: "wrap up", ar: "يخلّص / يقفل", ex: "Let us wrap up the call.", exAr: "خلينا نخلّص المكالمة." }
          ],
          quiz: [
            { q: "deadline معناها إيه؟", o: ["آخر ميعاد للتسليم", "استراحة", "جدول", "مكالمة"], a: 0 },
            { q: "أكمل: I will … up with the client tomorrow.", o: ["follow", "wrap", "wake", "catch"], a: 0 },
            { q: "My commute takes forty minutes. معناها إيه؟", o: ["مشواري بياخد ٤٠ دقيقة.", "شغلي بياخد ٤٠ دقيقة.", "الاجتماع ٤٠ دقيقة.", "عندي ٤٠ إيميل."], a: 0 },
            { q: "أكمل: Let us … up the call.", o: ["wrap", "wake", "follow", "take"], a: 0 },
            { q: "inbox هو …", o: ["صندوق الإيميل", "الجدول", "الملف", "العميل"], a: 0 },
            { q: "لو عايز تقول إن الجدول مليان، تقول إيه؟", o: ["My schedule is full.", "My schedule is empty.", "My schedule is late.", "My schedule is cheap."], a: 0 }
          ],
          speak: [
            { text: "My schedule is full this week.", ar: "جدولي مليان الأسبوع ده." },
            { text: "The deadline is Thursday at noon.", ar: "آخر ميعاد التسليم الخميس الضهر." }
          ]
        }
      ]
    },
    {
      id: "a-l2",
      title: "A2 · كلمات التسويق والاجتماعات",
      note: "المصطلحات اللي بتستخدمها في شغلك كل يوم",
      lessons: [
        {
          id: "a2-1",
          title: "أساسيات التسويق",
          goal: "تتكلم عن براند وحملة وجمهور بأرقام",
          minutes: 12,
          words: [
            { w: "brand", ar: "براند / علامة تجارية", ex: "Our brand is known for quality.", exAr: "البراند بتاعنا معروف بالجودة." },
            { w: "campaign", ar: "حملة تسويقية", ex: "The campaign starts on Sunday.", exAr: "الحملة بتبدأ يوم الحد." },
            { w: "audience", ar: "الجمهور المستهدف", ex: "Our audience is mostly young families.", exAr: "جمهورنا أغلبه عائلات شابة." },
            { w: "target", ar: "يستهدف / هدف", ex: "We target buyers in Cairo and Giza.", exAr: "إحنا بنستهدف المشترين في القاهرة والجيزة." },
            { w: "engagement", ar: "تفاعل الجمهور", ex: "Engagement went up after the video.", exAr: "التفاعل زاد بعد الفيديو." },
            { w: "reach", ar: "وصول / انتشار", ex: "The post reached forty thousand people.", exAr: "البوست وصل لأربعين ألف شخص." },
            { w: "launch", ar: "يطلق / إطلاق", ex: "We launch the new project in March.", exAr: "بنطلق المشروع الجديد في مارس." },
            { w: "content", ar: "محتوى", ex: "Good content brings better leads.", exAr: "المحتوى الكويس بيجيب عملاء أحسن." }
          ],
          quiz: [
            { q: "campaign معناها إيه؟", o: ["حملة تسويقية", "براند", "محتوى", "جمهور"], a: 0 },
            { q: "أكمل: We … the new project in March.", o: ["launch", "reach", "target", "engage"], a: 0 },
            { q: "engagement في التسويق يعني إيه؟", o: ["تفاعل الناس مع المحتوى", "عدد الموظفين", "سعر المنتج", "اسم الشركة"], a: 0 },
            { q: "Our audience is mostly young families. معناها إيه؟", o: ["جمهورنا أغلبه عائلات شابة.", "فريقنا صغير.", "الحملة بتبدأ الحد.", "المحتوى غالي."], a: 0 },
            { q: "reach بيتكلم عن إيه؟", o: ["عدد الناس اللي شافت المحتوى", "تكلفة الإعلان", "جودة الصورة", "عدد التعليقات"], a: 0 },
            { q: "أكمل: We … buyers in Cairo and Giza.", o: ["target", "launch", "brand", "reach"], a: 0 }
          ],
          speak: [
            { text: "We target buyers in Cairo and Giza.", ar: "إحنا بنستهدف المشترين في القاهرة والجيزة." },
            { text: "Engagement went up after the video.", ar: "التفاعل زاد بعد الفيديو." }
          ]
        },
        {
          id: "a2-2",
          title: "الاجتماعات والإيميل",
          goal: "تكتب إيميل شغل قصير وتفهم أجندة اجتماع",
          minutes: 12,
          words: [
            { w: "agenda", ar: "أجندة / جدول أعمال", ex: "The agenda has three points.", exAr: "الأجندة فيها تلات نقاط." },
            { w: "minutes", ar: "محضر الاجتماع", ex: "Can you send the minutes today?", exAr: "تقدر تبعت محضر الاجتماع النهاردة؟" },
            { w: "attach", ar: "يرفق", ex: "I attach the report to this email.", exAr: "برفق التقرير مع الإيميل ده." },
            { w: "confirm", ar: "يأكد", ex: "Please confirm the time by Tuesday.", exAr: "من فضلك أكد الميعاد قبل التلات." },
            { w: "reschedule", ar: "يأجل / يغيّر الميعاد", ex: "We need to reschedule the call.", exAr: "لازم نغيّر ميعاد المكالمة." },
            { w: "budget", ar: "ميزانية", ex: "The budget for this quarter is limited.", exAr: "ميزانية الربع ده محدودة." },
            { w: "approve", ar: "يوافق على", ex: "The manager approved the plan.", exAr: "المدير وافق على الخطة." },
            { w: "feedback", ar: "ملاحظات / رأي", ex: "Thanks for your feedback on the design.", exAr: "شكرًا على ملاحظاتك عن التصميم." }
          ],
          read: {
            title: "A short work email",
            text: "Subject: Agenda for Thursday. Dear team, The meeting on Thursday at ten will cover three points: the new campaign, the budget for next quarter, and the launch date. I attach the draft plan. Please read it before the meeting and send your feedback by Wednesday. If you cannot attend, let me know and we will reschedule. Best regards, Nour",
            q: [
              { q: "الاجتماع إمتى؟", o: ["Thursday at ten", "Wednesday at nine", "Sunday", "Next month"], a: 0 },
              { q: "المطلوب قبل الاجتماع إيه؟", o: ["يقرأوا الخطة ويبعتوا ملاحظاتهم", "يدفعوا الميزانية", "يغيروا الميعاد", "يجيبوا عميل جديد"], a: 0 },
              { q: "لو حد مش قادر يحضر يعمل إيه؟", o: ["يقول لهم يغيّروا الميعاد", "ميعملش حاجة", "يبعت محضر", "يوافق على الميزانية"], a: 0 }
            ]
          },
          quiz: [
            { q: "أكمل: I … the report to this email.", o: ["attach", "confirm", "approve", "reschedule"], a: 0 },
            { q: "minutes في الاجتماع معناها إيه؟", o: ["محضر الاجتماع", "دقايق", "أجندة", "ميزانية"], a: 0, why: "minutes هنا مش وقت، معناها محضر/ملاحظات الاجتماع." },
            { q: "أكمل: Please … the time by Tuesday.", o: ["confirm", "attach", "launch", "reach"], a: 0 },
            { q: "budget معناها إيه؟", o: ["ميزانية", "أجندة", "ملاحظات", "محضر"], a: 0 },
            { q: "لو الاجتماع اتأجل، إيه اللي حصل؟", o: ["We rescheduled it.", "We approved it.", "We attached it.", "We confirmed it."], a: 0 },
            { q: "أكمل: The manager … the plan.", o: ["approved", "attached", "rescheduled", "confirmed"], a: 0 }
          ],
          speak: [
            { text: "Please confirm the time by Tuesday.", ar: "من فضلك أكد الميعاد قبل التلات." },
            { text: "We need to reschedule the call.", ar: "لازم نغيّر ميعاد المكالمة." }
          ]
        }
      ]
    },
    {
      id: "a-l3",
      title: "B1 · محادثات الشغل",
      note: "عرض تقديمي، مقابلة، وتفاوض",
      lessons: [
        {
          id: "a3-1",
          title: "العرض التقديمي",
          goal: "تعرض أرقام وتوضح اتجاه وتخلص بنقطة واضحة",
          minutes: 12,
          words: [
            { w: "slide", ar: "شريحة عرض", ex: "Let us move to the next slide.", exAr: "خلينا ننتقل للشريحة الجاية." },
            { w: "key point", ar: "النقطة الأهم", ex: "The key point is the cost per lead.", exAr: "النقطة الأهم هي تكلفة العميل المحتمل." },
            { w: "highlight", ar: "يبرز", ex: "I want to highlight two numbers.", exAr: "عايز أبرز رقمين." },
            { w: "data", ar: "بيانات", ex: "The data comes from last month.", exAr: "البيانات من الشهر اللي فات." },
            { w: "trend", ar: "اتجاه", ex: "The trend is going up.", exAr: "الاتجاه بيطلع لفوق." },
            { w: "growth", ar: "نمو", ex: "We saw twenty percent growth.", exAr: "شفنا نمو عشرين في المية." },
            { w: "figure", ar: "رقم", ex: "These figures are from the finance team.", exAr: "الأرقام دي من فريق المالية." },
            { w: "conclude", ar: "يختم / يستنتج", ex: "To conclude, we need a bigger budget.", exAr: "في الختام، محتاجين ميزانية أكبر." }
          ],
          quiz: [
            { q: "growth معناها إيه؟", o: ["نمو", "تراجع", "رقم", "شريحة"], a: 0 },
            { q: "أكمل: Let us move to the next …", o: ["slide", "trend", "figure", "data"], a: 0 },
            { q: "To conclude معناها إيه؟", o: ["في الختام", "في الأول", "باختصار شديد", "بعد كده"], a: 0 },
            { q: "The trend is going up. معناها إيه؟", o: ["الاتجاه بيطلع لفوق.", "الرقم غلط.", "الميزانية قلت.", "البيانات قديمة."], a: 0 },
            { q: "لو عايز تبرز رقم مهم تقول إيه؟", o: ["I want to highlight this number.", "I want to reschedule this number.", "I want to attach this number.", "I want to confirm this number."], a: 0 },
            { q: "figures في سياق الأرقام معناها إيه؟", o: ["أرقام", "أشكال", "صور", "ملفات"], a: 0, why: "figure ليها معنيين: شكل، أو رقم في التقارير." }
          ],
          speak: [
            { text: "To conclude, we need a bigger budget.", ar: "في الختام، محتاجين ميزانية أكبر." },
            { text: "We saw twenty percent growth.", ar: "شفنا نمو عشرين في المية." }
          ]
        },
        {
          id: "a3-2",
          title: "المقابلة والتفاوض",
          goal: "تتكلم عن خبرتك وقوتك وتتفاوض على عرض",
          minutes: 12,
          words: [
            { w: "strength", ar: "نقطة قوة", ex: "My main strength is planning campaigns.", exAr: "أهم نقطة قوة عندي هي تخطيط الحملات." },
            { w: "weakness", ar: "نقطة ضعف", ex: "My weakness is saying yes too often.", exAr: "نقطة ضعفي إني بوافق على كل حاجة." },
            { w: "negotiate", ar: "يتفاوض", ex: "We can negotiate the salary.", exAr: "ممكن نتفاوض على المرتب." },
            { w: "offer", ar: "عرض / يعرض", ex: "They made me an offer last week.", exAr: "هم عملولي عرض الأسبوع اللي فات." },
            { w: "salary", ar: "مرتب", ex: "The salary is paid every month.", exAr: "المرتب بيتدفع كل شهر." },
            { w: "experience", ar: "خبرة", ex: "I have six years of experience in marketing.", exAr: "عندي ست سنين خبرة في التسويق." },
            { w: "achieve", ar: "يحقق", ex: "We achieved our target early.", exAr: "حققنا الهدف بتاعنا بدري." },
            { w: "challenge", ar: "تحدي", ex: "The biggest challenge was the budget.", exAr: "أكبر تحدي كان الميزانية." }
          ],
          quiz: [
            { q: "experience معناها إيه؟", o: ["خبرة", "مرتب", "عرض", "تحدي"], a: 0 },
            { q: "أكمل: I have six years of … in marketing.", o: ["experience", "salary", "offer", "weakness"], a: 0 },
            { q: "negotiate معناها إيه؟", o: ["يتفاوض", "يوافق", "يأجل", "يوظف"], a: 0 },
            { q: "We achieved our target early. معناها إيه؟", o: ["حققنا هدفنا بدري.", "اتأخرنا عن الهدف.", "الهدف كان صعب.", "الميزانية قلت."], a: 0 },
            { q: "سؤال مقابلة: Tell me about your strengths. ترد بإيه؟", o: ["My main strength is planning campaigns.", "I am busy now.", "The salary is high.", "Nice to meet you too."], a: 0 },
            { q: "challenge معناها إيه؟", o: ["تحدي", "فرصة", "نتيجة", "قرار"], a: 0 }
          ],
          speak: [
            { text: "I have six years of experience in marketing.", ar: "عندي ست سنين خبرة في التسويق." },
            { text: "We can negotiate the salary.", ar: "ممكن نتفاوض على المرتب." }
          ]
        }
      ]
    },
    {
      id: "a-l4",
      title: "B1 · قواعد ونطق",
      note: "أزمنة بتستخدمها فعلًا + أصوات صعبة",
      lessons: [
        {
          id: "a4-1",
          title: "أزمنة في الكلام اليومي",
          goal: "تفرّق بين just / already / yet / since وتستخدم المضارع التام صح",
          minutes: 14,
          words: [
            { w: "already", ar: "بالفعل / خلاص", ex: "I have already sent the report.", exAr: "أنا بعت التقرير خلاص." },
            { w: "just", ar: "لسه حالًا", ex: "She has just called the client.", exAr: "هي لسه كلمت العميل حالًا." },
            { w: "yet", ar: "لسه (في النفي والسؤال)", ex: "I have not finished the plan yet.", exAr: "لسه ما خلصتش الخطة." },
            { w: "since", ar: "من (وقت محدد)", ex: "I have worked here since 2021.", exAr: "بشتغل هنا من ٢٠٢١." },
            { w: "for", ar: "لمدة", ex: "We have known each other for five years.", exAr: "إحنا نعرف بعض من خمس سنين." },
            { w: "recently", ar: "حديثًا", ex: "We recently changed the brand colours.", exAr: "حديثًا غيّرنا ألوان البراند." },
            { w: "currently", ar: "حاليًا", ex: "I am currently working on the launch.", exAr: "حاليًا بشتغل على الإطلاق." },
            { w: "usually", ar: "عادةً", ex: "I usually answer emails before nine.", exAr: "عادةً برد على الإيميلات قبل تسعة." }
          ],
          read: {
            title: "Grammar in context",
            text: "I have worked in marketing since 2019, and I have been with my current company for three years. I have already finished two campaigns this year, and I have just started a third one. I have not chosen the budget yet. I usually plan the campaign in one week, but this time I am currently working with a new team, so it is slower. I recently learned a lot from them.",
            q: [
              { q: "بيشتغل في التسويق من إمتى؟", o: ["2019", "2021", "three years", "last week"], a: 0 },
              { q: "هو خلص كام حملة السنة دي؟", o: ["Two", "Three", "One", "None"], a: 0 },
              { q: "إيه اللي لسه ما اتعملش؟", o: ["اختيار الميزانية", "الحملة الأولى", "الفريق", "الشركة"], a: 0 }
            ]
          },
          quiz: [
            { q: "أكمل: I have … sent the report. (بعتُه خلاص)", o: ["already", "yet", "since", "for"], a: 0 },
            { q: "أكمل: I have not finished …", o: ["yet", "already", "just", "since"], a: 0 },
            { q: "since بنستخدمها مع إيه؟", o: ["وقت محدد زي 2021", "مدة زي five years", "فعل مستقبل", "رقم"], a: 0, why: "since + نقطة وقت، for + مدة." },
            { q: "أكمل: We have known each other … five years.", o: ["for", "since", "yet", "already"], a: 0 },
            { q: "I am currently working on the launch. معناها إيه؟", o: ["حاليًا بشتغل على الإطلاق.", "خلصت الإطلاق.", "هبدأ الإطلاق بكرة.", "مش هعمل الإطلاق."], a: 0 },
            { q: "أكمل: She has … called the client. (لسه حالًا)", o: ["just", "yet", "since", "usually"], a: 0 }
          ],
          speak: [
            { text: "I have worked here since 2021.", ar: "بشتغل هنا من ٢٠٢١." },
            { text: "I have already sent the report.", ar: "أنا بعت التقرير خلاص." }
          ]
        },
        {
          id: "a4-2",
          title: "أصوات ونبرة صعبة",
          goal: "تنطق th و w و v صح، وتشد على المقطع الصح",
          minutes: 14,
          words: [
            { w: "think", ar: "يفكر", ex: "I think the plan will work.", exAr: "أنا شايف إن الخطة هتنجح.", note: "صوت th هنا مهموس: طرف اللسان بين الأسنان." },
            { w: "this", ar: "ده / دي", ex: "This is our new campaign.", exAr: "دي حملتنا الجديدة.", note: "th هنا مجهور، زي الزاي مع رعشة خفيفة." },
            { w: "three", ar: "تلاتة", ex: "We have three options.", exAr: "عندنا تلات اختيارات.", note: "مش tree — لازم th في الأول." },
            { w: "work", ar: "شغل", ex: "I work from home on Sunday.", exAr: "بشتغل من البيت يوم الحد.", note: "w في الأول بتتلفظ، الشفايف بتتقرب." },
            { w: "walk", ar: "يمشي", ex: "We walk to the office.", exAr: "بنمشي للمكتب.", note: "الـ l ساكنة: walk = ووك." },
            { w: "comfortable", ar: "مريح", ex: "This chair is comfortable.", exAr: "الكرسي ده مريح.", note: "٣ مقاطع: KUMF-ter-bul، مش كوم-فور-تا-بل." },
            { w: "vegetable", ar: "خضار", ex: "I eat vegetables every day.", exAr: "بأكل خضار كل يوم.", note: "٤ حروف بس بتنطق: VEJ-tuh-bul." },
            { w: "colleague", ar: "زميل", ex: "My colleague speaks three languages.", exAr: "زميلي بيتكلم تلات لغات.", note: "النبرة على الأول: KOL-eeg، والـ ue ساكنة." }
          ],
          quiz: [
            { q: "أنهي كلمة فيها صوت th مهموس زي think؟", o: ["this", "three", "the", "they"], a: 1 },
            { q: "walk بتنطق إزاي؟", o: ["ووك", "والك", "وولك", "واك"], a: 0 },
            { q: "comfortable فيها كام مقطع؟", o: ["3", "4", "5", "2"], a: 0 },
            { q: "colleague النبرة على أنهي مقطع؟", o: ["الأول", "التاني", "التالت", "مفيش نبرة"], a: 0 },
            { q: "vegetable بتنطق بكام مقطع؟", o: ["3", "4", "5", "2"], a: 0 },
            { q: "three و tree الفرق إيه؟", o: ["three فيها th، و tree فيها t عادي", "مفيش فرق", "tree أطول", "three بمعنى شجرة"], a: 0 }
          ],
          speak: [
            { text: "I think this plan will work.", ar: "أنا شايف إن الخطة دي هتنجح." },
            { text: "My colleague speaks three languages.", ar: "زميلي بيتكلم تلات لغات." }
          ]
        }
      ]
    }
  ]
};
