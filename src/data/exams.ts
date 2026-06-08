import { PracticeExam } from "../types";

export const EXAM_DATA: PracticeExam[] = [
  {
    id: "goethe_a1_1",
    level: "A1",
    title: "Goethe-Zertifikat A1: Mock Exam",
    examType: "Goethe",
    durationMinutes: 45,
    questions: [
      {
        id: "ga1_q1",
        section: "Listening",
        question: "Sie hören ein Gespräch am Bahnhof. Welches Gleis ist für den Zug nach Köln?",
        questionPs: "تاسو د اورګاډي په سټېشن کې خبرې اترې اورئ. د کولن ښار ته تلونکي ریل لپاره کوم پليټ فارم (Gleis) دی؟",
        options: ["Gleis 3", "Gleis 5", "Gleis 9", "Gleis 12"],
        correctAnswer: "Gleis 5",
        audioPrompt: "Entschuldigung, fährt der Zug nach Köln von Gleis 5? Ja, genau, von Gleis fünf."
      },
      {
        id: "ga1_q2",
        section: "Reading",
        question: "Herr Müller sucht eine Wohnung in München. Welches Inserat passt für eine Person?",
        questionPs: "ښاغلی مولر په میونخ کې د اوسېدو ځای یا اپارتمان لټوي. کومه خبرتیا (اډ) د یو تن لپار مناسبه ده؟",
        options: [
          "Möbliertes Zimmer für Studenten in Hauptbahnhofnähe. Nur für 1 Person.",
          "Großes Haus mit Garten, 5 Zimmer für große Familien.",
          "Gewerbehalle zu vermieten."
        ],
        correctAnswer: "Möbliertes Zimmer für Studenten in Hauptbahnhofnähe. Nur für 1 Person."
      },
      {
        id: "ga1_q3",
        section: "Writing",
        question: "Ergänzen Sie den Satz: 'Hallo Sarah, kommst du ____ mir ins Kino?'",
        questionPs: "جمله بشپړه کړئ: 'Sarah، ایا زما سره سینما ته ځې؟'",
        options: ["mit", "für", "auf", "nach"],
        correctAnswer: "mit"
      }
    ]
  },
  {
    id: "goethe_a2_1",
    level: "A2",
    title: "Goethe-Zertifikat A2: Official Practice",
    examType: "Goethe",
    durationMinutes: 60,
    questions: [
      {
        id: "ga2_q1",
        section: "Reading",
        question: "In Deutschland bezahlen die Menschen Brötchen meist beim Bäcker. Wo kauft man frisches Brot?",
        questionPs: "په جرمني کې خلک پاخه شوي رولونه، کیکونه او وچې ډوډۍګانې له کوم ځای څخه پېري؟",
        options: ["In der Bäckerei", "Im Restaurant", "In der Apotheke", "In der Schule"],
        correctAnswer: "In der Bäckerei"
      },
      {
        id: "ga2_q2",
        section: "Listening",
        question: "Die Krankenschwester spricht: 'Nehmen Sie die Tabletten dreimal täglich.' Wie oft muss der Patient die Medizin einnehmen?",
        questionPs: "روغتیايي همکاره (نرس) وایي: 'دا ګولۍ په ورځ کې درې ځله وخورئ.' ناروغ باید څو ځله درمل وکاروي؟",
        options: ["1 Mal täglich", "2 Mal täglich", "3 Mal täglich", "Nie"],
        correctAnswer: "3 Mal täglich",
        audioPrompt: "Nehmen Sie diese Tabletten bitte dreimal täglich nach dem Essen ein."
      }
    ]
  },
  {
    id: "telc_b1_1",
    level: "B1",
    title: "TELC Deutsch B1: Beruf & Einwanderung",
    examType: "TELC",
    durationMinutes: 90,
    questions: [
      {
        id: "tb1_q1",
        section: "Reading",
        question: "Eine offizielle Einladung der Ausländerbehörde erhalten Sie im Briefkasten. Was bedeutet 'Mitzubringen sind gültige Ausweispapiere'?",
        questionPs: "تاسو د بهرنیانو له دفتر څخه اېپاینمنټ ترلاسه کړئ. د دې جملې معنی څه ده چې 'ستاسو معتبر اسناد باید له ځانه سره ولرئ'؟",
        options: [
          "Sie müssen keinen Pass zeigen.",
          "Sie müssen Ihren gültigen Pass mitbringen.",
          "Sie müssen das Geld per Post schicken."
        ],
        correctAnswer: "Sie müssen Ihren gültigen Pass mitbringen."
      },
      {
        id: "tb1_q2",
        section: "Writing",
        question: "Wählen Sie die beste höfliche Formulierung für eine E-Mail an Ihren Chef:",
        questionPs: "خپل مدیر (شېف) ته په ايميل کې د درناوي تر ټولو غوره رسمي جمله غوره کړئ:",
        options: [
          "Hey Chef! Morgen arbeite ich nicht.",
          "Sehr geehrter Herr Direktor, ich möchte mich für morgen krankmelden.",
          "Hallo Kollege, morgen bleibe ich im Bett."
        ],
        correctAnswer: "Sehr geehrter Herr Direktor, ich möchte mich für morgen krankmelden."
      }
    ]
  },
  {
    id: "goethe_b2_1",
    level: "B2",
    title: "Goethe-Zertifikat B2: Professional level",
    examType: "Goethe",
    durationMinutes: 100,
    questions: [
      {
        id: "gb2_q1",
        section: "Reading",
        question: "Welcher Begriff bezeichnet das Recht, in einem Land uneingeschränkt zu leben und zu arbeiten?",
        questionPs: "کوم الماني اصطلاح په یو هیواد کې د بې کچې اوسېدو او کار کولو قانوني حق ښکاره کوي؟",
        options: [
          "Die Niederlassungserlaubnis (د دایمي اوسېدو اجازه)",
          "Die Duldung (زغم)",
          "Das Visum (وېزه)"
        ],
        correctAnswer: "Die Niederlassungserlaubnis (د دایمي اوسېدو اجازه)"
      }
    ]
  }
];
