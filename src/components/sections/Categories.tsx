import { motion } from 'motion/react';
import { useAppContext } from '../../context/AppContext';
import { CATEGORIES } from '../../resoundData';
import SafeImage from '../ui/SafeImage';

export default function Categories() {
  const { t, language, setCurrentView } = useAppContext();

  return (
    <section className="py-24 bg-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
            {t('categories.title')}
          </h2>
          <div className="w-16 h-[2px] bg-primary mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CATEGORIES.map((cat, index) => (
            <motion.div
              key={cat.id}
              onClick={() => setCurrentView('catalog')}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative h-[360px] overflow-hidden cursor-pointer rounded-lg"
            >
              <SafeImage
                src={cat.image}
                alt={cat.title[language]}
                containerClassName="absolute inset-0 z-0"
                imageClassName="group-hover:scale-110"
              />
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/70 via-black/20 to-transparent group-hover:from-black/80 transition-colors duration-500" />

              <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center p-8 text-center">
                <h3 className="text-white text-2xl font-serif mb-4 group-hover:-translate-y-1 transition-transform duration-500">
                  {cat.title[language]}
                </h3>
                <span className="text-accent text-sm uppercase opacity-90">
                  {t('categories.explore')}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
