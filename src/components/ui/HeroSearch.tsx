import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export default function HeroSearch() {
  const { language } = useAppContext();
  const [isFocused, setIsFocused] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  const suggestions = {
    ar: [
      { text: 'هدايا عيد ميلاد', value: 'birthday' },
      { text: 'بوكس ورد فاخر', value: 'luxury-flowers' },
      { text: 'هدية للزوجة', value: 'wife-gift' },
      { text: 'هدية تخرج', value: 'graduation' },
      { text: 'هدايا المناسبات', value: 'occasions' },
      { text: 'هدايا مخصصة', value: 'custom-gifts' },
    ],
    en: [
      { text: 'Birthday Gifts', value: 'birthday' },
      { text: 'Luxury Flower Box', value: 'luxury-flowers' },
      { text: 'Gift for Wife', value: 'wife-gift' },
      { text: 'Graduation Gift', value: 'graduation' },
      { text: 'Occasion Gifts', value: 'occasions' },
      { text: 'Customized Gifts', value: 'custom-gifts' },
    ],
  };

  const placeholders = {
    ar: 'ابحث عن هدية، عطر، ورد، أو صندوق هدايا مخصص...',
    en: 'Search for a gift, perfume, flowers, or custom gift box...',
  };

  const buttons = {
    ar: 'بحث',
    en: 'Search',
  };

  const currentSuggestions = suggestions[language as 'ar' | 'en'] || suggestions.en;
  const placeholder = placeholders[language as 'ar' | 'en'] || placeholders.en;
  const buttonText = buttons[language as 'ar' | 'en'] || buttons.en;

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3 }}
      className="relative mx-auto mb-9 mt-7 w-full max-w-[744px]"
      ref={containerRef}
    >
      <div
        dir="ltr"
        className="relative flex h-[74px] w-full items-center rounded-full border border-white/70 bg-white/93 p-[8px] shadow-[0_14px_32px_rgba(68,45,42,0.24),inset_0_0_0_5px_rgba(255,255,255,0.34)] backdrop-blur-xl transition-all duration-300 hover:shadow-[0_18px_40px_rgba(68,45,42,0.28),inset_0_0_0_5px_rgba(255,255,255,0.42)] md:h-[84px]"
      >
        <Search size={23} className="ml-8 shrink-0 text-[#7d6b68]" />

        <input
          type="text"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onFocus={() => setIsFocused(true)}
          placeholder={placeholder}
          dir={language === 'ar' ? 'rtl' : 'ltr'}
          className={`h-full min-w-0 flex-1 bg-transparent px-5 text-base font-medium text-[#725f5c] outline-none placeholder:text-[#8f817d] md:text-lg ${
            language === 'ar' ? 'text-right' : 'text-left'
          }`}
        />

        <button className="h-full min-w-[112px] rounded-full bg-[#e83c7a] px-8 text-sm font-bold text-white shadow-[0_10px_24px_-16px_rgba(232,60,122,0.8)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#d92f6d] active:scale-95 md:min-w-[132px] md:text-base">
          {buttonText}
        </button>
      </div>

      <AnimatePresence>
        {isFocused && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute left-0 right-0 top-full z-50 mt-3 overflow-hidden rounded-3xl border border-pink-100 bg-white shadow-2xl"
          >
            <div className={`grid grid-cols-1 gap-1 p-2 md:grid-cols-2 ${language === 'ar' ? 'text-right' : 'text-left'}`}>
              {currentSuggestions.map((suggestion) => (
                <button
                  key={suggestion.value}
                  onClick={() => {
                    setQuery(suggestion.text);
                    setIsFocused(false);
                  }}
                  className="rounded-2xl px-4 py-3 text-start text-sm text-gray-600 transition-colors hover:bg-pink-50 hover:text-primary"
                >
                  {suggestion.text}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
