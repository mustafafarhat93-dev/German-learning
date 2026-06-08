import React, { useState } from "react";
import { PlusCircle, Database, Users, Shield, BookOpen, BarChart3, Star, AlertCircle, CheckCircle } from "lucide-react";
import { VocabularyItem } from "../types";
import { INITIAL_VOCABULARY } from "../data/vocabulary";

interface AdminPanelTabProps {
  currentLang: "ps" | "de" | "en";
}

export default function AdminPanelTab({ currentLang }: AdminPanelTabProps) {
  const [activeSubTab, setActiveSubTab] = useState<"syllabus" | "analytics" | "users">("syllabus");

  // State for creating a lesson / vocab item
  const [newWord, setNewWord] = useState("");
  const [newTranslation, setNewTranslation] = useState("");
  const [newPronunciation, setNewPronunciation] = useState("");
  const [newExample, setNewExample] = useState("");
  const [newExampleTranslation, setNewExampleTranslation] = useState("");
  const [newCategory, setNewCategory] = useState("Family");
  const [successMsg, setSuccessMsg] = useState("");

  const handleCreateWord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord || !newTranslation || !newPronunciation) {
      alert("Please fill in key Word, Translation, and Pronunciation fields.");
      return;
    }

    // Save into localStorage
    const saved = localStorage.getItem("academy_vocab_v1");
    const currentList: VocabularyItem[] = saved ? JSON.parse(saved) : INITIAL_VOCABULARY;

    const newItem: VocabularyItem = {
      id: `custom_${Date.now()}`,
      word: newWord,
      translation: newTranslation,
      pronunciation: newPronunciation,
      example: newExample || "Ich lerne Deutsch.",
      exampleTranslation: newExampleTranslation || "زه الماني زده کوم.",
      category: newCategory,
      box: 1
    };

    localStorage.setItem("academy_vocab_v1", JSON.stringify([newItem, ...currentList]));

    setNewWord("");
    setNewTranslation("");
    setNewPronunciation("");
    setNewExample("");
    setNewExampleTranslation("");
    setSuccessMsg(`Word '${newItem.word}' successfully created & published into the active Vocabulary Bank!`);
    setTimeout(() => setSuccessMsg(""), 3500);
  };

  const usersMock = [
    { name: "Mustafa Pashto", email: "mustafafarhat67@gmail.com", level: "B1", registered: "June 2026", status: "Premium Pro", xp: 1240 },
    { name: "Zarghuna Shinwari", email: "zarghuna.sh@live.com", level: "A1", registered: "May 2026", status: "Guest Student", xp: 350 },
    { name: "Jan Mohammad", email: "jan.germany@academy.de", level: "A2", registered: "April 2026", status: "Free Tier", xp: 820 },
    { name: "Ahmad Kakar", email: "kaka.ahmad@gmail.com", level: "B2", registered: "March 2026", status: "Premium Pro", xp: 2150 },
  ];

  const subCategories = ["Family", "Travel", "Food", "Work", "School", "Health", "Government", "Banking"];

  return (
    <div className="bg-transparent p-1 md:p-4 min-h-[calc(100vh-140px)] flex flex-col relative z-10" id="admin-panel-dashboard">
      
      {/* Top control bar */}
      <div className="w-full max-w-6xl mx-auto bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 geo-shadow-slate mb-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 text-right md:order-2" dir="rtl">
          <div className="w-12 h-12 bg-slate-900 dark:bg-zinc-800 rounded-xl flex items-center justify-center">
            <Shield className="w-6 h-6 text-[#FFCC00]" />
          </div>
          <div>
            <h3 className="font-extrabold text-slate-800 dark:text-zinc-100 text-base">د اداری کنټرول تخته (Admin Console)</h3>
            <p className="text-slate-500 dark:text-zinc-400 text-xs">کورسونه سمبال کړئ، نوي لغاتونه جوړ کړئ او ډیټابیس وڅارئ</p>
          </div>
        </div>

        <div className="flex gap-2 w-full md:w-auto md:order-1">
          <button
            onClick={() => setActiveSubTab("syllabus")}
            className={`flex-1 md:flex-none py-2 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === "syllabus" ? "bg-slate-900 dark:bg-zinc-950 text-white" : "bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-750 text-slate-600 dark:text-zinc-300"
            }`}
          >
            Syllabus builder
          </button>
          <button
            onClick={() => setActiveSubTab("analytics")}
            className={`flex-1 md:flex-none py-2 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === "analytics" ? "bg-slate-900 dark:bg-zinc-950 text-white" : "bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-750 text-slate-600 dark:text-zinc-300"
            }`}
          >
            Live Analytics
          </button>
          <button
            onClick={() => setActiveSubTab("users")}
            className={`flex-1 md:flex-none py-2 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeSubTab === "users" ? "bg-slate-900 dark:bg-zinc-950 text-white" : "bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-750 text-slate-600 dark:text-zinc-300"
            }`}
          >
            Assess students
          </button>
        </div>
      </div>

      <div className="w-full max-w-6xl mx-auto flex-1 flex flex-col bg-white rounded-2xl border border-slate-100 p-6 shadow-sm">
        
        {activeSubTab === "syllabus" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Adding item form */}
            <form onSubmit={handleCreateWord} className="space-y-4 md:col-span-2 text-right" dir="rtl">
              <h4 className="font-extrabold text-slate-800 text-base mb-4 flex items-center justify-end gap-1.5 border-b border-slate-50 pb-2">
                <span>نوی لغات کلمې زېرمه کول (Publish Vocabulary Card)</span>
                <PlusCircle className="w-5 h-5 text-[#005BAC]" />
              </h4>

              {successMsg && (
                <div className="bg-green-50 text-green-700 p-4 rounded-xl border border-green-200 text-xs font-bold flex items-center gap-1.5 justify-end">
                  <span>{successMsg}</span>
                  <CheckCircle className="w-4 h-4" />
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">کلمه په الماني کې (German word)</label>
                  <input
                    type="text"
                    required
                    placeholder="z.B. der Bahnhof"
                    value={newWord}
                    onChange={(e) => setNewWord(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 outline-none text-left font-sans"
                    dir="ltr"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">پښتو ژباړه (Pashto translation)</label>
                  <input
                    type="text"
                    required
                    placeholder="د اورګاډي تمځی"
                    value={newTranslation}
                    onChange={(e) => setNewTranslation(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">د کلمې کټګوري (Topic Category)</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm bg-white"
                  >
                    {subCategories.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 mb-1">تلفظ لارښود (Romanized Pronunciation)</label>
                  <input
                    type="text"
                    required
                    placeholder="dare bahn-hof"
                    value={newPronunciation}
                    onChange={(e) => setNewPronunciation(e.target.value)}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">المانی مثال (Example sentence)</label>
                <input
                  type="text"
                  placeholder="Der Zug kommt pünktlich an."
                  value={newExample}
                  onChange={(e) => setNewExample(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 outline-none text-left font-sans"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1">د مثال ژباړه په پښتو (Example Translation)</label>
                <input
                  type="text"
                  placeholder="اورګاډی په سم وخت رارسیږي."
                  value={newExampleTranslation}
                  onChange={(e) => setNewExampleTranslation(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm text-slate-800 outline-none"
                />
              </div>

              <div className="pt-4 text-left">
                <button
                  type="submit"
                  className="py-3 px-6 bg-slate-950 hover:bg-black text-white font-bold rounded-xl text-xs shadow transition-all cursor-pointer inline-flex items-center gap-1"
                >
                  <Database className="w-4 h-4" />
                  <span>بانک کې خوندي کړئ (Publish Card)</span>
                </button>
              </div>
            </form>

            {/* Sidebar guideline */}
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex flex-col justify-between">
              <div>
                <span className="text-xl">👩‍🏫</span>
                <h4 className="font-extrabold text-slate-800 text-sm mt-3">استادانو ته لنډ لارښود:</h4>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  دلته جوړ شوي نوي لغات په سمدستي ډول د کلمو بانک کې ځای پر ځای کیږي او شاګردان کولای شي د spaced repetition له مخې ورڅخه زده کړه وکړي.
                </p>
              </div>
              <div className="bg-amber-50 rounded-xl p-3 border border-amber-200 text-[10px] text-slate-600 flex items-start gap-1.5 mt-6">
                <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>دا لغتونه به په بېلا بېلو ازموینو کې هم د سوالونو په کچه شاګردانو ته ښودل کیږي.</span>
              </div>
            </div>

          </div>
        )}

        {activeSubTab === "analytics" && (
          <div className="space-y-6">
            <h4 className="font-extrabold text-slate-800 text-base mb-4 flex items-center gap-1.5 border-b border-slate-100 pb-2 justify-end" dir="rtl">
              <span>فعلي کاروونکو شمېر او احصائیه (Global Dashboard Analytics)</span>
              <BarChart3 className="w-5 h-5 text-[#005BAC]" />
            </h4>

            {/* Diagnostics Stats grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-right" dir="rtl">
              <div className="p-5 bg-blue-50/40 rounded-2xl border border-blue-100">
                <span className="text-[10px] text-[#005BAC] font-bold block uppercase">ټول شاګردان</span>
                <span className="text-3xl font-black text-slate-800 block mt-1">45.2K</span>
                <p className="text-[9px] text-slate-400 mt-1">۱۵٪ زیاتوالی روان میاشت کې</p>
              </div>
              <div className="p-5 bg-emerald-50/40 rounded-2xl border border-emerald-100">
                <span className="text-[10px] text-emerald-700 font-bold block uppercase">میاشتنی عاید</span>
                <span className="text-3xl font-black text-slate-800 block mt-1">$42,500</span>
                <p className="text-[9px] text-slate-400 mt-1">تادیه شوي ګډونوال لخوا</p>
              </div>
              <div className="p-5 bg-yellow-50/40 rounded-2xl border border-yellow-100">
                <span className="text-[10px] text-amber-800 font-bold block uppercase">Premium Pro شرح</span>
                <span className="text-3xl font-black text-slate-800 block mt-1">42%</span>
                <p className="text-[10px] text-slate-400 mt-1">د خاوندانو فیصدۍ کچه</p>
              </div>
              <div className="p-5 bg-purple-50/50 rounded-2xl border border-purple-100">
                <span className="text-[10px] text-purple-700 font-bold block uppercase">سفارت مرکې چمتوالی کچه</span>
                <span className="text-3xl font-black text-slate-800 block mt-1">88%</span>
                <p className="text-[9px] text-slate-400 mt-1">محصلینو بریالي شوي سلنه</p>
              </div>
            </div>

            {/* Analytics Visual Chart simulated inside standard responsive layout */}
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <div className="flex items-center justify-between mb-6">
                <span className="text-[10px] text-slate-400 max-w-xs text-left leading-relaxed">
                  Real-time analytics showing week-over-week growth of Goethe B1/B2 enrollment rates in Pashto Academy.
                </span>
                <h4 className="font-extrabold text-slate-800 text-sm">د امتحاناتو غوښتنه (Weekly Course Enrollment)</h4>
              </div>

              {/* simulated bar plot */}
              <div className="h-64 flex items-end justify-between gap-2 pt-6 border-b border-slate-200">
                <div className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-[#005BAC]/25 hover:bg-[#005BAC] transition-all rounded-t-lg h-32"></div>
                  <span className="text-[10px] text-slate-500 font-bold mt-2">Week 1</span>
                </div>
                <div className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-[#005BAC]/45 hover:bg-[#005BAC] transition-all rounded-t-lg h-44"></div>
                  <span className="text-[10px] text-slate-500 font-bold mt-2">Week 2</span>
                </div>
                <div className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-[#005BAC]/60 hover:bg-[#005BAC] transition-all rounded-t-lg h-36"></div>
                  <span className="text-[10px] text-slate-500 font-bold mt-2">Week 3</span>
                </div>
                <div className="flex-1 flex flex-col items-center">
                  <div className="w-full bg-[#005BAC]/80 hover:bg-[#005BAC] transition-all rounded-t-lg h-52"></div>
                  <span className="text-[10px] text-slate-500 font-bold mt-2">Week 4</span>
                </div>
                <div className="flex-1 flex flex-col items-center animate-pulse">
                  <div className="w-full bg-[#005BAC] rounded-t-lg h-60"></div>
                  <span className="text-[10px] text-slate-600 font-black mt-2">Week 5 🔥</span>
                </div>
              </div>
            </div>

          </div>
        )}

        {activeSubTab === "users" && (
          <div className="space-y-4">
            <h4 className="font-extrabold text-slate-800 text-base flex items-center justify-end gap-1.5 border-b border-slate-100 pb-2 mb-4">
              <span>شاګردان او تعلیمی کچه (Student Enrollment Portal)</span>
              <Users className="w-5 h-5 text-[#005BAC]" />
            </h4>

            {/* Students roster Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-100" dir="rtl">
              <table className="w-full text-right text-xs">
                <thead className="bg-[#005BAC] text-white">
                  <tr>
                    <th className="p-3">شاګرد نوم</th>
                    <th className="p-3">بریښنالیک</th>
                    <th className="p-3">د جرمني درجه (Level)</th>
                    <th className="p-3">ګډون کچه (Status)</th>
                    <th className="p-3">ټول ټکي (Gain XP)</th>
                    <th className="p-3">د غړیتوب تاریخ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-medium text-slate-600">
                  {usersMock.map((u, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="p-3 text-slate-800 font-bold">{u.name}</td>
                      <td className="p-3 font-mono text-slate-500">{u.email}</td>
                      <td className="p-3 font-bold text-slate-900">{u.level}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          u.status === "Premium Pro" ? "bg-amber-100 text-amber-700" : "bg-slate-100 text-slate-500"
                        }`}>{u.status}</span>
                      </td>
                      <td className="p-3 font-bold text-slate-800">{u.xp} XP</td>
                      <td className="p-3">{u.registered}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
