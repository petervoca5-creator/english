/* Voca English — مرجع القواعد + تدريبات. شرح بالعربي، أمثلة بالصوت، أسئلة فورية. */
window.GRAMMAR = {
  adult: [
    {
      id: "a-be",
      title: "فعل to be: am / is / are",
      short: "أساس كل جملة",
      ar: [
        ["اختيار الفعل حسب الفاعل: صيغة مع أنا، وصيغة مع هو وهي، وصيغة مع أنت وإحنا وهم.", "am with I · is with he / she · are with you / we / they"],
        ["بنستخدمه للتعريف بالنفس والوصف.", "I am a manager. She is busy."],
        ["في النفي بنحط أداة النفي بعد الفعل.", "not: I am not ready. He is not here."],
        ["في السؤال بنقدّم الفعل على الفاعل.", "Are you available?"]
      ],
      examples: [
        { en: "I am a marketing manager.", ar: "أنا مدير تسويق." },
        { en: "She is not in the office today.", ar: "هي مش في المكتب النهاردة." },
        { en: "Are you available at three?", ar: "إنت متاح الساعة تلاتة؟" }
      ],
      drills: [
        { q: "I ___ responsible for the campaign.", o: ["am", "is", "are", "be"], a: 0 },
        { q: "They ___ our new clients.", o: ["is", "am", "are", "be"], a: 2 },
        { q: "___ she the team leader?", o: ["Is", "Are", "Am", "Do"], a: 0 },
        { q: "He ___ not happy with the price.", o: ["is", "are", "am", "be"], a: 0 },
        { q: "We ___ ready for the meeting.", o: ["is", "am", "are", "be"], a: 2 },
        { q: "أي جملة صح؟", o: ["I am agree.", "I agree.", "I is agree.", "I are agree."], a: 1, why: "agree فعل، مش محتاج am." }
      ]
    },
    {
      id: "a-pres",
      title: "المضارع البسيط والمستمر",
      short: "روتين مقابل دلوقتي",
      ar: [
        ["المضارع البسيط للعادة والروتين اللي بيتكرر.", "I work every day. He works."],
        ["المضارع المستمر للحاجة اللي بتحصل دلوقتي.", "I am working now."],
        ["مع هو وهي بنزود حرف في آخر الفعل في المضارع البسيط.", "s with he / she / it: he works, she likes"],
        ["كلمات بتفرّق بينهم: كلمات التكرار للبسيط، وكلمات اللحظة الحالية للمستمر.", "every day / usually → simple · now / at the moment → continuous"]
      ],
      examples: [
        { en: "I usually answer emails before nine.", ar: "عادةً برد على الإيميلات قبل تسعة." },
        { en: "I am working on the launch this week.", ar: "أنا شغال على الإطلاق الأسبوع ده." },
        { en: "She manages a team of thirteen people.", ar: "هي بتدير فريق من تلاتاشر شخص." }
      ],
      drills: [
        { q: "She ___ the digital team.", o: ["manage", "manages", "managing", "managed"], a: 1 },
        { q: "I ___ on a new campaign now.", o: ["work", "works", "am working", "worked"], a: 2 },
        { q: "We ___ a meeting every Monday.", o: ["have", "has", "having", "are have"], a: 0 },
        { q: "He ___ to the gym at the moment.", o: ["goes", "is going", "go", "went"], a: 1 },
        { q: "They usually ___ the report on Thursday.", o: ["send", "sends", "sending", "are send"], a: 0 },
        { q: "أي كلمة تدل على المضارع المستمر؟", o: ["usually", "every day", "at the moment", "sometimes"], a: 2 }
      ]
    },
    {
      id: "a-past",
      title: "الماضي البسيط",
      short: "yesterday, last week",
      ar: [
        ["الأفعال المنتظمة بنزود مقطع في آخرها.", "ed: work → worked"],
        ["الأفعال الشاذة بتتغير خالص ومش بتاخد نفس المقطع.", "go → went, buy → bought, see → saw"],
        ["النفي والسؤال بفعل مساعد، والفعل يرجع لصورته الأصلية.", "did: I did not go. Did you see?"],
        ["كلمات بتدل عليه: إمبارح، والأسبوع اللي فات، ومن يومين.", "yesterday · last week · two days ago"]
      ],
      examples: [
        { en: "I sent the report yesterday.", ar: "بعت التقرير امبارح." },
        { en: "We did not finish the plan.", ar: "إحنا ما خلصناش الخطة." },
        { en: "Did you call the client?", ar: "كلمت العميل؟" }
      ],
      drills: [
        { q: "I ___ the client last night.", o: ["call", "called", "calling", "calls"], a: 1 },
        { q: "We ___ not finish the plan.", o: ["do", "did", "was", "were"], a: 1 },
        { q: "___ you send the email?", o: ["Do", "Did", "Was", "Were"], a: 1 },
        { q: "She ___ a new laptop last week.", o: ["buy", "bought", "buyed", "buying"], a: 1, why: "buy فعل شاذ: buy → bought." },
        { q: "They ___ the meeting at ten.", o: ["start", "started", "starting", "starts"], a: 1 },
        { q: "أي كلمة تدل على الماضي؟", o: ["now", "tomorrow", "two days ago", "at the moment"], a: 2 }
      ]
    },
    {
      id: "a-perf",
      title: "المضارع التام",
      short: "have/has + التصريف التالت",
      ar: [
        ["بنستخدم فعل الملكية مع التصريف التالت للفعل.", "have / has + past participle: I have finished. She has sent it."],
        ["بيوصّل الماضي بالحاضر: حاجة حصلت وأثرها لسه موجود."],
        ["كلمات صغيرة بتوضح التوقيت: خلاص، ولسه حالًا، ولسه في النفي والسؤال.", "already · just · yet"],
        ["كلمة لنقطة وقت، وكلمة لمدة.", "since 2021 / for three years"]
      ],
      examples: [
        { en: "I have already sent the report.", ar: "أنا بعت التقرير خلاص." },
        { en: "She has worked here for three years.", ar: "هي بتشتغل هنا من تلات سنين." },
        { en: "We have not decided yet.", ar: "إحنا لسه ما قررناش." }
      ],
      drills: [
        { q: "I have ___ finished the plan.", o: ["already", "yet", "ago", "last"], a: 0 },
        { q: "We have not decided ___.", o: ["already", "yet", "just", "since"], a: 1 },
        { q: "She has worked here ___ 2021.", o: ["for", "since", "from", "at"], a: 1 },
        { q: "They have known each other ___ five years.", o: ["since", "for", "from", "in"], a: 1 },
        { q: "أكمل: He ___ just called the client.", o: ["has", "have", "is", "did"], a: 0 },
        { q: "أي جملة صح؟", o: ["I have saw it.", "I have seen it.", "I has seen it.", "I have see it."], a: 1 }
      ]
    },
    {
      id: "a-art",
      title: "a / an / the",
      short: "أدوات التعريف",
      ar: [
        ["أداة النكرة قبل الكلمة اللي بتبدأ بصوت ساكن.", "a + consonant sound: a book, a meeting"],
        ["أداة النكرة التانية قبل الكلمة اللي بتبدأ بصوت متحرك.", "an + vowel sound: an email, an hour"],
        ["أداة التعريف للحاجة المعروفة أو المحددة.", "the: the report I sent"],
        ["من غير أداة للجمع العام.", "We need new clients."]
      ],
      examples: [
        { en: "I sent an email to the client.", ar: "بعت إيميل للعميل." },
        { en: "We need a bigger budget.", ar: "محتاجين ميزانية أكبر." },
        { en: "The meeting starts at nine.", ar: "الاجتماع بيبدأ الساعة تسعة." }
      ],
      drills: [
        { q: "I sent ___ email this morning.", o: ["a", "an", "the", "-"], a: 1 },
        { q: "She is ___ marketing manager.", o: ["a", "an", "the", "-"], a: 0 },
        { q: "___ report I sent yesterday was long.", o: ["A", "An", "The", "-"], a: 2 },
        { q: "It took ___ hour to finish.", o: ["a", "an", "the", "-"], a: 1, why: "hour بتنطق بتبدأ بصوت متحرك، فبنستخدم an." },
        { q: "We need ___ new clients.", o: ["a", "an", "the", "-"], a: 3, why: "جمع عام من غير أداة." },
        { q: "أكمل: He is ___ honest man.", o: ["a", "an", "the", "-"], a: 1 }
      ]
    },
    {
      id: "a-prep",
      title: "حروف الجر للوقت والمكان",
      short: "in / on / at",
      ar: [
        ["حرف جر للوقت المحدد بالساعة.", "at: at nine, at noon"],
        ["حرف جر لليوم والتاريخ.", "on: on Monday, on 5 May"],
        ["حرف جر للشهر والسنة والفترة.", "in: in March, in 2026, in the morning"],
        ["للمكان: حرف للداخل، وحرف للسطح، وحرف لنقطة محددة.", "in / on / at: in the room, on the desk, at the door"]
      ],
      examples: [
        { en: "The meeting is at nine on Monday.", ar: "الاجتماع الساعة تسعة يوم الاثنين." },
        { en: "We launch the project in March.", ar: "بنطلق المشروع في مارس." },
        { en: "The file is on the desk.", ar: "الملف على المكتب." }
      ],
      drills: [
        { q: "The call is ___ nine o'clock.", o: ["at", "on", "in", "to"], a: 0 },
        { q: "We have a meeting ___ Monday.", o: ["at", "on", "in", "for"], a: 1 },
        { q: "The campaign starts ___ March.", o: ["at", "on", "in", "to"], a: 2 },
        { q: "I usually work ___ the morning.", o: ["at", "on", "in", "by"], a: 2 },
        { q: "The report is ___ the desk.", o: ["in", "on", "at", "to"], a: 1 },
        { q: "أكمل: I was born ___ 1989.", o: ["at", "on", "in", "to"], a: 2 }
      ]
    },
    {
      id: "a-modal",
      title: "الأفعال المساعدة: can, must, should, have to",
      short: "القدرة والإلزام والنصيحة",
      ar: [
        ["أفعال مساعدة: واحد للقدرة، وواحد للإلزام، وواحد للنصيحة، وواحد لإجبار من برّه.", "can · must · should · have to"],
        ["بعدهم الفعل بييجي على صورته الأصلية بدون حرف الجر، ما عدا الأخير.", "can swim, must go, should call · but: have to go"],
        ["النفي: صيغة معناها ممنوع، وصيغة معناها مش لازم.", "mustn't = forbidden · don't have to = not necessary"],
        ["مفيش حرف في آخر الفعل مع هو وهي.", "He can swim — not He cans."]
      ],
      examples: [
        { en: "You should confirm the time by Tuesday.", ar: "لازم تأكد الميعاد قبل التلات." },
        { en: "We must not share this file.", ar: "ممنوع نشارك الملف ده." },
        { en: "She can speak three languages.", ar: "هي تقدر تتكلم تلات لغات." }
      ],
      drills: [
        { q: "You ___ confirm the time before Tuesday.", o: ["should", "shoulds", "to should", "shoulding"], a: 0 },
        { q: "We ___ not share this file with anyone.", o: ["must", "musts", "musting", "to must"], a: 0 },
        { q: "She ___ speak three languages.", o: ["can", "cans", "can to", "is can"], a: 0 },
        { q: "It is not necessary. You ___ come early.", o: ["mustn't", "don't have to", "can't", "shouldn't"], a: 1, why: "don't have to = مش لازم، مش ممنوع." },
        { q: "أكمل: He ___ work late yesterday.", o: ["had to", "has to", "must", "should"], a: 0, why: "في الماضي: had to." },
        { q: "أي جملة صح؟", o: ["He can swims.", "He can swim.", "He cans swim.", "He can to swim."], a: 1 }
      ]
    },
    {
      id: "a-cond",
      title: "الشرط: if",
      short: "الشرط الأول والتاني",
      ar: [
        ["الشرط الأول لحاجة ممكن تحصل: شرط في المضارع ونتيجة بالمستقبل.", "If it rains, we will stay."],
        ["الشرط التاني لحاجة خيالية: شرط في الماضي ونتيجة بأداة شرط تانية.", "would: If I had time, I would come."],
        ["في الشرط التاني بنستخدم صيغة خاصة مع كل الضمائر في الكلام الرسمي.", "were: If I were you..."],
        ["مش بنستخدم أداة المستقبل بعد أداة الشرط.", "will + verb in the result: If it rains, we will stay."]
      ],
      examples: [
        { en: "If the budget is approved, we will launch in March.", ar: "لو الميزانية اتوافقت، هنطلق في مارس." },
        { en: "If I were you, I would accept the offer.", ar: "لو كنت مكانك، كنت قبلت العرض." },
        { en: "If we had more time, we would test it.", ar: "لو كان عندنا وقت أكتر، كنا جربناه." }
      ],
      drills: [
        { q: "If it rains, we ___ at home.", o: ["stay", "will stay", "stayed", "would stay"], a: 1 },
        { q: "If I ___ you, I would accept.", o: ["am", "was", "were", "be"], a: 2 },
        { q: "If the budget is approved, we ___ in March.", o: ["launch", "will launch", "launched", "launching"], a: 1 },
        { q: "If we had more time, we ___ it.", o: ["test", "will test", "would test", "tested"], a: 2 },
        { q: "أي جملة غلط؟", o: ["If it rains, I will stay.", "If it will rain, I stay.", "If I were you, I would go.", "If we had time, we would try."], a: 1, why: "مش بنستخدم will بعد if." },
        { q: "أكمل: If she ___ harder, she would pass.", o: ["studies", "studied", "study", "will study"], a: 1 }
      ]
    }
  ],
  general: [
    {
      id: "g-be",
      title: "فعل to be: am / is / are",
      short: "أول قاعدة تحتاجها",
      ar: [
        ["مع أنا بنستخدم صيغة، ومع هو وهي صيغة، ومع أنت وإحنا وهم صيغة تالتة.", "am with I · is with he / she · are with you / we / they"],
        ["بنستخدمه للتعريف والوصف.", "I am a student. She is happy."],
        ["النفي بزيادة أداة النفي بعد الفعل.", "not: I am not ready."],
        ["السؤال بتقديم الفعل على الفاعل.", "Are you ready?"]
      ],
      examples: [
        { en: "I am a student.", ar: "أنا طالب." },
        { en: "She is very kind.", ar: "هي طيبة جدًا." },
        { en: "Are you ready?", ar: "إنت جاهز؟" }
      ],
      drills: [
        { q: "I ___ tired.", o: ["am", "is", "are", "be"], a: 0 },
        { q: "They ___ my friends.", o: ["is", "am", "are", "be"], a: 2 },
        { q: "He ___ a teacher.", o: ["am", "is", "are", "be"], a: 1 },
        { q: "We ___ not ready.", o: ["is", "am", "are", "be"], a: 2 },
        { q: "___ you happy?", o: ["Is", "Am", "Are", "Do"], a: 2 },
        { q: "أي جملة صح؟", o: ["She are nice.", "She is nice.", "She am nice.", "She be nice."], a: 1 }
      ]
    },
    {
      id: "g-pres",
      title: "المضارع البسيط",
      short: "كل يوم، عادة",
      ar: [
        ["بنستخدمه للحاجات اللي بنعملها كل يوم.", "I work."],
        ["مع هو وهي بنزود حرف في آخر الفعل.", "s: He works. She likes tea."],
        ["النفي بفعل مساعد، والفعل يرجع لأصله.", "don't / doesn't: He doesn't work."],
        ["السؤال بفعل مساعد.", "Do / Does: Do you work? Does he work?"]
      ],
      examples: [
        { en: "I drink coffee every morning.", ar: "بشرب قهوة كل صباح." },
        { en: "He works in a bank.", ar: "هو بيشتغل في بنك." },
        { en: "She does not like tea.", ar: "هي مش بتحب الشاي." }
      ],
      drills: [
        { q: "He ___ in a bank.", o: ["work", "works", "working", "worked"], a: 1 },
        { q: "I ___ coffee every morning.", o: ["drinks", "drink", "drinking", "drank"], a: 1 },
        { q: "She ___ not like tea.", o: ["do", "does", "is", "are"], a: 1 },
        { q: "___ you speak English?", o: ["Do", "Does", "Is", "Are"], a: 0 },
        { q: "They ___ football on Friday.", o: ["plays", "play", "playing", "played"], a: 1 },
        { q: "أكمل: My brother ___ to school by bus.", o: ["go", "goes", "going", "gone"], a: 1 }
      ]
    },
    {
      id: "g-plural",
      title: "الجمع: s و es",
      short: "أكتر من واحد",
      ar: [
        ["بنزود حرف في الحالة العادية.", "s: book → books"],
        ["الكلمات اللي بتخلص بأصوات معينة بنزود مقطع كامل.", "es after s / sh / ch / x / o: bus → buses, box → boxes"],
        ["لو الكلمة بتخلص بحرف ساكن وبعده حرف علة، بنحوّل الآخر لصيغة تانية.", "y → ies: city → cities"],
        ["فيه جمع شاذ بيتغير خالص.", "man → men, child → children, foot → feet"]
      ],
      examples: [
        { en: "There are three boxes on the table.", ar: "فيه تلات صناديق على الترابيزة." },
        { en: "The cities are very big.", ar: "المدن كبيرة جدًا." },
        { en: "Two children are playing.", ar: "طفلين بيلعبوا." }
      ],
      drills: [
        { q: "جمع book؟", o: ["books", "bookes", "bookies", "book"], a: 0 },
        { q: "جمع box؟", o: ["boxs", "boxes", "boxies", "box"], a: 1 },
        { q: "جمع city؟", o: ["citys", "cities", "cityes", "city"], a: 1 },
        { q: "جمع child؟", o: ["childs", "children", "childes", "childrens"], a: 1 },
        { q: "جمع bus؟", o: ["buss", "buses", "busies", "bus"], a: 1 },
        { q: "جمع man؟", o: ["mans", "men", "manes", "mens"], a: 1 }
      ]
    },
    {
      id: "g-there",
      title: "There is / There are",
      short: "فيه / موجود",
      ar: [
        ["صيغة للمفرد: كلمة إشارة للموجود.", "There is + singular: There is a book."],
        ["صيغة للجمع: نفس الكلمة بصيغة الجمع.", "There are + plural: There are two books."],
        ["النفي بصيغة النفي من نفس الفعل.", "isn't / aren't: There isn't a bank here."],
        ["السؤال بتقديم الفعل.", "Is there a bank? Are there books?"]
      ],
      examples: [
        { en: "There is a market near my house.", ar: "فيه سوق قريب من بيتي." },
        { en: "There are two chairs in the room.", ar: "فيه كرسيين في الأوضة." },
        { en: "Is there a bank here?", ar: "فيه بنك هنا؟" }
      ],
      drills: [
        { q: "There ___ a book on the desk.", o: ["is", "are", "am", "be"], a: 0 },
        { q: "There ___ two chairs.", o: ["is", "are", "am", "be"], a: 1 },
        { q: "There ___ not any milk.", o: ["is", "are", "am", "be"], a: 0 },
        { q: "___ there a bank near here?", o: ["Is", "Are", "Am", "Do"], a: 0 },
        { q: "___ there many people?", o: ["Is", "Are", "Am", "Does"], a: 1 },
        { q: "أي جملة صح؟", o: ["There is two cats.", "There are two cats.", "There am two cats.", "There be two cats."], a: 1 }
      ]
    },
    {
      id: "g-past",
      title: "الماضي البسيط",
      short: "امبارح، الأسبوع اللي فات",
      ar: [
        ["الأفعال المنتظمة بنزود مقطع في الآخر.", "ed: play → played"],
        ["الأفعال الشاذة بتتغير خالص.", "go → went, see → saw, eat → ate"],
        ["النفي بفعل مساعد والفعل يرجع لأصله.", "didn't: I didn't go."],
        ["السؤال بفعل مساعد.", "Did: Did you see?"]
      ],
      examples: [
        { en: "I visited my family yesterday.", ar: "زرت عيلتي امبارح." },
        { en: "We went to the market.", ar: "رُحنا السوق." },
        { en: "I did not see him.", ar: "أنا ما شفتوش." }
      ],
      drills: [
        { q: "I ___ my family yesterday.", o: ["visit", "visited", "visiting", "visits"], a: 1 },
        { q: "We ___ to the market.", o: ["go", "went", "gone", "going"], a: 1 },
        { q: "I ___ not see him.", o: ["do", "did", "was", "were"], a: 1 },
        { q: "___ you eat lunch?", o: ["Do", "Did", "Was", "Were"], a: 1 },
        { q: "She ___ a film last night.", o: ["watch", "watched", "watching", "watches"], a: 1 },
        { q: "أكمل: They ___ happy yesterday.", o: ["was", "were", "are", "is"], a: 1 }
      ]
    },
    {
      id: "g-comp",
      title: "المقارنة والتفضيل",
      short: "أكبر، أحسن",
      ar: [
        ["الصفة القصيرة بنزود مقطع وبعدها أداة المقارنة.", "er + than: taller than"],
        ["الصفة الطويلة بنستخدم قبلها كلمة زيادة.", "more: more expensive than"],
        ["التفضيل: أداة التعريف مع المقطع، أو أداة التعريف مع كلمة الزيادة.", "the + est / the most: the tallest, the most expensive"],
        ["فيه صفات شاذة.", "good → better → the best, bad → worse → the worst"]
      ],
      examples: [
        { en: "This bag is cheaper than that one.", ar: "الشنطة دي أرخص من دي." },
        { en: "This is the best option.", ar: "ده أفضل اختيار." },
        { en: "Cairo is bigger than Giza.", ar: "القاهرة أكبر من الجيزة." }
      ],
      drills: [
        { q: "This bag is ___ than that one.", o: ["cheap", "cheaper", "cheapest", "more cheap"], a: 1 },
        { q: "This is the ___ option.", o: ["good", "better", "best", "more good"], a: 2 },
        { q: "Cairo is ___ than Giza.", o: ["big", "bigger", "biggest", "more big"], a: 1 },
        { q: "This phone is ___ than mine.", o: ["expensive", "more expensive", "most expensive", "expensiver"], a: 1 },
        { q: "She is the ___ student in the class.", o: ["clever", "cleverer", "cleverest", "most clever"], a: 2 },
        { q: "أكمل: The weather today is ___ than yesterday.", o: ["bad", "worse", "worst", "more bad"], a: 1 }
      ]
    }
  ],
  kids: [
    {
      id: "k-be",
      title: "am / is / are",
      short: "أنا، هو، هم",
      ar: [
        ["مع أنا بنقول am، ومع هو وهي is، ومع إحنا وهم are."],
        ["بنقول: أنا مبسوط، وهي أختي، وهم أصحابي.", "I am happy. She is my sister. They are friends."],
        ["النفي بزيادة not.", "I am not ready."],
        ["السؤال بتقديم الفعل.", "Are you ready?"]
      ],
      examples: [
        { en: "I am eight years old.", ar: "عندي تمان سنين." },
        { en: "She is my sister.", ar: "دي أختي." },
        { en: "They are my friends.", ar: "دول أصحابي." }
      ],
      drills: [
        { q: "I ___ happy.", o: ["am", "is", "are", "be"], a: 0 },
        { q: "She ___ my sister.", o: ["am", "is", "are", "be"], a: 1 },
        { q: "They ___ my friends.", o: ["am", "is", "are", "be"], a: 2 },
        { q: "He ___ in Grade 3.", o: ["am", "is", "are", "be"], a: 1 },
        { q: "أي جملة صح؟", o: ["I is happy.", "I am happy.", "I are happy.", "I be happy."], a: 1 }
      ]
    },
    {
      id: "k-a-an",
      title: "a و an",
      short: "قبل الأسماء",
      ar: [
        ["a قبل الكلمة اللي بتبدأ بصوت ساكن.", "a book، a cat"],
        ["an قبل الكلمة اللي بتبدأ بصوت متحرك.", "an apple، an egg"],
        ["بنستخدمهم مع المفرد بس."],
        ["the للحاجة المعروفة.", "the sun، the board"]
      ],
      examples: [
        { en: "This is a book.", ar: "ده كتاب." },
        { en: "I have an apple.", ar: "عندي تفاحة." },
        { en: "Look at the board.", ar: "بص على السبورة." }
      ],
      drills: [
        { q: "This is ___ book.", o: ["a", "an", "the", "-"], a: 0 },
        { q: "I have ___ apple.", o: ["a", "an", "the", "-"], a: 1 },
        { q: "She has ___ egg.", o: ["a", "an", "the", "-"], a: 1 },
        { q: "It is ___ cat.", o: ["a", "an", "the", "-"], a: 0 },
        { q: "أي واحدة صح؟", o: ["a apple", "an apple", "an book", "a egg"], a: 1 }
      ]
    },
    {
      id: "k-pres",
      title: "المضارع البسيط: I play",
      short: "كل يوم",
      ar: [
        ["مع أنا وأنت وإحنا وهم الفعل بييجي زي ما هو.", "I play."],
        ["مع هو وهي بنزود s في آخر الفعل.", "She plays."],
        ["بنستخدمه مع كل يوم وكل أسبوع.", "I go to school every day."],
        ["جملة كاملة بالمضارع البسيط.", "I go to school. He goes to school."]
      ],
      examples: [
        { en: "I play football.", ar: "بلعب كورة." },
        { en: "She plays the piano.", ar: "هي بتعزف بيانو." },
        { en: "We go to school at eight.", ar: "بنروح المدرسة الساعة تمانية." }
      ],
      drills: [
        { q: "I ___ football.", o: ["play", "plays", "playing", "played"], a: 0 },
        { q: "She ___ the piano.", o: ["play", "plays", "playing", "played"], a: 1 },
        { q: "We ___ to school.", o: ["go", "goes", "going", "went"], a: 0 },
        { q: "He ___ English.", o: ["like", "likes", "liking", "liked"], a: 1 },
        { q: "أي جملة صح؟", o: ["He play football.", "He plays football.", "He plays footballs.", "He playing football."], a: 1 }
      ]
    },
    {
      id: "k-plural",
      title: "الجمع بـ s",
      short: "واحد وأكتر",
      ar: [
        ["بنزود s في آخر الكلمة.", "cat → cats، book → books"],
        ["الكلمات اللي بتخلص بـ x أو s أو ch بنزود es.", "box → boxes"],
        ["فيه جمع شاذ.", "child → children"],
        ["بعد الجمع بنقول are.", "The cats are small."]
      ],
      examples: [
        { en: "I have two cats.", ar: "عندي قطتين." },
        { en: "There are three boxes.", ar: "فيه تلات صناديق." },
        { en: "The children are happy.", ar: "الأطفال مبسوطين." }
      ],
      drills: [
        { q: "جمع cat؟", o: ["cats", "cates", "caties", "cat"], a: 0 },
        { q: "جمع box؟", o: ["boxs", "boxes", "boxies", "box"], a: 1 },
        { q: "جمع book؟", o: ["books", "bookes", "bookies", "book"], a: 0 },
        { q: "جمع child؟", o: ["childs", "children", "childes", "childrens"], a: 1 },
        { q: "أكمل: The cats ___ small.", o: ["is", "am", "are", "be"], a: 2 }
      ]
    }
  ]
};
