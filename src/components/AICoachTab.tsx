import React, { useState, useRef, useEffect } from "react";
import { ChatMessage } from "../types";
import { motion, AnimatePresence } from "motion/react";
import { Send, Bot, Sparkles, AlertCircle, HelpCircle, User, Loader2 } from "lucide-react";

interface AICoachTabProps {
  currentLang: "ps" | "de" | "en";
}

export default function AICoachTab({ currentLang }: AICoachTabProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    return [
      {
        id: "welcome_coach",
        role: "model",
        text: "سلامونه! زه ستاسو د ګران استاد په کچه د 'Deutsch Coach' په توګه دلته یم. زه غواړم تاسو ته د کډوالۍ، وظیفې موندلو یا د سفارت مرکې ګرامري او د لغاتو په سمه تکلمي کچه کې مرسته وکړم.\n\nتاسو غواړئ کوم موضوع زده کړئ؟ غوښتنه راولیږئ یا له لاندې موضوعاتو څخه یو وټاکئ! 👇",
        timestamp: new Date().toLocaleTimeString(),
      }
    ];
  });
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggested prompt chips optimized for Pashto speakers
  const samplePrompts = [
    {
      label: "زه څنګه په الماني کې ځان معرفي کړم؟",
      prompt: "زه څنګه په الماني کې ځان معرفي کړم؟ مهرباني وکړې د تلفظ او پښتو ژباړې سره يې تشريح کړه.",
      category: "معرفي (Beginner)"
    },
    {
      label: "د الماني 'Artikel' (der, die, das) قوانین",
      prompt: "په الماني ژبه کې د نومونو د مخففاتو (Articles: der, die, das) اصول څه دي؟ په ډېر ساده ډول يې په پښتو تشرېح کړې.",
      category: "ګرامر (Grammatik)"
    },
    {
      label: "د کور موندلو او روغتون اړوند خبرې",
      prompt: "ما ته په الماني ژبه کې د اپارتمان کرایه کولو او روغتون ته د تګ د عاجل لغاتو او جملو مسودې راکړه چې تلفظ هم ولري.",
      category: "روزمره خبرې (Life)"
    },
    {
      label: "د سفارت مرکې (Interview) روزنه پیل کړه",
      prompt: "هیلو کوچ! زه غواړم د المان سفارت یا کاري مرکې (Schengen/Work Visa Interview) مشق پيل کړم. لومړی غوښتنه راڅخه وپوښته او زما ځواب اصلاح کړه.",
      category: "امتحانات او مرکې (Prep)"
    }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    setErrorStatus(null);
    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, userMsg] }),
      });

      if (!response.ok) {
        throw new Error("Coach failed to respond. Server error.");
      }

      const data = await response.json();
      const assistantMsg: ChatMessage = {
        id: `msg_${Date.now() + 1}`,
        role: "model",
        text: data.text,
        timestamp: new Date().toLocaleTimeString(),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error(err);
      setErrorStatus(
        currentLang === "ps"
          ? "کوچ سره اړیکه پرې شوه. مهرباني وکړئ لږ ځنډ وروسته بیا هڅه وکړئ."
          : "Communication with AI Tutor failed. Check server log."
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-140px)] gap-4 bg-transparent p-1 md:p-3 relative z-10" id="ai-coach-dashboard">
      
      {/* Sidebar Suggestions */}
      <div className="w-full md:w-80 bg-white dark:bg-zinc-900 p-5 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 geo-shadow-slate flex flex-col justify-between order-2 md:order-1">
        <div>
          <div className="flex items-center gap-2 mb-4 text-[#005BAC] dark:text-blue-400">
            <Sparkles className="w-5 h-5 text-[#FFCC00]" />
            <h3 className="font-extrabold text-slate-800 dark:text-zinc-100 text-sm tracking-tight uppercase">پرمختللي انتخابونه</h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mb-6 leading-relaxed">
            لاندې تڼیو باندې کلیک وکړئ ترڅو د الماني د روزونکي (Deutsch Coach) سره رسمي درس پیل شي.
          </p>

          <div className="space-y-3">
            {samplePrompts.map((item, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(item.prompt)}
                className="w-full text-right p-3.5 rounded-xl border border-slate-200 dark:border-zinc-800/80 hover:border-[#005BAC] dark:hover:border-blue-500 hover:bg-slate-50/50 dark:hover:bg-zinc-800/30 text-xs transition-all cursor-pointer block active:scale-95 text-slate-700 dark:text-zinc-300 font-bold"
                dir="rtl"
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-bold text-[#005BAC] dark:text-blue-400 bg-blue-105/60 dark:bg-blue-950/40 px-2 py-0.5 rounded-full uppercase">
                    {item.category}
                  </span>
                  <span className="text-slate-300 dark:text-zinc-650">⚡</span>
                </div>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-zinc-950 p-4 rounded-xl mt-6 border border-slate-200/60 dark:border-zinc-800">
          <div className="flex items-start gap-2.5">
            <span className="text-sm">🗣️</span>
            <div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-zinc-200">مېلمه ګرانو!</h4>
              <p className="text-[10px] text-slate-500 dark:text-zinc-400 mt-0.5">
                تاسو کولی شئ په جرمني، پشتو او انګلیسي ژبو هر راز ګرامري پوښتنې مطرح کړئ.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Primary chat window */}
      <div className="flex-1 bg-white dark:bg-zinc-900 rounded-2xl border border-slate-200/80 dark:border-zinc-800/80 geo-shadow-slate flex flex-col justify-between overflow-hidden order-1 md:order-2">
        {/* Chat header */}
        <div className="bg-[#005BAC] text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center relative shadow-sm">
              <Bot className="w-5 h-5 text-white animate-pulse" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-[#34C759] rounded-full border border-white"></div>
            </div>
            <div>
              <h3 className="font-extrabold text-sm tracking-tight text-white">Deutsch Coach</h3>
              <p className="text-[10px] text-slate-150 flex items-center gap-1">
                <span>●</span> الماني ژبه په پښتو اسانه زده کړئ
              </p>
            </div>
          </div>
          <div className="text-xs bg-white/20 px-3 py-1 rounded-full text-slate-50 font-extrabold pb-0.5 uppercase tracking-wider">
            Gemini AI 3.5 AI Tutor
          </div>
        </div>

        {/* Message logs area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 max-h-[calc(100vh-270px)] bg-slate-50/50 dark:bg-zinc-950/40">
          {messages.map((msg) => {
            const isModel = msg.role === "model";
            return (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${isModel ? "mr-auto text-left" : "ml-auto flex-row-reverse text-right"}`}
                dir={isModel ? "rtl" : "rtl"}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${isModel ? "bg-[#005BAC] text-white" : "bg-zinc-200 dark:bg-zinc-800 text-slate-600 dark:text-zinc-400"}`}>
                  {isModel ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </div>
                <div>
                  <div className={`p-4 rounded-2xl shadow-sm text-sm border ${
                    isModel
                      ? "bg-white dark:bg-zinc-805 text-slate-800 dark:text-zinc-100 rounded-br-none border-slate-100 dark:border-zinc-800 font-medium leading-relaxed"
                      : "bg-[#005BAC] text-white rounded-bl-none border-blue-600 font-semibold"
                  }`}>
                    <div className="whitespace-pre-wrap">{msg.text}</div>
                  </div>
                  <span className="text-[10px] text-slate-400 dark:text-zinc-500 font-mono mt-1 block px-1">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex gap-2 mr-auto text-left" dir="rtl">
              <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-zinc-800 flex items-center justify-center">
                <Bot className="w-4 h-4 text-slate-500 animate-spin" />
              </div>
              <div className="bg-white dark:bg-zinc-800 text-slate-500 dark:text-zinc-400 p-4 rounded-2xl shadow-sm text-xs flex items-center gap-2 border border-slate-100 dark:border-zinc-700">
                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#005BAC]" />
                <span>جرمنۍ استاد ستاسو پوښتنه تحلیلوي...</span>
              </div>
            </div>
          )}

          {errorStatus && (
            <div className="bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 p-4 rounded-xl border border-red-100 dark:border-red-900/40 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-500" />
              <span>{errorStatus}</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Message Input textfield */}
        <div className="p-4 bg-white dark:bg-zinc-900 border-t border-slate-150/80 dark:border-zinc-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(inputText);
            }}
            className="flex gap-2"
          >
            <input
              type="text"
              placeholder={currentLang === "ps" ? "جرمنۍ استاد نه پوښتنه وکړئ... (جرمني یا پښتو)" : "Ask your German tutor anything..."}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isLoading}
              className="flex-1 py-3 px-4 rounded-xl border border-slate-200 dark:border-zinc-700 outline-none focus:border-[#005BAC] dark:focus:border-blue-500 text-sm text-slate-800 dark:text-zinc-100 bg-transparent text-right"
              dir="rtl"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isLoading}
              className={`p-3 rounded-xl text-white shadow-md transition-all active:scale-95 ${
                inputText.trim() && !isLoading
                  ? "bg-[#005BAC] hover:bg-blue-700 cursor-pointer"
                  : "bg-slate-200 dark:bg-zinc-800 text-slate-400 cursor-not-allowed shadow-none"
              }`}
              title="Send Message"
            >
              <Send className="w-5 h-5 flex-shrink-0" />
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
