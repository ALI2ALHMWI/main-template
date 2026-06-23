import React from 'react';
import { X, Crown } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '../../context/AppContext';

interface PremiumModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function PremiumModal({ isOpen, onClose }: PremiumModalProps) {
  const { language } = useAppContext();

  const content = {
    en: {
      title: 'Resound Premium',
      subtitle: 'A complete world of exceptional gifts and luxury private services.',
      benefits: [
        { text: 'Free and fast same-day delivery for all orders with no minimum limit.', icon: '📦' },
        { text: 'Personal calligrapher to write your messages in gold and Diwani script on luxury paper for free.', icon: '✍️' },
        { text: 'Priority reservation for rare natural Damask roses and special Dutch flowers.', icon: '🌹' },
        { text: 'Private gift consultant via VIP phone to coordinate corporate gifts and difficult occasions.', icon: '🤵' },
      ],
      button: 'Subscribe to Premium Now (Free for our VIP customers)',
    },
    ar: {
      title: 'ريسوند بريميوم (Resound Premium)',
      subtitle: 'عالم متكامل من الهدايا الاستثنائية والخدمات الخاصة الفاخرة',
      benefits: [
        { text: 'توصيل مجاني وسريع في نفس اليوم لجميع الطلبات دون حد أدنى.', icon: '📦' },
        { text: 'خطاط شخصي يدون رسائلك بالذهب والديواني على ورق فاخر مجاناً.', icon: '✍️' },
        { text: 'أولوية حجز الورد الجوري الطبيعي النادر والزهور الهولندية الخاصة.', icon: '🌹' },
        { text: 'مستشار هدايا خاص عبر هاتف كبار الشخصيات لتنسيق هدايا الشركات والمناسبات الصعبة.', icon: '🤵' },
      ],
      button: 'اشتراك بريميوم الآن (متاح مجاناً لعملائنا كبار الشخصيات)',
    },
  };

  const t = content[language as 'en' | 'ar'];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className={`relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl p-8 md:p-12 text-center ${
              language === 'ar' ? 'text-right' : 'text-left'
            }`}
          >
            <button
              onClick={onClose}
              className="absolute top-6 left-6 p-2 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex flex-col items-center mb-8">
              <div className="mb-4 text-4xl">👑</div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 font-serif">
                {t.title}
              </h2>
              <p className="text-primary font-medium text-sm md:text-base">
                {t.subtitle}
              </p>
            </div>

            <div className={`space-y-3 mb-10 ${language === 'ar' ? 'rtl' : 'ltr'}`}>
              {t.benefits.map((benefit, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-4 border border-pink-100 rounded-full bg-pink-50/30 text-gray-700 text-sm md:text-base transition-all hover:bg-pink-50"
                >
                  <span className="flex-shrink-0">{benefit.icon}</span>
                  <span className="flex-grow">{benefit.text}</span>
                </div>
              ))}
            </div>

            <button
              className="w-full py-4 px-6 bg-[#B8860B] hover:bg-[#a37a0a] text-white font-bold rounded-full transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg text-sm md:text-base"
            >
              {t.button}
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
