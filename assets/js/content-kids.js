/* Voca English — مسار الأطفال، مبني على منهج وزارة التربية والتعليم المصري (Connect).
   المستويان الأولان: KG2 و Grade 1. المستويان التاليان في content-kids2.js */
window.TRACKS = window.TRACKS || {};
window.TRACKS.kids = {
  id: "kids",
  name: "الأطفال",
  short: "الأطفال",
  emoji: "🎒",
  tagline: "منهج المدرسة نفسه: KG2 و Grade 1 و Grade 2 و Grade 3",
  levels: [
    {
      id: "kg2",
      title: "KG2 · Connect",
      note: "نفس وحدات كتاب KG2: الحركة، الموسيقى، البيت، يومي",
      guide: {
        title: "قواعد KG2 في سطرين",
        points: [
          ["أقول إني أقدر أعمل حاجة بفعل القدرة.", "can + verb: I can jump."],
          ["بعزف على آلة، وبنحط أداة التعريف قبل اسم الآلة.", "play the + instrument: I play the piano."],
          ["للسؤال عن مكان حد، والرد بجملة كاملة.", "Where is Dina? She is in the kitchen."],
          ["أفعال اليوم بالترتيب من الصبح للمساء.", "get up, have breakfast, go to school, have dinner, go to bed"]
        ],
        phrases: [
          { en: "I can jump.", ar: "أنا أقدر أنط." },
          { en: "Well done!", ar: "برافو عليك!" },
          { en: "I play the piano.", ar: "أنا بعزف بيانو." },
          { en: "Where is Dina?", ar: "فين دينا؟" },
          { en: "She is in the kitchen.", ar: "هي في المطبخ." }
        ]
      },
      lessons: [
        {
          id: "kg2-1",
          title: "Hop, skip, jump",
          goal: "أفعال الحركة مع I can، وأرقام ٦ لـ ٨",
          minutes: 8,
          phonics: { sound: "k و a", words: ["kick", "kite", "apple", "ant"] },
          words: [
            { w: "run", ar: "يجري", ex: "I can run fast.", exAr: "أنا أقدر أجري بسرعة." },
            { w: "jump", ar: "ينط", ex: "I can jump high.", exAr: "أنا أقدر أنط عالي." },
            { w: "hop", ar: "ينقنق على رجل واحدة", ex: "I can hop like a rabbit.", exAr: "أنا أقدر أنقنق زي الأرنب." },
            { w: "skip", ar: "ينط بالحبل", ex: "I can skip with a rope.", exAr: "أنا أقدر أنط بالحبل." },
            { w: "kick", ar: "يرفس / يشوط", ex: "I can kick the ball.", exAr: "أنا أقدر أشوط الكورة." },
            { w: "climb", ar: "يتسلق", ex: "I can climb the tree.", exAr: "أنا أقدر أتسلق الشجرة." },
            { w: "six", ar: "ستة", ex: "I have six balls.", exAr: "عندي ست كور." },
            { w: "eight", ar: "تمانية", ex: "There are eight children.", exAr: "فيه تمانية أطفال." }
          ],
          dialogue: {
            title: "At Sports Day",
            lines: [
              { who: "Omar", text: "I can jump. Can you jump?", ar: "أنا أقدر أنط. إنت تقدر تنط؟" },
              { who: "Dina", text: "Yes, I can. I can jump, too.", ar: "أيوه أقدر. أنا كمان أقدر أنط." },
              { who: "Omar", text: "Can you skip?", ar: "تعرف تنط بالحبل؟" },
              { who: "Dina", text: "No, I can't. But I can run fast.", ar: "لأ، بس أقدر أجري بسرعة." },
              { who: "Omar", text: "Well done, Dina!", ar: "برافو يا دينا!" }
            ]
          },
          quiz: [
            { q: "I can … the ball. (أشوط الكورة)", o: ["kick", "climb", "hop", "skip"], a: 0 },
            { q: "hop معناها إيه؟", o: ["ينقنق على رجل واحدة", "يجري", "يتسلق", "ينط بالحبل"], a: 0 },
            { q: "أكمل: I can … fast.", o: ["run", "six", "apple", "kite"], a: 0 },
            { q: "الرقم اللي بعد سبعة إيه؟", o: ["eight", "six", "five", "nine"], a: 0 },
            { q: "Dina ردت على Can you jump? بإيه؟", o: ["Yes, I can.", "No, I can't.", "I am six.", "Well done!"], a: 0 },
            { q: "أنهي كلمة فيها صوت k؟", o: ["kite", "apple", "ant", "egg"], a: 0 }
          ],
          speak: [
            { text: "I can jump. Can you jump?", ar: "أنا أقدر أنط. إنت تقدر تنط؟" },
            { text: "I can run fast.", ar: "أنا أقدر أجري بسرعة." }
          ]
        },
        {
          id: "kg2-2",
          title: "I play music",
          goal: "الآلات الموسيقية مع I play the",
          minutes: 8,
          phonics: { sound: "p و g", words: ["piano", "pen", "guitar", "green"] },
          words: [
            { w: "drum", ar: "طبل", ex: "I play the drum.", exAr: "أنا بضرب على الطبل." },
            { w: "guitar", ar: "جيتار", ex: "I play the guitar.", exAr: "أنا بعزف جيتار." },
            { w: "piano", ar: "بيانو", ex: "I play the piano.", exAr: "أنا بعزف بيانو." },
            { w: "flute", ar: "ناي", ex: "She plays the flute.", exAr: "هي بتعزف ناي." },
            { w: "triangle", ar: "مثلث موسيقي", ex: "He plays the triangle.", exAr: "هو بيدق على المثلث." },
            { w: "sing", ar: "يغني", ex: "We sing a song.", exAr: "إحنا بنغني أغنية." },
            { w: "dance", ar: "يرقص", ex: "I can dance well.", exAr: "أنا أقدر أرقص كويس." },
            { w: "music", ar: "موسيقى", ex: "I like music.", exAr: "أنا بحب الموسيقى." }
          ],
          dialogue: {
            title: "The talent show",
            lines: [
              { who: "Nour", text: "I play the piano. What do you play?", ar: "أنا بعزف بيانو. إنت بتعزف إيه؟" },
              { who: "Ali", text: "I play the drum. Listen!", ar: "أنا بضرب على الطبل. اسمع!" },
              { who: "Nour", text: "Wow! Can you sing, too?", ar: "واو! تعرف تغني كمان؟" },
              { who: "Ali", text: "Yes, I can. Let's sing together!", ar: "أيوه. خلينا نغني مع بعض!" }
            ]
          },
          quiz: [
            { q: "أكمل: I play the … (بيانو)", o: ["piano", "drum", "flute", "music"], a: 0 },
            { q: "drum معناها إيه؟", o: ["طبل", "جيتار", "ناي", "بيانو"], a: 0 },
            { q: "نقول: I … the guitar.", o: ["play", "can", "sing", "dance"], a: 0 },
            { q: "أنهي واحدة بنعملها بصوتنا؟", o: ["sing", "drum", "piano", "triangle"], a: 0 },
            { q: "Ali بيعزف على إيه؟", o: ["the drum", "the piano", "the flute", "the guitar"], a: 0 },
            { q: "أنهي كلمة فيها صوت g؟", o: ["guitar", "piano", "pen", "flute"], a: 0 }
          ],
          speak: [
            { text: "I play the drum. Listen!", ar: "أنا بضرب على الطبل. اسمع!" },
            { text: "I play the piano.", ar: "أنا بعزف بيانو." }
          ]
        },
        {
          id: "kg2-3",
          title: "My home",
          goal: "أوضة البيت مع Where is …؟",
          minutes: 8,
          phonics: { sound: "i و u", words: ["in", "ink", "up", "umbrella"] },
          words: [
            { w: "house", ar: "بيت", ex: "My house is big.", exAr: "بيتي كبير." },
            { w: "kitchen", ar: "مطبخ", ex: "Mum is in the kitchen.", exAr: "ماما في المطبخ." },
            { w: "bathroom", ar: "حمام", ex: "The bathroom is small.", exAr: "الحمام صغير." },
            { w: "bedroom", ar: "أوضة النوم", ex: "I sleep in my bedroom.", exAr: "أنا بنام في أوضة نومي." },
            { w: "living room", ar: "أوضة الجلوس", ex: "We watch TV in the living room.", exAr: "إحنا بنتفرج على التلفزيون في أوضة الجلوس." },
            { w: "garden", ar: "جنينة", ex: "The garden is green.", exAr: "الجنينة خضراء." },
            { w: "door", ar: "باب", ex: "Open the door, please.", exAr: "افتح الباب، لو سمحت." },
            { w: "window", ar: "شباك", ex: "The window is open.", exAr: "الشباك مفتوح." }
          ],
          dialogue: {
            title: "Hide and seek",
            lines: [
              { who: "Mum", text: "Where is Dina?", ar: "فين دينا؟" },
              { who: "Ali", text: "She is in the bedroom.", ar: "هي في أوضة النوم." },
              { who: "Mum", text: "No, she isn't. Where is she?", ar: "لأ، مش هناك. هي فين؟" },
              { who: "Ali", text: "Look! She is in the garden.", ar: "بص! هي في الجنينة." }
            ]
          },
          quiz: [
            { q: "فين بنطبخ؟", o: ["in the kitchen", "in the bedroom", "in the bathroom", "in the garden"], a: 0 },
            { q: "bedroom معناها إيه؟", o: ["أوضة النوم", "أوضة الجلوس", "مطبخ", "حمام"], a: 0 },
            { q: "أكمل: Where … Dina?", o: ["is", "are", "am", "can"], a: 0 },
            { q: "She is … the garden.", o: ["in", "on", "at", "to"], a: 0 },
            { q: "أنهي حاجة بنفتحها وندخل منها؟", o: ["door", "window", "garden", "house"], a: 0 },
            { q: "أنهي كلمة فيها صوت u؟", o: ["umbrella", "ink", "in", "insect"], a: 0 }
          ],
          speak: [
            { text: "Where is Dina? She is in the garden.", ar: "فين دينا؟ هي في الجنينة." },
            { text: "Mum is in the kitchen.", ar: "ماما في المطبخ." }
          ]
        },
        {
          id: "kg2-4",
          title: "My day",
          goal: "روتين اليوم من الصحيان للنوم",
          minutes: 8,
          phonics: { sound: "l و q", words: ["leg", "lion", "queen", "quiet"] },
          words: [
            { w: "get up", ar: "أصحى من النوم", ex: "I get up at seven.", exAr: "بصحى الساعة سبعة." },
            { w: "have breakfast", ar: "أفطر", ex: "I have breakfast with Mum.", exAr: "بفطر مع ماما." },
            { w: "go to school", ar: "أروح المدرسة", ex: "I go to school at eight.", exAr: "بروح المدرسة الساعة تمانية." },
            { w: "have lunch", ar: "أتغدى", ex: "We have lunch at school.", exAr: "بنتغدى في المدرسة." },
            { w: "play", ar: "ألعب", ex: "I play with my friends.", exAr: "بلعب مع أصحابي." },
            { w: "have dinner", ar: "أتعشى", ex: "We have dinner at eight.", exAr: "بنتعشى الساعة تمانية." },
            { w: "go to bed", ar: "أنام", ex: "I go to bed at nine.", exAr: "بنام الساعة تسعة." },
            { w: "sleep", ar: "ينام", ex: "The baby sleeps a lot.", exAr: "البيبي بينام كتير." }
          ],
          dialogue: {
            title: "My morning",
            lines: [
              { who: "Dad", text: "Good morning! Get up, Ali.", ar: "صباح الخير! أصحى يا علي." },
              { who: "Ali", text: "Good morning, Dad. I have breakfast now.", ar: "صباح الخير يا بابا. بفطر دلوقتي." },
              { who: "Dad", text: "Then you go to school.", ar: "بعد كده بتروح المدرسة." },
              { who: "Ali", text: "Yes. I play with my friends there.", ar: "أيوه. بلعب مع أصحابي هناك." }
            ]
          },
          quiz: [
            { q: "أكمل: I … up at seven.", o: ["get", "go", "have", "play"], a: 0 },
            { q: "have breakfast معناها إيه؟", o: ["أفطر", "أتعشى", "أتغدى", "أنام"], a: 0 },
            { q: "بعد الفطار بنعمل إيه؟", o: ["go to school", "go to bed", "have dinner", "sleep"], a: 0 },
            { q: "أكمل: I go to … at nine.", o: ["bed", "school", "lunch", "up"], a: 0 },
            { q: "أنهي واحدة بتحصل آخر اليوم؟", o: ["go to bed", "get up", "have breakfast", "go to school"], a: 0 },
            { q: "أنهي كلمة فيها صوت q؟", o: ["queen", "leg", "lion", "lemon"], a: 0 }
          ],
          speak: [
            { text: "I get up at seven and I have breakfast.", ar: "بصحى الساعة سبعة وبفطر." },
            { text: "I go to bed at nine.", ar: "بنام الساعة تسعة." }
          ]
        }
      ]
    },
    {
      id: "g1",
      title: "Grade 1 · Connect",
      note: "نفس وحدات أولى ابتدائي: المدرسة، الألوان والأشكال، العيلة",
      guide: {
        title: "قواعد Grade 1",
        points: [
          ["للسؤال عن الاسم، والرد باسمك.", "What's your name? My name is Ali."],
          ["للإشارة للقريب بنستخدم كلمة، وللبعيد كلمة تانية.", "This is a pen. That is a door."],
          ["بنحط أداة التعريف قبل الحاجة، وبنقول لونها.", "The grass is green."],
          ["للسؤال عن العدد، والرد بعدد.", "How many books? There are four."],
          ["للملكية بنستخدم صيغة خاصة معناها عندي.", "have got: I have got two sisters."]
        ],
        phrases: [
          { en: "What's your name?", ar: "اسمك إيه؟" },
          { en: "My name is Omar.", ar: "اسمي عمر." },
          { en: "Stand up. Sit down.", ar: "قف. اقعد." },
          { en: "What's this?", ar: "ده إيه؟" },
          { en: "How many brothers do you have?", ar: "عندك كام أخ؟" }
        ]
      },
      lessons: [
        {
          id: "g1-1",
          title: "Welcome to my school",
          goal: "أدوات الفصل، التعريف بالنفس، وأوامر الفصل",
          minutes: 10,
          phonics: { sound: "Tt /t/ و Ii /ɪ/", words: ["tomato", "table", "tree", "ink"] },
          words: [
            { w: "teacher", ar: "مدرّس", ex: "My teacher is kind.", exAr: "مدرّسي طيب." },
            { w: "board", ar: "سبورة", ex: "Look at the board.", exAr: "بص على السبورة." },
            { w: "desk", ar: "مكتب", ex: "This is my desk.", exAr: "ده مكتبي." },
            { w: "chair", ar: "كرسي", ex: "Sit on the chair.", exAr: "اقعد على الكرسي." },
            { w: "book", ar: "كتاب", ex: "Open your book.", exAr: "افتح كتابك." },
            { w: "pencil", ar: "قلم رصاص", ex: "I have a pencil.", exAr: "عندي قلم رصاص." },
            { w: "bag", ar: "شنطة", ex: "My bag is blue.", exAr: "شنطتي زرقاء." },
            { w: "friend", ar: "صاحب", ex: "Ali is my friend.", exAr: "علي صاحبي." }
          ],
          dialogue: {
            title: "First day at school",
            lines: [
              { who: "Teacher", text: "Good morning, children. What's your name?", ar: "صباح الخير يا أولاد. اسمك إيه؟" },
              { who: "Mariam", text: "Good morning. My name is Mariam.", ar: "صباح الخير. اسمي مريم." },
              { who: "Teacher", text: "Stand up, Mariam. Open your book.", ar: "قفي يا مريم. افتحي كتابك." },
              { who: "Mariam", text: "Yes, teacher. This is my book.", ar: "حاضر يا مستر. ده كتابي." }
            ]
          },
          quiz: [
            { q: "أكمل: What's your …?", o: ["name", "bag", "book", "chair"], a: 0 },
            { q: "بنكتب على إيه في الفصل؟", o: ["the board", "the bag", "the chair", "the door"], a: 0 },
            { q: "أكمل: … is my desk. (قريب مني)", o: ["This", "That", "Those", "Them"], a: 0 },
            { q: "Open your book. معناها إيه؟", o: ["افتح كتابك.", "اقفل كتابك.", "خد كتابك.", "اقعد."], a: 0 },
            { q: "أكمل: Ali is my …", o: ["friend", "desk", "pencil", "board"], a: 0 },
            { q: "أنهي كلمة فيها صوت /t/؟", o: ["table", "ink", "insect", "apple"], a: 0 }
          ],
          speak: [
            { text: "Good morning. My name is Mariam.", ar: "صباح الخير. اسمي مريم." },
            { text: "Open your book, please.", ar: "افتح كتابك، لو سمحت." }
          ]
        },
        {
          id: "g1-2",
          title: "The garden of colours and shapes",
          goal: "الألوان والأشكال مع What's this?",
          minutes: 10,
          phonics: { sound: "Ss /s/ و Aa /æ/", words: ["sun", "star", "snake", "ant"] },
          words: [
            { w: "red", ar: "أحمر", ex: "The flower is red.", exAr: "الزهرة حمراء." },
            { w: "blue", ar: "أزرق", ex: "The sky is blue.", exAr: "السما زرقاء." },
            { w: "green", ar: "أخضر", ex: "The grass is green.", exAr: "الحشيش أخضر." },
            { w: "yellow", ar: "أصفر", ex: "The sun is yellow.", exAr: "الشمس صفراء." },
            { w: "circle", ar: "دايرة", ex: "The sun is a circle.", exAr: "الشمس دايرة." },
            { w: "square", ar: "مربع", ex: "The window is a square.", exAr: "الشباك مربع." },
            { w: "triangle", ar: "مثلث", ex: "The tree is a triangle.", exAr: "الشجرة مثلث." },
            { w: "tree", ar: "شجرة", ex: "The tree is tall.", exAr: "الشجرة طويلة." }
          ],
          dialogue: {
            title: "In the garden",
            lines: [
              { who: "Nour", text: "What's this?", ar: "ده إيه؟" },
              { who: "Omar", text: "This is a flower. It is red.", ar: "دي زهرة. لونها أحمر." },
              { who: "Nour", text: "And what's that?", ar: "وده إيه؟" },
              { who: "Omar", text: "That is a tree. The tree is green.", ar: "دي شجرة. الشجرة خضراء." }
            ]
          },
          quiz: [
            { q: "أكمل: The sky is …", o: ["blue", "red", "yellow", "green"], a: 0 },
            { q: "الشمس شكلها إيه؟", o: ["a circle", "a square", "a triangle", "a tree"], a: 0 },
            { q: "أكمل: What's …?", o: ["this", "is", "are", "am"], a: 0 },
            { q: "triangle معناها إيه؟", o: ["مثلث", "مربع", "دايرة", "شجرة"], a: 0 },
            { q: "أكمل: The grass is …", o: ["green", "blue", "red", "yellow"], a: 0 },
            { q: "أنهي كلمة فيها صوت /s/؟", o: ["sun", "ant", "apple", "ink"], a: 0 }
          ],
          speak: [
            { text: "What's this? This is a red flower.", ar: "ده إيه؟ دي زهرة حمراء." },
            { text: "The sky is blue.", ar: "السما زرقاء." }
          ]
        },
        {
          id: "g1-3",
          title: "I love my family",
          goal: "أفراد العيلة مع This is my و How many",
          minutes: 10,
          phonics: { sound: "مراجعة الحروف", words: ["mother", "father", "sister", "brother"] },
          words: [
            { w: "father", ar: "بابا", ex: "This is my father.", exAr: "ده بابا." },
            { w: "mother", ar: "ماما", ex: "My mother cooks well.", exAr: "ماما بتطبخ حلو." },
            { w: "brother", ar: "أخ", ex: "I have one brother.", exAr: "عندي أخ واحد." },
            { w: "sister", ar: "أخت", ex: "I have two sisters.", exAr: "عندي أختين." },
            { w: "grandfather", ar: "جدو", ex: "My grandfather is old.", exAr: "جدو كبير في السن." },
            { w: "grandmother", ar: "تيتة", ex: "My grandmother tells stories.", exAr: "تيتة بتحكي قصص." },
            { w: "parents", ar: "الأب والأم", ex: "My parents are kind.", exAr: "أبويّا وأمي طيبين." },
            { w: "family", ar: "عيلة", ex: "I love my family.", exAr: "بحب عيلتي." }
          ],
          dialogue: {
            title: "My family photo",
            lines: [
              { who: "Lina", text: "This is my family.", ar: "دي عيلتي." },
              { who: "Sara", text: "Who is this?", ar: "ده مين؟" },
              { who: "Lina", text: "This is my father, and this is my mother.", ar: "ده بابا، ودي ماما." },
              { who: "Sara", text: "How many brothers do you have?", ar: "عندك كام أخ؟" },
              { who: "Lina", text: "I have one brother and two sisters.", ar: "عندي أخ واحد وأختين." }
            ]
          },
          quiz: [
            { q: "أكمل: This is my … (بابا)", o: ["father", "mother", "sister", "family"], a: 0 },
            { q: "How many … do you have?", o: ["brothers", "brother", "a brother", "the brother"], a: 0 },
            { q: "I have two …", o: ["sisters", "sister", "a sister", "the sister"], a: 0 },
            { q: "parents معناها إيه؟", o: ["الأب والأم", "الجد والجدة", "الأخ والأخت", "العيلة كلها"], a: 0 },
            { q: "مين اللي بتحكي القصص في الدرس؟", o: ["grandmother", "brother", "father", "sister"], a: 0 },
            { q: "أكمل: I … my family.", o: ["love", "have", "am", "is"], a: 0 }
          ],
          speak: [
            { text: "This is my father and this is my mother.", ar: "ده بابا ودي ماما." },
            { text: "I have one brother and two sisters.", ar: "عندي أخ واحد وأختين." }
          ]
        },
        {
          id: "g1-4",
          title: "Numbers, toys and colours",
          goal: "مراجعة الأرقام من ١ لـ ٥ مع اللعب والألوان",
          minutes: 10,
          phonics: { sound: "b و d (اللي بيتلخبطوا)", words: ["ball", "bag", "dog", "doll"] },
          words: [
            { w: "one", ar: "واحد", ex: "I have one ball.", exAr: "عندي كورة واحدة." },
            { w: "two", ar: "اتنين", ex: "I have two dolls.", exAr: "عندي عروستين." },
            { w: "three", ar: "تلاتة", ex: "There are three cars.", exAr: "فيه تلات عربيات." },
            { w: "four", ar: "أربعة", ex: "Four boys are playing.", exAr: "أربع أولاد بيلعبوا." },
            { w: "five", ar: "خمسة", ex: "I have five fingers.", exAr: "عندي خمس صوابع." },
            { w: "ball", ar: "كورة", ex: "The ball is red.", exAr: "الكورة حمراء." },
            { w: "doll", ar: "عروسة", ex: "My doll is small.", exAr: "عروستي صغيرة." },
            { w: "toy", ar: "لعبة", ex: "This is my favourite toy.", exAr: "دي لعبتي المفضلة." }
          ],
          dialogue: {
            title: "At playtime",
            lines: [
              { who: "Omar", text: "How many balls do you have?", ar: "عندك كام كورة؟" },
              { who: "Mariam", text: "I have three balls. They are red.", ar: "عندي تلات كور. لونهم أحمر." },
              { who: "Omar", text: "And what's this?", ar: "وده إيه؟" },
              { who: "Mariam", text: "It is my doll. It is a toy.", ar: "دي عروستي. دي لعبة." }
            ]
          },
          quiz: [
            { q: "أكمل: There are … cars. (٣)", o: ["three", "two", "four", "five"], a: 0 },
            { q: "How many fingers? ", o: ["five", "four", "three", "two"], a: 0 },
            { q: "doll معناها إيه؟", o: ["عروسة", "كورة", "لعبة", "شنطة"], a: 0 },
            { q: "أكمل: I have … ball. (١)", o: ["one", "two", "three", "five"], a: 0 },
            { q: "أنهي كلمة بتبدأ بحرف d؟", o: ["doll", "ball", "bag", "boy"], a: 0 },
            { q: "toy معناها إيه؟", o: ["لعبة", "عربية", "كتاب", "شنطة"], a: 0 }
          ],
          speak: [
            { text: "I have three balls and two dolls.", ar: "عندي تلات كور وعروستين." },
            { text: "How many balls do you have?", ar: "عندك كام كورة؟" }
          ]
        }
      ]
    }
  ]
};
