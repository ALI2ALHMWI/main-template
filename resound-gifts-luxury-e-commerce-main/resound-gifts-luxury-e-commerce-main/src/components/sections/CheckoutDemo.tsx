import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calendar, Check, CreditCard, Gift, MapPin, Send, ShieldCheck, User } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { formatPrice, getWhatsAppUrl, PRODUCTS, WRAPPING_STYLES } from '../../resoundData';
import SafeImage from '../ui/SafeImage';

const checkoutSteps = [
  { id: 1, key: 'checkout.customer', icon: User },
  { id: 2, key: 'checkout.delivery', icon: MapPin },
  { id: 3, key: 'checkout.gift', icon: Gift },
  { id: 4, key: 'checkout.payment', icon: CreditCard },
];

export default function CheckoutDemo() {
  const { t, language, setCurrentView, setIsTrackingOpen, setTrackingOrderId } = useAppContext();
  const [currentStep, setCurrentStep] = useState(1);
  const [form, setForm] = useState({
    senderName: '',
    senderPhone: '',
    recipientName: '',
    recipientPhone: '',
    deliveryAddress: '',
    deliveryCity: '',
    deliveryDate: '',
    cardMessage: '',
    paymentMethod: 'transfer',
  });
  const [confirmed, setConfirmed] = useState(false);
  const orderItems = [PRODUCTS[1], PRODUCTS[8]];
  const wrap = WRAPPING_STYLES[0];
  const subtotal = orderItems.reduce((sum, item) => sum + item.price, 0);
  const total = subtotal + wrap.price;

  const setField = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const orderMessage = () => [
    language === 'ar' ? 'مرحبا ريسوند، أود تأكيد طلب هدية:' : 'Hello Resound, I would like to confirm this gift order:',
    `${t('checkout.senderName')}: ${form.senderName || '-'}`,
    `${t('checkout.senderPhone')}: ${form.senderPhone || '-'}`,
    `${t('checkout.recipientName')}: ${form.recipientName || '-'}`,
    `${t('checkout.recipientPhone')}: ${form.recipientPhone || '-'}`,
    `${t('checkout.city')}: ${form.deliveryCity || '-'}`,
    `${t('checkout.address')}: ${form.deliveryAddress || '-'}`,
    `${t('checkout.date')}: ${form.deliveryDate || '-'}`,
    `${t('checkout.gift')}: ${form.cardMessage || '-'}`,
    `${t('checkout.payment')}: ${t(`checkout.${form.paymentMethod}`)}`,
    `${t('checkout.summary')}: ${orderItems.map((item) => item.name[language]).join(', ')}`,
    `${t('builder.step.wrapping')}: ${wrap.name[language]}`,
    `${t('builder.total')}: ${formatPrice(total, language)}`,
  ].join('\n');

  const submit = () => {
    setConfirmed(true);
    window.open(getWhatsAppUrl(orderMessage()), '_blank', 'noopener,noreferrer');
  };

  const Input = ({ field, label, type = 'text' }: { field: keyof typeof form; label: string; type?: string }) => (
    <label className="block">
      <span className="block text-xs uppercase text-foreground-muted mb-2">{label}</span>
      <input
        type={type}
        value={form[field]}
        onChange={(e) => setField(field, e.target.value)}
        className="w-full bg-background border border-border rounded-md px-4 py-3 outline-none focus:border-primary"
      />
    </label>
  );

  const renderStepContent = () => {
    if (confirmed) {
      return (
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-12 space-y-6">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check size={40} className="text-primary" />
          </div>
          <h3 className="font-serif text-3xl">{t('checkout.success')}</h3>
          <p className="text-foreground-muted max-w-sm mx-auto">
            {language === 'ar' ? 'تم فتح الواتساب لإرسال تفاصيل الطلب والتنسيق النهائي.' : 'WhatsApp opened with the order details for final coordination.'}
          </p>
          <div className="pt-6 flex flex-col items-center gap-4">
            <button
              onClick={() => {
                setTrackingOrderId('RES-89234');
                setIsTrackingOpen(true);
                setCurrentView('home');
              }}
              className="bg-primary text-white px-8 py-4 rounded-full uppercase text-sm hover:bg-primary/90 transition-colors w-full max-w-xs"
            >
              {t('nav.track')}
            </button>
            <button onClick={() => setCurrentView('catalog')} className="text-primary text-sm uppercase hover:text-accent transition-colors">
              {t('hero.cta.shop')}
            </button>
          </div>
        </motion.div>
      );
    }

    switch (currentStep) {
      case 1:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <h3 className="font-serif text-2xl">{t('checkout.customer')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input field="senderName" label={t('checkout.senderName')} />
              <Input field="senderPhone" label={t('checkout.senderPhone')} />
            </div>
            <button onClick={() => setCurrentStep(2)} className="w-full bg-primary text-white py-4 rounded-full uppercase text-sm hover:bg-primary/90 transition-colors">
              {t('builder.next')}
            </button>
          </motion.div>
        );
      case 2:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <h3 className="font-serif text-2xl">{t('checkout.delivery')}</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <Input field="recipientName" label={t('checkout.recipientName')} />
              <Input field="recipientPhone" label={t('checkout.recipientPhone')} />
              <Input field="deliveryCity" label={t('checkout.city')} />
              <Input field="deliveryDate" label={t('checkout.date')} type="date" />
              <div className="md:col-span-2">
                <Input field="deliveryAddress" label={t('checkout.address')} />
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setCurrentStep(1)} className="w-1/3 border border-border py-4 rounded-full uppercase text-sm">{t('builder.back')}</button>
              <button onClick={() => setCurrentStep(3)} className="w-2/3 bg-primary text-white py-4 rounded-full uppercase text-sm">{t('builder.next')}</button>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <h3 className="font-serif text-2xl">{t('checkout.gift')}</h3>
            <label className="block">
              <span className="block text-xs uppercase text-foreground-muted mb-2">{t('builder.cardMessage')}</span>
              <textarea
                value={form.cardMessage}
                onChange={(e) => setField('cardMessage', e.target.value)}
                rows={6}
                placeholder={t('builder.cardPlaceholder')}
                className="w-full bg-background border border-border rounded-md px-4 py-3 outline-none focus:border-primary resize-none font-calligraphy text-lg"
              />
            </label>
            <div className="bg-primary/5 border border-primary/15 rounded-lg p-5">
              <h4 className="font-serif text-xl mb-2">{wrap.name[language]}</h4>
              <p className="text-sm text-foreground-muted">{wrap.description[language]}</p>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setCurrentStep(2)} className="w-1/3 border border-border py-4 rounded-full uppercase text-sm">{t('builder.back')}</button>
              <button onClick={() => setCurrentStep(4)} className="w-2/3 bg-primary text-white py-4 rounded-full uppercase text-sm">{t('builder.next')}</button>
            </div>
          </motion.div>
        );
      default:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <h3 className="font-serif text-2xl">{t('checkout.payment')}</h3>
            <div className="space-y-3">
              {(['transfer', 'cod', 'card'] as const).map((method) => (
                <label key={method} className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer ${form.paymentMethod === method ? 'border-primary bg-primary/5' : 'border-border bg-background'}`}>
                  <input type="radio" name="payment" checked={form.paymentMethod === method} onChange={() => setField('paymentMethod', method)} className="accent-primary" />
                  <span>{t(`checkout.${method}`)}</span>
                </label>
              ))}
            </div>
            <div className="flex items-start gap-3 text-sm text-foreground-muted bg-background p-4 border border-border rounded-lg">
              <ShieldCheck size={20} className="text-primary shrink-0" />
              <p>{language === 'ar' ? 'سيتم تنسيق الدفع النهائي والتأكيد عبر الواتساب في هذه النسخة التجريبية.' : 'Final payment coordination and confirmation happen through WhatsApp in this demo.'}</p>
            </div>
            <div className="flex gap-4">
              <button onClick={() => setCurrentStep(3)} className="w-1/3 border border-border py-4 rounded-full uppercase text-sm">{t('builder.back')}</button>
              <button onClick={submit} className="w-2/3 bg-foreground text-background py-4 rounded-full uppercase text-sm hover:bg-primary transition-colors flex justify-center items-center gap-2">
                <Send size={16} /> {t('checkout.placeOrder')}
              </button>
            </div>
          </motion.div>
        );
    }
  };

  return (
    <section className="pt-32 pb-24 bg-background min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h1 className="text-4xl md:text-5xl font-serif text-foreground mb-4">{t('checkout.title')}</h1>
          <div className="w-16 h-[2px] bg-primary mx-auto" />
        </div>

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          <div className="w-full lg:w-2/3">
            {!confirmed && (
              <div className="flex items-center justify-between mb-10 relative">
                <div className="absolute left-0 top-5 w-full h-[1px] bg-border -z-10" />
                {checkoutSteps.map((step) => {
                  const isActive = step.id === currentStep;
                  const isCompleted = step.id < currentStep;
                  const Icon = step.icon;
                  return (
                    <button key={step.id} onClick={() => setCurrentStep(step.id)} className="flex flex-col items-center bg-background px-2">
                      <span className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${isActive ? 'border-primary bg-primary text-white' : isCompleted ? 'border-primary bg-background text-primary' : 'border-border bg-background text-foreground-muted'}`}>
                        {isCompleted ? <Check size={16} /> : <Icon size={16} />}
                      </span>
                      <span className={`text-[10px] uppercase mt-2 hidden sm:block ${isActive ? 'text-primary font-medium' : 'text-foreground-muted'}`}>{t(step.key)}</span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="bg-surface border border-border rounded-lg p-6 md:p-10">
              <AnimatePresence mode="wait">
                <div key={confirmed ? 'confirmed' : currentStep}>{renderStepContent()}</div>
              </AnimatePresence>
            </div>
          </div>

          <aside className="w-full lg:w-1/3">
            <div className="bg-surface border border-border rounded-lg p-6 md:p-8 sticky top-28">
              <h2 className="font-serif text-2xl mb-6">{t('checkout.summary')}</h2>
              <div className="space-y-4 mb-6">
                {orderItems.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <div className="w-20 h-24 shrink-0 overflow-hidden rounded-md">
                      <SafeImage src={item.image} alt={item.name[language]} containerClassName="w-full h-full border border-border" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-serif text-lg leading-tight mb-1">{item.name[language]}</h3>
                      <span className="text-xs text-foreground-muted uppercase block mb-2">Qty: 1</span>
                      <span className="font-medium">{formatPrice(item.price, language)}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t border-border pt-6 mb-6 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-foreground-muted">Subtotal</span>
                  <span>{formatPrice(subtotal, language)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-foreground-muted">{wrap.name[language]}</span>
                  <span>{formatPrice(wrap.price, language)}</span>
                </div>
              </div>
              <div className="border-t border-border pt-6 flex justify-between items-center">
                <span className="font-serif text-xl">{t('builder.total')}</span>
                <span className="font-serif text-xl text-primary">{formatPrice(total, language)}</span>
              </div>
              <div className="mt-8 flex items-center justify-center gap-2 text-xs text-foreground-muted uppercase">
                <Calendar size={14} className="text-primary" /> {t('checkout.delivery')}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
