import React from 'react';
import { Menu, Moon, Sun, Globe, X, RotateCcw, Crown } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export default function Navbar() {
  const {
    language,
    setLanguage,
    theme,
    setTheme,
    currentView,
    setCurrentView,
    setIsPremiumModalOpen,
  } = useAppContext();
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);

  const navItems = [
    { label: { ar: 'الرئيسية', en: 'Home' }, view: 'home' },
    { label: { ar: 'المجموعة', en: 'Collection' }, view: 'catalog' },
    { label: { ar: 'ترندات', en: 'Trending' }, view: 'trending' },
    { label: { ar: 'العروض', en: 'Offers' }, view: 'hot_offer' },
  ] as const;

  const goTo = (view: typeof navItems[number]['view']) => {
    setCurrentView(view);
    setIsMobileOpen(false);
  };

  const premiumLabel = language === 'en' ? 'Subscribe Premium' : 'اشترك بريميوم';
  const resetLabel = language === 'en' ? 'Reset' : 'إعادة البناء';
  const visibleNavItems = language === 'ar' ? [...navItems].reverse() : navItems;

  return (
    <nav className="fixed inset-x-0 top-0 z-50 px-3 pt-5 transition-all duration-300 pointer-events-none sm:px-6 lg:px-[56px] lg:pt-7">
      <div className="mx-auto rounded-[1.55rem] border border-white/65 bg-white/88 shadow-[0_22px_55px_-30px_rgba(92,54,50,0.6)] backdrop-blur-xl pointer-events-auto">
        <div dir="ltr" className="grid min-h-[104px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 sm:px-7 lg:px-8">
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMobileOpen(true)}
              className="text-foreground transition-colors hover:text-primary"
              title="Menu"
            >
              <Menu size={24} />
            </button>
          </div>

          <div className="hidden items-center justify-start gap-4 md:flex">
            <button
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className="flex h-11 items-center gap-2 rounded-full bg-[#ffe4ea] px-5 text-sm font-bold text-primary shadow-[0_10px_22px_-16px_rgba(232,60,122,0.75)] transition-all hover:bg-[#ffd4df]"
            >
              <Globe size={17} />
              <span>{language === 'en' ? 'العربية' : 'English'}</span>
            </button>

            <button
              onClick={() => setCurrentView('home')}
              className="flex h-11 items-center gap-2 rounded-full border border-[#f0dddd] bg-white/88 px-5 text-sm font-semibold text-[#7a6460] shadow-[0_7px_20px_-14px_rgba(73,47,42,0.75)] transition-all hover:border-primary/35 hover:text-primary"
            >
              <RotateCcw size={17} />
              <span>{resetLabel}</span>
            </button>

            <div className="ml-1 h-9 w-px bg-[#ead9d4]" />
          </div>

          <div className="hidden items-center justify-center gap-8 md:flex lg:gap-12">
            <div className="flex items-center gap-7 lg:gap-10">
              {visibleNavItems.map(({ label, view }) => {
                const isActive = currentView === view;

                return (
                  <a
                    key={view}
                    href="#"
                    onClick={(event) => {
                      event.preventDefault();
                      goTo(view);
                    }}
                    className={`relative px-1 py-3 text-[15px] font-bold transition-colors hover:text-primary ${
                      isActive ? 'text-primary' : 'text-[#7a6460]'
                    }`}
                  >
                    {label[language]}
                    {isActive && (
                      <>
                        <span className="absolute inset-x-0 -bottom-1 mx-auto h-[2px] w-[64px] rounded-full bg-primary" />
                        <span className="absolute -bottom-[0.55rem] left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-primary" />
                      </>
                    )}
                  </a>
                );
              })}
            </div>

            <button
              onClick={() => setIsPremiumModalOpen(true)}
              className="flex h-11 items-center gap-2 rounded-full bg-[#ffe4ea] px-6 text-sm font-bold text-primary shadow-[0_10px_22px_-16px_rgba(232,60,122,0.75)] transition-all hover:bg-[#ffd4df]"
            >
              <span>{premiumLabel}</span>
              <Crown size={17} />
            </button>
          </div>

          <div className="flex items-center justify-end">
            <a
              href="#"
              onClick={(event) => {
                event.preventDefault();
                setCurrentView('home');
              }}
              className="block rounded-xl px-2 py-1 transition-transform hover:scale-[1.03]"
            >
              <img
                src="/logo.png"
                alt="Resound Gifts Logo"
                className="h-14 w-auto object-contain md:h-[70px]"
              />
            </a>
          </div>
        </div>
      </div>

      {isMobileOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <button
            className="absolute inset-0 bg-black/45"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close menu"
          />
          <div className={`absolute inset-y-0 ${language === 'ar' ? 'right-0' : 'left-0'} w-[86vw] max-w-sm bg-background shadow-2xl p-6 flex flex-col`}>
            <div className="flex items-center justify-between border-b border-border pb-5">
              <span className="font-serif text-2xl text-primary">Resound Gifts</span>
              <button onClick={() => setIsMobileOpen(false)} className="p-2 text-foreground hover:text-primary" title="Close">
                <X size={22} />
              </button>
            </div>

            <div className="py-6 space-y-2">
              {navItems.map(({ label, view }) => (
                <button key={view} onClick={() => goTo(view)} className="w-full text-start px-4 py-3 rounded-lg hover:bg-secondary text-foreground font-medium">
                  {label[language]}
                </button>
              ))}
              <button
                onClick={() => {
                  setIsPremiumModalOpen(true);
                  setIsMobileOpen(false);
                }}
                className="w-full rounded-lg bg-[#ffe4ea] px-4 py-3 text-start font-bold text-primary"
              >
                {premiumLabel}
              </button>
            </div>

            <div className="mt-auto grid grid-cols-2 gap-3">
              <button onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')} className="border border-border px-4 py-3 rounded-full text-sm flex items-center justify-center gap-2">
                <Globe size={16} />
                {language === 'en' ? 'العربية' : 'English'}
              </button>
              <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className="border border-border px-4 py-3 rounded-full text-sm flex items-center justify-center gap-2">
                {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
                {theme === 'light' ? 'Dark' : 'Light'}
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
