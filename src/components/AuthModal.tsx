import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Lock, ShieldAlert, Sparkles, Chrome, AppWindow, ArrowRight } from "lucide-react";

interface AuthModalProps {
  onSuccess: (email: string, isGuest: boolean) => void;
  onClose: () => void;
  isOpen: boolean;
  currentLang: "ps" | "de" | "en";
}

export default function AuthModal({ onSuccess, onClose, isOpen, currentLang }: AuthModalProps) {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleOAuth = (platform: "Google" | "Apple") => {
    // Elegant simulation of credential response
    onSuccess(`${platform.toLowerCase()}user@academy.de`, false);
    onClose();
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || (isRegister && !name)) {
      setError(currentLang === "ps" ? "مهرباني وکړئ خالي ځایونه ډک کړئ." : "Please fill in all fields.");
      return;
    }
    setError("");
    onSuccess(email, false);
    onClose();
  };

  const handleGuest = () => {
    onSuccess("guest_learner@deutsch_academy.com", true);
    onClose();
  };

  const translations = {
    ps: {
      titleReg: "د اکادمۍ ګڼه (اکاونټ) جوړ کړئ",
      titleLog: "ننوځئ (لاګ ان شئ)",
      sub: "خپل مکتبي فعالیتونه په هر وسیله وساتئ",
      email: "ایمیل پته",
      pass: "پټ نوم (پاسورډ)",
      fullName: "بشپړ نوم",
      or: "یا",
      google: "د ګوګل له لارې ننوځئ",
      apple: "د ایپل له لارې ننوځئ",
      guest: "بې له اکاونټ څخه ادامه (مېلمه)",
      switchReg: "ایا تاسي اکاونټ نلرئ؟ ثبت نام وکړئ",
      switchLog: "پخوا مو ثبت کړی؟ دلته کلیک کړئ",
      submitReg: "اکاونټ جوړول",
      submitLog: "ننوتل"
    },
    en: {
      titleReg: "Create an Account",
      titleLog: "Welcome Back",
      sub: "Save your daily progress and sync across devices",
      email: "Email Address",
      pass: "Password",
      fullName: "Full Name",
      or: "or use social profile",
      google: "Continue with Google",
      apple: "Continue with Apple",
      guest: "Continue as Guest",
      switchReg: "New to Academy? Sign Up",
      switchLog: "Have an account? Log In",
      submitReg: "Get Started ✨",
      submitLog: "Log In 🚀"
    },
    de: {
      titleReg: "Konto erstellen",
      titleLog: "Willkommen zurück",
      sub: "Fortschritt speichern und überall synchronisieren",
      email: "E-Mail-Adresse",
      pass: "Passwort",
      fullName: "Vollständiger Name",
      or: "oder Social-Login",
      google: "Mit Google fortfahren",
      apple: "Mit Apple fortfahren",
      guest: "Als Gast fortfahren",
      switchReg: "Neu hier? Jetzt registrieren",
      switchLog: "Konto vorhanden? Einloggen",
      submitReg: "Jetzt starten ✨",
      submitLog: "Einloggen 🚀"
    }
  };

  const t = translations[currentLang];

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100 flex flex-col p-6 md:p-8"
        id="auth-modal-v3"
      >
        <div className="flex justify-between items-center mb-6">
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 bg-slate-100 p-2 rounded-full cursor-pointer"
            title="Close"
          >
            ✕
          </button>
          <div className="flex items-center gap-1.5 font-bold text-[#005BAC]">
            <Sparkles className="w-5 h-5 text-[#FFCC00]" />
            <span>Deutsch Academy</span>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-slate-800 text-center">
          {isRegister ? t.titleReg : t.titleLog}
        </h2>
        <p className="text-slate-500 text-sm text-center mt-1 mb-6">
          {t.sub}
        </p>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-xl mb-4 text-xs font-semibold flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleManualSubmit} className="space-y-4">
          {isRegister && (
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t.fullName}</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Mustafa Farhat"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-[#005BAC] text-sm text-slate-800"
                />
                <span className="absolute left-3.5 top-3.5 text-slate-400">👤</span>
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t.email}</label>
            <div className="relative">
              <input
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-[#005BAC] text-sm text-slate-800"
              />
              <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">{t.pass}</label>
            <div className="relative">
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 outline-none focus:border-[#005BAC] text-sm text-slate-800"
              />
              <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-[#005BAC] hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl block text-center shadow transition-all cursor-pointer text-sm mt-6"
          >
            {isRegister ? t.submitReg : t.submitLog}
          </button>
        </form>

        <div className="relative flex items-center justify-center my-6">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
          <span className="relative bg-white px-3 text-xs text-slate-400 font-bold uppercase">{t.or}</span>
        </div>

        {/* Social logins */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <button
            onClick={() => handleOAuth("Google")}
            className="flex items-center justify-center gap-2 py-3 px-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-xs font-semibold text-slate-600 transition-all cursor-pointer"
          >
            <Chrome className="w-4 h-4 text-red-500" />
            <span>Google</span>
          </button>
          <button
            onClick={() => handleOAuth("Apple")}
            className="flex items-center justify-center gap-2 py-3 px-2 border border-slate-200 rounded-xl hover:bg-slate-50 text-xs font-semibold text-slate-600 transition-all cursor-pointer"
          >
            <AppWindow className="w-4 h-4 text-slate-900" />
            <span>Apple</span>
          </button>
        </div>

        <button
          onClick={handleGuest}
          className="w-full border border-dashed border-[#005BAC] text-[#005BAC] bg-blue-50/20 hover:bg-blue-50/50 font-bold py-3 rounded-xl text-xs transition-all cursor-pointer flex items-center justify-center gap-1"
        >
          <span>{t.guest}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>

        <div className="mt-6 text-center">
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-[#005BAC] hover:underline text-xs font-bold cursor-pointer"
          >
            {isRegister ? t.switchLog : t.switchReg}
          </button>
        </div>
      </motion.div>
    </div>
  );
}
