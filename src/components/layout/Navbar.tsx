import React from 'react';
import { Menu, Moon, Sun, Globe, X, RotateCcw, Crown } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export default function Navbar() {
  const { language, setLanguage, theme, setTheme, t, setCurrentView, setIsPremiumModalOpen } = useAppContext();
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);

  const navItems = [
    { key: 'nav.home', view: 'home' },
    { key: 'nav.category', view: 'catalog' },
    { key: 'nav.trending', view: 'trending' },
    { key: 'nav.hot_offer', view: 'hot_offer' },
  ] as const;

  const goTo = (view: typeof navItems[number]['view']) => {
    setCurrentView(view);
    setIsMobileOpen(false);
  };

  const textColor = 'text-foreground';

  return (
    <nav className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 transition-all duration-300 pointer-events-none">
      <div className="max-w-7xl mx-auto rounded-2xl border border-border/80 bg-background/95 backdrop-blur-md shadow-[0_18px_45px_-24px_rgba(232,60,122,0.45)] pointer-events-auto">
        <div className="flex justify-between items-center gap-4 px-4 sm:px-5 lg:px-6 py-3">
          <div className="md:hidden flex flex-1 items-center">
            <button onClick={() => setIsMobileOpen(true)} className={`${textColor} hover:text-primary transition-colors`} title="Menu">
              <Menu size={24} />
            </button>
          </div>

          <div className="flex-shrink-0 flex items-center justify-start flex-1 md:flex-none">
            <a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('home'); }} className="block rounded-xl px-2 py-1 transition-colors hover:bg-secondary/70">
              <img 
                src="/logo.png" 
                alt="Resound Gifts Logo" 
                className="h-10 md:h-12 w-auto object-contain transition-transform hover:scale-105"
              />
            </a>
          </div>

          <div className="hidden md:flex flex-1 justify-center items-center gap-4">
            <button 
              onClick={() => setCurrentView('home')}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all border bg-surface/85 text-foreground border-border shadow-sm hover:border-primary/35 hover:text-primary ${textColor}`}
            >
              <span>{language === 'en' ? 'Reset' : 'إعادة البدء'}</span>
              <RotateCcw size={14} />
            </button>

            <button 
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all bg-[#FFE4E6] text-primary shadow-sm hover:bg-[#FFD1D6]"
            >
              <span>{language === 'en' ? 'عربي' : 'English'}</span>
              <Globe size={14} />
            </button>
          </div>

          <div className="hidden md:flex flex-1 justify-end items-center gap-6 rtl:space-x-reverse">
            <button 
              onClick={() => setIsPremiumModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium transition-all bg-[#FFE4E6] text-primary shadow-sm shadow-primary/10 hover:bg-[#FFD1D6]"
            >
              <Crown size={14} />
              <span>{language === 'en' ? 'Subscribe Premium' : 'اشترك بريميوم'}</span>
            </button>

            <div className="flex items-center gap-2">
              {navItems.map(({ key, view }) => (
                <a
                  key={key}
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    goTo(view);
                  }}
                  className={`rounded-full px-3 py-2 text-sm font-medium transition-all hover:bg-secondary hover:text-primary ${textColor}`}
                >
                  {t(key)}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {isMobileOpen && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <button className="absolute inset-0 bg-black/45" onClick={() => setIsMobileOpen(false)} aria-label="Close menu" />
          <div className={`absolute inset-y-0 ${language === 'ar' ? 'right-0' : 'left-0'} w-[86vw] max-w-sm bg-background shadow-2xl p-6 flex flex-col`}>
            <div className="flex items-center justify-between border-b border-border pb-5">
              <span className="font-serif text-2xl text-primary">Resound Gifts</span>
              <button onClick={() => setIsMobileOpen(false)} className="p-2 text-foreground hover:text-primary" title="Close">
                <X size={22} />
              </button>
            </div>

            <div className="py-6 space-y-2">
              {navItems.map(({ key, view }) => (
                <button key={key} onClick={() => goTo(view)} className="w-full text-start px-4 py-3 rounded-lg hover:bg-secondary text-foreground font-medium">
                  {t(key)}
                </button>
              ))}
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
