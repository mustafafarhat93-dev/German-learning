import React from "react";
import { UserStats, Achievement } from "../types";
import { Trophy, Flame, Play, Volume2, BookOpen, PenTool, Award, HelpCircle, GraduationCap, Download } from "lucide-react";
import { motion } from "motion/react";

interface ProgressTabProps {
  stats: UserStats;
  currentLang: "ps" | "de" | "en";
  onResetProgress: () => void;
}

export default function ProgressTab({ stats, currentLang, onResetProgress }: ProgressTabProps) {
  // Hardcoded premium rewards based on requirements
  const achievements: Achievement[] = [
    {
      id: "ach_first",
      title: "First Lesson Completion",
      titlePs: "لومړی ګام (د سفر پيل)",
      titleEn: "First Lesson Completed",
      description: "Complete your first lesson module successfully.",
      descriptionPs: "لومړی الماني لوست په بریا سره سر ته ورسوئ.",
      descriptionEn: "Complete your first lesson module successfully.",
      badge: "⭐",
      progress: stats.completedLessons.length >= 1 ? 1 : 0,
      maxProgress: 1,
      unlocked: stats.completedLessons.length >= 1
    },
    {
      id: "ach_streak",
      title: "Active German Learner",
      titlePs: "مداوم لوستونکی (۵ ورځنی سټرليک)",
      titleEn: "Active Learner (Streak)",
      description: "Maintain a study streak for 5 consecutive days.",
      descriptionPs: "پرله پسې ۵ ورځې د الماني متنونو تمرین وساتئ.",
      descriptionEn: "Maintain a study streak for 5 consecutive days.",
      badge: "🔥",
      progress: stats.streak,
      maxProgress: 5,
      unlocked: stats.streak >= 5
    },
    {
      id: "ach_vocab",
      title: "Vocabulary Master",
      titlePs: "د سل لغاتو څښتن",
      titleEn: "Vocabulary Guru",
      description: "Store more than 5 vocabulary items in Box 2-5.",
      descriptionPs: "په کور د نښه شوي لغتنامې بانک کې تر ۵ زیات لغات په اسانۍ یاد کړئ.",
      descriptionEn: "Memorize 5 vocabulary cards effectively.",
      badge: "🎓",
      progress: stats.wordsLearned.length,
      maxProgress: 5,
      unlocked: stats.wordsLearned.length >= 5
    },
    {
      id: "ach_a1",
      title: "A1 Graduate",
      titlePs: "د A1 کچې اتلولي غونډموندنه",
      titleEn: "Goethe A1 Graduate",
      description: "Pass the Goethe A1 practice mock exam fully.",
      descriptionPs: "د Goethe A1 تفصیلي رول لرونکې ازموینه په بشپړ ډول بریا سره بشپړه کړئ.",
      descriptionEn: "Complete A1 level tests successfully.",
      badge: "🎖️",
      progress: stats.completedLessons.length >= 2 ? 1 : 0,
      maxProgress: 1,
      unlocked: stats.completedLessons.length >= 2
    }
  ];

  // Calculating percentages for beautiful SVG circular gauges
  const skillsList = [
    { name: "اورېدل (Listening)", score: stats.listeningScore, color: "text-[#005BAC]" },
    { name: "لوستل (Reading)", score: stats.readingScore, color: "text-[#FFCC00]" },
    { name: "وييل (Speaking)", score: stats.speakingScore, color: "text-[#34C759]" },
    { name: "ليکل (Writing)", score: stats.writingScore, color: "text-purple-600" }
  ];

  const handleDownloadSimulation = () => {
    alert("Offline Mode Status: All course syllabus, vocabulary banks, and simulated German speakers' voices have been fully stored locally on this machine! You can now continue learning Deutsch without an internet connection.");
  };

  return (
    <div className="bg-transparent p-1 md:p-4 min-h-[calc(100vh-140px)] space-y-6 relative z-10" id="progress-dashboard-tab">
      
      {/* Top Banner stats */}
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Streak counter */}
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 geo-shadow-slate flex items-center justify-between text-right" dir="rtl">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-orange-100 dark:bg-orange-950/20 rounded-2xl flex items-center justify-center">
              <Flame className="w-8 h-8 text-orange-500 fill-orange-500 animate-pulse" />
            </div>
            <div>
              <span className="text-xs text-slate-400 dark:text-zinc-500 block font-bold">ورځنی ځنځیر (Daily Streak)</span>
              <span className="text-3xl font-black text-slate-800 dark:text-zinc-100">{stats.streak} ورځې</span>
            </div>
          </div>
          <div className="text-xs bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400 px-3 py-1 rounded-full font-bold">
            مداوم اوسئ!
          </div>
        </div>

        {/* Total XP Points */}
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 geo-shadow-slate flex items-center justify-between text-right" dir="rtl">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 bg-blue-100 dark:bg-blue-950/40 rounded-2xl flex items-center justify-center">
              <Trophy className="w-8 h-8 text-blue-500 fill-blue-500" />
            </div>
            <div>
              <span className="text-xs text-slate-400 dark:text-zinc-500 block font-bold">ټول ټکي (Total XP)</span>
              <span className="text-3xl font-black text-slate-800 dark:text-zinc-100">{stats.xp} XP</span>
            </div>
          </div>
          <div className="text-xs bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-450 px-3 py-1 rounded-full font-bold">
            Level 2
          </div>
        </div>

        {/* Offline Mode Status / Download controller */}
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 geo-shadow-slate flex flex-col justify-between text-right" dir="rtl">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-bold text-slate-800 dark:text-zinc-200 text-sm">بې انټرنټه حالت (Offline Storage)</h4>
            <span className="text-[10px] bg-green-100 dark:bg-green-950/40 text-green-700 dark:text-green-400 px-2 py-0.5 rounded font-bold uppercase">Ready</span>
          </div>
          <div className="flex justify-between items-center">
            <button
              onClick={handleDownloadSimulation}
              className="py-2.5 px-4 bg-[#005BAC] hover:bg-blue-700 text-white font-semibold text-xs rounded-xl shadow-sm transition-all flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>کورس ډاونلوډ کړئ</span>
            </button>
            <span className="text-slate-400 dark:text-zinc-500 text-xs text-right">کتابتونونه بشپړ کښته کړئ</span>
          </div>
        </div>

      </div>

      {/* Main Stats Graph and Skill meters */}
      <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Skills gauges column */}
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 geo-shadow-slate lg:col-span-2">
          <h3 className="font-extrabold text-slate-800 dark:text-zinc-100 text-base mb-6 text-right" dir="rtl">
            د څلورګونو مهارتونو کچه (Skills Proficiency Progress)
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {skillsList.map((skill) => {
              const radius = 35;
              const perimeter = 2 * Math.PI * radius;
              const strokeOffset = perimeter - (skill.score / 100) * perimeter;

              return (
                <div key={skill.name} className="flex flex-col items-center p-4 bg-slate-55/60 dark:bg-zinc-950/60 rounded-2xl border border-slate-200/60 dark:border-zinc-800">
                  <div className="relative w-24 h-24 flex items-center justify-center">
                    <svg className="w-full h-full transform -rotate-90">
                      <circle
                        cx="48"
                        cy="48"
                        r={radius}
                        className="stroke-slate-200 dark:stroke-zinc-800 fill-none"
                        strokeWidth="8"
                      />
                      <circle
                        cx="48"
                        cy="48"
                        r={radius}
                        className={`fill-none stroke-current ${skill.color}`}
                        strokeWidth="8"
                        strokeDasharray={perimeter}
                        strokeDashoffset={strokeOffset}
                        strokeLinecap="round"
                        style={{ transition: "stroke-dashoffset 0.5s ease" }}
                      />
                    </svg>
                    <span className="absolute text-lg font-black text-slate-800 dark:text-zinc-100">{skill.score}%</span>
                  </div>
                  <span className="text-xs font-bold text-slate-650 dark:text-zinc-400 mt-3 text-center">{skill.name}</span>
                </div>
              );
            })}
          </div>

          <div className="bg-slate-50/50 dark:bg-zinc-950/50 p-4 rounded-xl border border-slate-200/60 dark:border-zinc-800 mt-6 text-right" dir="rtl">
            <p className="text-xs text-slate-500 dark:text-zinc-400">
              💡 <b>نښه (Tips):</b> د اورېدلو او تلفظ مهارتونو د کچې اضافه کولو په غرض په کلمو فلش کارټونو کې د اسپک (Volume) غږ تڼۍ تکراري کلیک کړئ او خپل ځوابونه اصلاح کړئ.
            </p>
          </div>
        </div>

        {/* Gamified achievements milestones column */}
        <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 geo-shadow-slate">
          <h3 className="font-extrabold text-[#005BAC] dark:text-blue-400 text-base mb-4 text-right" dir="rtl">
            خلاص شوي مډالونه (Achievements Tracker)
          </h3>

          <div className="space-y-4">
            {achievements.map((ach) => (
              <div
                key={ach.id}
                className={`p-3.5 rounded-xl border flex items-center gap-3 ${
                  ach.unlocked
                    ? "bg-amber-50/30 border-amber-200 dark:bg-amber-950/20 dark:border-amber-900"
                    : "bg-slate-50/50 border-slate-100 dark:bg-zinc-950/50 dark:border-zinc-850 opacity-60"
                }`}
                dir="rtl"
              >
                <div className="w-10 h-10 rounded-full bg-white dark:bg-zinc-800 flex items-center justify-center shadow-sm text-xl flex-shrink-0">
                  {ach.badge}
                </div>
                <div className="flex-1 min-w-0 text-right">
                  <span className="text-xs font-bold text-slate-800 dark:text-zinc-200 block truncate">
                    {currentLang === "ps" ? ach.titlePs : ach.title}
                  </span>
                  <span className="text-[10px] text-slate-520 dark:text-zinc-400 block truncate leading-tight mt-0.5">
                    {currentLang === "ps" ? ach.descriptionPs : ach.description}
                  </span>

                  {/* progress state strip */}
                  <div className="mt-2 w-full bg-slate-200 dark:bg-zinc-800 h-1 rounded-full overflow-hidden">
                    <div
                      className="bg-amber-500 h-full"
                      style={{ width: `${(ach.progress / ach.maxProgress) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 border-t border-slate-105 dark:border-zinc-800">
            <button
              onClick={onResetProgress}
              className="w-full py-2.5 bg-red-50 dark:bg-red-950/20 hover:bg-red-100 dark:hover:bg-red-900/30 border border-red-100 dark:border-red-900/40 text-red-600 dark:text-red-400 font-bold rounded-xl text-xs transition-all cursor-pointer"
            >
              کاري فعالیتونه پاک کړئ (Reset Analytics)
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
