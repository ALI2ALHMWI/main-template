import { Instagram, Mail, MessageCircle } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { getWhatsAppUrl } from '../../resoundData';

export default function Footer() {
  const { t, setCurrentView, setIsTrackingOpen, language } = useAppContext();
  const quickLinks = [
    { label: t('nav.category'), action: () => setCurrentView('catalog') },
    { label: t('nav.build'), action: () => setCurrentView('builder') },
    { label: t('nav.trending'), action: () => setCurrentView('trending') },
    { label: t('nav.hot_offer'), action: () => setCurrentView('hot_offer') },
  ];

  return (
    <footer className="bg-primary text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand Section */}
          <div className="space-y-6 text-start">
            <button onClick={() => setCurrentView('home')} className="block w-fit">
              <img 
                src="/logo.png" 
                alt="Resound Gifts Logo" 
                className="h-16 w-auto object-contain brightness-0 invert"
              />
            </button>
            <p className="text-white/75 text-sm leading-relaxed max-w-xs text-start">
              {t('footer.aboutText')}
            </p>
            <p className="font-calligraphy text-accent text-2xl text-start">{t('brand.slogan')}</p>
          </div>

          {/* Customer Care Section */}
          <div>
            <h4 className="text-lg font-serif mb-6 text-white">{t('footer.care')}</h4>
            <ul className="space-y-4 text-sm text-white/75">
              <li><button onClick={() => setIsTrackingOpen(true)} className="hover:text-accent transition-colors">{t('nav.track')}</button></li>
              <li><button className="hover:text-accent transition-colors">{t('footer.delivery')}</button></li>
              <li><button className="hover:text-accent transition-colors">{t('footer.returns')}</button></li>
              <li><button className="hover:text-accent transition-colors">{t('footer.faq')}</button></li>
            </ul>
            <div className="flex gap-3 mt-8">
              <a href="https://www.instagram.com/resoundgifts" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center hover:bg-white hover:text-primary transition-colors" title="Instagram">
                <Instagram size={18} />
              </a>
              <a href="mailto:info@resoundgifts.com" className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center hover:bg-white hover:text-primary transition-colors" title="Email">
                <Mail size={18} />
              </a>
              <a href={getWhatsAppUrl(language === 'ar' ? 'مرحبا ريسوند، أود الاستفسار عن الهدايا.' : 'Hello Resound, I would like to ask about gifts.')} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-white/25 flex items-center justify-center hover:bg-white hover:text-primary transition-colors" title="WhatsApp">
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links Section */}
          <div>
            <h4 className="text-lg font-serif mb-6 text-white">{t('footer.links')}</h4>
            <ul className="space-y-4 text-sm text-white/75">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button onClick={link.action} className="hover:text-accent transition-colors text-start">
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter Section */}
          <div>
            <h4 className="text-lg font-serif mb-6 text-white">{t('footer.newsletter')}</h4>
            <p className="text-white/75 text-sm mb-4 leading-relaxed">
              {t('footer.newsletterText')}
            </p>
            <form className="flex border-b border-white/30 pb-2 focus-within:border-accent transition-colors">
              <input type="email" placeholder={t('footer.email')} className="bg-transparent border-none outline-none text-sm flex-1 text-white placeholder:text-white/55 min-w-0" />
              <button type="submit" className="text-accent text-sm uppercase hover:text-white transition-colors">
                {t('footer.subscribe')}
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/55">
            &copy; {new Date().getFullYear()} Resound Gifts. {t('footer.rights')}
          </p>
          <div className="flex gap-4 text-white/55 text-xs">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
