import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Check, Minus, Plus, Send, Sparkles } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { CARD_TEMPLATES, formatPrice, getWhatsAppUrl, OCCASIONS, PRODUCTS, WRAPPING_STYLES } from '../../resoundData';
import type { CardTemplate, GiftBoxItem, Occasion, Product, WrappingStyle } from '../../types';
import SafeImage from '../ui/SafeImage';

const steps = [
  'builder.step.occasion',
  'builder.step.contents',
  'builder.step.wrapping',
  'builder.step.card',
  'builder.step.review',
];

export default function GiftBuilder() {
  const { t, language } = useAppContext();
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOccasion, setSelectedOccasion] = useState<Occasion | null>(OCCASIONS[0]);
  const [items, setItems] = useState<GiftBoxItem[]>([]);
  const [wrapping, setWrapping] = useState<WrappingStyle | null>(WRAPPING_STYLES[0]);
  const [cardTemplate, setCardTemplate] = useState<CardTemplate>(CARD_TEMPLATES[0]);
  const [cardTo, setCardTo] = useState('');
  const [cardFrom, setCardFrom] = useState('');
  const [cardMessage, setCardMessage] = useState('');
  const [warning, setWarning] = useState('');

  const suggestedProducts = useMemo(() => {
    if (!selectedOccasion) return PRODUCTS;
    return PRODUCTS.filter((product) => product.occasions.includes(selectedOccasion.id));
  }, [selectedOccasion]);

  const itemsTotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const total = itemsTotal + (wrapping?.price ?? 0);

  const updateItem = (product: Product, delta: number) => {
    setWarning('');
    setItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (!existing && delta > 0) {
        return [...prev, { product, quantity: 1 }];
      }
      if (!existing) return prev;
      const nextQty = existing.quantity + delta;
      if (nextQty <= 0) return prev.filter((item) => item.product.id !== product.id);
      return prev.map((item) => item.product.id === product.id ? { ...item, quantity: nextQty } : item);
    });
  };

  const updateItemField = (productId: number, field: 'engravingText' | 'specialNotes', value: string) => {
    setItems((prev) => prev.map((item) => item.product.id === productId ? { ...item, [field]: value } : item));
  };

  const canAdvance = () => {
    if (currentStep === 1 && items.length === 0) {
      setWarning(t('builder.empty'));
      return false;
    }
    if (currentStep === 2 && !wrapping) {
      setWarning(t('builder.requiredWrapping'));
      return false;
    }
    setWarning('');
    return true;
  };

  const next = () => {
    if (!canAdvance()) return;
    setCurrentStep((step) => Math.min(step + 1, steps.length - 1));
  };

  const orderMessage = () => {
    const lines = [
      language === 'ar' ? 'مرحبا ريسوند، أود تنفيذ تصميم هدية فاخرة:' : 'Hello Resound, I would like to create this luxury gift:',
      `${t('builder.step.occasion')}: ${selectedOccasion?.name[language] ?? '-'}`,
      `${t('builder.step.contents')}:`,
      ...items.map((item) => `- ${item.product.name[language]} x${item.quantity}${item.engravingText ? ` | ${t('builder.personalization')}: ${item.engravingText}` : ''}${item.specialNotes ? ` | ${t('builder.notes')}: ${item.specialNotes}` : ''}`),
      `${t('builder.step.wrapping')}: ${wrapping?.name[language] ?? '-'}`,
      `${t('builder.step.card')}: ${cardTemplate.name[language]}`,
      `${t('builder.cardTo')}: ${cardTo || '-'}`,
      `${t('builder.cardFrom')}: ${cardFrom || '-'}`,
      `${t('builder.cardMessage')}: ${cardMessage || '-'}`,
      `${t('builder.total')}: ${formatPrice(total, language)}`,
    ];
    return lines.join('\n');
  };

  const sendToWhatsApp = () => {
    window.open(getWhatsAppUrl(orderMessage()), '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="pt-32 pb-24 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 text-primary text-xs uppercase font-bold bg-primary/10 px-4 py-2 rounded-full mb-5">
            <Sparkles size={16} />
            {t('brand.slogan')}
          </span>
          <h1 className="text-4xl md:text-6xl font-serif text-foreground mb-4">
            {t('builder.title')}
          </h1>
          <p className="text-foreground-muted max-w-2xl mx-auto leading-relaxed">
            {t('builder.subtitle')}
          </p>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10">
          {steps.map((key, index) => {
            const active = currentStep === index;
            const complete = currentStep > index;
            return (
              <button
                key={key}
                onClick={() => setCurrentStep(index)}
                className={`min-w-max flex items-center gap-2 px-4 py-3 rounded-full border text-sm transition-all ${
                  active ? 'bg-primary text-white border-primary' : complete ? 'bg-primary/10 text-primary border-primary/20' : 'bg-surface text-foreground-muted border-border'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-white/20 border border-current/20 flex items-center justify-center text-xs">
                  {complete ? <Check size={13} /> : index + 1}
                </span>
                {t(key)}
              </button>
            );
          })}
        </div>

        {warning && (
          <div className="mb-6 rounded-lg border border-primary/25 bg-primary/10 text-primary px-4 py-3 text-sm">
            {warning}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start">
          <div className="bg-surface border border-border rounded-lg p-5 md:p-8">
            {currentStep === 0 && (
              <div>
                <h2 className="text-3xl font-serif mb-2">{t('builder.chooseOccasion')}</h2>
                <p className="text-foreground-muted mb-8">{t('builder.chooseOccasionDesc')}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {OCCASIONS.map((occasion) => (
                    <button
                      key={occasion.id}
                      onClick={() => setSelectedOccasion(occasion)}
                      className={`text-start border rounded-lg p-5 transition-all ${
                        selectedOccasion?.id === occasion.id ? 'border-primary bg-primary/5 shadow-sm' : 'border-border bg-background hover:border-primary/40'
                      }`}
                    >
                      <span className="text-3xl block mb-4">{occasion.emoji}</span>
                      <span className="font-serif text-xl text-foreground block mb-2">{occasion.name[language]}</span>
                      <span className="text-sm text-foreground-muted leading-relaxed">{occasion.description[language]}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 1 && (
              <div>
                <h2 className="text-3xl font-serif mb-2">{t('builder.chooseContents')}</h2>
                <p className="text-foreground-muted mb-8">{t('builder.chooseContentsDesc')}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {suggestedProducts.map((product) => {
                    const item = items.find((entry) => entry.product.id === product.id);
                    return (
                      <div key={product.id} className="border border-border bg-background rounded-lg overflow-hidden">
                        <div className="grid grid-cols-[120px_1fr] min-h-[150px]">
                          <SafeImage src={product.image} alt={product.name[language]} containerClassName="h-full w-full" />
                          <div className="p-4">
                            <span className="text-xs text-primary font-semibold">{product.category[language]}</span>
                            <h3 className="font-serif text-lg mt-1 mb-2">{product.name[language]}</h3>
                            <p className="text-xs text-foreground-muted leading-relaxed line-clamp-2 mb-3">{product.description[language]}</p>
                            <div className="flex items-center justify-between gap-3">
                              <span className="text-primary font-semibold">{formatPrice(product.price, language)}</span>
                              <div className="flex items-center gap-2">
                                <button onClick={() => updateItem(product, -1)} className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:border-primary">
                                  <Minus size={14} />
                                </button>
                                <span className="w-6 text-center">{item?.quantity ?? 0}</span>
                                <button onClick={() => updateItem(product, 1)} className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center">
                                  <Plus size={14} />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                        {item && (
                          <div className="border-t border-border p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <input
                              value={item.engravingText ?? ''}
                              onChange={(event) => updateItemField(product.id, 'engravingText', event.target.value)}
                              placeholder={t('builder.personalization')}
                              className="bg-surface border border-border rounded-md px-3 py-2 text-sm outline-none focus:border-primary"
                            />
                            <input
                              value={item.specialNotes ?? ''}
                              onChange={(event) => updateItemField(product.id, 'specialNotes', event.target.value)}
                              placeholder={t('builder.notes')}
                              className="bg-surface border border-border rounded-md px-3 py-2 text-sm outline-none focus:border-primary"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div>
                <h2 className="text-3xl font-serif mb-8">{t('builder.chooseWrapping')}</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {WRAPPING_STYLES.map((style) => (
                    <button
                      key={style.id}
                      onClick={() => setWrapping(style)}
                      className={`text-start border rounded-lg overflow-hidden transition-all ${
                        wrapping?.id === style.id ? 'border-primary bg-primary/5 shadow-sm' : 'border-border bg-background hover:border-primary/40'
                      }`}
                    >
                      <SafeImage src={style.image} alt={style.name[language]} containerClassName="h-52 w-full" />
                      <div className="p-5">
                        <h3 className="font-serif text-xl mb-2">{style.name[language]}</h3>
                        <p className="text-sm text-foreground-muted leading-relaxed mb-4">{style.description[language]}</p>
                        <div className="flex justify-between gap-4 text-sm">
                          <span>{style.colorName[language]}</span>
                          <span className="text-primary font-semibold">{formatPrice(style.price, language)}</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {currentStep === 3 && (
              <div>
                <h2 className="text-3xl font-serif mb-8">{t('builder.chooseCard')}</h2>
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    {CARD_TEMPLATES.map((template) => (
                      <button
                        key={template.id}
                        onClick={() => setCardTemplate(template)}
                        className={`w-full text-start border rounded-lg p-4 transition-all ${
                          cardTemplate.id === template.id ? 'border-primary bg-primary/5' : 'border-border bg-background hover:border-primary/40'
                        }`}
                      >
                        <span className="font-serif text-lg">{template.name[language]}</span>
                      </button>
                    ))}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-4">
                      <input value={cardTo} onChange={(e) => setCardTo(e.target.value)} placeholder={t('builder.cardTo')} className="bg-background border border-border rounded-md px-4 py-3 outline-none focus:border-primary" />
                      <input value={cardFrom} onChange={(e) => setCardFrom(e.target.value)} placeholder={t('builder.cardFrom')} className="bg-background border border-border rounded-md px-4 py-3 outline-none focus:border-primary" />
                      <textarea value={cardMessage} onChange={(e) => setCardMessage(e.target.value)} placeholder={t('builder.cardPlaceholder')} rows={5} className="sm:col-span-2 bg-background border border-border rounded-md px-4 py-3 outline-none focus:border-primary resize-none" />
                    </div>
                  </div>
                  <div className="rounded-lg min-h-[360px] p-8 flex flex-col justify-center text-center shadow-sm" style={{ ...cardTemplate.backgroundStyle, color: cardTemplate.textColor }}>
                    <span className="text-sm opacity-80 mb-4">{cardTemplate.ornament}</span>
                    <div className="font-calligraphy text-xl mb-6">{cardTo || t('builder.cardTo')}</div>
                    <p className="font-calligraphy text-2xl leading-loose whitespace-pre-wrap">
                      {cardMessage || (language === 'ar' ? 'تصل هديتك ومعها صدى جميل يبقى في القلب.' : 'May this gift carry a beautiful echo that stays in the heart.')}
                    </p>
                    <div className="font-calligraphy text-xl mt-8">{cardFrom || t('builder.cardFrom')}</div>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 4 && (
              <div>
                <h2 className="text-3xl font-serif mb-8">{t('builder.preview')}</h2>
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex items-center justify-between gap-4 border border-border bg-background rounded-lg p-4">
                      <div>
                        <h3 className="font-serif text-lg">{item.product.name[language]}</h3>
                        <p className="text-sm text-foreground-muted">x{item.quantity}</p>
                      </div>
                      <span className="text-primary font-semibold">{formatPrice(item.product.price * item.quantity, language)}</span>
                    </div>
                  ))}
                  <div className="border border-primary/30 bg-primary/5 rounded-lg p-5">
                    <h3 className="font-serif text-xl mb-2">{wrapping?.name[language]}</h3>
                    <p className="text-sm text-foreground-muted">{cardTemplate.name[language]}</p>
                    <p className="font-calligraphy text-xl mt-4 leading-relaxed">{cardMessage || t('builder.cardPlaceholder')}</p>
                  </div>
                  <button onClick={sendToWhatsApp} className="w-full bg-primary text-white py-4 rounded-full text-sm uppercase font-bold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                    <Send size={18} />
                    {t('builder.sendWhatsApp')}
                  </button>
                </div>
              </div>
            )}

            <div className="flex justify-between gap-4 mt-10 border-t border-border pt-6">
              <button onClick={() => setCurrentStep((step) => Math.max(step - 1, 0))} disabled={currentStep === 0} className="px-6 py-3 rounded-full border border-border disabled:opacity-40">
                {t('builder.back')}
              </button>
              {currentStep < steps.length - 1 && (
                <button onClick={next} className="px-8 py-3 rounded-full bg-primary text-white hover:bg-primary/90">
                  {t('builder.next')}
                </button>
              )}
            </div>
          </div>

          <aside className="bg-surface border border-border rounded-lg p-6 sticky top-28">
            <h2 className="font-serif text-2xl mb-5">{t('builder.preview')}</h2>
            <div className="space-y-4">
              <div>
                <span className="text-xs text-foreground-muted">{t('builder.step.occasion')}</span>
                <p className="font-medium">{selectedOccasion?.emoji} {selectedOccasion?.name[language]}</p>
              </div>
              <div>
                <span className="text-xs text-foreground-muted">{t('builder.step.contents')}</span>
                <div className="mt-2 space-y-2">
                  {items.length === 0 ? (
                    <p className="text-sm text-foreground-muted">{t('builder.empty')}</p>
                  ) : items.map((item) => (
                    <div key={item.product.id} className="flex justify-between gap-3 text-sm">
                      <span>{item.product.name[language]} x{item.quantity}</span>
                      <span>{formatPrice(item.product.price * item.quantity, language)}</span>
                    </div>
                  ))}
                </div>
              </div>
              {wrapping && (
                <div className="flex justify-between gap-3 text-sm border-t border-border pt-4">
                  <span>{wrapping.name[language]}</span>
                  <span>{formatPrice(wrapping.price, language)}</span>
                </div>
              )}
              <div className="border-t border-border pt-5 flex justify-between items-center">
                <span className="font-serif text-xl">{t('builder.total')}</span>
                <span className="font-serif text-2xl text-primary">{formatPrice(total, language)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
