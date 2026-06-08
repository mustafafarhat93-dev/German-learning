import React, { useState, useEffect } from "react";
import { VocabularyItem } from "../types";
import { INITIAL_VOCABULARY } from "../data/vocabulary";
import { Search, Star, Volume2, Sparkles, BookOpen, Layers, CheckCircle2, RefreshCw, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface VocabularyTabProps {
  currentLang: "ps" | "de" | "en";
  onWordLearned: (wordId: string) => void;
}

export default function VocabularyTab({ currentLang, onWordLearned }: VocabularyTabProps) {
  const [vocabList, setVocabList] = useState<VocabularyItem[]>(() => {
    const saved = localStorage.getItem("academy_vocab_v1");
    return saved ? JSON.parse(saved) : INITIAL_VOCABULARY;
  });
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

  // Flashcards state
  const [activeCardMode, setActiveCardMode] = useState<"catalog" | "learn" | "review" | "test">("catalog");
  const [cardIndex, setCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Multiple Choice matches for Test mode
  const [testAnswer, setTestAnswer] = useState<string | null>(null);
  const [testScore, setTestScore] = useState(0);
  const [testQuestions, setTestQuestions] = useState<{ vocab: VocabularyItem; choices: string[] }[]>([]);

  // Categories list
  const categories = ["All", "Family", "Travel", "Food", "Work", "School", "Health", "Government", "Banking"];

  useEffect(() => {
    localStorage.setItem("academy_vocab_v1", JSON.stringify(vocabList));
  }, [vocabList]);

  const speakGerman = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "de-DE";
      utterance.rate = 0.85; // slightly slower for better comprehensibility
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setVocabList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, isFavorite: !item.isFavorite } : item))
    );
  };

  const filteredVocab = vocabList.filter((item) => {
    const matchesSearch =
      item.word.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.translation.includes(searchQuery) ||
      (item.translationEn && item.translationEn.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesFavorite = !showFavoritesOnly || item.isFavorite;
    return matchesSearch && matchesCategory && matchesFavorite;
  });

  // Setup Flashcards session
  const startLearnMode = () => {
    if (filteredVocab.length === 0) return;
    setCardIndex(0);
    setIsFlipped(false);
    setActiveCardMode("learn");
  };

  const startReviewMode = () => {
    // Collect Leitner box review list (simulate spaced repetition review)
    if (filteredVocab.length === 0) return;
    setCardIndex(0);
    setIsFlipped(false);
    setActiveCardMode("review");
  };

  const startTestMode = () => {
    if (filteredVocab.length < 3) {
      alert("Please choose a category/filter with at least 3 terms to start a flashcard test.");
      return;
    }
    // Generate questions
    const questions = filteredVocab.map((item) => {
      // Pick random translation choices
      const wrongChoices = vocabList
        .filter((v) => v.id !== item.id)
        .map((v) => v.translation)
        .sort(() => 0.5 - Math.random())
        .slice(0, 3);
      const choices = [item.translation, ...wrongChoices].sort(() => 0.5 - Math.random());
      return { vocab: item, choices };
    });
    setTestQuestions(questions);
    setCardIndex(0);
    setTestAnswer(null);
    setTestScore(0);
    setActiveCardMode("test");
  };

  // Leitner spaced repetition rating buttons
  const handleReviewAnswer = (rating: "hard" | "good" | "easy") => {
    const currentVocab = filteredVocab[cardIndex];
    let newBox = currentVocab.box || 1;
    if (rating === "easy") newBox = Math.min(newBox + 1, 5);
    if (rating === "hard") newBox = Math.max(newBox - 1, 1);

    setVocabList((prev) =>
      prev.map((v) => (v.id === currentVocab.id ? { ...v, box: newBox } : v))
    );

    // If advanced box, marker as fully learned words list
    if (newBox >= 2) {
      onWordLearned(currentVocab.id);
    }

    handleNextCard();
  };

  const handleNextCard = () => {
    if (cardIndex < filteredVocab.length - 1) {
      setCardIndex((prev) => prev + 1);
      setIsFlipped(false);
    } else {
      // Finish session
      setActiveCardMode("catalog");
    }
  };

  const handleTestSelection = (selectedOption: string) => {
    if (testAnswer !== null) return; // Answer locked
    setTestAnswer(selectedOption);
    const correct = testQuestions[cardIndex].vocab.translation === selectedOption;
    if (correct) {
      setTestScore((prev) => prev + 1);
      onWordLearned(testQuestions[cardIndex].vocab.id);
    }
  };

  const handleNextTestQuestion = () => {
    if (cardIndex < testQuestions.length - 1) {
      setCardIndex((prev) => prev + 1);
      setTestAnswer(null);
    } else {
      // Finished
      alert(`Test completed! Your score: ${testScore}/${testQuestions.length}`);
      setActiveCardMode("catalog");
    }
  };

  return (
    <div className="bg-slate-50 p-1 md:p-4 min-h-[calc(100vh-140px)] flex flex-col" id="vocab-bank-tab">
      
      {/* Dynamic Flashcards overlay views */}
      {activeCardMode !== "catalog" && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg bg-white rounded-3xl shadow-xl overflow-hidden p-6 md:p-8 flex flex-col justify-between"
          >
            {/* Session tracking header */}
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs font-bold text-slate-400">
                {activeCardMode === "learn"
                  ? `Learn Phase: ${cardIndex + 1} / ${filteredVocab.length}`
                  : activeCardMode === "review"
                  ? `Review Phase (Leitner - Box ${filteredVocab[cardIndex]?.box || 1}): ${cardIndex + 1} / ${filteredVocab.length}`
                  : `Multiple Choice Test: ${cardIndex + 1} / ${testQuestions.length} (Score: ${testScore})`}
              </span>
              <button
                onClick={() => setActiveCardMode("catalog")}
                className="p-1.5 rounded-full bg-slate-100 hover:bg-slate-200 cursor-pointer"
                title="Exit"
              >
                <X className="w-5 h-5 text-slate-500" />
              </button>
            </div>

            {/* Custom Interactive Flashcard */}
            {activeCardMode !== "test" ? (
              <div className="min-h-72 flex flex-col justify-between">
                <div
                  onClick={() => setIsFlipped(!isFlipped)}
                  className={`w-full min-h-60 rounded-2xl border-2 border-dashed p-6 flex flex-col items-center justify-center cursor-pointer transition-all ${
                    isFlipped ? "border-[#FFCC00] bg-yellow-50/20" : "border-slate-200 hover:border-[#005BAC] bg-white"
                  }`}
                >
                  <AnimatePresence mode="wait">
                    {!isFlipped ? (
                      <motion.div
                        key="front"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-center"
                      >
                        <span className="text-xs uppercase bg-[#005BAC]/10 text-[#005BAC] font-bold px-3 py-1 rounded-full">
                          German Front
                        </span>
                        <h2 className="text-4xl font-extrabold text-[#005BAC] mt-6 tracking-tight">
                          {filteredVocab[cardIndex]?.word}
                        </h2>
                        <p className="text-xs text-slate-400 mt-2 font-mono">
                          [{filteredVocab[cardIndex]?.pronunciation}]
                        </p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            speakGerman(filteredVocab[cardIndex]?.word);
                          }}
                          className="mt-4 p-3 bg-[#005BAC] text-white rounded-full hover:bg-blue-700 active:scale-95 transition-all inline-block cursor-pointer shadow-sm"
                          title="Speak German"
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>
                        <p className="text-xs text-slate-400 mt-6 animate-pulse">
                          💡 کلیک وکړئ ترڅو پښتګو ژباړه وګورئ
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="back"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-center"
                        dir="rtl"
                      >
                        <span className="text-xs uppercase bg-[#FFCC00]/20 text-slate-900 font-bold px-3 py-1 rounded-full">
                          پښتو ژباړه (Pashto Back)
                        </span>
                        <h2 className="text-4xl font-bold text-slate-800 mt-6 mb-2">
                          {filteredVocab[cardIndex]?.translation}
                        </h2>
                        {filteredVocab[cardIndex]?.translationEn && (
                          <p className="text-sm text-slate-500 font-medium mb-4 font-sans" dir="ltr">
                            {filteredVocab[cardIndex]?.translationEn}
                          </p>
                        )}
                        <hr className="my-4 border-slate-100" />
                        <div className="bg-slate-50 p-4 rounded-xl text-right">
                          <p className="text-xs font-bold text-slate-500">مثال جمله:</p>
                          <p className="text-[#005BAC] font-semibold text-sm mt-1" dir="ltr">
                            {filteredVocab[cardIndex]?.example}
                          </p>
                          <p className="text-slate-600 font-medium text-xs mt-1">
                            {filteredVocab[cardIndex]?.exampleTranslation}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Card Controls */}
                <div className="mt-6">
                  {activeCardMode === "learn" ? (
                    <button
                      onClick={() => {
                        onWordLearned(filteredVocab[cardIndex].id);
                        handleNextCard();
                      }}
                      className="w-full py-4 bg-[#005BAC] hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow"
                    >
                      زه دا کلمه پوه شوم (معلومه شوه) 👍
                    </button>
                  ) : (
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => handleReviewAnswer("hard")}
                        className="py-3 bg-red-50 text-red-600 font-bold rounded-xl border border-red-100 hover:bg-red-100/50 transition-all text-xs"
                      >
                        سخته وه ❌
                      </button>
                      <button
                        onClick={() => handleReviewAnswer("good")}
                        className="py-3 bg-blue-50 text-[#005BAC] font-bold rounded-xl border border-blue-100 hover:bg-blue-100/50 transition-all text-xs"
                      >
                        ښه وه (صحيح) 👌
                      </button>
                      <button
                        onClick={() => handleReviewAnswer("easy")}
                        className="py-3 bg-green-50 text-green-600 font-bold rounded-xl border border-green-100 hover:bg-green-100/50 transition-all text-xs"
                      >
                        بيخي اسانه 🚀
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              // Quiz Multiple Choice view
              <div className="min-h-72">
                <div className="text-center mb-6">
                  <span className="text-xs bg-[#005BAC]/10 text-[#005BAC] font-mono px-3 py-1 rounded-full uppercase">
                    Question Word
                  </span>
                  <p className="text-4xl font-extrabold text-slate-800 tracking-tight mt-4">
                    {testQuestions[cardIndex]?.vocab.word}
                  </p>
                  <button
                    onClick={() => speakGerman(testQuestions[cardIndex]?.vocab.word)}
                    className="mt-3 p-2 bg-slate-100 rounded-full hover:bg-slate-200"
                    title="Audio"
                  >
                    🔊 Listen
                  </button>
                </div>

                <div className="space-y-3 mb-6" dir="rtl">
                  {testQuestions[cardIndex]?.choices.map((choice, oIdx) => {
                    const isSelected = testAnswer === choice;
                    const isCorrectChoice = choice === testQuestions[cardIndex]?.vocab.translation;
                    let bColor = "border-slate-200 bg-white hover:border-slate-300";

                    if (testAnswer !== null) {
                      if (isCorrectChoice) bColor = "border-green-500 bg-green-50/50 text-green-700";
                      else if (isSelected) bColor = "border-red-500 bg-red-50/50 text-red-700";
                    }

                    return (
                      <button
                        key={oIdx}
                        onClick={() => handleTestSelection(choice)}
                        className={`w-full text-right p-4 rounded-xl border-2 transition-all font-semibold flex items-center justify-between text-sm ${bColor}`}
                      >
                        <span>{choice}</span>
                        {testAnswer !== null && isCorrectChoice && <span className="text-green-600">✓</span>}
                        {testAnswer !== null && isSelected && !isCorrectChoice && <span className="text-red-600">✗</span>}
                      </button>
                    );
                  })}
                </div>

                {testAnswer !== null && (
                  <button
                    onClick={handleNextTestQuestion}
                    className="w-full py-4 bg-[#005BAC] hover:bg-blue-700 text-white font-bold rounded-xl transition-all shadow"
                  >
                    بل سوال (Next) ➡️
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}

      {/* Primary Vocabulary bank screen */}
      <div className="w-full max-w-7xl mx-auto flex-1 flex flex-col gap-4 relative z-10">
        
        {/* Play card modes dashboard */}
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 geo-shadow-slate flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#FFCC00]/20 dark:bg-yellow-950/20 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-yellow-600 dark:text-yellow-400" />
            </div>
            <div className="text-right md:text-left">
              <h3 className="font-extrabold text-slate-800 dark:text-zinc-100 text-base">د فلش کارت تګلارې (Interactive Training)</h3>
              <p className="text-slate-500 dark:text-zinc-400 text-xs">
                په اسانۍ سره د آلمانۍ جملو او لغاتو یادولو لپاره د لوبې ډولونه پیل کړئ!
              </p>
            </div>
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            <button
              onClick={startLearnMode}
              disabled={filteredVocab.length === 0}
              className="flex-1 md:flex-none flex items-center justify-center gap-1.5 py-2.5 px-4 bg-[#005BAC] hover:bg-blue-700 text-white font-bold rounded-xl text-xs transition-all cursor-pointer shadow-sm disabled:opacity-50"
            >
              <BookOpen className="w-4 h-4" />
              <span>زده کړه (Learn)</span>
            </button>
            <button
              onClick={startReviewMode}
              disabled={filteredVocab.length === 0}
              className="flex-1 md:flex-none flex items-center justify-center gap-1.5 py-2.5 px-4 bg-yellow-500 hover:bg-yellow-600 text-white font-bold rounded-xl text-xs transition-all cursor-pointer shadow-sm disabled:opacity-50"
            >
              <Layers className="w-4 h-4" />
              <span>مرور (Leitner Review)</span>
            </button>
            <button
              onClick={startTestMode}
              disabled={filteredVocab.length < 3}
              className="flex-1 md:flex-none flex items-center justify-center gap-1.5 py-2.5 px-4 bg-[#34C759] hover:bg-green-600 text-white font-bold rounded-xl text-xs transition-all cursor-pointer shadow-sm disabled:opacity-50"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>ازموینه (Test Quiz)</span>
            </button>
          </div>
        </div>

        {/* Filters dashboard bar */}
        <div className="bg-white dark:bg-zinc-900 p-4 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 geo-shadow-slate space-y-4">
          <div className="flex flex-col md:flex-row gap-2 items-center justify-between">
            {/* Search Input bar */}
            <div className="relative w-full md:w-80">
              <input
                type="text"
                placeholder={currentLang === "ps" ? "لغات یا ژباړه ولټوئ..." : "Search word or translation..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-right pr-10 pl-4 py-2.5 rounded-xl border border-slate-200 dark:border-zinc-700 outline-none focus:border-[#005BAC] text-xs text-slate-800 dark:text-zinc-100 bg-transparent"
                dir="rtl"
              />
              <Search className="absolute right-3.5 top-3.5 w-4 h-4 text-slate-400" />
            </div>

            {/* Bookmarks filter */}
            <button
              onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
              className={`flex items-center gap-1.5 py-2 px-4 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                showFavoritesOnly
                  ? "bg-yellow-50 border-yellow-300 text-yellow-600 dark:bg-yellow-950/20 dark:border-yellow-900 dark:text-yellow-450 shadow-sm"
                  : "bg-slate-50 border-slate-200 dark:bg-zinc-800 dark:border-zinc-700 text-slate-600 dark:text-zinc-350 hover:bg-slate-100 dark:hover:bg-zinc-700"
              }`}
            >
              <Star className={`w-4 h-4 ${showFavoritesOnly ? "fill-yellow-500 text-yellow-500" : ""}`} />
              <span>زما په زړه پورې (Favorites Only)</span>
            </button>
          </div>

          {/* Categorical tag pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 no-scrollbar" dir="rtl">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`py-1.5 px-3.5 rounded-full text-[10px] font-bold uppercase transition-all flex-shrink-0 cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-[#005BAC] text-white shadow-sm"
                    : "bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 dark:hover:bg-zinc-700 text-slate-600 dark:text-zinc-400"
                }`}
              >
                {cat === "All" ? "ټول" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Dictionary catalog view */}
        <div className="bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 geo-shadow-slate flex-1">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-extrabold text-slate-800 dark:text-zinc-100 text-sm tracking-tight uppercase" id="vocab-bank-header">
              لغتنامې ({filteredVocab.length} لغات وموندل شول)
            </h4>
            <span className="text-[10px] text-slate-400 dark:text-zinc-550 font-mono">Spaced Repetition Algorithm Active</span>
          </div>

          {filteredVocab.length === 0 ? (
            <div className="py-20 text-center space-y-3">
              <span className="text-4xl block">🔍</span>
              <p className="text-slate-400 dark:text-zinc-500 text-sm font-semibold">هیڅ کلمه و نه موندل شوه!</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                  setShowFavoritesOnly(false);
                }}
                className="text-[#005BAC] dark:text-blue-400 hover:underline text-xs font-bold"
              >
                امستنې پاک کړئ (Reset)
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredVocab.map((item) => (
                <div
                  key={item.id}
                  onClick={() => speakGerman(item.word)}
                  className="p-4 rounded-xl border border-slate-200 dark:border-zinc-800 hover:border-[#005BAC] dark:hover:border-blue-500 bg-white/60 dark:bg-zinc-950/60 hover:bg-slate-50/50 dark:hover:bg-zinc-900/50 hover:scale-[1.01] transition-all text-right cursor-pointer flex justify-between items-start gap-4 relative group"
                >
                  {/* Left Controls */}
                  <div className="flex items-center gap-1" onClick={(e) => e.stopPropagation()}>
                    <button
                      onClick={(e) => toggleFavorite(item.id, e)}
                      className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-zinc-800"
                      title="Bookmark"
                    >
                      <Star className={`w-4 h-4 ${item.isFavorite ? "text-yellow-400 fill-yellow-400" : "text-slate-300 dark:text-zinc-650"}`} />
                    </button>
                    <button
                      onClick={() => speakGerman(item.word)}
                      className="p-1.5 rounded-full hover:bg-blue-100/50 text-[#005BAC] dark:text-blue-400"
                      title="Listen"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <span className="bg-slate-100 dark:bg-zinc-800 text-slate-550 dark:text-zinc-400 font-bold px-2 py-0.5 rounded text-[8px] uppercase tracking-wider ml-1">
                      Box {item.box || 1}
                    </span>
                  </div>

                  {/* Right Content info */}
                  <div dir="rtl">
                    <span className="text-[9px] bg-[#005BAC]/10 dark:bg-blue-900/20 text-[#005BAC] dark:text-blue-400 p-1.5 rounded-full font-bold uppercase inline-block mb-1">
                      {item.category}
                    </span>
                    <h5 className="font-extrabold text-slate-800 dark:text-zinc-100 text-base tracking-tight font-sans" dir="ltr">
                      {item.word}
                    </h5>
                    <p className="text-slate-400 dark:text-zinc-500 text-xs font-medium font-sans mt-0.5" dir="ltr">
                      [{item.pronunciation}]
                    </p>
                    <p className="text-slate-800 dark:text-zinc-200 font-bold text-sm mt-1">
                      {item.translation}
                    </p>
                    <div className="mt-2 text-slate-400 dark:text-zinc-500 text-[10px] hidden group-hover:block transition-all">
                      <p className="font-semibold text-slate-500 dark:text-zinc-450 text-right">جمله:</p>
                      <p className="text-slate-500 dark:text-zinc-400 font-semibold" dir="ltr">{item.example}</p>
                      <p className="text-slate-500 dark:text-zinc-400">{item.exampleTranslation}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
