/* Voca English — مسار الأطفال، المستويان التاليان: Grade 2 و Grade 3 (منهج Connect المصري). */
window.TRACKS = window.TRACKS || {};
(function () {
  var kids = window.TRACKS.kids;
  if (!kids) return;
  kids.levels = kids.levels.concat([
    {
      id: "g2",
      title: "Grade 2 · Connect",
      note: "تاني ابتدائي: الفصل، الألوان والأشكال، العيلة والأصحاب، الحيوانات",
      guide: {
        title: "قواعد Grade 2",
        points: [
          ["للإشارة للقريب بنستخدم كلمة، وللبعيد كلمة تانية.", "This is my bag. That is your bag."],
          ["لوصف الحاجة بعددها.", "It has got four legs."],
          ["للشخص بنستخدم ضميرين حسب النوع، وللحيوان أو الحاجة ضمير تالت.", "He is tall. She is kind. It is small."],
          ["الجمع: بنزود حرف في الآخر، وبعض الكلمات بنزود مقطع كامل.", "cats, boxes, brushes"],
          ["للتعريف بأفراد العيلة.", "He is my uncle. She is my cousin."]
        ],
        phrases: [
          { en: "That is a desk.", ar: "ده مكتب (بعيد)." },
          { en: "It has got four legs.", ar: "عنده أربع رجلين." },
          { en: "She is my cousin.", ar: "دي بنت خالتي/عمي." },
          { en: "How many stars are there?", ar: "فيه كام نجمة؟" }
        ]
      },
      lessons: [
        {
          id: "g2-1",
          title: "Let's get started",
          goal: "أدوات الفصل مع This is و That is، وأصوات a و e و i",
          minutes: 11,
          phonics: { sound: "short a / e / i", words: ["cat", "pen", "zip"] },
          words: [
            { w: "eraser", ar: "أستيكة", ex: "Can I use your eraser?", exAr: "ممكن أستخدم الأستيكة بتاعتك؟" },
            { w: "ruler", ar: "مسطرة", ex: "This is my ruler.", exAr: "دي مسطرتي." },
            { w: "pencil case", ar: "مقلمة", ex: "My pencil case is green.", exAr: "مقلمتي خضراء." },
            { w: "window", ar: "شباك", ex: "That is a window.", exAr: "ده شباك (بعيد)." },
            { w: "door", ar: "باب", ex: "Close the door, please.", exAr: "اقفل الباب، لو سمحت." },
            { w: "floor", ar: "أرضية", ex: "The bag is on the floor.", exAr: "الشنطة على الأرضية." },
            { w: "wall", ar: "حيطة", ex: "The board is on the wall.", exAr: "السبورة على الحيطة." },
            { w: "class", ar: "فصل", ex: "Our class is big.", exAr: "فصلنا كبير." }
          ],
          dialogue: {
            title: "In the classroom",
            lines: [
              { who: "Teacher", text: "What's this, Omar?", ar: "ده إيه يا عمر؟" },
              { who: "Omar", text: "This is a ruler.", ar: "دي مسطرة." },
              { who: "Teacher", text: "And what's that?", ar: "وده إيه؟" },
              { who: "Omar", text: "That is a window.", ar: "ده شباك." },
              { who: "Teacher", text: "Very good. Where is your bag?", ar: "تمام. فين شنطتك؟" },
              { who: "Omar", text: "It is on the floor.", ar: "هي على الأرضية." }
            ]
          },
          quiz: [
            { q: "أكمل: … is a ruler. (بعيد عني)", o: ["That", "This", "These", "It"], a: 0 },
            { q: "eraser معناها إيه؟", o: ["أستيكة", "مسطرة", "مقلمة", "باب"], a: 0 },
            { q: "أكمل: The bag is … the floor.", o: ["on", "in", "at", "to"], a: 0 },
            { q: "أنهي كلمة فيها short i؟", o: ["zip", "cat", "pen", "door"], a: 0 },
            { q: "pencil case معناها إيه؟", o: ["مقلمة", "مسطرة", "شنطة المدرسة", "كرسي"], a: 0 },
            { q: "السبورة بتكون فين؟", o: ["on the wall", "on the floor", "in the bag", "under the desk"], a: 0 }
          ],
          speak: [
            { text: "This is a ruler and that is a window.", ar: "دي مسطرة وده شباك." },
            { text: "My bag is on the floor.", ar: "شنطتي على الأرضية." }
          ]
        },
        {
          id: "g2-2",
          title: "Colours and shapes",
          goal: "ألوان وأشكال جديدة مع How many",
          minutes: 11,
          phonics: { sound: "short o / u", words: ["dog", "box", "cup", "sun"] },
          words: [
            { w: "purple", ar: "موف", ex: "The flower is purple.", exAr: "الزهرة موف." },
            { w: "orange", ar: "برتقالي", ex: "My bag is orange.", exAr: "شنطتي برتقالي." },
            { w: "brown", ar: "بُني", ex: "The door is brown.", exAr: "الباب بُني." },
            { w: "white", ar: "أبيض", ex: "The wall is white.", exAr: "الحيطة بيضاء." },
            { w: "star", ar: "نجمة", ex: "I can see a star.", exAr: "أنا شايف نجمة." },
            { w: "heart", ar: "قلب", ex: "Draw a red heart.", exAr: "ارسم قلب أحمر." },
            { w: "oval", ar: "شكل بيضاوي", ex: "The egg is an oval.", exAr: "البيضة شكلها بيضاوي." },
            { w: "diamond", ar: "معيّن", ex: "The kite is a diamond.", exAr: "الطيّارة الورقية معيّن." }
          ],
          dialogue: {
            title: "Drawing shapes",
            lines: [
              { who: "Nour", text: "How many stars can you see?", ar: "شايفة كام نجمة؟" },
              { who: "Sara", text: "I can see four stars.", ar: "شايفة أربع نجوم." },
              { who: "Nour", text: "What colour is this heart?", ar: "القلب ده لونه إيه؟" },
              { who: "Sara", text: "It is purple. And that oval is brown.", ar: "لونه موف. والشكل البيضاوي ده بُني." }
            ]
          },
          quiz: [
            { q: "أكمل: The wall is …", o: ["white", "purple", "orange", "brown"], a: 0 },
            { q: "star معناها إيه؟", o: ["نجمة", "قلب", "معيّن", "بيضاوي"], a: 0 },
            { q: "البيضة شكلها إيه؟", o: ["an oval", "a star", "a heart", "a diamond"], a: 0 },
            { q: "أكمل: How … stars can you see?", o: ["many", "much", "is", "are"], a: 0 },
            { q: "diamond معناها إيه؟", o: ["معيّن", "مربع", "دايرة", "مثلث"], a: 0 },
            { q: "أنهي كلمة فيها short u؟", o: ["cup", "dog", "box", "brown"], a: 0 }
          ],
          speak: [
            { text: "How many stars can you see?", ar: "شايف كام نجمة؟" },
            { text: "This heart is purple.", ar: "القلب ده موف." }
          ]
        },
        {
          id: "g2-3",
          title: "My family and friends",
          goal: "أقارب وأصحاب مع He is و She is",
          minutes: 11,
          phonics: { sound: "sh و ch", words: ["ship", "shop", "chair", "cheese"] },
          words: [
            { w: "uncle", ar: "عم / خال", ex: "He is my uncle.", exAr: "ده عمي." },
            { w: "aunt", ar: "عمة / خالة", ex: "She is my aunt.", exAr: "دي خالتي." },
            { w: "cousin", ar: "ابن/بنت العم أو الخال", ex: "She is my cousin.", exAr: "دي بنت عمي." },
            { w: "baby", ar: "بيبي", ex: "The baby is sleeping.", exAr: "البيبي نايم." },
            { w: "boy", ar: "ولد", ex: "He is a tall boy.", exAr: "هو ولد طويل." },
            { w: "girl", ar: "بنت", ex: "She is a clever girl.", exAr: "هي بنت شاطرة." },
            { w: "friend", ar: "صاحب", ex: "My friend lives near me.", exAr: "صاحبي ساكن جنبي." },
            { w: "twins", ar: "توأم", ex: "They are twins.", exAr: "هم توأم." }
          ],
          dialogue: {
            title: "A family photo",
            lines: [
              { who: "Ali", text: "Who is this man?", ar: "الراجل ده مين؟" },
              { who: "Mariam", text: "He is my uncle. He is a teacher.", ar: "ده عمي. هو مدرّس." },
              { who: "Ali", text: "And who is this girl?", ar: "والبنت دي مين؟" },
              { who: "Mariam", text: "She is my cousin. We are friends, too.", ar: "دي بنت عمي. وإحنا أصحاب كمان." }
            ]
          },
          quiz: [
            { q: "أكمل: … is my uncle.", o: ["He", "She", "It", "They"], a: 0 },
            { q: "أكمل: … is my aunt.", o: ["She", "He", "It", "We"], a: 0 },
            { q: "cousin معناها إيه؟", o: ["ابن/بنت العم أو الخال", "أخ", "عم", "صاحب"], a: 0 },
            { q: "twins معناها إيه؟", o: ["توأم", "أصحاب", "أقارب", "أطفال"], a: 0 },
            { q: "أنهي كلمة فيها صوت sh؟", o: ["shop", "chair", "cheese", "cat"], a: 0 },
            { q: "أكمل: They … twins.", o: ["are", "is", "am", "be"], a: 0 }
          ],
          speak: [
            { text: "He is my uncle and she is my aunt.", ar: "ده عمي ودي خالتي." },
            { text: "She is my cousin. We are friends.", ar: "دي بنت عمي. إحنا أصحاب." }
          ]
        },
        {
          id: "g2-4",
          title: "Animals around us",
          goal: "الحيوانات مع It has got و It can",
          minutes: 11,
          phonics: { sound: "th و ng", words: ["three", "this", "king", "sing"] },
          words: [
            { w: "rabbit", ar: "أرنب", ex: "The rabbit has got long ears.", exAr: "الأرنب عنده ودان طويلة." },
            { w: "horse", ar: "حصان", ex: "The horse can run fast.", exAr: "الحصان يقدر يجري بسرعة." },
            { w: "cow", ar: "بقرة", ex: "The cow gives us milk.", exAr: "البقرة بتدينا لبن." },
            { w: "duck", ar: "بطة", ex: "The duck can swim.", exAr: "البطة تقدر تعوم." },
            { w: "bird", ar: "عصفورة", ex: "The bird can fly.", exAr: "العصفورة تقدر تطير." },
            { w: "fish", ar: "سمكة", ex: "The fish lives in water.", exAr: "السمكة بتعيش في المية." },
            { w: "cat", ar: "قطة", ex: "My cat is black.", exAr: "قطتي سوداء." },
            { w: "dog", ar: "كلب", ex: "The dog is very friendly.", exAr: "الكلب ودود جدًا." }
          ],
          dialogue: {
            title: "At the farm",
            lines: [
              { who: "Omar", text: "Look at the horse! It can run fast.", ar: "بص على الحصان! يقدر يجري بسرعة." },
              { who: "Nour", text: "And the duck can swim.", ar: "والبطة تقدر تعوم." },
              { who: "Omar", text: "Has the rabbit got long ears?", ar: "الأرنب عنده ودان طويلة؟" },
              { who: "Nour", text: "Yes, it has. It has got four legs, too.", ar: "أيوه. وعنده أربع رجلين كمان." }
            ]
          },
          quiz: [
            { q: "أكمل: The bird can …", o: ["fly", "swim", "run", "sing"], a: 0 },
            { q: "أكمل: The rabbit has … long ears.", o: ["got", "get", "is", "can"], a: 0 },
            { q: "مين بيعيش في المية؟", o: ["fish", "cow", "horse", "rabbit"], a: 0 },
            { q: "cow معناها إيه؟", o: ["بقرة", "حصان", "بطة", "كلب"], a: 0 },
            { q: "أكمل: The duck … swim.", o: ["can", "has", "is", "got"], a: 0 },
            { q: "أنهي كلمة فيها صوت th؟", o: ["three", "king", "sing", "cat"], a: 0 }
          ],
          speak: [
            { text: "The horse can run fast and the duck can swim.", ar: "الحصان يقدر يجري بسرعة والبطة تقدر تعوم." },
            { text: "The rabbit has got long ears.", ar: "الأرنب عنده ودان طويلة." }
          ]
        }
      ]
    },
    {
      id: "g3",
      title: "Grade 3 · Connect",
      note: "تالتة ابتدائي: التعريف بالنفس، يوم المدرسة، العيلة، السوق",
      guide: {
        title: "قواعد Grade 3",
        points: [
          ["فعل الكينونة بيتغير حسب الفاعل.", "I am. You are. He is. We are."],
          ["في المضارع البسيط بنزود حرف مع هو وهي.", "He goes to school. She likes English."],
          ["السؤال بيبدأ بفعل مساعد.", "Do you like maths? Does he play football?"],
          ["الجمع بيتغير حسب آخر الكلمة.", "boxes, buses, cats"],
          ["للسؤال عن الوقت، والرد بالساعة.", "What time is it? It is eight o'clock."]
        ],
        phrases: [
          { en: "Nice to meet you.", ar: "تشرّفت بمعرفتك." },
          { en: "I am eight years old.", ar: "عندي تمان سنين." },
          { en: "My first lesson is English.", ar: "أول حصة عندي إنجليزي." },
          { en: "He goes to school by bus.", ar: "هو بيروح المدرسة بالأتوبيس." },
          { en: "How much is it?", ar: "سعره كام؟" }
        ]
      },
      lessons: [
        {
          id: "g3-1",
          title: "Meeting a new friend",
          goal: "التعريف بالنفس والتحيات، وفعل to be",
          minutes: 12,
          phonics: { sound: "wh /w/", words: ["what", "where", "white", "whale"] },
          words: [
            { w: "meet", ar: "يقابل / يتعرف على", ex: "Nice to meet you.", exAr: "تشرّفت بمعرفتك." },
            { w: "years old", ar: "سنة (في السن)", ex: "I am eight years old.", exAr: "عندي تمان سنين." },
            { w: "from", ar: "من", ex: "I am from Egypt.", exAr: "أنا من مصر." },
            { w: "primary", ar: "ابتدائي", ex: "I am in Primary 3.", exAr: "أنا في تالتة ابتدائي." },
            { w: "morning", ar: "الصبح", ex: "Good morning, teacher!", exAr: "صباح الخير يا مستر!" },
            { w: "later", ar: "بعدين", ex: "See you later!", exAr: "أشوفك بعدين!" },
            { w: "goodbye", ar: "مع السلامة", ex: "Goodbye, see you tomorrow.", exAr: "مع السلامة، أشوفك بكرة." },
            { w: "friend", ar: "صاحب", ex: "Sara is my new friend.", exAr: "سارة صاحبتي الجديدة." }
          ],
          dialogue: {
            title: "Meeting a new friend",
            lines: [
              { who: "Sara", text: "Hello! Good morning!", ar: "أهلاً! صباح الخير!" },
              { who: "Lina", text: "Good morning! How are you?", ar: "صباح الخير! إزيك؟" },
              { who: "Sara", text: "I am fine, thank you. What's your name?", ar: "أنا كويسة، شكرًا. اسمك إيه؟" },
              { who: "Lina", text: "My name is Lina. How old are you?", ar: "اسمي لينا. عندك كام سنة؟" },
              { who: "Sara", text: "I am eight years old. I am in Primary 3.", ar: "عندي تمان سنين. أنا في تالتة ابتدائي." },
              { who: "Lina", text: "Nice to meet you, Sara!", ar: "تشرّفت بمعرفتك يا سارة!" },
              { who: "Sara", text: "Nice to meet you too. See you later!", ar: "وأنا كمان. أشوفك بعدين!" }
            ]
          },
          quiz: [
            { q: "أكمل: I … eight years old.", o: ["am", "is", "are", "be"], a: 0 },
            { q: "أكمل: She … in Primary 3.", o: ["is", "am", "are", "be"], a: 0 },
            { q: "الرد على How are you? إيه؟", o: ["I am fine, thank you.", "My name is Sara.", "I am eight.", "See you later."], a: 0 },
            { q: "Nice to meet you. معناها إيه؟", o: ["تشرّفت بمعرفتك.", "مع السلامة.", "إزيك؟", "صباح الخير."], a: 0 },
            { q: "أكمل: We … friends.", o: ["are", "is", "am", "be"], a: 0 },
            { q: "أنهي كلمة فيها wh؟", o: ["white", "water", "window", "wall"], a: 0 }
          ],
          speak: [
            { text: "Nice to meet you. I am eight years old.", ar: "تشرّفت بمعرفتك. عندي تمان سنين." },
            { text: "Good morning! How are you?", ar: "صباح الخير! إزيك؟" }
          ]
        },
        {
          id: "g3-2",
          title: "My school day",
          goal: "المواد الدراسية مع المضارع البسيط",
          minutes: 12,
          phonics: { sound: "s في آخر الفعل", words: ["goes", "likes", "plays", "reads"] },
          words: [
            { w: "English", ar: "إنجليزي", ex: "My first lesson is English.", exAr: "أول حصة عندي إنجليزي." },
            { w: "Arabic", ar: "عربي", ex: "I like Arabic.", exAr: "بحب العربي." },
            { w: "maths", ar: "رياضة (حساب)", ex: "Maths is easy for me.", exAr: "الرياضة سهلة عليّا." },
            { w: "science", ar: "علوم", ex: "We do science in the lab.", exAr: "بنعمل علوم في المعمل." },
            { w: "art", ar: "رسم", ex: "Art is my favourite subject.", exAr: "الرسم مادتي المفضلة." },
            { w: "break", ar: "فسحة", ex: "We play in the break.", exAr: "بنلعب في الفسحة." },
            { w: "homework", ar: "واجب", ex: "I do my homework after school.", exAr: "بعمل الواجب بعد المدرسة." },
            { w: "timetable", ar: "جدول الحصص", ex: "Look at the timetable.", exAr: "بص على جدول الحصص." }
          ],
          dialogue: {
            title: "What's your favourite subject?",
            lines: [
              { who: "Omar", text: "What's your favourite subject?", ar: "مادتك المفضلة إيه؟" },
              { who: "Mariam", text: "I like English and art.", ar: "بحب الإنجليزي والرسم." },
              { who: "Omar", text: "Does your brother like maths?", ar: "أخوك بيحب الرياضة؟" },
              { who: "Mariam", text: "Yes, he does. He goes to school by bus, and he does his homework early.", ar: "أيوه. هو بيروح المدرسة بالأتوبيس وبعمل واجبه بدري." }
            ]
          },
          read: {
            title: "My School Day",
            text: "My name is Ivan. I am in Grade 3. I get up at seven and I have breakfast with my family. At eight, the school bus comes. My first lesson is English, and my teacher is very kind. At break, I play football with my friends. After school I go home and do my homework. My favourite subject is science, because we do experiments. In the evening I read a story with my brother, and we have dinner at eight.",
            q: [
              { q: "Ivan في أنهي صف؟", o: ["Grade 1", "Grade 2", "Grade 3", "KG2"], a: 2 },
              { q: "أول حصة عنده إيه؟", o: ["Maths", "English", "Science", "Arabic"], a: 1 },
              { q: "ليه بيفضل العلوم؟", o: ["لأنهم بيعملوا تجارب", "لأنها سهلة", "لأن المدرس طيب", "لأنها الصبح"], a: 0 }
            ]
          },
          quiz: [
            { q: "أكمل: He … to school by bus.", o: ["goes", "go", "going", "went"], a: 0, why: "مع he بنزود s على الفعل: he goes." },
            { q: "أكمل: … your brother like maths?", o: ["Does", "Do", "Is", "Are"], a: 0, why: "السؤال مع he/she/it بيبدأ بـ Does." },
            { q: "homework معناها إيه؟", o: ["واجب", "فسحة", "جدول", "حصة"], a: 0 },
            { q: "أكمل: She … English.", o: ["likes", "like", "liking", "liked"], a: 0 },
            { q: "break معناها إيه؟", o: ["فسحة", "واجب", "مادة", "معمل"], a: 0 },
            { q: "أكمل: My first lesson … English.", o: ["is", "are", "am", "do"], a: 0 }
          ],
          speak: [
            { text: "My first lesson is English and my favourite subject is science.", ar: "أول حصة عندي إنجليزي ومادتي المفضلة العلوم." },
            { text: "He goes to school by bus.", ar: "هو بيروح المدرسة بالأتوبيس." }
          ]
        },
        {
          id: "g3-3",
          title: "My family and I",
          goal: "وصف الناس بالصفات مع to be و have got",
          minutes: 12,
          phonics: { sound: "a في tall و short", words: ["tall", "small", "short", "kind"] },
          words: [
            { w: "tall", ar: "طويل", ex: "My father is tall.", exAr: "بابا طويل." },
            { w: "short", ar: "قصير", ex: "I am shorter than my brother.", exAr: "أنا أقصر من أخويا." },
            { w: "kind", ar: "طيب", ex: "My mother is very kind.", exAr: "ماما طيبة جدًا." },
            { w: "funny", ar: "مضحك", ex: "My uncle is funny.", exAr: "عمي مضحك." },
            { w: "clever", ar: "شاطر", ex: "She is a clever student.", exAr: "هي طالبة شاطرة." },
            { w: "young", ar: "صغير في السن", ex: "My sister is young.", exAr: "أختي صغيرة." },
            { w: "old", ar: "كبير في السن", ex: "My grandfather is old.", exAr: "جدو كبير في السن." },
            { w: "friendly", ar: "ودود", ex: "Our neighbours are friendly.", exAr: "جيراننا ودودين." }
          ],
          dialogue: {
            title: "Describing my family",
            lines: [
              { who: "Nour", text: "Who is this tall man?", ar: "الراجل الطويل ده مين؟" },
              { who: "Ali", text: "He is my father. He is a doctor.", ar: "ده بابا. هو دكتور." },
              { who: "Nour", text: "And this girl?", ar: "والبنت دي؟" },
              { who: "Ali", text: "She is my sister. She is young and very clever.", ar: "دي أختي. هي صغيرة وشاطرة جدًا." },
              { who: "Nour", text: "Your family is friendly!", ar: "عيلتك ودودة!" }
            ]
          },
          quiz: [
            { q: "أكمل: My mother … kind.", o: ["is", "are", "am", "has"], a: 0 },
            { q: "عكس tall إيه؟", o: ["short", "old", "young", "funny"], a: 0 },
            { q: "أكمل: She … got two brothers.", o: ["has", "have", "is", "are"], a: 0 },
            { q: "clever معناها إيه؟", o: ["شاطر", "طيب", "مضحك", "ودود"], a: 0 },
            { q: "أكمل: They … friendly.", o: ["are", "is", "am", "has"], a: 0 },
            { q: "funny معناها إيه؟", o: ["مضحك", "شاطر", "طويل", "طيب"], a: 0 }
          ],
          speak: [
            { text: "My father is tall and my mother is very kind.", ar: "بابا طويل وماما طيبة جدًا." },
            { text: "She is young and very clever.", ar: "هي صغيرة وشاطرة جدًا." }
          ]
        },
        {
          id: "g3-4",
          title: "At the market",
          goal: "الشراء والفلوس، والجمع بـ s و es",
          minutes: 12,
          phonics: { sound: "جمع بـ es", words: ["boxes", "buses", "watches", "dishes"] },
          words: [
            { w: "market", ar: "سوق", ex: "We go to the market on Friday.", exAr: "بنروح السوق يوم الجمعة." },
            { w: "buy", ar: "يشتري", ex: "I buy fruit for my mother.", exAr: "بشتري فاكهة لماما." },
            { w: "sell", ar: "يبيع", ex: "They sell fresh bread.", exAr: "هم بيبيعوا عيش طازة." },
            { w: "money", ar: "فلوس", ex: "I have ten pounds.", exAr: "معايا عشرة جنيه." },
            { w: "cheap", ar: "رخيص", ex: "The bananas are cheap today.", exAr: "الموز رخيص النهاردة." },
            { w: "expensive", ar: "غالي", ex: "That bag is expensive.", exAr: "الشنطة دي غالية." },
            { w: "fruit", ar: "فاكهة", ex: "I like fruit more than sweets.", exAr: "بحب الفاكهة أكتر من الحلويات." },
            { w: "vegetables", ar: "خضار", ex: "My mother cooks vegetables every day.", exAr: "ماما بتطبخ خضار كل يوم." }
          ],
          dialogue: {
            title: "At the market",
            lines: [
              { who: "Seller", text: "Good morning! What would you like?", ar: "صباح الخير! تحب إيه؟" },
              { who: "Mariam", text: "How much are the apples?", ar: "التفاح بكام؟" },
              { who: "Seller", text: "Ten pounds for a kilo. They are cheap today.", ar: "عشرة جنيه للكيلو. رخيص النهاردة." },
              { who: "Mariam", text: "I would like two kilos, please. And some vegetables.", ar: "عايزة كيلوين، لو سمحت. وشوية خضار." }
            ]
          },
          read: {
            title: "At the Market",
            text: "On Friday morning my father and I go to the market near our house. The market is big and busy. We buy fruit and vegetables for the week. The apples are cheap, but the grapes are expensive. My father pays the money, and I carry the bags. Some sellers sell bread and cheese, and some sell boxes of eggs. I like the market because I see my friends there.",
            q: [
              { q: "بيروحوا السوق إمتى؟", o: ["Friday morning", "Sunday evening", "Monday", "Every day"], a: 0 },
              { q: "إيه اللي رخيص في السوق؟", o: ["grapes", "apples", "boxes", "bread"], a: 1 },
              { q: "مين اللي بيشيل الشنط؟", o: ["My mother", "My father", "Ivan", "A seller"], a: 2 }
            ]
          },
          quiz: [
            { q: "جمع كلمة box؟", o: ["boxes", "boxs", "boxies", "box"], a: 0, why: "الكلمات اللي بتخلص بـ x بنزود es." },
            { q: "عكس cheap إيه؟", o: ["expensive", "small", "busy", "fresh"], a: 0 },
            { q: "أكمل: They … fresh bread.", o: ["sell", "sells", "selling", "sold"], a: 0, why: "مع they بنستخدم الفعل بدون s." },
            { q: "vegetables معناها إيه؟", o: ["خضار", "فاكهة", "فلوس", "عيش"], a: 0 },
            { q: "جمع كلمة bus؟", o: ["buses", "buss", "busies", "bus"], a: 0 },
            { q: "أكمل: How much … the apples?", o: ["are", "is", "am", "do"], a: 0 }
          ],
          speak: [
            { text: "How much are the apples?", ar: "التفاح بكام؟" },
            { text: "The apples are cheap, but the grapes are expensive.", ar: "التفاح رخيص، بس العنب غالي." }
          ]
        }
      ]
    }
  ]);
})();
