import React, { useState, useEffect } from "react";
import { PracticeExam } from "../types";
import { EXAM_DATA } from "../data/exams";
import { Timer, Trophy, ShieldCheck, HelpCircle, ArrowLeft, CheckCircle, AlertOctagon, Headphones } from "lucide-react";
import { motion } from "motion/react";

interface ExamPrepTabProps {
  currentLang: "ps" | "de" | "en";
  onLevelComplete: (level: string) => void;
}

export default function ExamPrepTab({ currentLang, onLevelComplete }: ExamPrepTabProps) {
  const [selectedExam, setSelectedExam] = useState<PracticeExam | null>(null);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [savedAnswers, setSavedAnswers] = useState<Record<string, string>>({});
  const [isExamCompleted, setIsExamCompleted] = useState(false);

  // Timer states
  const [timeLeft, setTimeLeft] = useState(0);
  const [timerIntervalId, setTimerIntervalId] = useState<any>(null);

  useEffect(() => {
    if (selectedExam && !isExamCompleted) {
      setTimeLeft(selectedExam.durationMinutes * 60);
      const interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(interval);
            handleFinishExam();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      setTimerIntervalId(interval);
      return () => clearInterval(interval);
    }
  }, [selectedExam, isExamCompleted]);

  const handleStartExam = (exam: PracticeExam) => {
    setSelectedExam(exam);
    setCurrentQuestionIdx(0);
    setSelectedAnswer(null);
    setSavedAnswers({});
    setIsExamCompleted(false);
  };

  const handleSelectOption = (option: string) => {
    if (selectedAnswer !== null) return; // Answer already locked for this viewing
    setSelectedAnswer(option);
    setSavedAnswers((prev) => ({
      ...prev,
      [selectedExam!.questions[currentQuestionIdx].id]: option,
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx < selectedExam!.questions.length - 1) {
      setCurrentQuestionIdx((prev) => prev + 1);
      setSelectedAnswer(null);
    } else {
      handleFinishExam();
    }
  };

  const handleFinishExam = () => {
    clearInterval(timerIntervalId);
    setIsExamCompleted(true);
    // Grade exam and count successes
    let correctCount = 0;
    selectedExam!.questions.forEach((q) => {
      if (savedAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const percent = (correctCount / selectedExam!.questions.length) * 105; // Weighted
    if (percent >= 60) {
      onLevelComplete(selectedExam!.level);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const speakGerman = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const ut = new SpeechSynthesisUtterance(text);
      ut.lang = "de-DE";
      window.speechSynthesis.speak(ut);
    }
  };

  return (
    <div className="bg-slate-50 p-1 md:p-4 min-h-[calc(100vh-140px)] flex flex-col" id="exam-prep-tab">
      
      {!selectedExam ? (
        // Catalog lists
        <div className="w-full max-w-5xl mx-auto space-y-6 relative z-10">
          <div className="bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 geo-shadow-slate text-right" dir="rtl">
            <h3 className="font-extrabold text-slate-800 dark:text-zinc-100 text-lg flex items-center gap-2 justify-end">
              <span>Goethe & TELC رسمي ازموینې اړوندې مرستندویه اډاڼې</span>
              <Trophy className="w-6 h-6 text-[#FFCC00]" />
            </h3>
            <p className="text-slate-505 dark:text-zinc-400 text-xs mt-2 leading-relaxed">
              تاسو کولی شئ لاندې کچو پورې موندل شوې نمونوي او رسمي ازموینې په خپل وخت بشپړ کړئ ترڅو د سفارت یا نور ادارو رسمي امتحان ته چمتو شئ.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EXAM_DATA.map((exam) => (
              <div
                key={exam.id}
                className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 geo-shadow-slate flex flex-col justify-between hover:border-[#005BAC] dark:hover:border-blue-500 transition-all text-right"
                dir="rtl"
              >
                <div>
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-[10px] font-bold text-[#005BAC] dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40 px-2.5 py-0.5 rounded-full uppercase">
                      {exam.examType} Certificate
                    </span>
                    <span className="bg-[#FFCC00] text-slate-900 font-extrabold px-2.5 py-0.5 rounded text-xs">
                      {exam.level}
                    </span>
                  </div>
                  <h4 className="font-extrabold text-slate-800 dark:text-zinc-100 text-base" dir="ltr">{exam.title}</h4>
                  <p className="text-xs text-slate-400 dark:text-zinc-500 mt-1 leading-relaxed">
                    دا ازموینه کې د لوستلو (Reading)، اوریدلو (Listening) او لیکلو برخې شامل دي او الماني ته ريښتنې کچه ازمويي.
                  </p>
                </div>

                <div className="mt-6 flex justify-between items-center pt-4 border-t border-slate-100 dark:border-zinc-800">
                  <div className="flex items-center gap-1.5 text-slate-500 dark:text-zinc-405 text-xs">
                    <Timer className="w-4 h-4 text-slate-400" />
                    <span>{exam.durationMinutes} دقیقې چټکتیا (Timed)</span>
                  </div>
                  <button
                    onClick={() => handleStartExam(exam)}
                    className="py-2.5 px-4 bg-[#005BAC] hover:bg-blue-700 text-white font-bold rounded-xl text-xs shadow-sm transition-all active:scale-95 cursor-pointer"
                  >
                    شروع کول 🚀
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // Active exam wizard
        <div className="w-full max-w-3xl mx-auto bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden flex flex-col">
          
          {/* Active Exam Header */}
          <div className="bg-slate-900 text-white p-4 flex justify-between items-center">
            <button
              onClick={() => setSelectedExam(null)}
              className="flex items-center gap-1 bg-white/10 hover:bg-white/20 p-2 rounded-xl text-xs font-bold transition-all"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>وتل (Back)</span>
            </button>
            <div className="text-center">
              <h4 className="font-extrabold text-sm tracking-tight">{selectedExam.title}</h4>
              <p className="text-[9px] text-zinc-300 uppercase font-mono">Goethe/TELC Standard Grading active</p>
            </div>
            <div className="flex items-center gap-2 bg-red-600 px-3 py-1.5 rounded-xl font-mono text-xs font-bold font-semibold">
              <Timer className="w-4 h-4 animate-pulse" />
              <span>{formatTime(timeLeft)}</span>
            </div>
          </div>

          {!isExamCompleted ? (
            // Quiz progress interface
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                {/* Section title & progression bar */}
                <div className="flex justify-between items-center mb-4">
                  <span className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full font-bold">
                    Section: {selectedExam.questions[currentQuestionIdx].section}
                  </span>
                  <span className="text-xs font-bold text-slate-400">
                    Question {currentQuestionIdx + 1} / {selectedExam.questions.length}
                  </span>
                </div>

                <div className="w-full bg-slate-100 h-1.5 rounded-full mb-6 overflow-hidden">
                  <div
                    className="bg-[#005BAC] h-full transition-all duration-300"
                    style={{ width: `${((currentQuestionIdx + 1) / selectedExam.questions.length) * 100}%` }}
                  ></div>
                </div>

                {/* Question display */}
                <div className="bg-slate-50/50 p-5 rounded-2xl mb-6 border border-slate-100 text-right" dir="rtl">
                  {selectedExam.questions[currentQuestionIdx].audioPrompt && (
                    <div className="flex justify-start mb-3" dir="ltr">
                      <button
                        onClick={() => speakGerman(selectedExam.questions[currentQuestionIdx].audioPrompt!)}
                        className="py-2 px-4 bg-[#005BAC] text-white rounded-xl hover:bg-blue-700 text-xs font-semibold flex items-center gap-2 cursor-pointer"
                      >
                        <Headphones className="w-4 h-4" />
                        <span>اورېدنه (Play Audio)</span>
                      </button>
                    </div>
                  )}
                  <h4 className="font-extrabold text-slate-800 text-base mb-2">
                    {selectedExam.questions[currentQuestionIdx].question}
                  </h4>
                  <p className="text-slate-500 font-medium text-xs">
                    {selectedExam.questions[currentQuestionIdx].questionPs}
                  </p>
                </div>

                {/* Multiple choices */}
                <div className="space-y-3" dir="rtl">
                  {selectedExam.questions[currentQuestionIdx].options.map((opt, oIdx) => {
                    const isSelected = selectedAnswer === opt;
                    const isCorrect = opt === selectedExam.questions[currentQuestionIdx].correctAnswer;
                    let blockColor = "border-slate-200 hover:border-slate-300 bg-white";

                    if (selectedAnswer !== null) {
                      if (isCorrect) blockColor = "border-green-500 bg-green-50/50 text-green-700";
                      else if (isSelected) blockColor = "border-red-500 bg-red-50/50 text-red-700";
                    }

                    return (
                      <button
                        key={oIdx}
                        onClick={() => handleSelectOption(opt)}
                        className={`w-full text-right p-4 rounded-xl border-2 transition-all font-semibold text-xs md:text-sm flex items-center justify-between ${blockColor}`}
                      >
                        <span>{opt}</span>
                        {selectedAnswer !== null && isCorrect && <span className="text-green-600">✓</span>}
                        {selectedAnswer !== null && isSelected && !isCorrect && <span className="text-red-600">✗</span>}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Progress control bar */}
              <div className="mt-8 border-t border-slate-100 pt-4">
                {selectedAnswer !== null && (
                  <button
                    onClick={handleNextQuestion}
                    className="w-full py-4 bg-[#005BAC] hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow text-sm flex items-center justify-center gap-1"
                  >
                    <span>مخکې لاړ شئ (Confirm & Continue) ➡️</span>
                  </button>
                )}
              </div>
            </div>
          ) : (
            // Results Summary Page
            <div className="p-6 md:p-10 text-center space-y-6">
              <div className="relative inline-block">
                <div className="w-20 h-20 bg-[#FFCC00]/20 rounded-full flex items-center justify-center mx-auto">
                  <Trophy className="w-10 h-10 text-yellow-600 animate-pulse" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#34C759] rounded-full flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-slate-800">امتحان بشپړ شو!</h3>
                <p className="text-xs text-slate-400 mt-1">تاسو په ټاکلي وخت کې خپل سوالونه سم ځواب کړل.</p>
              </div>

              {/* Score analysis details */}
              <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="text-xs text-slate-400 block font-bold">درجه (Score)</span>
                  <span className="text-2xl font-black text-slate-800">
                    {(() => {
                      let cr = 0;
                      selectedExam.questions.forEach((q) => {
                        if (savedAnswers[q.id] === q.correctAnswer) cr++;
                      });
                      return `${cr} / ${selectedExam.questions.length}`;
                    })()}
                  </span>
                </div>
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <span className="text-xs text-slate-400 block font-bold">سموالی فیصدي (Percent)</span>
                  <span className="text-2xl font-black text-[#34C759]">
                    {(() => {
                      let cr = 0;
                      selectedExam.questions.forEach((q) => {
                        if (savedAnswers[q.id] === q.correctAnswer) cr++;
                      });
                      return `${Math.round((cr / selectedExam.questions.length) * 100)}%`;
                    })()}
                  </span>
                </div>
              </div>

              {/* Detailed answers report review */}
              <div className="max-w-md mx-auto text-right space-y-3" dir="rtl">
                <h4 className="font-bold text-slate-700 text-sm">تفصيلي پایله ارزونه:</h4>
                {selectedExam.questions.map((q, idx) => {
                  const userAns = savedAnswers[q.id];
                  const isCorrect = userAns === q.correctAnswer;
                  return (
                    <div
                      key={q.id}
                      className={`p-3.5 rounded-xl border-l-4 text-xs ${
                        isCorrect ? "border-l-[#34C759] bg-green-50/20" : "border-l-red-500 bg-red-50/20"
                      }`}
                    >
                      <p className="font-extrabold text-slate-800">{idx + 1}. {q.question}</p>
                      <p className="text-slate-500 mt-1">ستاسو ځواب: <span className="font-bold">{userAns || "نشو ځواب شوی"}</span></p>
                      {!isCorrect && (
                        <p className="text-green-600 font-bold mt-1">صحیح ځواب: <span className="font-bold">{q.correctAnswer}</span></p>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="pt-6 max-w-sm mx-auto">
                <button
                  onClick={() => setSelectedExam(null)}
                  className="w-full py-3 bg-[#005BAC] hover:bg-blue-700 text-white font-bold rounded-xl shadow transition-all cursor-pointer text-sm"
                >
                  نور ازموینې چک کړئ (Go back to Catalog)
                </button>
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
}
