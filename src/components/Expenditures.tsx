import React, { useState } from 'react';
import { AppState } from '../store';
import { Plus, Receipt, Trash2, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from '../translations';

export function Expenditures({ store }: { store: any }) {
  const { expenditures = [], language } = store.state as AppState;
  const t = useTranslation(language);
  const [isAdding, setIsAdding] = useState(false);

  const [formData, setFormData] = useState({
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.amount || !formData.description) return;
    store.addExpenditure({
      amount: Number(formData.amount),
      description: formData.description,
      date: formData.date,
    });
    setFormData({
      amount: '',
      description: '',
      date: new Date().toISOString().split('T')[0],
    });
    setIsAdding(false);
  };

  const sortedExpenditures = [...expenditures].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">{t.expenditures}</h2>
          <p className="text-sm text-slate-500 mt-1">{t.expenditureHistory}</p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="bg-rose-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-rose-700 transition-colors flex items-center gap-2 shadow-sm shadow-rose-200"
        >
          <Plus className="w-4 h-4" />
          {t.addExpenditure}
        </button>
      </div>

      <AnimatePresence>
        {isAdding && (
          <motion.div
            initial={{ opacity: 0, height: 0, marginBottom: 0 }}
            animate={{ opacity: 1, height: 'auto', marginBottom: 24 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0 }}
            className="overflow-hidden"
          >
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-200/60 relative">
              <button 
                onClick={() => setIsAdding(false)}
                className="absolute top-6 right-6 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-lg font-semibold text-slate-900 mb-6">{t.addExpenditure}</h3>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.amount} (PKR) *</label>
                  <input type="number" min="0" required value={formData.amount} onChange={e => setFormData({...formData, amount: e.target.value})} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-mono focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none transition-all" placeholder="0" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.date} *</label>
                  <input type="date" required value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none transition-all" />
                </div>
                <div className="md:col-span-3">
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.description} *</label>
                  <input type="text" required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 outline-none transition-all" placeholder={t.description} />
                </div>
                <div className="md:col-span-3 flex justify-end gap-3 mt-2 pt-6 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsAdding(false)}
                    className="px-5 py-2.5 text-sm text-slate-600 hover:bg-slate-100 rounded-xl font-medium transition-colors"
                  >
                    {t.cancel}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm bg-rose-600 text-white rounded-xl font-medium hover:bg-rose-700 transition-colors shadow-sm shadow-rose-200"
                  >
                    {t.saveRecord}
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden flex flex-col">
        <div className="divide-y divide-slate-100">
          {sortedExpenditures.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
                <Receipt className="w-6 h-6 text-slate-400" />
              </div>
              <p className="text-slate-500 text-sm">{t.noExpenditures}</p>
            </div>
          ) : (
            sortedExpenditures.map(exp => (
              <div
                key={exp.id}
                className="p-4 sm:px-6 hover:bg-slate-50 transition-colors flex items-center justify-between group"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-rose-50 rounded-full flex items-center justify-center text-rose-600">
                    <Receipt className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-medium text-slate-900">{exp.description}</h4>
                    <p className="text-sm text-slate-500 mt-0.5">
                      {exp.date}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm font-semibold text-slate-900 font-mono">
                      PKR {exp.amount.toLocaleString()}
                    </p>
                  </div>
                  <button 
                    onClick={() => store.deleteExpenditure(exp.id)}
                    className="text-slate-300 hover:text-red-500 transition-colors p-2 rounded-lg hover:bg-red-50"
                    title={t.deleteRecord}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
