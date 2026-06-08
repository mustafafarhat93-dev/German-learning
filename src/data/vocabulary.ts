import { VocabularyItem } from "../types";

export const INITIAL_VOCABULARY: VocabularyItem[] = [
  // --- FAMILY (کورنۍ) ---
  {
    id: "fam_1",
    word: "Die Mutter",
    translation: "مور",
    translationEn: "Mother",
    pronunciation: "dee moot-ter",
    category: "Family",
    example: "Meine Mutter kocht das Essen.",
    exampleTranslation: "زما مور خواړه پخوي.",
    exampleTranslationEn: "My mother cooks the food.",
    box: 1
  },
  {
    id: "fam_2",
    word: "Der Vater",
    translation: "پلار",
    translationEn: "Father",
    pronunciation: "dare fah-ter",
    category: "Family",
    example: "Mein Vater arbeitet im Büro.",
    exampleTranslation: "زما پلار په دفتر کې کار کوي.",
    exampleTranslationEn: "My father works in the office.",
    box: 1
  },
  {
    id: "fam_3",
    word: "Die Familie",
    translation: "کورنۍ",
    translationEn: "Family",
    pronunciation: "dee fah-mee-lee-uh",
    category: "Family",
    example: "Unsere Familie lebt in Deutschland.",
    exampleTranslation: "زموږ کورنۍ په جرمني کې اوسیږي.",
    exampleTranslationEn: "Our family lives in Germany.",
    box: 1
  },
  {
    id: "fam_4",
    word: "Der Sohn",
    translation: "زوی",
    translationEn: "Son",
    pronunciation: "dare zone",
    category: "Family",
    example: "Ihr Sohn lernt Deutsch.",
    exampleTranslation: "د هغې زوی جرمني ژبه زده کوي.",
    exampleTranslationEn: "Her son is learning German.",
    box: 1
  },
  {
    id: "fam_5",
    word: "Die Tochter",
    translation: "لور",
    translationEn: "Daughter",
    pronunciation: "dee tohch-ter",
    category: "Family",
    example: "Unsere Tochter geht in den Kindergarten.",
    exampleTranslation: "زموږ لور وړکتون ته ځي.",
    exampleTranslationEn: "Our daughter goes to kindergarten.",
    box: 1
  },

  // --- TRAVEL (سفر) ---
  {
    id: "trav_1",
    word: "Die Reise",
    translation: "سفر",
    translationEn: "Journey / Travel",
    pronunciation: "dee rye-zuh",
    category: "Travel",
    example: "Gute Reise nach Berlin!",
    exampleTranslation: "برلین ته ښه سفر ولرئ!",
    exampleTranslationEn: "Have a good trip to Berlin!",
    box: 1
  },
  {
    id: "trav_2",
    word: "Der Bahnhof",
    translation: "د اورګاډي تمځی (سټېشن)",
    translationEn: "Train Station",
    pronunciation: "dare bahn-hof",
    category: "Travel",
    example: "Der Zug fährt vom Bahnhof ab.",
    exampleTranslation: "اورګاډی له سټېشن څخه حرکت کوي.",
    exampleTranslationEn: "The train departs from the station.",
    box: 1
  },
  {
    id: "trav_3",
    word: "Das Ticket",
    translation: "ټکټ",
    translationEn: "Ticket",
    pronunciation: "das tik-et",
    category: "Travel",
    example: "Ich muss ein Ticket kaufen.",
    exampleTranslation: "زه باید یو ټکټ واخلم.",
    exampleTranslationEn: "I must buy a ticket.",
    box: 1
  },
  {
    id: "trav_4",
    word: "Der Pass",
    translation: "پاسپورټ",
    translationEn: "Passport",
    pronunciation: "dare pass",
    category: "Travel",
    example: "Bitte zeigen Sie Ihren Pass.",
    exampleTranslation: "مهرباني وکړئ خپل پاسپورټ وښایاست.",
    exampleTranslationEn: "Please show your passport.",
    box: 1
  },
  {
    id: "trav_5",
    word: "Das Flugzeug",
    translation: "الوتکه",
    translationEn: "Airplane",
    pronunciation: "das floog-tsoyg",
    category: "Travel",
    example: "Das Flugzeug fliegt sehr hoch.",
    exampleTranslation: "الوتکه خورا لوړه الوځي.",
    exampleTranslationEn: "The airplane flies very high.",
    box: 1
  },

  // --- FOOD (خواړه) ---
  {
    id: "food_1",
    word: "Das Brot",
    translation: "ډوډۍ",
    translationEn: "Bread",
    pronunciation: "das broat",
    category: "Food",
    example: "Ich esse Brot mit Butter.",
    exampleTranslation: "زه له غوړیو (مسکې) سره ډوډۍ خورم.",
    exampleTranslationEn: "I eat bread with butter.",
    box: 1
  },
  {
    id: "food_2",
    word: "Das Wasser",
    translation: "اوبه",
    translationEn: "Water",
    pronunciation: "das vahs-ser",
    category: "Food",
    example: "Bitte bringen Sie mir kaltes Wasser.",
    exampleTranslation: "مهرباني وکړئ ما ته یخې اوبه راوړئ.",
    exampleTranslationEn: "Please bring me cold water.",
    box: 1
  },
  {
    id: "food_3",
    word: "Das Essen",
    translation: "خواړه",
    translationEn: "Food / Meal",
    pronunciation: "das es-sen",
    category: "Food",
    example: "Das Essen schmeckt sehr lecker.",
    exampleTranslation: "دا خواړه خورا خوندور دي.",
    exampleTranslationEn: "The food tastes delicious.",
    box: 1
  },
  {
    id: "food_4",
    word: "Der Apfel",
    translation: "مڼه",
    translationEn: "Apple",
    pronunciation: "dare ahp-fel",
    category: "Food",
    example: "Er isst jeden Tag einen Apfel.",
    exampleTranslation: "هغه هره ورځ یوه مڼه خوري.",
    exampleTranslationEn: "He eats an apple every day.",
    box: 1
  },
  {
    id: "food_5",
    word: "Das Restaurant",
    translation: "رستورانت",
    translationEn: "Restaurant",
    pronunciation: "das res-tow-rahnt",
    category: "Food",
    example: "Wir gehen am Abend ins Restaurant.",
    exampleTranslation: "موږ ماښام رستورانت ته ځو.",
    exampleTranslationEn: "We are going to the restaurant in the evening.",
    box: 1
  },

  // --- WORK (کار) ---
  {
    id: "work_1",
    word: "Die Arbeit",
    translation: "کار / دنده",
    translationEn: "Work / Job",
    pronunciation: "dee ar-bite",
    category: "Work",
    example: "Die Arbeit macht mir Spaß.",
    exampleTranslation: "زه له خپل کار څخه خوند اخلم.",
    exampleTranslationEn: "I enjoy my work.",
    box: 1
  },
  {
    id: "work_2",
    word: "Der Beruf",
    translation: "مسلک / کسب",
    translationEn: "Profession",
    pronunciation: "dare beh-roof",
    category: "Work",
    example: "Was ist Ihr Beruf?",
    exampleTranslation: "ستاسو مسلک (کسب) څه دی؟",
    exampleTranslationEn: "What is your profession?",
    box: 1
  },
  {
    id: "work_3",
    word: "Das Büro",
    translation: "دفتر",
    translationEn: "Office",
    pronunciation: "das bew-roh",
    category: "Work",
    example: "Das Büro ist im zweiten Stock.",
    exampleTranslation: "دفتر په دوهم پوړ کې دی.",
    exampleTranslationEn: "The office is on the second floor.",
    box: 1
  },
  {
    id: "work_4",
    word: "Das Vorstellungsgespräch",
    translation: "کاري مرکه (د دندې انټرویو)",
    translationEn: "Job Interview",
    pronunciation: "das fore-stel-loongs-ge-shprech",
    category: "Work",
    example: "Ich habe morgen ein Vorstellungsgespräch.",
    exampleTranslation: "زه سبا یوه کاري مرکه لرم.",
    exampleTranslationEn: "I have a job interview tomorrow.",
    box: 1
  },
  {
    id: "work_5",
    word: "Der Kollege",
    translation: "همکار",
    translationEn: "Colleague",
    pronunciation: "dare kol-ley-guh",
    category: "Work",
    example: "Mein Kollege hilft mir immer.",
    exampleTranslation: "زما همکار تل راسره مرسته کوي.",
    exampleTranslationEn: "My colleague always helps me.",
    box: 1
  },

  // --- SCHOOL (ښوونځی) ---
  {
    id: "sch_1",
    word: "Die Schule",
    translation: "ښوونځی",
    translationEn: "School",
    pronunciation: "dee shoo-luh",
    category: "School",
    example: "Die Kinder gehen um acht Uhr zur Schule.",
    exampleTranslation: "ماشومان په اتو بجو ښوونځي ته ځي.",
    exampleTranslationEn: "The children go to school at eight o'clock.",
    box: 1
  },
  {
    id: "sch_2",
    word: "Der Lehrer",
    translation: "ښوونکی",
    translationEn: "Teacher",
    pronunciation: "dare lay-rer",
    category: "School",
    example: "Der Lehrer erklärt die deutsche Grammatik.",
    exampleTranslation: "ښوونکی د جرمني ژبې ګرامر تشرېح کوي.",
    exampleTranslationEn: "The teacher explains German grammar.",
    box: 1
  },
  {
    id: "sch_3",
    word: "Das Buch",
    translation: "کتاب",
    translationEn: "Book",
    pronunciation: "das booch",
    category: "School",
    example: "Ich lese ein deutsches Buch.",
    exampleTranslation: "زه د الماني ژبې یو کتاب لولم.",
    exampleTranslationEn: "I am reading a German book.",
    box: 1
  },
  {
    id: "sch_4",
    word: "Die Hausaufgabe",
    translation: "د کور دنده",
    translationEn: "Homework",
    pronunciation: "dee house-owf-gah-buh",
    category: "School",
    example: "Hast du deine Hausaufgaben gemacht?",
    exampleTranslation: "ایا تا خپلې د کور دندې ترسره کړې دي؟",
    exampleTranslationEn: "Have you done your homework?",
    box: 1
  },
  {
    id: "sch_5",
    word: "Die Prüfung",
    translation: "امتحان",
    translationEn: "Exam / Test",
    pronunciation: "dee prew-foong",
    category: "School",
    example: "Ich muss für die Prüfung lernen.",
    exampleTranslation: "زه باید د امتحان لپاره درس ووایم.",
    exampleTranslationEn: "I must study for the exam.",
    box: 1
  },

  // --- HEALTH (روغتیا) ---
  {
    id: "hlt_1",
    word: "Der Arzt",
    translation: "ډاکټر",
    translationEn: "Doctor",
    pronunciation: "dare artst",
    category: "Health",
    example: "Ich habe einen Termin beim Arzt.",
    exampleTranslation: "زه له ډاکټر سره لیدنه (appointment) لرم.",
    exampleTranslationEn: "I have an appointment with the doctor.",
    box: 1
  },
  {
    id: "hlt_2",
    word: "Das Krankenhaus",
    translation: "روغتون",
    translationEn: "Hospital",
    pronunciation: "das krahn-ken-house",
    category: "Health",
    example: "Das Krankenhaus ist sehr modern.",
    exampleTranslation: "روغتون خورا ډېر عصري دی.",
    exampleTranslationEn: "The hospital is very modern.",
    box: 1
  },
  {
    id: "hlt_3",
    word: "Die Medizin",
    translation: "درمل (دوا)",
    translationEn: "Medicine",
    pronunciation: "dee meh-dee-tseen",
    category: "Health",
    example: "Nimm diese Medizin nach dem Essen.",
    exampleTranslation: "دا درمل تر ډوډۍ خوړلو وروسته واخله.",
    exampleTranslationEn: "Take this medicine after the meal.",
    box: 1
  },
  {
    id: "hlt_4",
    word: "Krank",
    translation: "ناروغه",
    translationEn: "Sick",
    pronunciation: "krahnk",
    category: "Health",
    example: "Ich kann heute nicht kommen, ich bin krank.",
    exampleTranslation: "زه نن نشم راتلای، زه ناروغه یم.",
    exampleTranslationEn: "I cannot come today, I am sick.",
    box: 1
  },
  {
    id: "hlt_5",
    word: "Der Schmerz",
    translation: "درد",
    translationEn: "Pain",
    pronunciation: "dare shmerts",
    category: "Health",
    example: "Ich habe starke Kopfschmerzen.",
    exampleTranslation: "زه د سر سخت درد لرم.",
    exampleTranslationEn: "I have a severe headache.",
    box: 1
  },

  // --- GOVERNMENT (حکومتي ادارې) ---
  {
    id: "gov_1",
    word: "Das Ausländeramt",
    translation: "د بهرنیانو د چارو اداره",
    translationEn: "Immigration Office",
    pronunciation: "das ows-len-der-ahmt",
    category: "Government",
    example: "Ich muss das Ausländeramt besuchen.",
    exampleTranslation: "زه باید د بهرنیانو ادارې ته لاړ شم.",
    exampleTranslationEn: "I have to visit the immigration office.",
    box: 1
  },
  {
    id: "gov_2",
    word: "Das Dokument",
    translation: "سند (اسناد)",
    translationEn: "Document",
    pronunciation: "das doh-koo-ment",
    category: "Government",
    example: "Haben Sie alle Dokumente dabei?",
    exampleTranslation: "ایا تاسو له ځان سره ټول اسناد لرئ؟",
    exampleTranslationEn: "Do you have all documents with you?",
    box: 1
  },
  {
    id: "gov_3",
    word: "Das Formular",
    translation: "فورمه",
    translationEn: "Form",
    pronunciation: "das for-moo-lahr",
    category: "Government",
    example: "Bitte füllen Sie dieses Formular aus.",
    exampleTranslation: "مهرباني وکړئ دا فورمه ډکه کړئ.",
    exampleTranslationEn: "Please fill out this form.",
    box: 1
  },
  {
    id: "gov_4",
    word: "Die Aufenthaltserlaubnis",
    translation: "د اوسېدو اجازه (اقامه)",
    translationEn: "Residence Permit",
    pronunciation: "dee owf-ent-halts-er-lowb-nis",
    category: "Government",
    example: "Meine Aufenthaltserlaubnis wurde verlängert.",
    exampleTranslation: "زما د اوسېدو اقامه وغځول شوه.",
    exampleTranslationEn: "My residence permit was extended.",
    box: 1
  },
  {
    id: "gov_5",
    word: "Der Antrag",
    translation: "غوښتنلیک / عریضه",
    translationEn: "Application / Request",
    pronunciation: "dare ahn-trahg",
    category: "Government",
    example: "Ich stelle einen Antrag auf Kindergeld.",
    exampleTranslation: "زه د ماشوم د مرستې (Kindergeld) لپاره غوښتنلیک سپارم.",
    exampleTranslationEn: "I am submitting an application for child benefit.",
    box: 1
  },

  // --- BANKING (بانکداري) ---
  {
    id: "bnk_1",
    word: "Die Bank",
    translation: "بانک",
    translationEn: "Bank",
    pronunciation: "dee bahnk",
    category: "Banking",
    example: "Ich gehe zur Bank, um Geld abzuheben.",
    exampleTranslation: "زه بانک ته پيسې ایستلو لپاره ځم.",
    exampleTranslationEn: "I am going to the bank to withdraw money.",
    box: 1
  },
  {
    id: "bnk_2",
    word: "Das Konto",
    translation: "کتابچه / حساب",
    translationEn: "Bank Account",
    pronunciation: "das kon-toe",
    category: "Banking",
    example: "Ich möchte ein neues Bankkonto eröffnen.",
    exampleTranslation: "زه غواړم یو نوی بانکي حساب پرانیزم.",
    exampleTranslationEn: "I would like to open a new bank account.",
    box: 1
  },
  {
    id: "bnk_3",
    word: "Die Karte",
    translation: "کارت",
    translationEn: "Card (ATM card)",
    pronunciation: "dee kar-tuh",
    category: "Banking",
    example: "Ich zahle mit meiner Bankkarte.",
    exampleTranslation: "زه د خپل بانکي کارت په وسیله پیسې تادیه کوم.",
    exampleTranslationEn: "I pay with my bankcard.",
    box: 1
  },
  {
    id: "bnk_4",
    word: "Geld",
    translation: "پيسې",
    translationEn: "Money",
    pronunciation: "gelt",
    category: "Banking",
    example: "Ich habe kein Geld auf dem Konto.",
    exampleTranslation: "زه په حساب کې هیڅ پیسې نلرم.",
    exampleTranslationEn: "I have no money in my account.",
    box: 1
  },
  {
    id: "bnk_5",
    word: "Die Unterschrift",
    translation: "لاسليک",
    translationEn: "Signature",
    pronunciation: "dee oon-ter-schrift",
    category: "Banking",
    example: "Ihre Unterschrift fehlt auf dem Formular.",
    exampleTranslation: "په فورمه باندې ستاسو لاسلیک نشته.",
    exampleTranslationEn: "Your signature is missing on the form.",
    box: 1
  }
];
