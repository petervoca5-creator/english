/* Voca English — مسار الأطفال (KG2 → Grade 3). محتوى مكتوب يدويًا. */
window.TRACKS = window.TRACKS || {};
window.TRACKS.kids = {
  id: "kids",
  name: "الأطفال",
  short: "الأطفال",
  emoji: "🎒",
  tagline: "من KG2 لـ Grade 3: حروف، أصوات، كلمات، وجمل قصيرة",
  levels: [
    {
      id: "k-l1",
      title: "KG2 · الحروف والأصوات",
      note: "شكل الحرف وصوته مع كلمة تبدأ بيه",
      lessons: [
        {
          id: "k1-1",
          title: "الحروف A – F",
          goal: "الطفل يعرف شكل الحرف وصوته، ويسمع كلمة تبدأ بيه",
          minutes: 7,
          words: [
            { w: "apple", ar: "تُفاحة", ex: "I eat an apple every day.", exAr: "أنا آكل تفاحة كل يوم." },
            { w: "ball", ar: "كورة", ex: "This is my red ball.", exAr: "دي كورتي الحمراء." },
            { w: "cat", ar: "قطة", ex: "The cat is sleeping.", exAr: "القطة نايمة." },
            { w: "dog", ar: "كلب", ex: "My dog is very big.", exAr: "كلبي كبير جدًا." },
            { w: "egg", ar: "بيضة", ex: "I have an egg for breakfast.", exAr: "عندي بيضة للفطار." },
            { w: "fish", ar: "سمكة", ex: "The fish is in the water.", exAr: "السمكة في المية." },
            { w: "ant", ar: "نملة", ex: "The ant is very small.", exAr: "النملة صغيرة جدًا." },
            { w: "elephant", ar: "فيل", ex: "The elephant is grey.", exAr: "الفيل لونه رمادي." }
          ],
          quiz: [
            { q: "كلمة ball تبدأ بحرف إيه؟", o: ["A", "B", "C", "D"], a: 1, why: "ball تبدأ بحرف B وصوته /b/." },
            { q: "أنهي كلمة تبدأ بحرف A؟", o: ["cat", "egg", "apple", "fish"], a: 2, why: "apple تبدأ بحرف A وصوته /æ/." },
            { q: "dog معناها إيه؟", o: ["قطة", "كلب", "سمكة", "بيضة"], a: 1 },
            { q: "فين الحرف D؟", o: ["b", "d", "p", "q"], a: 1, why: "الحرف d بيبدأ من فوق ويلف على اليمين، والـ b بالعكس." },
            { q: "أنهي كلمة تبدأ بحرف F؟", o: ["fish", "egg", "ball", "ant"], a: 0 },
            { q: "The cat is sleeping. معناها إيه؟", o: ["القطة نايمة.", "الكلب كبير.", "الفيل رمادي.", "السمكة في المية."], a: 0 }
          ],
          speak: [
            { text: "apple", ar: "تُفاحة" },
            { text: "I eat an apple every day.", ar: "أنا آكل تفاحة كل يوم." }
          ]
        },
        {
          id: "k1-2",
          title: "الحروف G – M",
          goal: "يكمل الحروف من G لـ M مع أول كلمة لكل حرف",
          minutes: 7,
          words: [
            { w: "goat", ar: "عَنزة", ex: "The goat is eating grass.", exAr: "العنزة بتاكل حشيش." },
            { w: "hand", ar: "إيد", ex: "Wash your hands, please.", exAr: "اغسل إيديك، لو سمحت." },
            { w: "insect", ar: "حشرة", ex: "An insect has six legs.", exAr: "الحشرة عندها ست رجلين." },
            { w: "jam", ar: "مربى", ex: "I like jam on bread.", exAr: "بحب المربى على العيش." },
            { w: "kite", ar: "طيّارة ورق", ex: "My kite is in the sky.", exAr: "طيارتي الورقية في السما." },
            { w: "lion", ar: "أسد", ex: "The lion is strong.", exAr: "الأسد قوي." },
            { w: "milk", ar: "لبن", ex: "I drink milk at night.", exAr: "بشرب لبن بالليل." },
            { w: "nose", ar: "مناخير", ex: "Touch your nose.", exAr: "المس مناخيرك." }
          ],
          quiz: [
            { q: "كلمة kite تبدأ بحرف إيه؟", o: ["G", "J", "K", "M"], a: 2 },
            { q: "أنهي كلمة تبدأ بحرف M؟", o: ["nose", "milk", "lion", "hand"], a: 1 },
            { q: "lion معناها إيه؟", o: ["أسد", "عنزة", "حشرة", "لبن"], a: 0 },
            { q: "فين الحرف اللي في أول كلمة jam؟", o: ["G", "J", "Y", "H"], a: 1, why: "jam تبدأ بحرف J وصوته /dʒ/ زي الجيم المصري." },
            { q: "Touch your nose. معناها إيه؟", o: ["المس مناخيرك.", "اغسل إيديك.", "اشرب اللبن.", "افتح الكتاب."], a: 0 },
            { q: "أنهي كلمة تبدأ بحرف H؟", o: ["goat", "hand", "insect", "jam"], a: 1 }
          ],
          speak: [
            { text: "kite", ar: "طيّارة ورق" },
            { text: "The lion is strong.", ar: "الأسد قوي." }
          ]
        }
      ]
    },
    {
      id: "k-l2",
      title: "KG2 · كلماتي الأولى",
      note: "كلمات البيت والألوان والأرقام",
      lessons: [
        {
          id: "k2-1",
          title: "العيلة",
          goal: "يسمي أفراد عيلته بالإنجليزي",
          minutes: 7,
          words: [
            { w: "mother", ar: "ماما", ex: "My mother cooks for us.", exAr: "ماما بتطبخ لنا." },
            { w: "father", ar: "بابا", ex: "My father works in an office.", exAr: "بابا بيشتغل في مكتب." },
            { w: "brother", ar: "أخ", ex: "My brother plays with me.", exAr: "أخويا بيلعب معايا." },
            { w: "sister", ar: "أخت", ex: "She is my sister.", exAr: "دي أختي." },
            { w: "baby", ar: "بيبي", ex: "The baby is crying.", exAr: "البيبي بيعيط." },
            { w: "grandmother", ar: "تيتة", ex: "My grandmother tells stories.", exAr: "تيتة بتحكي قصص." },
            { w: "grandfather", ar: "جدو", ex: "My grandfather drinks tea.", exAr: "جدو بيشرب شاي." },
            { w: "family", ar: "عيلة", ex: "I love my family.", exAr: "بحب عيلتي." }
          ],
          quiz: [
            { q: "mother معناها إيه؟", o: ["بابا", "ماما", "أخت", "بيبي"], a: 1 },
            { q: "أخ بالإنجليزي إيه؟", o: ["sister", "brother", "baby", "family"], a: 1 },
            { q: "I love my family. معناها إيه؟", o: ["بحب عيلتي.", "بابا بيشتغل.", "البيبي بيعيط.", "جدو بيشرب شاي."], a: 0 },
            { q: "اللي بتحكي القصص في الجملة دي مين؟", o: ["My sister", "My mother", "My grandmother", "My father"], a: 2 },
            { q: "كلمة تبدأ بحرف B؟", o: ["baby", "mother", "sister", "family"], a: 0 },
            { q: "She is my …؟", o: ["brother", "father", "sister", "grandfather"], a: 2 }
          ],
          speak: [
            { text: "I love my family.", ar: "بحب عيلتي." },
            { text: "mother", ar: "ماما" }
          ]
        },
        {
          id: "k2-2",
          title: "الألوان والأرقام",
          goal: "يعرف الألوان الأساسية ويعد لثلاثة",
          minutes: 7,
          words: [
            { w: "red", ar: "أحمر", ex: "The apple is red.", exAr: "التفاحة حمراء." },
            { w: "blue", ar: "أزرق", ex: "The sky is blue.", exAr: "السما زرقاء." },
            { w: "green", ar: "أخضر", ex: "The leaves are green.", exAr: "الورق أخضر." },
            { w: "yellow", ar: "أصفر", ex: "The sun is yellow.", exAr: "الشمس صفراء." },
            { w: "black", ar: "أسود", ex: "My cat is black.", exAr: "قطتي سوداء." },
            { w: "one", ar: "واحد", ex: "I have one pencil.", exAr: "عندي قلم واحد." },
            { w: "two", ar: "اتنين", ex: "I have two eyes.", exAr: "عندي عينين." },
            { w: "three", ar: "تلاتة", ex: "There are three balls.", exAr: "فيه تلات كور." }
          ],
          quiz: [
            { q: "لون السما إيه؟", o: ["red", "blue", "green", "black"], a: 1 },
            { q: "green معناها إيه؟", o: ["أحمر", "أصفر", "أخضر", "أسود"], a: 2 },
            { q: "I have two eyes. معناها إيه؟", o: ["عندي عينين.", "عندي قلم واحد.", "فيه تلات كور.", "قطتي سوداء."], a: 0 },
            { q: "فيه ٣ كور بالإنجليزي؟", o: ["one ball", "two balls", "three balls", "black balls"], a: 2 },
            { q: "أنهي كلمة لون؟", o: ["two", "yellow", "three", "ball"], a: 1 },
            { q: "The sun is …؟", o: ["blue", "black", "yellow", "green"], a: 2 }
          ],
          speak: [
            { text: "The sky is blue.", ar: "السما زرقاء." },
            { text: "yellow", ar: "أصفر" }
          ]
        }
      ]
    },
    {
      id: "k-l3",
      title: "Grade 1 – 2 · جمل قصيرة",
      note: "كلمات المدرسة وأفعال كل يوم",
      lessons: [
        {
          id: "k3-1",
          title: "أدوات المدرسة",
          goal: "يقول This is my … ويسمي أدواته",
          minutes: 8,
          words: [
            { w: "book", ar: "كتاب", ex: "This is my English book.", exAr: "ده كتاب الإنجليزي بتاعي." },
            { w: "pencil", ar: "قلم رصاص", ex: "Can I have a pencil?", exAr: "ممكن قلم رصاص؟" },
            { w: "bag", ar: "شنطة", ex: "My bag is heavy today.", exAr: "شنطتي تقيلة النهاردة." },
            { w: "teacher", ar: "مدرّس", ex: "The teacher is very kind.", exAr: "المدرّس طيب جدًا." },
            { w: "classroom", ar: "فصل", ex: "Our classroom is big.", exAr: "فصلنا كبير." },
            { w: "chair", ar: "كرسي", ex: "Please sit on the chair.", exAr: "اقعد على الكرسي، لو سمحت." },
            { w: "table", ar: "ترابيزة", ex: "The book is on the table.", exAr: "الكتاب على الترابيزة." },
            { w: "board", ar: "سبورة", ex: "Look at the board.", exAr: "بص على السبورة." }
          ],
          quiz: [
            { q: "teacher معناها إيه؟", o: ["مدرّس", "شنطة", "سبورة", "كرسي"], a: 0 },
            { q: "أكمل: This is my … (الكتاب)", o: ["chair", "book", "table", "bag"], a: 1 },
            { q: "The book is on the table. معناها إيه؟", o: ["الكتاب على الترابيزة.", "الشنطة تقيلة.", "الفصل كبير.", "الكرسي مكسور."], a: 0 },
            { q: "فين بنكتب في الفصل؟", o: ["on the board", "in the bag", "on the chair", "in the pencil"], a: 0 },
            { q: "أكمل: Please sit on the …", o: ["book", "chair", "board", "pencil"], a: 1 },
            { q: "أنهي كلمة مش من أدوات المدرسة؟", o: ["pencil", "bag", "apple", "book"], a: 2 }
          ],
          speak: [
            { text: "This is my English book.", ar: "ده كتاب الإنجليزي بتاعي." },
            { text: "classroom", ar: "فصل" }
          ]
        },
        {
          id: "k3-2",
          title: "أفعال كل يوم",
          goal: "يستخدم 8 أفعال في جمل بسيطة",
          minutes: 8,
          words: [
            { w: "run", ar: "يجري", ex: "I run in the playground.", exAr: "أنا بجري في الملعب." },
            { w: "jump", ar: "ينط", ex: "The cat can jump high.", exAr: "القطة تقدر تنط عالي." },
            { w: "swim", ar: "يعوم", ex: "I swim in the sea.", exAr: "أنا بعوم في البحر." },
            { w: "eat", ar: "ياكل", ex: "We eat lunch at school.", exAr: "إحنا بناكل الغدا في المدرسة." },
            { w: "sleep", ar: "ينام", ex: "My baby brother sleeps early.", exAr: "أخويا الصغير بينام بدري." },
            { w: "play", ar: "يلعب", ex: "I play football with my friends.", exAr: "بلعب كورة مع أصحابي." },
            { w: "read", ar: "يقرأ", ex: "I read a story every night.", exAr: "بقرأ قصة كل ليلة." },
            { w: "write", ar: "يكتب", ex: "Write your name here.", exAr: "اكتب اسمك هنا." }
          ],
          quiz: [
            { q: "swim معناها إيه؟", o: ["يعوم", "يجري", "ينام", "ياكل"], a: 0 },
            { q: "أكمل: I … a story every night.", o: ["run", "read", "swim", "jump"], a: 1 },
            { q: "The cat can jump high. معناها إيه؟", o: ["القطة تقدر تنط عالي.", "القطة نايمة.", "القطة بتعوم.", "القطة بتقرأ."], a: 0 },
            { q: "فعل بنعمله في البحر؟", o: ["write", "swim", "read", "sleep"], a: 1 },
            { q: "أكمل: Write your … here.", o: ["name", "swim", "jump", "play"], a: 0 },
            { q: "أنهي فعل معناه ينام؟", o: ["eat", "sleep", "play", "run"], a: 1 }
          ],
          speak: [
            { text: "I play football with my friends.", ar: "بلعب كورة مع أصحابي." },
            { text: "read", ar: "يقرأ" }
          ]
        }
      ]
    },
    {
      id: "k-l4",
      title: "Grade 3 · قراءة وقواعد",
      note: "قطعة قراءة قصيرة + قاعدة بسيطة",
      lessons: [
        {
          id: "k4-1",
          title: "يومي في المدرسة",
          goal: "يقرأ قطعة 60 كلمة ويفهمها، ويستخدم المضارع البسيط مع he/she",
          minutes: 12,
          words: [
            { w: "morning", ar: "الصبح", ex: "I wake up at seven in the morning.", exAr: "بصحى الساعة سبعة الصبح." },
            { w: "breakfast", ar: "فطار", ex: "I have breakfast with my family.", exAr: "بفطر مع عيلتي." },
            { w: "bus", ar: "أتوبيس", ex: "The school bus comes at eight.", exAr: "أتوبيس المدرسة بيجي الساعة تمانية." },
            { w: "lesson", ar: "حصة", ex: "Our first lesson is English.", exAr: "أول حصة عندنا إنجليزي." },
            { w: "homework", ar: "واجب", ex: "I do my homework after school.", exAr: "بعمل الواجب بعد المدرسة." },
            { w: "evening", ar: "بالليل (المسا)", ex: "In the evening I read a story.", exAr: "بالليل بقرأ قصة." },
            { w: "dinner", ar: "عشا", ex: "We have dinner at eight.", exAr: "بنتعشى الساعة تمانية." },
            { w: "bedtime", ar: "ميعاد النوم", ex: "My bedtime is nine o'clock.", exAr: "ميعاد نومي الساعة تسعة." }
          ],
          read: {
            title: "My School Day",
            text: "My name is Ivan. I am in Grade 3. I wake up at seven in the morning and I have breakfast with my family. At eight, the school bus comes. My first lesson is English, and my teacher is very kind. At school I read, write and play with my friends. After school I go home and do my homework. In the evening I read a story with my brother. We have dinner at eight, and my bedtime is nine o'clock. I like my school day.",
            q: [
              { q: "Ivan في أنهي صف؟", o: ["Grade 1", "Grade 2", "Grade 3", "KG2"], a: 2 },
              { q: "أول حصة عنده إيه؟", o: ["Maths", "English", "Science", "Arabic"], a: 1 },
              { q: "بعد المدرسة بيعمل إيه؟", o: ["بيعمل الواجب", "بينام", "بيتعشى", "بيروح الملعب"], a: 0 }
            ]
          },
          quiz: [
            { q: "أكمل: He … his homework after school.", o: ["do", "does", "doing", "did"], a: 1, why: "مع he/she/it بنزود s: he does." },
            { q: "homework معناها إيه؟", o: ["حصة", "واجب", "فطار", "عشا"], a: 1 },
            { q: "أكمل: I have breakfast … the morning.", o: ["at", "in", "on", "to"], a: 1, why: "بنقول in the morning / in the evening." },
            { q: "الـ bedtime معناه إيه؟", o: ["ميعاد النوم", "وقت الفطار", "وقت اللعب", "وقت الواجب"], a: 0 },
            { q: "أكمل: My teacher … very kind.", o: ["are", "am", "is", "be"], a: 2 },
            { q: "أنهي كلمة معناها أتوبيس؟", o: ["bus", "bag", "book", "board"], a: 0 }
          ],
          speak: [
            { text: "I wake up at seven in the morning.", ar: "بصحى الساعة سبعة الصبح." },
            { text: "homework", ar: "واجب" }
          ]
        },
        {
          id: "k4-2",
          title: "في السوق",
          goal: "يقرأ قطعة عن السوق، ويعرف الجمع بـ s و es",
          minutes: 12,
          words: [
            { w: "market", ar: "سوق", ex: "We go to the market on Friday.", exAr: "بنروح السوق يوم الجمعة." },
            { w: "buy", ar: "يشتري", ex: "I buy fruit for my mother.", exAr: "بشتري فاكهة لماما." },
            { w: "sell", ar: "يبيع", ex: "They sell fresh bread.", exAr: "هم بيبيعوا عيش طازة." },
            { w: "money", ar: "فلوس", ex: "I have ten pounds in my pocket.", exAr: "معايا عشرة جنيه في جيبي." },
            { w: "cheap", ar: "رخيص", ex: "The bananas are cheap today.", exAr: "الموز رخيص النهاردة." },
            { w: "expensive", ar: "غالي", ex: "That bag is very expensive.", exAr: "الشنطة دي غالية جدًا." },
            { w: "fruit", ar: "فاكهة", ex: "I like fruit more than sweets.", exAr: "بحب الفاكهة أكتر من الحلويات." },
            { w: "vegetables", ar: "خضار", ex: "My mother cooks vegetables every day.", exAr: "ماما بتطبخ خضار كل يوم." }
          ],
          read: {
            title: "At the Market",
            text: "On Friday morning my father and I go to the market near our house. The market is big and busy. We buy fruit and vegetables for the week. The apples are cheap, but the grapes are expensive. My father pays with money from his pocket, and I carry the bags. I like the market because I see my friends there. We walk home and my mother cooks a big lunch.",
            q: [
              { q: "بيروحوا السوق إمتى؟", o: ["Friday morning", "Sunday evening", "Monday", "Every day"], a: 0 },
              { q: "إيه اللي رخيص في السوق؟", o: ["grapes", "apples", "bags", "lunch"], a: 1 },
              { q: "مين اللي بيشيل الشنط؟", o: ["My mother", "My father", "Ivan", "His friend"], a: 2 }
            ]
          },
          quiz: [
            { q: "جمع كلمة apple؟", o: ["apples", "applees", "applies", "apple"], a: 0 },
            { q: "جمع كلمة box؟", o: ["boxs", "boxes", "boxies", "box"], a: 1, why: "الكلمات اللي بتخلص بـ x/s/ch/sh بنزود es." },
            { q: "expensive معناها إيه؟", o: ["رخيص", "غالي", "جديد", "كبير"], a: 1 },
            { q: "أكمل: They … fresh bread.", o: ["sell", "sells", "selling", "sold"], a: 0, why: "مع they بنستخدم الفعل بدون s." },
            { q: "vegetables معناها إيه؟", o: ["فاكهة", "خضار", "فلوس", "عيش"], a: 1 },
            { q: "عكس cheap إيه؟", o: ["small", "expensive", "busy", "fresh"], a: 1 }
          ],
          speak: [
            { text: "The apples are cheap, but the grapes are expensive.", ar: "التفاح رخيص، بس العنب غالي." },
            { text: "market", ar: "سوق" }
          ]
        }
      ]
    }
  ]
};
