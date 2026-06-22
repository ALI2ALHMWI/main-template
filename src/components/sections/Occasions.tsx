import { motion } from 'motion/react';
import { useAppContext } from '../../context/AppContext';
import { OCCASIONS } from '../../resoundData';
import SafeImage from '../ui/SafeImage';

export default function Occasions() {
  const { t, language, setCurrentView } = useAppContext();
  const featured = OCCASIONS.slice(0, 6);

  return (
    <section className="py-24 bg-background px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
            {t('occasions.title')}
          </h2>
          <div className="w-16 h-[2px] bg-primary mx-auto" />
          <p className="mt-6 text-foreground-muted max-w-2xl mx-auto text-sm lg:text-base">
            {t('occasions.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {featured.map((occasion, idx) => (
            <motion.div
              key={occasion.id}
              onClick={() => setCurrentView('catalog')}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="group relative overflow-hidden cursor-pointer aspect-[4/3] rounded-lg"
            >
              <SafeImage src={occasion.image} alt={occasion.name[language]} containerClassName="absolute inset-0 z-0" imageClassName="group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute inset-0 z-10 bg-black/30 group-hover:bg-black/45 transition-colors duration-500" />

              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-6">
                <div className="bg-white/10 backdrop-blur-md border border-white/20 px-6 py-5 rounded-lg text-center transform group-hover:-translate-y-1 transition-all duration-500 w-4/5 max-w-sm">
                  <div className="text-3xl mb-3">{occasion.emoji}</div>
                  <h3 className="text-white text-2xl font-serif">
                    {occasion.name[language]}
                  </h3>
                  <p className="text-white/85 text-xs mt-3 leading-relaxed line-clamp-2">
                    {occasion.description[language]}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
