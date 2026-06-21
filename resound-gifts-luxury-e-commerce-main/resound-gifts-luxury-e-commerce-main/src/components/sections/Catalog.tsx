import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Filter, Heart, Search, ShoppingBag, X } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { CATEGORIES, formatPrice, OCCASIONS, PRODUCTS } from '../../resoundData';
import SafeImage from '../ui/SafeImage';

const SORTS = ['newest', 'popular', 'price_low', 'price_high'];

export default function Catalog() {
  const { t, language, wishlist, toggleWishlist, setCurrentView } = useAppContext();
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<string[]>([]);
  const [priceMax, setPriceMax] = useState(250);
  const [sortBy, setSortBy] = useState('newest');
  const [search, setSearch] = useState('');

  const categoryOptions = useMemo(() => Array.from(new Set(PRODUCTS.map((product) => product.category[language]))), [language]);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category[language]);
      const matchesOccasion = selectedOccasions.length === 0 || selectedOccasions.some((occasion) => product.occasions.includes(occasion));
      const matchesPrice = product.price <= priceMax;
      const haystack = [
        product.name.ar,
        product.name.en,
        product.description.ar,
        product.description.en,
        product.category.ar,
        product.category.en,
        ...product.occasions,
      ].join(' ').toLowerCase();
      return matchesCategory && matchesOccasion && matchesPrice && (!normalizedSearch || haystack.includes(normalizedSearch));
    }).sort((a, b) => {
      if (sortBy === 'price_low') return a.price - b.price;
      if (sortBy === 'price_high') return b.price - a.price;
      if (sortBy === 'popular') return b.occasions.length - a.occasions.length;
      return b.id - a.id;
    });
  }, [language, priceMax, search, selectedCategories, selectedOccasions, sortBy]);

  const toggleValue = (current: string[], value: string, set: (next: string[]) => void) => {
    set(current.includes(value) ? current.filter((entry) => entry !== value) : [...current, value]);
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedOccasions([]);
    setPriceMax(250);
    setSearch('');
  };

  const FilterSidebar = ({ isMobile = false }: { isMobile?: boolean }) => (
    <div className={`w-full ${!isMobile ? 'pr-8 rtl:pl-8 rtl:pr-0 border-r rtl:border-l rtl:border-r-0 border-border' : ''}`}>
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-serif text-xl">{t('filter.filters')}</h3>
        <button onClick={clearFilters} className="text-sm text-primary hover:text-accent transition-colors">
          {t('filter.clear')}
        </button>
        {isMobile && (
          <button onClick={() => setIsMobileFilterOpen(false)} className="p-2" title="Close">
            <X size={24} />
          </button>
        )}
      </div>

      <div className="py-5 border-t border-border">
        <span className="font-medium block mb-4">{t('filter.category')}</span>
        <div className="space-y-3">
          {categoryOptions.map((cat) => (
            <label key={cat} className="flex items-center gap-3 cursor-pointer group">
              <span className={`w-5 h-5 flex items-center justify-center border rounded-sm ${selectedCategories.includes(cat) ? 'bg-primary border-primary text-white' : 'border-border group-hover:border-primary'}`}>
                {selectedCategories.includes(cat) && <Check size={14} />}
              </span>
              <input type="checkbox" checked={selectedCategories.includes(cat)} onChange={() => toggleValue(selectedCategories, cat, setSelectedCategories)} className="hidden" />
              <span className="text-sm text-foreground-muted group-hover:text-foreground">{cat}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="py-5 border-t border-border">
        <span className="font-medium block mb-4">{t('filter.occasion')}</span>
        <div className="space-y-3 max-h-72 overflow-auto pr-1">
          {OCCASIONS.map((occasion) => (
            <label key={occasion.id} className="flex items-center gap-3 cursor-pointer group">
              <span className={`w-5 h-5 flex items-center justify-center border rounded-sm ${selectedOccasions.includes(occasion.id) ? 'bg-primary border-primary text-white' : 'border-border group-hover:border-primary'}`}>
                {selectedOccasions.includes(occasion.id) && <Check size={14} />}
              </span>
              <input type="checkbox" checked={selectedOccasions.includes(occasion.id)} onChange={() => toggleValue(selectedOccasions, occasion.id, setSelectedOccasions)} className="hidden" />
              <span className="text-sm text-foreground-muted group-hover:text-foreground">{occasion.emoji} {occasion.name[language]}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="py-5 border-y border-border">
        <span className="font-medium block mb-4">{t('filter.price')}</span>
        <input type="range" min="50" max="250" step="5" value={priceMax} onChange={(e) => setPriceMax(Number(e.target.value))} className="w-full accent-primary" />
        <div className="flex justify-between mt-3 text-sm text-foreground-muted">
          <span>{formatPrice(50, language)}</span>
          <span>{formatPrice(priceMax, language)}</span>
        </div>
      </div>

      {isMobile && (
        <button onClick={() => setIsMobileFilterOpen(false)} className="mt-8 w-full bg-primary text-white py-4 rounded-full text-sm uppercase font-bold">
          {t('filter.apply')} ({filteredProducts.length})
        </button>
      )}
    </div>
  );

  return (
    <section className="pt-32 pb-24 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-8 mb-12">
          <div>
            <h1 className="text-4xl md:text-6xl font-serif text-foreground mb-4">
              {t('catalog.title')}
            </h1>
            <p className="text-foreground-muted max-w-2xl leading-relaxed">{t('catalog.subtitle')}</p>
          </div>
          <div className="w-full lg:w-auto flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 lg:w-80">
              <Search size={18} className={`absolute top-1/2 -translate-y-1/2 text-primary ${language === 'ar' ? 'right-4' : 'left-4'}`} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('catalog.search')}
                className={`w-full bg-surface border border-border rounded-full py-3 outline-none focus:border-primary ${language === 'ar' ? 'pr-11 pl-4' : 'pl-11 pr-4'}`}
              />
            </div>
            <button onClick={() => setIsMobileFilterOpen(true)} className="lg:hidden flex items-center justify-center gap-2 border border-border rounded-full px-5 py-3">
              <Filter size={16} /> {t('filter.filters')}
            </button>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="bg-surface border border-border rounded-full px-5 py-3 outline-none focus:border-primary">
              {SORTS.map((sort) => (
                <option key={sort} value={sort}>{t(`sort.${sort}`)}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="hidden lg:block w-1/4">
            <FilterSidebar />
          </div>

          <div className="w-full lg:w-3/4">
            {filteredProducts.length === 0 ? (
              <div className="text-center py-24 bg-surface rounded-lg border border-border">
                <p className="text-foreground-muted mb-4">{t('catalog.noProducts')}</p>
                <button onClick={clearFilters} className="text-primary hover:text-accent underline underline-offset-4">
                  {t('catalog.clear')}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <motion.div key={product.id} layout initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="group cursor-pointer">
                    <div onClick={() => setCurrentView('product')} className="relative aspect-[3/4] overflow-hidden bg-surface mb-4 rounded-lg">
                      <SafeImage src={product.image} alt={product.name[language]} containerClassName="absolute inset-0 z-0" imageClassName="group-hover:scale-105" />
                      <div className="absolute inset-0 z-10 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 gap-2">
                        <div className="flex gap-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                          <button onClick={(e) => { e.stopPropagation(); setCurrentView('checkout'); }} className="flex-1 bg-white text-black py-3 text-sm font-medium hover:bg-primary hover:text-white transition-colors flex items-center justify-center gap-2 rounded-md">
                            <ShoppingBag size={18} />
                            {t('product.addCart')}
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleWishlist(product.id);
                            }}
                            className={`w-12 h-12 flex items-center justify-center rounded-md transition-colors ${wishlist.includes(product.id) ? 'bg-primary text-white' : 'bg-white text-black hover:text-primary'}`}
                            title="Wishlist"
                          >
                            <Heart size={20} className={wishlist.includes(product.id) ? 'fill-current' : ''} />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="text-center">
                      <span className="text-xs text-foreground-muted uppercase mb-1 block">{product.category[language]}</span>
                      <h3 className="font-serif text-lg text-foreground mb-2 group-hover:text-primary transition-colors min-h-[3.25rem]">{product.name[language]}</h3>
                      <span className="text-primary font-medium">{formatPrice(product.price, language)}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 z-50 lg:hidden" onClick={() => setIsMobileFilterOpen(false)} />
            <motion.div
              initial={{ x: language === 'ar' ? '100%' : '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: language === 'ar' ? '100%' : '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className={`fixed inset-y-0 ${language === 'ar' ? 'right-0' : 'left-0'} w-full sm:w-96 bg-background z-50 lg:hidden p-6 overflow-y-auto`}
            >
              <FilterSidebar isMobile />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
