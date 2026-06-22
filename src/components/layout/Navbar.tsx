import React from 'react';
import { ShoppingBag, Search, User, Menu, Moon, Sun, Globe, Heart, Truck, X } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';

export default function Navbar() {
  const { language, setLanguage, theme, setTheme, t, wishlist, setCurrentView, setIsTrackingOpen } = useAppContext();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileOpen, setIsMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { key: 'nav.home', view: 'home' },
    { key: 'nav.category', view: 'catalog' },
    { key: 'nav.trending', view: 'trending' },
    { key: 'nav.hot_offer', view: 'hot_offer' },
    { key: 'nav.build', view: 'builder' },
  ] as const;

  const goTo = (view: typeof navItems[number]['view']) => {
    setCurrentView(view);
    setIsMobileOpen(false);
  };

  const textColor = isScrolled ? 'text-foreground' : 'text-white';

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled ? 'bg-background/95 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center gap-4">
          <div className="md:hidden flex flex-1 items-center">
            <button onClick={() => setIsMobileOpen(true)} className={`${textColor} hover:text-primary transition-colors`} title="Menu">
              <Menu size={24} />
            </button>
          </div>

          <div className="flex-shrink-0 flex items-center justify-center flex-1 md:flex-none">
            <a href="#" onClick={(e) => { e.preventDefault(); setCurrentView('home'); }} className="font-serif group text-center flex flex-col items-center">
              <span className="text-2xl md:text-3xl font-bold tracking-widest uppercase text-primary transition-colors">
                Res<span className="text-accent inline-block group-hover:scale-110 transition-transform">♡</span>und
              </span>
              <span className="text-lg md:text-xl font-bold tracking-[0.2em] -mt-1 text-primary">
                Gifts
              </span>
            </a>
          </div>

          <div className="hidden md:flex flex-1 justify-center space-x-6 rtl:space-x-reverse items-center">
            {navItems.slice(0, 4).map(({ key, view }) => (
              <a
                key={key}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  goTo(view);
                }}
                className={`text-sm uppercase transition-colors hover:text-primary ${textColor}`}
              >
                {t(key)}
              </a>
            ))}
          </div>

          <div className="flex flex-1 justify-end items-center space-x-3 rtl:space-x-reverse">
            <button
              onClick={() => setIsTrackingOpen(true)}
              className={`hover:text-primary hover:border-primary transition-colors flex items-center gap-1.5 text-xs uppercase font-serif border border-primary/40 px-2.5 py-1.5 font-medium ${textColor}`}
              title={t('nav.track')}
            >
              <Truck size={14} className="text-primary" />
              <span className="hidden leading-none sm:inline">{t('nav.track')}</span>
            </button>
            <button
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className={`flex items-center gap-1 text-xs uppercase hover:text-primary transition-colors ${textColor}`}
              title="Switch language"
            >
              <Globe size={16} />
              <span className="hidden sm:inline">{language === 'en' ? 'عربي' : 'EN'}</span>
            </button>
            <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} className={`hover:text-primary transition-colors ${textColor}`} title="Theme">
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button className={`hover:text-primary transition-colors hidden sm:block ${textColor}`} title="Search">
              <Search size={20} />
            </button>
            <button className={`hover:text-primary transition-colors hidden sm:block relative ${textColor}`} title="Wishlist">
              <Heart size={20} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button className={`hover:text-primary transition-colors hidden sm:block ${textColor}`} title="Account">
              <User size={20} />
            </button>
            <button onClick={() => setCurrentView('checkout')} className={`hover:text-primary transition-colors relative ${textColor}`} title="Cart">
              <ShoppingBag size={20} />
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">0</span>
            </button>

            <button
              onClick={() => setCurrentView('builder')}
              className={`hidden lg:flex items-center gap-2 px-4 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all duration-300 ${
                isScrolled ? 'bg-primary text-white hover:bg-primary/90 shadow-sm' : 'bg-white text-primary hover:bg-white/90 shadow-md'
              }`}
              title={t('nav.build')}
            >
              {t('nav.build')}
            </button>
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
              <button
                onClick={() => {
                  setIsTrackingOpen(true);
                  setIsMobileOpen(false);
                }}
                className="w-full text-start px-4 py-3 rounded-lg hover:bg-secondary text-foreground font-medium"
              >
                {t('nav.track')}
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
