import { TopicSection } from "../types";

export const CURRICULUM: TopicSection[] = [
  // ==================== LEVEL A1 ====================
  {
    id: "a1_sec",
    level: "A1",
    title: "German A1: Complete Beginner",
    titlePs: "الماني A1: نوي پیل کونکي",
    titleEn: "German A1: Complete Beginner",
    icon: "Heart",
    units: [
      {
        id: "a1_unit_1",
        title: "Greetings & Basics",
        titlePs: "سلامونه او لومړني معلومات",
        titleEn: "Greetings & Basics",
        description: "Learn how to say hello, goodbye, and introduce yourself in German.",
        descriptionPs: "په الماني ژبه کې د سلام، خدای پاماني، او معرفۍ توري زده کړئ.",
        xpReward: 50,
        vocabList: [
          {
            id: "a1_v1",
            word: "Hallo",
            translation: "سلام / ستړي مه شئ",
            translationEn: "Hello",
            pronunciation: "hah-low",
            category: "Greetings",
            example: "Hallo! Wie geht es dir?",
            exampleTranslation: "سلام! څنګه یاست؟",
            exampleTranslationEn: "Hello! How are you?"
          },
          {
            id: "a1_v2",
            word: "Guten Tag",
            translation: "ورځ مو نېکمرغه (ښه ورځ)",
            translationEn: "Good day / Good afternoon",
            pronunciation: "goo-ten tahg",
            category: "Greetings",
            example: "Guten Tag, Herr Müller.",
            exampleTranslation: "ښه ورځ ولرئ، ښاغلی مولر.",
            exampleTranslationEn: "Good day, Mr. Müller."
          },
          {
            id: "a1_v3",
            word: "Auf Wiedersehen",
            translation: "د بيا ليدو په هيله",
            translationEn: "Goodbye",
            pronunciation: "owf vee-der-zay-en",
            category: "Greetings",
            example: "Auf Wiedersehen! Bis morgen.",
            exampleTranslation: "د بیا لیدلو په هیله! تر سبا پورې.",
            exampleTranslationEn: "Goodbye! See you tomorrow."
          },
          {
            id: "a1_v4",
            word: "Danke",
            translation: "مننه",
            translationEn: "Thank you",
            pronunciation: "dahn-kuh",
            category: "Greetings",
            example: "Vielen Dank für Ihre Hilfe.",
            exampleTranslation: "ستاسو له مرستې څخه ډېره مننه.",
            exampleTranslationEn: "Thank you very much for your help."
          },
          {
            id: "a1_v5",
            word: "Bitte",
            translation: "مهرباني وکړئ / هيله کوم",
            translationEn: "Please / You're welcome",
            pronunciation: "bit-teh",
            category: "Greetings",
            example: "Ein Wasser, bitte.",
            exampleTranslation: "یوې اوبه، مهرباني وکړئ.",
            exampleTranslationEn: "A glass of water, please."
          }
        ],
        exercises: [
          {
            id: "a1_u1_q1",
            type: "vocabulary",
            prompt: "What is the Pashto translation of 'Hallo'?",
            promptPs: "د 'Hallo' د پښتو ژباړه څه ده؟",
            options: ["مور", "سلام / ستړي مه شئ", "ستاسو ورځ نېکمرغه", "مننه"],
            correctAnswer: "سلام / ستړي مه شئ"
          },
          {
            id: "a1_u1_q2",
            type: "listening",
            prompt: "Listen to the word: 'Auf Wiedersehen'. What does it mean?",
            promptPs: "دا غږ واورئ: 'Auf Wiedersehen'. د دې معنی څه ده؟",
            options: ["خدای پاماني (د بیا لیدلو په هیله)", "ښه سهار", "هو", "ډک کړئ"],
            correctAnswer: "خدای پاماني (د بیا لیدلو په هیله)",
            audioText: "Auf Wiedersehen"
          },
          {
            id: "a1_u1_q3",
            type: "reading",
            prompt: "Choose the correct German word to say 'Thank you':",
            promptPs: "د مننې کولو لپاره سم جرمنی کلمه غوره کړئ:",
            options: ["Bitte", "Hallo", "Danke", "Guten Morgen"],
            correctAnswer: "Danke"
          },
          {
            id: "a1_u1_q4",
            type: "writing",
            prompt: "Translate 'مهرباني وکړئ' to German:",
            promptPs: "د 'مهرباني وکړئ' الماني ژباړه وليکئ:",
            options: ["Bitte", "Schule", "Brot", "Pass"],
            correctAnswer: "Bitte"
          },
          {
            id: "a1_u1_q5",
            type: "speaking",
            prompt: "Repeat clearly in German: 'Guten Tag'",
            promptPs: "په الماني کې دا په لوړ اواز تکرار کړئ: 'Guten Tag'",
            correctAnswer: "Guten Tag",
            audioText: "Guten Tag"
          }
        ]
      },
      {
        id: "a1_unit_2",
        title: "Numbers & Counting",
        titlePs: "شمېرې او حساب",
        titleEn: "Numbers & Counting",
        description: "Learn German numbers from 1 to 20 and basic calculations.",
        descriptionPs: "له ۱ څخه تر ۲۰ پورې جرمنۍ شمېرې او لومړنی حساب زده کړئ.",
        xpReward: 50,
        vocabList: [
          { id: "a1_num1", word: "Eins", translation: "يو (۱)", pronunciation: "eyens", category: "Numbers", example: "Ich habe eins.", exampleTranslation: "زه یو لرم." },
          { id: "a1_num2", word: "Zwei", translation: "دوه (۲)", pronunciation: "tsvye", category: "Numbers", example: "Zwei Brötchen, bitte.", exampleTranslation: "دوه وړې ډوډۍګانې، مهرباني وکړئ." },
          { id: "a1_num3", word: "Drei", translation: "درې (۳)", pronunciation: "drye", category: "Numbers", example: "Drei Jahre alt.", exampleTranslation: "درې کلن." },
          { id: "a1_num4", word: "Vier", translation: "څلور (۴)", pronunciation: "feer", category: "Numbers", example: "Es ist vier Uhr.", exampleTranslation: "څلور بجې دي." },
          { id: "a1_num5", word: "Fünf", translation: "پنځه (۵)", pronunciation: "fewnf", category: "Numbers", example: "Fünf Euro, bitte.", exampleTranslation: "پنځه یورو، مهرباني وکړئ." }
        ],
        exercises: [
          {
            id: "a1_u2_q1",
            type: "vocabulary",
            prompt: "What is 'Drei' in Pashto?",
            promptPs: "د 'Drei' د پښتو معنی څه ده؟",
            options: ["یو", "دوه", "درې", "څلور"],
            correctAnswer: "درې"
          },
          {
            id: "a1_u2_q2",
            type: "writing",
            prompt: "Write the German word for the number '2':",
            promptPs: "د '۲' شمېرې لپاره الماني کلمه انتخاب کړئ:",
            options: ["Eins", "Zwei", "Drei", "Vier"],
            correctAnswer: "Zwei"
          },
          {
            id: "a1_u2_q3",
            type: "speaking",
            prompt: "Say the number '5' in German:",
            promptPs: "د '۵' شمېره په الماني غږ کړئ:",
            correctAnswer: "Fünf",
            audioText: "Fünf"
          }
        ]
      },
      {
        id: "a1_unit_3",
        title: "Family Members",
        titlePs: "د کورنۍ غړي",
        titleEn: "Family Members",
        description: "Talk about your immediate family members.",
        descriptionPs: "د خپلې نږدې کورنۍ د غړو په اړه وغږېږئ.",
        xpReward: 50,
        vocabList: [],
        exercises: []
      },
      {
        id: "a1_unit_4",
        title: "Food & Drinks",
        titlePs: "خواړه او څښاک",
        titleEn: "Food & Drinks",
        description: "Learn important nouns for food items and drinks.",
        descriptionPs: "د خوندورو خوړو او څښاک توکو نومونه زده کړئ.",
        xpReward: 50,
        vocabList: [],
        exercises: []
      },
      {
        id: "a1_unit_5",
        title: "Shopping & Prices",
        titlePs: "سودا کول او نرخونه",
        titleEn: "Shopping & Prices",
        description: "How to buy items in supermarkets and ask for prices.",
        descriptionPs: "په سوپرمارکیټ کې د شیانو پېرلو او موندو پروسه.",
        xpReward: 50,
        vocabList: [],
        exercises: []
      },
      {
        id: "a1_unit_6",
        title: "Daily Life Activities",
        titlePs: "ورځنی ژوند او فعالیتونه",
        titleEn: "Daily Life Activities",
        description: "Express daily habits, timetables, and basic routines.",
        descriptionPs: "د ورځني ژوند وخت او عام فعالیتونه تشریح کړئ.",
        xpReward: 50,
        vocabList: [],
        exercises: []
      }
    ]
  },

  // ==================== LEVEL A2 ====================
  {
    id: "a2_sec",
    level: "A2",
    title: "German A2: Elementary",
    titlePs: "الماني A2: لومړني معلومات لرونکي",
    titleEn: "German A2: Elementary",
    icon: "Compass",
    units: [
      {
        id: "a2_unit_1",
        title: "Travel & Locations",
        titlePs: "سفر او ځایونه",
        titleEn: "Travel & Locations",
        description: "Navigate train stations, order transport, and describe places.",
        descriptionPs: "د رېل ګاډي تمځي پیدا کول او د لېږدونې وسایل استعمالول.",
        xpReward: 60,
        vocabList: [],
        exercises: [
          {
            id: "a2_u1_q1",
            type: "vocabulary",
            prompt: "What does 'Der Pass' mean?",
            promptPs: "د 'Der Pass' پښتو ژباړه څه ده؟",
            options: ["سفر", "پاسپورټ", "الوتکه", "ډوډۍ"],
            correctAnswer: "پاسپورټ"
          },
          {
            id: "a2_u1_q2",
            type: "writing",
            prompt: "Translate 'الوتکه' to German:",
            promptPs: "د 'الوتکه' الماني ژباړه وليکئ:",
            options: ["Der Zug", "Das Flugzeug", "Das Ticket", "Der Bahnhof"],
            correctAnswer: "Das Flugzeug"
          }
        ]
      },
      {
        id: "a2_unit_2",
        title: "Workplace & Jobs",
        titlePs: "کاري محیط او دندې",
        titleEn: "Workplace & Jobs",
        description: "Discuss professions, describe tasks, and understand work hours.",
        descriptionPs: "د دندې او کار کولو اړوند خبرې اترې زده کړئ.",
        xpReward: 60,
        vocabList: [],
        exercises: []
      },
      {
        id: "a2_unit_3",
        title: "Housing & Renting",
        titlePs: "کور او د کرايې چارې",
        titleEn: "Housing & Renting",
        description: "Describe apartments, rooms, renting processes, and furniture.",
        descriptionPs: "د اوسېدو کور، کوټه او شرايط تشريح کړي.",
        xpReward: 60,
        vocabList: [],
        exercises: []
      },
      {
        id: "a2_unit_4",
        title: "Health & Care",
        titlePs: "روغتیا او پاملرنه",
        titleEn: "Health & Care",
        description: "Describe symptoms to a doctor, ask for prescription medicines.",
        descriptionPs: "ډاکتر ته د خپلې ناروغۍ تشریح او درمل غوښتل.",
        xpReward: 60,
        vocabList: [],
        exercises: []
      },
      {
        id: "a2_unit_5",
        title: "Common Communication",
        titlePs: "عامه مفاهمه او خبرې",
        titleEn: "Common Communication",
        description: "Express agreements, opinions, and build everyday social links.",
        descriptionPs: "د ورځني تفاهم او ټولنیزو اړیکو لاره خلاصول.",
        xpReward: 60,
        vocabList: [],
        exercises: []
      }
    ]
  },

  // ==================== LEVEL B1 ====================
  {
    id: "b1_sec",
    level: "B1",
    title: "German B1: Intermediate",
    titlePs: "الماني B1: متوسط کچه",
    titleEn: "German B1: Intermediate",
    icon: "Briefcase",
    units: [
      {
        id: "b1_unit_1",
        title: "Job Interviews in Germany",
        titlePs: "په جرمني کې کاري مرکې (انټرویو)",
        titleEn: "Job Interviews in Germany",
        description: "Master vocabulary regarding CVs, cover letters, and interviews.",
        descriptionPs: "د کار په انټرویوګانو او غوښتنلیکونو کې کارېدونکي مفاهمې زده کړئ.",
        xpReward: 80,
        vocabList: [],
        exercises: [
          {
            id: "b1_u1_q1",
            type: "reading",
            prompt: "What does 'Das Vorstellungsgespräch' mean?",
            promptPs: "د 'Vorstellungsgespräch' مانا څه ده؟",
            options: ["سودا کول", "درمل (دوا)", "کاري مرکه (د دندې انټرویو)", "د اوسېدو اجازه"],
            correctAnswer: "کاري مرکه (د دندې انټرویو)"
          }
        ]
      },
      {
        id: "b1_unit_2",
        title: "Government Services & Bureaucracy",
        titlePs: "حکومتي ادارې او خدمات",
        titleEn: "Government Services & Bureaucracy",
        description: "Handle appointments at Ausländerbehörde, social assistance offices.",
        descriptionPs: "د کډوالۍ او د نوي هستوګنې د دفترونو اداري چارې سمبال کړئ.",
        xpReward: 80,
        vocabList: [],
        exercises: []
      }
    ]
  },

  // ==================== LEVEL B2 ====================
  {
    id: "b2_sec",
    level: "B2",
    title: "German B2: Upper-Intermediate",
    titlePs: "الماني B2: لوړه کچه",
    titleEn: "German B2: Upper-Intermediate",
    icon: "GraduationCap",
    units: [
      {
        id: "b2_unit_1",
        title: "Professional Workplace German",
        titlePs: "د کار ځای مسلکي جرمني",
        titleEn: "Professional Workplace German",
        description: "Engage in corporate negotiations, emails, and phone debates.",
        descriptionPs: "په کاري محیط کې د رسمي ايميلونو او همکارۍ کچې لوړول.",
        xpReward: 100,
        vocabList: [],
        exercises: [
          {
            id: "b2_u1_q1",
            type: "reading",
            prompt: "What does 'Die Aufenthaltserlaubnis' mean?",
            promptPs: "د 'Aufenthaltserlaubnis' پښتو ژباړه څه ده؟",
            options: ["بانکي ګڼه", "د اوسېدو اجازه (اقامه)", "ښوونځی", "امتحان"],
            correctAnswer: "د اوسېدو اجازه (اقامه)"
          }
        ]
      }
    ]
  }
];
