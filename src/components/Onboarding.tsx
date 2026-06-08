import React, { useState } from "react";
import { GermanLevel } from "../types";
import { motion } from "motion/react";
import { GraduationCap, Sparkles, BookOpen, Volume2, Globe, Heart } from "lucide-react";

interface OnboardingProps {
  onComplete: (level: GermanLevel, isNew: boolean) => void;
  currentLang: "ps" | "de" | "en";
}

export default function Onboarding({ onComplete, currentLang }: OnboardingProps) {
  const [selectedLevel, setSelectedLevel] = useState<GermanLevel | null>(null);

  const levelsInfo = [
    {
      level: "A1" as GermanLevel,
      title: "Beginner (A1)",
      titlePs: "لومړنی پیل کونکی (A1)",
      desc: "Learn basic greetings, numbers, family, and simple requests.",
      descPs: "عام د سلام توري، شمېرې، کورنۍ او چټکې جملې زده کړئ.",
    },
    {
      level: "A2" as GermanLevel,
      title: "Elementary (A2)",
      titlePs: "لومړنۍ کچه (A2)",
      desc: "Talk about travel, work, housing, health, and routine communication.",
      descPs: "د سفر، دندې، کور، صحت او ورځنۍ اړیکو په هکله وغږېږئ.",
    },
    {
      level: "B1" as GermanLevel,
      title: "Intermediate (B1)",
      titlePs: "منځنۍ کچه (B1)",
      desc: "Discuss career, interview questions, and government services.",
      descPs: "د مسلک، کار پیدا کولو او مکتوبونو په اړه خبرې وکړئ.",
    },
    {
      level: "B2" as GermanLevel,
      title: "Upper-Intermediate (B2)",
      titlePs: "پرمختللې کچه (B2)",
      desc: "Master professional workplace German and advanced communication.",
      descPs: "مسلکي کاري محیط او پرمختللي مفاهمې زده کړئ.",
    }
  ];

  const handleLevelSelect = (level: GermanLevel) => {
    setSelectedLevel(level);
  };

  const translations = {
    ps: {
      welcome: "د آلمانۍ ژبې اکاډمۍ ته ښه راغلاست!",
      subtitle: "Deutsch Pashto Academy",
      question: "ستاسو د جرمني ژبې اوسنۍ کچه څه ده؟",
      beginnerOption: "صرف شروع کونکی (زما لومړی ځل دی)",
      beginnerDesc: "له پیل څخه هرڅه زده کړه پیل کړئ",
      start: "زده کړه پیل کړئ 🚀",
      trust: "ستاسو لپاره به په پښتو ژبه یو ځانګړی تعلیمي مسیر جوړ شي!"
    },
    en: {
      welcome: "Welcome to Deutsch Pashto Academy!",
      subtitle: "Master German with Pashto",
      question: "What is your current German level?",
      beginnerOption: "Complete Beginner (My very first time)",
      beginnerDesc: "Start learning everything from scratch",
      start: "Start Learning 🚀",
      trust: "A personalized learning path will be generated in your mother tongue!"
    },
    de: {
      welcome: "Willkommen in der Deutsch Pashto Akademie!",
      subtitle: "Lerne Deutsch mit Paschtu",
      question: "Wie ist dein aktuelles Deutschniveau?",
      beginnerOption: "Absoluter Anfänger (Mein erstes Mal)",
      beginnerDesc: "Fange ganz von vorne an zu lernen",
      start: "Lernen starten 🚀",
      trust: "Ein personalisierter Lernpfad wird für dich generiert!"
    }
  };

  const t = translations[currentLang];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-zinc-950 flex flex-col items-center justify-center p-4 relative overflow-hidden" id="onboarding-viewport">
      {/* Geometric background grids */}
      <div className="absolute inset-0 geometric-grid opacity-30 pointer-events-none"></div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-2xl bg-white dark:bg-zinc-900 rounded-3xl geo-shadow-slate p-6 md:p-10 border border-slate-200 dark:border-zinc-800 flex flex-col justify-between relative z-10"
      >
        <div>
          {/* Header Visual */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="w-16 h-16 bg-[#005BAC] dark:bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg transform rotate-6">
                <GraduationCap className="w-9 h-9 text-white" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#FFCC00] rounded-full flex items-center justify-center shadow">
                <Sparkles className="w-3.5 h-3.5 text-slate-900" />
              </div>
            </div>
          </div>

          <h1 className="text-3xl font-extrabold text-center text-slate-800 dark:text-zinc-100 tracking-tight" id="onboarding-welcome">
            {t.welcome}
          </h1>
          <p className="text-[#005BAC] dark:text-blue-400 text-center font-semibold mt-1 mb-6 text-sm flex items-center justify-center gap-1.5">
            <Globe className="w-4 h-4" /> {t.subtitle}
          </p>

          <p className="text-md text-slate-650 dark:text-zinc-350 text-center font-medium mb-8">
            🌟 {t.question}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div
              onClick={() => handleLevelSelect("A1")}
              className={`p-5 rounded-2xl border-2 transition-all cursor-pointer text-right flex flex-col justify-between ${
                selectedLevel === "A1"
                  ? "border-[#005BAC] bg-blue-50/40 dark:bg-blue-950/20 geo-shadow-blue"
                  : "border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 bg-white dark:bg-zinc-900"
              }`}
              id="onboard-easy-beginner"
            >
              <div className="flex justify-between items-start mb-2">
                <span className="bg-[#FFCC00] text-slate-1000 font-bold px-2 py-0.5 rounded text-xs">A1</span>
                <Heart className="w-5 h-5 text-red-500 fill-red-500" />
              </div>
              <div>
                <h3 className="font-extrabold text-slate-800 dark:text-zinc-100 text-base">{t.beginnerOption}</h3>
                <p className="text-xs text-slate-500 dark:text-zinc-440 mt-1">{t.beginnerDesc}</p>
              </div>
            </div>

            {levelsInfo.map((lvl) => (
              <div
                key={lvl.level}
                onClick={() => handleLevelSelect(lvl.level)}
                className={`p-5 rounded-2xl border-2 transition-all cursor-pointer text-right flex flex-col justify-between ${
                  selectedLevel === lvl.level && selectedLevel !== "A1"
                    ? "border-[#005BAC] bg-blue-50/40 dark:bg-blue-950/20 geo-shadow-blue"
                    : "border-slate-200 dark:border-zinc-800 hover:border-slate-300 dark:hover:border-zinc-700 bg-white dark:bg-zinc-900"
                }`}
                id={`onboard-lvl-${lvl.level}`}
              >
                <div className="flex justify-between items-start mb-2">
                  <span className="bg-slate-100 dark:bg-zinc-800 text-slate-700 dark:text-zinc-300 font-bold px-2 py-0.5 rounded text-xs">{lvl.level}</span>
                  <BookOpen className="w-5 h-5 text-[#005BAC] dark:text-blue-400" />
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-800 dark:text-zinc-100 text-base">
                    {currentLang === "ps" ? lvl.titlePs : lvl.title}
                  </h3>
                  <p className="text-xs text-slate-520 dark:text-zinc-400 mt-1">
                    {currentLang === "ps" ? lvl.descPs : lvl.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <p className="text-xs text-slate-400 dark:text-zinc-500 mb-4 font-medium">
            🛡️ {t.trust}
          </p>
          <button
            onClick={() => selectedLevel && onComplete(selectedLevel, true)}
            disabled={!selectedLevel}
            className={`w-full py-4 px-6 rounded-2xl font-bold text-white shadow-lg transition-all transform active:scale-95 text-lg ${
              selectedLevel
                ? "bg-[#005BAC] hover:bg-blue-700 pointer-events-auto"
                : "bg-slate-300 dark:bg-zinc-800 dark:text-zinc-500 cursor-not-allowed pointer-events-none shadow-none"
            }`}
            id="onboarding-start-btn"
          >
            {t.start}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
