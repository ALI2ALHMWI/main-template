import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Heart, ShoppingBag } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { formatPrice, PRODUCTS } from '../../resoundData';
import SafeImage from '../ui/SafeImage';
import { ProductCardSkeleton } from '../ui/ProductCardSkeleton';

export default function BestSellers() {
  const { t, language, wishlist, toggleWishlist, setCurrentView } = useAppContext();
  const [isLoading, setIsLoading] = useState(true);
  const products = PRODUCTS.slice(0, 4);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 450);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="py-24 bg-surface px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
              {t('bestsellers.title')}
            </h2>
            <div className="w-16 h-[2px] bg-primary" />
          </div>
          <button onClick={() => setCurrentView('catalog')} className="text-primary text-sm uppercase hover:text-accent transition-colors">
            {t('bestsellers.viewAll')}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {isLoading
            ? Array.from({ length: 4 }).map((_, i) => <ProductCardSkeleton key={`skeleton-${i}`} />)
            : products.map((product, idx) => (
              <motion.div
                key={product.id}
                onClick={() => setCurrentView('product')}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-background mb-4 rounded-lg">
                  {product.isNew && (
                    <div className={`absolute top-4 ${language === 'ar' ? 'right-4' : 'left-4'} z-10 bg-primary text-white text-xs uppercase px-3 py-1 rounded-full`}>
                      {t('common.new')}
                    </div>
                  )}
                  <SafeImage src={product.image} alt={product.name[language]} containerClassName="absolute inset-0" imageClassName="group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 gap-2">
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
                        className={`w-12 h-12 flex items-center justify-center rounded-md transition-colors ${
                          wishlist.includes(product.id) ? 'bg-primary text-white' : 'bg-white text-black hover:text-primary'
                        }`}
                        title="Wishlist"
                      >
                        <Heart size={20} className={wishlist.includes(product.id) ? 'fill-current' : ''} />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="text-center">
                  <span className="text-xs text-foreground-muted uppercase mb-1 block">
                    {product.category[language]}
                  </span>
                  <h3 className="font-serif text-lg text-foreground mb-2 group-hover:text-primary transition-colors min-h-[3.25rem]">
                    {product.name[language]}
                  </h3>
                  <span className="text-primary font-medium">
                    {formatPrice(product.price, language)}
                  </span>
                </div>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
