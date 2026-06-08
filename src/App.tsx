import React, { useState, useEffect } from "react";
import Onboarding from "./components/Onboarding";
import AuthModal from "./components/AuthModal";
import LessonsTab from "./components/LessonsTab";
import AICoachTab from "./components/AICoachTab";
import VocabularyTab from "./components/VocabularyTab";
import ExamPrepTab from "./components/ExamPrepTab";
import ProgressTab from "./components/ProgressTab";
import AdminPanelTab from "./components/AdminPanelTab";
import { GermanLevel, UserStats } from "./types";
import { BookOpen, Bot, Layers, Trophy, BarChart3, Shield, Flame, Sparkles, Globe, Sun, Moon, LogIn, LogOut, User } from "lucide-react";

export default function App() {
  // 1. Language settings
  const [currentLang, setCurrentLang] = useState<"ps" | "de" | "en">("ps");

  // 2. Active view screen state
  const [activeTab, setActiveTab] = useState<"lessons" | "coach" | "vocab" | "exam" | "progress" | "admin">("lessons");

  // 3. Theme switch (Light vs Dark)
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    return localStorage.getItem("academy_dark_mode") === "true";
  });

  // 4. Onboarding state
  const [isOnboardingDone, setIsOnboardingDone] = useState<boolean>(() => {
    return localStorage.getItem("academy_onboarding_completed") === "true";
  });

  // 5. Selected German Level (From A1 to B2)
  const [germanLevel, setGermanLevel] = useState<GermanLevel>(() => {
    return (localStorage.getItem("academy_german_level") as GermanLevel) || "A1";
  });

  // 6. Auth States
  const [accountEmail, setAccountEmail] = useState<string | null>(() => {
    return localStorage.getItem("academy_user_email");
  });
  const [isGuestUser, setIsGuestUser] = useState<boolean>(() => {
    return localStorage.getItem("academy_user_guest") === "true";
  });
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // 7. Gamified User Progress Records
  const [userStats, setUserStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem("academy_user_stats_v3");
    if (saved) return JSON.parse(saved);
    return {
      xp: 0,
      streak: 3, // starting streak to spark motivation
      lastActive: new Date().toISOString(),
      completedLessons: [],
      wordsLearned: [],
      listeningScore: 15,
      speakingScore: 10,
      readingScore: 20,
      writingScore: 8,
      downloadedLessons: [],
      notificationsActive: true
    };
  });

  // Persisting configurations
  useEffect(() => {
    localStorage.setItem("academy_dark_mode", String(isDarkMode));
    localStorage.setItem("academy_onboarding_completed", String(isOnboardingDone));
    localStorage.setItem("academy_german_level", germanLevel);
    localStorage.setItem("academy_user_stats_v3", JSON.stringify(userStats));
    if (accountEmail) {
      localStorage.setItem("academy_user_email", accountEmail);
    } else {
      localStorage.removeItem("academy_user_email");
    }
    localStorage.setItem("academy_user_guest", String(isGuestUser));
  }, [isDarkMode, isOnboardingDone, germanLevel, userStats, accountEmail, isGuestUser]);

  // Handle Level intake Completion
  const handleOnboardingComplete = (level: GermanLevel, isNew: boolean) => {
    setGermanLevel(level);
    setIsOnboardingDone(true);
    // Initialize stats
    setUserStats((prev) => ({
      ...prev,
      streak: 4,
      xp: 15,
    }));
  };

  // Logins
  const handleAuthSuccess = (email: string, isGuest: boolean) => {
    setAccountEmail(email);
    setIsGuestUser(isGuest);
  };

  const handleLogout = () => {
    setAccountEmail(null);
    setIsGuestUser(false);
    localStorage.removeItem("academy_user_email");
    // Trigger reset standard
    alert("Logged out of school database successfully.");
  };

  // Completing standard Duolingo level lessons
  const handleLessonComplete = (unitId: string, xpGained: number) => {
    setUserStats((prev) => {
      // Avoid duplicate completions of the exact same unit giving points
      const alreadyDone = prev.completedLessons.includes(unitId);
      const completions = alreadyDone ? prev.completedLessons : [...prev.completedLessons, unitId];
      const nextXp = prev.xp + xpGained;

      // Increment progress charts proportionally
      return {
        ...prev,
        xp: nextXp,
        completedLessons: completions,
        streak: alreadyDone ? prev.streak : prev.streak + 1,
        listeningScore: Math.min(prev.listeningScore + 7, 100),
        speakingScore: Math.min(prev.speakingScore + 8, 100),
        readingScore: Math.min(prev.readingScore + 5, 100),
        writingScore: Math.min(prev.writingScore + 10, 100)
      };
    });
  };

  const handleLevelFinishedFromExam = (level: string) => {
    setUserStats((prev) => ({
      ...prev,
      xp: prev.xp + 100, // Extra large bonus
      streak: prev.streak + 1,
      listeningScore: Math.min(prev.listeningScore + 15, 100),
      speakingScore: Math.min(prev.speakingScore + 15, 100),
      readingScore: Math.min(prev.readingScore + 15, 100),
      writingScore: Math.min(prev.writingScore + 15, 100)
    }));
  };

  const handleWordLearned = (wordId: string) => {
    setUserStats((prev) => {
      if (prev.wordsLearned.includes(wordId)) return prev;
      return {
        ...prev,
        wordsLearned: [...prev.wordsLearned, wordId],
        xp: prev.xp + 5, // Small vocabulary memorization reward
      };
    });
  };

  const handleResetProgress = () => {
    const confirm = window.confirm("Are you sure you want to reset your training statistics, level assessments, and achievements database?");
    if (confirm) {
      localStorage.removeItem("academy_user_stats_v3");
      localStorage.removeItem("academy_onboarding_completed");
      localStorage.removeItem("academy_german_level");
      setIsOnboardingDone(false);
      setGermanLevel("A1");
      setUserStats({
        xp: 0,
        streak: 3,
        lastActive: new Date().toISOString(),
        completedLessons: [],
        wordsLearned: [],
        listeningScore: 15,
        speakingScore: 10,
        readingScore: 20,
        writingScore: 8,
        downloadedLessons: [],
        notificationsActive: true
      });
    }
  };

  if (!isOnboardingDone) {
    return <Onboarding onComplete={handleOnboardingComplete} currentLang={currentLang} />;
  }

  // Text helpers translations for headers
  const textStrings = {
    ps: {
      lessonText: "کورس لوستونه",
      coachText: "د الماني AI ښوونکی",
      vocabText: "لغتنامې بانک",
      examText: "رسمي امتحانات",
      progressText: "ځانګړی فیډبک",
      adminText: "د ادارې تخته",
      registeredAs: "نومول شوې ایمیل:"
    },
    en: {
      lessonText: "Syllabus Maps",
      coachText: "Deutsch Coach AI",
      vocabText: "Vocab Bank",
      examText: "Mock Exams",
      progressText: "Analytics Progress",
      adminText: "Admin Portal",
      registeredAs: "Enrolled email:"
    },
    de: {
      lessonText: "Syllabus Pfad",
      coachText: "Deutsch-Coach AI",
      vocabText: "Wortschatz-Bank",
      examText: "Modellprüfungen",
      progressText: "Analyse-Bericht",
      adminText: "Admin-Bereich",
      registeredAs: "Studentenkonto:"
    }
  };

  const str = textStrings[currentLang];

  return (
    <div className={`min-h-screen relative flex flex-col transition-colors duration-300 ${isDarkMode ? "dark bg-zinc-950 text-zinc-100" : "bg-slate-50 text-slate-800"}`} id="academy-root-app">
      
      {/* Background dot grid pattern */}
      <div className="absolute inset-0 geometric-grid opacity-[0.035] dark:opacity-[0.05] pointer-events-none z-0" />
      
      {/* Dynamic auth modal overlay */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onSuccess={handleAuthSuccess}
        currentLang={currentLang}
      />

      {/* Main Header visual */}
      <header className="sticky top-0 z-30 bg-white border-b border-slate-200/80 shadow-xs dark:bg-zinc-900 dark:border-zinc-800/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between relative z-10">
          
          {/* Right header: Global branding with gold flame streak */}
          <div className="flex items-center gap-2">
            
            {/* Gamification Indicator info */}
            <div className="flex items-center gap-1 bg-orange-50 dark:bg-orange-950/20 text-orange-600 dark:text-orange-400 font-extrabold px-3 py-1.5 rounded-full text-xs">
              <Flame className="w-4.5 h-4.5 text-orange-500 fill-orange-500 animate-pulse" />
              <span>{userStats.streak} {currentLang === "ps" ? "ورځې" : "Days"}</span>
            </div>

            <div className="flex items-center gap-1 bg-yellow-50 dark:bg-yellow-950/20 text-yellow-600 dark:text-yellow-400 font-black px-3 py-1.5 rounded-full text-xs">
              <Sparkles className="w-4 h-4 fill-current text-yellow-500" />
              <span>{userStats.xp} XP</span>
            </div>

            <span className="bg-slate-100 dark:bg-zinc-800 dark:text-zinc-200 text-slate-800 text-[10px] uppercase font-black px-2.5 py-1.5 rounded-full">
              Level {germanLevel}
            </span>

          </div>

          {/* Center Brand Identity */}
          <div className="flex items-center gap-2">
            <span className="text-xl hidden md:inline">🇩🇪</span>
            <div className="w-8 h-8 bg-[#005BAC] text-white rounded-xl flex items-center justify-center font-black text-base shadow-sm">
              D
            </div>
            <span className="font-extrabold tracking-tight text-[#005BAC] dark:text-blue-400 text-sm md:text-base">
              Deutsch Pashto Academy
            </span>
          </div>

          {/* Left accessories (Auth account, Dark toggles, Language Selector) */}
          <div className="flex items-center gap-2">
            
            {/* Language dropdown */}
            <div className="relative group">
              <button
                className="py-1.5 px-2.5 bg-slate-50 border border-slate-200 dark:bg-zinc-800 dark:border-zinc-700 rounded-xl text-xs font-bold flex items-center gap-1 cursor-pointer"
                title="Select Language"
              >
                <Globe className="w-4 h-4 text-[#005BAC] dark:text-blue-400" />
                <span className="uppercase">{currentLang}</span>
              </button>
              <div className="absolute right-0 top-full mt-1 bg-white dark:bg-zinc-800 border border-slate-100 dark:border-zinc-700 rounded-xl shadow-xl p-1 w-24 hidden group-hover:block transition-all">
                <button
                  onClick={() => setCurrentLang("ps")}
                  className="w-full text-right px-3 py-1.5 rounded hover:bg-slate-50 dark:hover:bg-zinc-700 text-xs font-semibold block"
                >
                  پښتو (Default)
                </button>
                <button
                  onClick={() => setCurrentLang("de")}
                  className="w-full text-right px-3 py-1.5 rounded hover:bg-slate-50 dark:hover:bg-zinc-700 text-xs font-semibold block"
                >
                  Deutsch
                </button>
                <button
                  onClick={() => setCurrentLang("en")}
                  className="w-full text-right px-3 py-1.5 rounded hover:bg-slate-50 dark:hover:bg-zinc-700 text-xs font-semibold block"
                >
                  English
                </button>
              </div>
            </div>

            {/* Dark Mode toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 bg-slate-50 border border-slate-200 dark:bg-zinc-800 dark:border-zinc-700 text-slate-600 dark:text-zinc-200 rounded-xl hover:bg-slate-150 transition-all cursor-pointer"
              title="Light/Dark Mode"
            >
              {isDarkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
            </button>

            {/* User credentials launcher */}
            {accountEmail ? (
              <div className="relative group">
                <button
                  className="p-2 bg-blue-50 border border-blue-200 dark:bg-blue-900/10 dark:border-blue-800 text-[#005BAC] rounded-xl flex items-center justify-center cursor-pointer"
                  title="Your Profile"
                >
                  <User className="w-4.5 h-4.5" />
                </button>
                <div className="absolute left-0 top-full mt-1 bg-white dark:bg-zinc-800 border border-slate-100 dark:border-zinc-700 rounded-2xl shadow-2xl p-4 w-60 hidden group-hover:block text-right transition-all">
                  <p className="text-[10px] text-slate-400 font-bold uppercase">{str.registeredAs}</p>
                  <p className="text-xs text-slate-800 dark:text-zinc-200 font-extrabold truncate mt-0.5" dir="ltr">{accountEmail}</p>
                  <hr className="my-2 border-slate-50 dark:border-zinc-700" />
                  <button
                    onClick={handleLogout}
                    className="w-full py-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-lg text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>وتل (Log Out)</span>
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setIsAuthOpen(true)}
                className="py-1.5 px-3 bg-[#005BAC] hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1 shadow-sm cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span className="hidden md:inline">ګروپ ته راننوځئ</span>
              </button>
            )}

          </div>

        </div>
      </header>

      {/* Main tab display layout controller */}
      <main className="flex-1">
        {activeTab === "lessons" && (
          <LessonsTab
            currentLevel={germanLevel}
            onLevelChange={setGermanLevel}
            stats={userStats}
            onLessonComplete={handleLessonComplete}
            currentLang={currentLang}
          />
        )}

        {activeTab === "coach" && (
          <AICoachTab currentLang={currentLang} />
        )}

        {activeTab === "vocab" && (
          <VocabularyTab
            currentLang={currentLang}
            onWordLearned={handleWordLearned}
          />
        )}

        {activeTab === "exam" && (
          <ExamPrepTab
            currentLang={currentLang}
            onLevelComplete={handleLevelFinishedFromExam}
          />
        )}

        {activeTab === "progress" && (
          <ProgressTab
            stats={userStats}
            currentLang={currentLang}
            onResetProgress={handleResetProgress}
          />
        )}

        {activeTab === "admin" && (
          <AdminPanelTab currentLang={currentLang} />
        )}
      </main>

      {/* Mobile/Desktop sticky navigation bar footer */}
      <footer className="bg-white border-t border-slate-150/80 sticky bottom-0 z-30 shadow-md dark:bg-zinc-900 dark:border-zinc-800">
        <div className="max-w-4xl mx-auto px-4 flex justify-between items-center h-16">
          
          <button
            onClick={() => setActiveTab("lessons")}
            className={`flex-1 flex flex-col items-center justify-center h-full transition-all cursor-pointer ${
              activeTab === "lessons" ? "text-[#005BAC] dark:text-blue-500 font-extrabold" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <BookOpen className="w-5 h-5 mb-0.5" />
            <span className="text-[10px]">{str.lessonText}</span>
          </button>

          <button
            onClick={() => setActiveTab("coach")}
            className={`flex-1 flex flex-col items-center justify-center h-full transition-all cursor-pointer ${
              activeTab === "coach" ? "text-[#005BAC] dark:text-blue-500 font-extrabold" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <Bot className="w-5 h-5 mb-0.5" />
            <span className="text-[10px]">{str.coachText}</span>
          </button>

          <button
            onClick={() => setActiveTab("vocab")}
            className={`flex-1 flex flex-col items-center justify-center h-full transition-all cursor-pointer ${
              activeTab === "vocab" ? "text-[#005BAC] dark:text-blue-500 font-extrabold" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <Layers className="w-5 h-5 mb-0.5" />
            <span className="text-[10px]">{str.vocabText}</span>
          </button>

          <button
            onClick={() => setActiveTab("exam")}
            className={`flex-1 flex flex-col items-center justify-center h-full transition-all cursor-pointer ${
              activeTab === "exam" ? "text-[#005BAC] dark:text-blue-500 font-extrabold" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <Trophy className="w-5 h-5 mb-0.5" />
            <span className="text-[10px]">{str.examText}</span>
          </button>

          <button
            onClick={() => setActiveTab("progress")}
            className={`flex-1 flex flex-col items-center justify-center h-full transition-all cursor-pointer ${
              activeTab === "progress" ? "text-[#005BAC] dark:text-blue-500 font-extrabold" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <BarChart3 className="w-5 h-5 mb-0.5" />
            <span className="text-[10px]">{str.progressText}</span>
          </button>

          <button
            onClick={() => setActiveTab("admin")}
            className={`flex-1 flex flex-col items-center justify-center h-full transition-all cursor-pointer ${
              activeTab === "admin" ? "text-[#005BAC] dark:text-blue-500 font-extrabold" : "text-slate-400 hover:text-slate-600"
            }`}
          >
            <Shield className="w-5 h-5 mb-0.5" />
            <span className="text-[10px]">{str.adminText}</span>
          </button>

        </div>
      </footer>

    </div>
  );
}
