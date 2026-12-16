/* Voca English — تدريب الكتابة: مهمة، إجابة نموذجية، ونقط مراجعة. */
window.WRITING = {
  adult: [
    {
      id: "w-intro",
      title: "إيميل تعريفي لعميل جديد",
      task: "Write a short email to a new client introducing yourself and offering a first call.",
      promptAr: "اكتب إيميل قصير لعميل جديد: عرّف نفسك، اذكر شغلك، واقترح مكالمة قصيرة الأسبوع الجاي.",
      minWords: 40,
      model: "Subject: Introduction — Voca Marketing\n\nDear Ms. Hassan,\n\nMy name is Peter Mounir and I am the account manager for your brand at Voca Marketing. I will be your main contact for the campaign we start in March.\n\nCould we have a short call this week to agree on the goals and the timeline? I am free on Tuesday morning or Thursday afternoon.\n\nBest regards,\nPeter Mounir",
      tips: [
        "ابدأ بـ Dear + الاسم، واقفل بـ Best regards.",
        "قول مين إنت وإيه دورك في سطر واحد.",
        "اقترح وقتين محددين بدل «أي وقت»."
      ]
    },
    {
      id: "w-status",
      title: "تحديث حالة شغل",
      task: "Write a status update to your manager: what is done, what is late, and what you need.",
      promptAr: "اكتب تحديث لمديرك: إيه اللي خلص، إيه اللي متأخر، وإيه اللي محتاجه عشان تكمّل.",
      minWords: 50,
      model: "Hi Karim,\n\nQuick update on the launch.\n\nThe landing page is finished and the ads are ready to go live. The video edit is two days late because we are still waiting for the client's logo files.\n\nI need your approval on the budget by Wednesday so we can start on Monday. If the files arrive tomorrow, we will still hit the deadline.\n\nThanks,\nPeter",
      tips: [
        "قسّم التحديث لثلاث: خلص / متأخر / محتاج إيه.",
        "استخدم still و yet للحاجة اللي لسه ما حصلتش.",
        "اقفل بجملة عن الخطة، مش بمشكلة بس."
      ]
    },
    {
      id: "w-followup",
      title: "متابعة بعد اجتماع",
      task: "Write a follow-up email after a meeting, listing three action points and who owns each one.",
      promptAr: "اكتب إيميل متابعة بعد اجتماع: لخّص اللي اتقال، واذكر ٣ مهام ومين مسؤول عن كل واحدة.",
      minWords: 55,
      model: "Subject: Follow-up — pricing meeting, 12 May\n\nDear all,\n\nThank you for your time today. Here is a short summary of what we agreed.\n\n1. Sara will send the updated price list by Thursday.\n2. I will prepare the contract and share it on Monday.\n3. Ahmed will confirm the delivery date with the warehouse.\n\nPlease reply if anything is missing. Otherwise, I will check in again next week.\n\nBest regards,\nPeter",
      tips: [
        "استخدم will للمهام اللي اتفقتم عليها.",
        "رقّم المهام: أسهل في القراءة والمتابعة.",
        "اختم بسؤال بسيط: Please reply if anything is missing."
      ]
    },
    {
      id: "w-extension",
      title: "طلب تمديد موعد بأدب",
      task: "Ask a client politely for a three-day extension, explain why, and offer a solution.",
      promptAr: "اطلب من عميل تمديد ٣ أيام بأدب: اشرح السبب، واقترح حل، وطمّنه على الموعد الجديد.",
      minWords: 45,
      model: "Dear Mr. Adel,\n\nI am writing about the report due on Sunday. We found a problem with the sales figures and we need three more days to check them properly.\n\nCould we send the final version on Wednesday instead? To keep you updated, I will send a short summary of the main numbers tomorrow.\n\nI am sorry for the change and thank you for your understanding.\n\nBest regards,\nPeter",
      tips: [
        "I am writing about… أهدى من «I want».",
        "Could we…? أأدب من Can you…?",
        "قدّم حل بديل في نفس الإيميل."
      ]
    }
  ],
  general: [
    {
      id: "w-me",
      title: "عرّف بنفسك",
      task: "Write five sentences about yourself: name, city, work or study, family, and one thing you like.",
      promptAr: "اكتب ٥ جمل عن نفسك: اسمك، مدينتك، شغلك أو دراستك، عيلتك، وحاجة بتحبها.",
      minWords: 30,
      model: "My name is Mona and I am from Cairo. I work in a small office near the metro. I live with my parents and my two brothers. In my free time I like cooking and watching films. I am learning English because I want a better job.",
      tips: [
        "كل جملة فكرة واحدة بس.",
        "استخدم I am / I work / I live / I like.",
        "اقفل بسبب: because I want…"
      ]
    },
    {
      id: "w-landlord",
      title: "رسالة لصاحب الشقة",
      task: "Tell your landlord about a problem in the flat and ask him to fix it.",
      promptAr: "اكتب رسالة لصاحب الشقة: فيه مشكلة في الحمام، اطلب منه يجي يصلحها، واقترح وقت.",
      minWords: 35,
      model: "Hello Mr. Samir,\n\nI am writing about the water in the bathroom. It has been very slow for three days and this morning there was no water at all.\n\nCould you send someone to check it this week? I am at home after six every day, and on Friday I am free all day.\n\nThank you,\nMona",
      tips: [
        "has been + for three days للمشكلة المستمرة.",
        "Could you…? للطلب المهذب.",
        "اقترح وقت تكون موجود فيه فعلاً."
      ]
    },
    {
      id: "w-refund",
      title: "استرجاع منتج",
      task: "Write to a shop: you bought shoes online, they are the wrong size, and you want a refund.",
      promptAr: "اكتب لمتجر: اشتريت جزمة أونلاين، المقاس غلط، وعايز فلوسك ترجع.",
      minWords: 40,
      model: "Dear Sir or Madam,\n\nI ordered a pair of black shoes on 3 May. The order number is 44821. They arrived yesterday, but the size is too small.\n\nI would like a refund, please. I have not worn them and the box is still closed.\n\nCould you tell me how to send them back?\n\nThank you,\nMona Hassan",
      tips: [
        "اذكر رقم الطلب والتاريخ: بيسرّع الرد.",
        "I would like a refund أأدب من I want my money.",
        "قول إن المنتج زي ما هو."
      ]
    },
    {
      id: "w-invite",
      title: "دعوة صاحبك لرحلة",
      task: "Invite a friend for a weekend trip: where, when, how you will travel, and what to bring.",
      promptAr: "اعزم صاحبك على رحلة ويك إند: فين، إمتى، هتسافروا إزاي، وهات إيه معاك.",
      minWords: 40,
      model: "Hi Ali,\n\nDo you want to come to Alexandria with me next weekend? We can take the train on Friday morning and come back on Saturday evening.\n\nThere is a cheap hotel near the sea. I will book two rooms if you say yes.\n\nBring a light jacket and your swimming things. The weather is still warm, but the evenings are cool.\n\nLet me know by Wednesday.\n\nMona",
      tips: [
        "Do you want to…? للعرض البسيط.",
        "حدد يوم وساعة، مش «قريب».",
        "اطلب رد قبل ميعاد واضح: by Wednesday."
      ]
    }
  ],
  kids: [
    {
      id: "w-family",
      title: "عيلتي",
      task: "Write three sentences about your family.",
      promptAr: "اكتب ٣ جمل عن عيلتك: مين معاك في البيت، وإيه اللي بتحبه معاهم.",
      minWords: 12,
      model: "I have a small family. My father, my mother and my sister are at home. I play with my sister every day.",
      tips: [
        "استخدم I have…",
        "قول عدد: small / big.",
        "جملة واحدة لكل فكرة."
      ]
    },
    {
      id: "w-animal",
      title: "حيواني المفضل",
      task: "Write three sentences about your favourite animal.",
      promptAr: "اكتب ٣ جمل عن الحيوان اللي بتحبه: اسمه، شكله، وإيه اللي بيعمله.",
      minWords: 12,
      model: "My favourite animal is the cat. It is small and soft. It can jump and run fast.",
      tips: [
        "استخدم is / can.",
        "صف بحاجة واحدة أو اتنين.",
        "اقفل بجملة عن اللي بيعمله."
      ]
    },
    {
      id: "w-school",
      title: "يومي في المدرسة",
      task: "Write three sentences about your school day.",
      promptAr: "اكتب ٣ جمل عن يومك في المدرسة: بتروح إمتى، بتدرس إيه، وبتحب إيه.",
      minWords: 12,
      model: "I go to school at seven. I read and write in English. I like the music lesson.",
      tips: [
        "استخدم I go / I like.",
        "قول الوقت بـ at seven.",
        "جملة قصيرة أفضل من جملة طويلة غلط."
      ]
    }
  ]
};
