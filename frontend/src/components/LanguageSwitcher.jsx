import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Globe } from "lucide-react";
import { cn } from "@/utils/cn";
const STORAGE_KEY = "language";

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "te", label: "తెలుగు" },
  { code: "hi", label: "हिन्दी" },
];

function normalizeLanguage(lng) {
  const code = (lng || "en").split("-")[0];
  return LANGUAGES.some((lang) => lang.code === code) ? code : "en";
}

const LanguageSwitcher = () => {
  const { i18n: i18nInstance } = useTranslation();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  const activeLng = normalizeLanguage(i18nInstance.language);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && saved !== i18nInstance.language) {
      i18nInstance.changeLanguage(normalizeLanguage(saved));
    }
  }, [i18nInstance]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (rootRef.current && !rootRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const changeLanguage = (lng) => {
    const normalized = normalizeLanguage(lng);
    i18nInstance.changeLanguage(normalized);
    localStorage.setItem(STORAGE_KEY, normalized);
    setOpen(false);
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-200 hover:scale-105",
          open
            ? "bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400"
            : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
        )}
        aria-label="Change language"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <Globe className="h-5 w-5" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            role="listbox"
            aria-label="Select language"
            className="absolute right-0 top-12 z-[60] min-w-[168px] overflow-hidden rounded-2xl border border-gray-200/60 bg-white/90 p-1.5 shadow-2xl shadow-red-500/10 backdrop-blur-xl dark:border-gray-700/60 dark:bg-zinc-900/90"
          >
            {LANGUAGES.map((lang) => {
              const isActive = activeLng === lang.code;
              return (
                <button
                  key={lang.code}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onClick={() => changeLanguage(lang.code)}
                  className={cn(
                    "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                    isActive
                      ? "bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400"
                      : "text-gray-700 hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-800/80"
                  )}
                >
                  <span>{lang.label}</span>
                  {isActive && (
                    <Check className="h-4 w-4 shrink-0 text-red-500" />
                  )}
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default LanguageSwitcher;
