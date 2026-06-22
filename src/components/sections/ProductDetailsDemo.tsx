import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Heart, Minus, Plus, Share2, ShoppingBag, Sparkles } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { formatPrice, OCCASIONS, PRODUCTS, WRAPPING_STYLES } from '../../resoundData';
import SafeImage from '../ui/SafeImage';
import ZoomableImage from '../ui/ZoomableImage';
import luxuryGiftsImage from '../../assets/images/luxury_gifts_1780873711033.png';

export default function ProductDetailsDemo() {
  const { t, language, wishlist, toggleWishlist, setCurrentView } = useAppContext();
  const [activeTab, setActiveTab] = useState('description');
  const [quantity, setQuantity] = useState(1);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [giftWrapping, setGiftWrapping] = useState(WRAPPING_STYLES[0].id);
  const [showShareOptions, setShowShareOptions] = useState(false);
  const [copied, setCopied] = useState(false);
  const product = PRODUCTS[1];
  const galleryImages = [product.image, WRAPPING_STYLES[0].image, luxuryGiftsImage];
  const selectedWrap = WRAPPING_STYLES.find((wrap) => wrap.id === giftWrapping) ?? WRAPPING_STYLES[0];
  const totalPrice = (product.price + selectedWrap.price) * quantity;
  const suitableOccasions = OCCASIONS.filter((occasion) => product.occasions.includes(occasion.id));

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  const shareText = language === 'ar'
    ? `شاهد ${product.name.ar} من ريسوند للهدايا`
    : `Discover ${product.name.en} from Resound Gifts`;

  return (
    <section className="pt-32 pb-24 bg-surface border-t border-border min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="inline-flex items-center gap-2 text-sm font-medium text-primary uppercase mb-3">
            <Sparkles size={16} />
            {t('product.featured')}
          </span>
          <h1 className="text-4xl md:text-5xl font-serif text-foreground">{product.name[language]}</h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          <div className="w-full lg:w-1/2">
            <ZoomableImage src={galleryImages[activeImageIndex]} alt={product.name[language]} />
            <div className="grid grid-cols-4 gap-4 mt-6">
              {galleryImages.map((imgUrl, idx) => (
                <button key={imgUrl} onClick={() => setActiveImageIndex(idx)} className={`aspect-square bg-background border rounded-md overflow-hidden ${activeImageIndex === idx ? 'border-primary' : 'border-border hover:border-primary/50'}`}>
                  <SafeImage src={imgUrl} alt={`${product.name[language]} ${idx + 1}`} containerClassName="w-full h-full" imageClassName={activeImageIndex === idx ? 'opacity-100' : 'opacity-75 hover:opacity-100'} />
                </button>
              ))}
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <span className="text-xs uppercase text-foreground-muted mb-3 block">{product.category[language]} · {product.brand}</span>
            <p className="text-3xl font-serif text-primary mb-6">{formatPrice(totalPrice, language)}</p>
            <p className="text-foreground-muted leading-relaxed mb-8">{product.description[language]}</p>

            <div className="mb-8">
              <h2 className="text-sm font-bold uppercase mb-3">{t('product.suitable')}</h2>
              <div className="flex flex-wrap gap-2">
                {suitableOccasions.map((occasion) => (
                  <span key={occasion.id} className="bg-primary/10 text-primary border border-primary/15 rounded-full px-3 py-1 text-xs">
                    {occasion.emoji} {occasion.name[language]}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-10">
              <div className="flex justify-between items-baseline mb-4">
                <h2 className="text-sm font-bold uppercase">{t('product.wrapping')}</h2>
                <span className="text-xs font-medium text-primary">+{formatPrice(selectedWrap.price, language)}</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WRAPPING_STYLES.slice(0, 2).map((opt) => (
                  <button key={opt.id} onClick={() => setGiftWrapping(opt.id)} className={`text-start relative border rounded-lg p-4 transition-all ${giftWrapping === opt.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50'}`}>
                    <div className="aspect-[4/3] bg-background mb-4 overflow-hidden rounded-md border border-border/50">
                      <SafeImage src={opt.image} alt={opt.name[language]} containerClassName="w-full h-full" imageClassName="hover:scale-105" />
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-serif text-base text-foreground mb-1">{opt.name[language]}</h3>
                        <p className="text-xs text-foreground-muted leading-relaxed">{opt.description[language]}</p>
                      </div>
                      <span className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-1 ${giftWrapping === opt.id ? 'border-primary' : 'border-border'}`}>
                        {giftWrapping === opt.id && <span className="w-2 h-2 rounded-full bg-primary" />}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 mb-8 border-y border-border py-6">
              <div className="flex items-center border border-border rounded-full shrink-0">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 hover:text-primary transition-colors" title="Decrease">
                  <Minus size={16} />
                </button>
                <span className="w-10 text-center font-serif text-lg">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-3 hover:text-primary transition-colors" title="Increase">
                  <Plus size={16} />
                </button>
              </div>

              <button onClick={() => setCurrentView('checkout')} className="flex-1 min-w-[160px] bg-primary text-white py-4 rounded-full uppercase text-xs sm:text-sm hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                <ShoppingBag size={18} /> {t('product.addCart')}
              </button>

              <button onClick={() => setCurrentView('builder')} className="flex-1 min-w-[170px] border border-primary text-primary py-4 rounded-full uppercase text-xs sm:text-sm hover:bg-primary hover:text-white transition-colors">
                {t('product.addBuilder')}
              </button>

              <button onClick={() => toggleWishlist(product.id)} className={`w-14 h-14 border border-border rounded-full flex items-center justify-center hover:border-primary transition-colors ${wishlist.includes(product.id) ? 'bg-primary text-white border-primary' : 'bg-transparent text-foreground'}`} title="Wishlist">
                <Heart size={20} className={wishlist.includes(product.id) ? 'fill-current' : ''} />
              </button>

              <button onClick={() => setShowShareOptions(!showShareOptions)} className={`w-14 h-14 border border-border rounded-full flex items-center justify-center hover:border-primary hover:text-primary transition-all ${showShareOptions ? 'bg-primary text-white border-primary' : 'bg-transparent text-foreground'}`} title={t('product.share')}>
                <Share2 size={20} />
              </button>
            </div>

            {showShareOptions && (
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} className="mb-8 p-5 border border-primary/25 bg-primary/5 rounded-lg flex flex-col gap-4">
                <button onClick={copyToClipboard} className="flex items-center justify-center gap-2 bg-background border border-border p-4 rounded-md hover:border-primary hover:text-primary transition-all">
                  {copied ? <Check size={18} className="text-primary" /> : <Copy size={18} />}
                  <span className="text-xs uppercase font-medium">{copied ? 'Copied' : 'Copy Link'}</span>
                </button>
                <a href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${shareText} ${window.location.href}`)}`} target="_blank" rel="noopener noreferrer" className="text-center bg-background border border-border p-4 rounded-md hover:border-primary hover:text-primary transition-all text-xs uppercase font-medium">
                  WhatsApp
                </a>
              </motion.div>
            )}

            <div className="space-y-4">
              {[
                ['description', product.description[language]],
                ['specifications', language === 'ar' ? 'يمكن إضافة نقش الاسم، رسالة عربية بخط يدوي، وتنسيق الشريط حسب المناسبة.' : 'Name engraving, handwritten Arabic message, and ribbon styling can be tailored to the occasion.'],
                ['shipping', language === 'ar' ? 'يتوفر التوصيل السريع والتنسيق النهائي عبر الواتساب قبل تجهيز الطلب.' : 'Express delivery and final coordination are available via WhatsApp before preparation.'],
              ].map(([tab, content]) => (
                <div key={tab} className="border border-border rounded-lg overflow-hidden">
                  <button onClick={() => setActiveTab(activeTab === tab ? '' : tab)} className="w-full flex items-center justify-between p-4 bg-background uppercase text-xs font-medium">
                    {t(`product.${tab}`)}
                    <span className={`transition-transform ${activeTab === tab ? 'rotate-45' : ''}`}>+</span>
                  </button>
                  {activeTab === tab && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="p-4 pt-0 text-sm text-foreground-muted bg-background leading-relaxed">
                      {content}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
