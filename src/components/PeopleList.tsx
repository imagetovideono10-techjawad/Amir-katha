import React, { useState } from 'react';
import { AppState } from '../store';
import { Plus, Search, User, ChevronRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation } from '../translations';

export function PeopleList({ store, onNavigate }: { store: any; onNavigate: (id: string) => void }) {
  const { people, language } = store.state as AppState;
  const t = useTranslation(language);
  const [isAdding, setIsAdding] = useState(false);
  const [search, setSearch] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    fatherName: '',
    sakanPakistan: '',
    sakanIraq: '',
    sixMonth: '',
    twelveMonth: '',
    date: new Date().toISOString().split('T')[0],
    mobileNumber: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name) return;
    store.addPerson({
      ...formData,
      sixMonth: Number(formData.sixMonth) || 0,
      twelveMonth: Number(formData.twelveMonth) || 0,
    });
    setFormData({
      name: '',
      fatherName: '',
      sakanPakistan: '',
      sakanIraq: '',
      sixMonth: '',
      twelveMonth: '',
      date: new Date().toISOString().split('T')[0],
      mobileNumber: ''
    });
    setIsAdding(false);
  };

  const filteredPeople = people.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">{t.peopleRecords}</h2>
          <p className="text-sm text-slate-500 mt-1">{t.manageContacts}</p>
        </div>
        <button
          onClick={() => setIsAdding(true)}
          className="bg-indigo-600 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2 shadow-sm shadow-indigo-200"
        >
          <Plus className="w-4 h-4" />
          {t.addPerson}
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
              <h3 className="text-lg font-semibold text-slate-900 mb-6">{t.newPersonRecord}</h3>
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.name}</label>
                  <input type="text" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" placeholder={t.fullName} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.fatherName}</label>
                  <input type="text" value={formData.fatherName} onChange={e => setFormData({...formData, fatherName: e.target.value})} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" placeholder={t.fatherName} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.mobileNumber}</label>
                  <input type="tel" value={formData.mobileNumber} onChange={e => setFormData({...formData, mobileNumber: e.target.value})} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" placeholder="+92 300 1234567" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.date}</label>
                  <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.sakanPakistan}</label>
                  <input type="text" value={formData.sakanPakistan} onChange={e => setFormData({...formData, sakanPakistan: e.target.value})} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" placeholder={t.sakanPakistan} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.sakanIraq}</label>
                  <input type="text" value={formData.sakanIraq} onChange={e => setFormData({...formData, sakanIraq: e.target.value})} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" placeholder={t.sakanIraq} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.sixMonthAmount}</label>
                  <input type="number" min="0" value={formData.sixMonth} onChange={e => setFormData({...formData, sixMonth: e.target.value})} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-mono focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" placeholder="0" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">{t.twelveMonthAmount}</label>
                  <input type="number" min="0" value={formData.twelveMonth} onChange={e => setFormData({...formData, twelveMonth: e.target.value})} className="w-full border border-slate-300 rounded-xl px-4 py-2.5 text-sm font-mono focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all" placeholder="0" />
                </div>
                <div className="md:col-span-2 lg:col-span-3 flex justify-end gap-3 mt-4 pt-6 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsAdding(false)}
                    className="px-5 py-2.5 text-sm text-slate-600 hover:bg-slate-100 rounded-xl font-medium transition-colors"
                  >
                    {t.cancel}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 text-sm bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200"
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
        <div className="p-4 sm:p-6 border-b border-slate-100">
          <div className="relative max-w-md">
            <Search className="w-5 h-5 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder={t.searchPeople}
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all bg-slate-50/50 focus:bg-white"
            />
          </div>
        </div>
        
        <div className="divide-y divide-slate-100">
          {filteredPeople.length === 0 ? (
            <div className="p-12 text-center">
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3">
                <Search className="w-6 h-6 text-slate-400" />
              </div>
              <p className="text-slate-500 text-sm">{t.noPeopleFound}</p>
            </div>
          ) : (
            filteredPeople.map(person => {
              const total = (Number(person.sixMonth) || 0) + (Number(person.twelveMonth) || 0);

              return (
                <div
                  key={person.id}
                  onClick={() => onNavigate(person.id)}
                  className="p-4 sm:px-6 hover:bg-slate-50 cursor-pointer transition-colors flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                      <User className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-medium text-slate-900">{person.name}</h4>
                      <p className="text-sm text-slate-500 mt-0.5">
                        {person.fatherName ? `S/O ${person.fatherName}` : ''}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right hidden sm:block">
                      <p className="text-xs text-slate-500 mb-0.5">{t.totalAmount}</p>
                      <p className="text-sm font-semibold text-slate-900 font-mono">
                        PKR {total.toLocaleString()}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-indigo-500 transition-colors" />
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
