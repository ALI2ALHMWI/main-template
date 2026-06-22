import { useState } from 'react';
import type { FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Bell, Calendar, Gift, Plus, Trash2 } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { OCCASIONS } from '../../resoundData';

interface Reminder {
  id: string;
  name: string;
  date: string;
  occasion: string;
}

export default function GiftReminders() {
  const { t, language } = useAppContext();
  const [reminders, setReminders] = useState<Reminder[]>([
    { id: '1', name: language === 'ar' ? 'الوالدة' : 'Mother', date: '2026-08-15', occasion: 'birthday' },
    { id: '2', name: language === 'ar' ? 'سارة وأحمد' : 'Sarah & Ahmad', date: '2026-09-22', occasion: 'wedding' },
  ]);
  const [isAdding, setIsAdding] = useState(false);
  const [newReminder, setNewReminder] = useState({ name: '', date: '', occasion: 'birthday' });

  const handleAdd = (e: FormEvent) => {
    e.preventDefault();
    if (!newReminder.name || !newReminder.date) return;
    setReminders([...reminders, { ...newReminder, id: Date.now().toString() }]);
    setIsAdding(false);
    setNewReminder({ name: '', date: '', occasion: 'birthday' });
  };

  const getOccasion = (id: string) => OCCASIONS.find((occasion) => occasion.id === id) ?? OCCASIONS[0];

  return (
    <section className="py-24 bg-surface">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-full mb-4">
            <Bell size={24} />
          </div>
          <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-4">
            {t('dashboard.reminders.title')}
          </h2>
          <p className="text-foreground-muted text-sm max-w-lg mx-auto">
            {t('dashboard.reminders.subtitle')}
          </p>
        </div>

        <div className="bg-background border border-border rounded-lg p-6 md:p-8">
          <div className="flex justify-between items-center mb-8 border-b border-border pb-4 gap-4">
            <h3 className="font-serif text-xl flex items-center gap-2">
              <Calendar size={20} className="text-primary" />
              {language === 'ar' ? 'المناسبات القادمة' : 'Upcoming Events'}
            </h3>
            <button onClick={() => setIsAdding(!isAdding)} className="flex items-center gap-2 text-sm uppercase text-primary hover:text-accent transition-colors">
              {isAdding ? (language === 'ar' ? 'إلغاء' : 'Cancel') : <><Plus size={16} /> {t('dashboard.reminders.add')}</>}
            </button>
          </div>

          <AnimatePresence>
            {isAdding && (
              <motion.form initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden mb-8" onSubmit={handleAdd}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-surface p-6 border border-primary/20 rounded-lg">
                  <label>
                    <span className="block text-xs uppercase text-foreground-muted mb-2">{t('dashboard.reminders.name')}</span>
                    <input value={newReminder.name} onChange={(e) => setNewReminder({ ...newReminder, name: e.target.value })} className="w-full bg-background border border-border px-4 py-2 outline-none focus:border-primary h-11 rounded-md" />
                  </label>
                  <label>
                    <span className="block text-xs uppercase text-foreground-muted mb-2">{t('dashboard.reminders.date')}</span>
                    <input type="date" value={newReminder.date} onChange={(e) => setNewReminder({ ...newReminder, date: e.target.value })} className="w-full bg-background border border-border px-4 py-2 outline-none focus:border-primary h-11 rounded-md" />
                  </label>
                  <label>
                    <span className="block text-xs uppercase text-foreground-muted mb-2">{t('dashboard.reminders.occasion')}</span>
                    <select value={newReminder.occasion} onChange={(e) => setNewReminder({ ...newReminder, occasion: e.target.value })} className="w-full bg-background border border-border px-4 py-2 outline-none focus:border-primary h-11 rounded-md">
                      {OCCASIONS.map((occasion) => (
                        <option key={occasion.id} value={occasion.id}>{occasion.name[language]}</option>
                      ))}
                    </select>
                  </label>
                  <div className="md:col-span-3 mt-2">
                    <button type="submit" className="w-full bg-primary text-white py-3 rounded-full uppercase text-sm hover:bg-primary/90 transition-colors">
                      {t('dashboard.reminders.save')}
                    </button>
                  </div>
                </div>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="space-y-4">
            {reminders.length === 0 ? (
              <div className="text-center py-8 text-foreground-muted">
                <Gift size={32} className="mx-auto mb-4 opacity-50" />
                <p>{t('dashboard.reminders.empty')}</p>
              </div>
            ) : reminders.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()).map((reminder) => {
              const dateObj = new Date(reminder.date);
              const month = dateObj.toLocaleString(language === 'ar' ? 'ar-SA' : 'en-US', { month: 'short' });
              const day = dateObj.getDate();
              const year = dateObj.getFullYear();
              const occasion = getOccasion(reminder.occasion);
              return (
                <motion.div layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} key={reminder.id} className="flex items-center justify-between p-4 border border-border rounded-lg hover:border-primary/50 transition-colors bg-surface group gap-4">
                  <div className="flex items-center gap-5 min-w-0">
                    <div className="w-16 h-16 bg-background flex flex-col items-center justify-center border border-border rounded-md shrink-0">
                      <span className="text-xs uppercase text-primary">{month}</span>
                      <span className="text-xl font-serif leading-none mt-1">{day}</span>
                    </div>
                    <div className="min-w-0">
                      <h4 className="font-serif text-lg truncate">{reminder.name}</h4>
                      <span className="text-sm text-foreground-muted flex items-center gap-2">
                        <span>{occasion.emoji}</span>
                        {occasion.name[language]} · {year}
                      </span>
                    </div>
                  </div>
                  <button onClick={() => setReminders(reminders.filter((entry) => entry.id !== reminder.id))} className="text-foreground-muted hover:text-error transition-all p-2" title="Remove reminder">
                    <Trash2 size={18} />
                  </button>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
