import React, { useState } from 'react';
import { AppState } from '../store';
import { ArrowLeft, Trash2, User, MapPin, Phone, Calendar } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from '../translations';

export function PersonDetail({ store, personId, onBack }: { store: any; personId: string; onBack: () => void }) {
  const { people, language } = store.state as AppState;
  const t = useTranslation(language);
  const person = people.find(p => p.id === personId);
  
  const [showDeletePerson, setShowDeletePerson] = useState(false);

  if (!person) return <div>Record not found</div>;

  const sixMonthAmount = Number(person.sixMonth) || 0;
  const twelveMonthAmount = Number(person.twelveMonth) || 0;
  const totalAmount = sixMonthAmount + twelveMonthAmount;

  const handleDeletePerson = () => {
    store.deletePerson(personId);
    onBack();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 max-w-4xl mx-auto"
    >
      <button 
        onClick={onBack} 
        className="flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        {t.backToPeople}
      </button>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-slate-100 flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="flex items-start gap-5">
            <div className="w-16 h-16 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 flex-shrink-0 shadow-inner">
              <User className="w-8 h-8" />
            </div>
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">{person.name}</h2>
              {person.fatherName && (
                <p className="text-slate-500 mt-1">S/O {person.fatherName}</p>
              )}
            </div>
          </div>
          
          {showDeletePerson ? (
            <div className="flex items-center gap-3 bg-red-50 p-3 rounded-xl border border-red-100">
              <span className="text-sm text-red-700 font-medium whitespace-nowrap">{t.deleteConfirm}</span>
              <div className="flex items-center gap-2">
                <button onClick={handleDeletePerson} className="text-sm bg-red-600 hover:bg-red-700 text-white px-4 py-1.5 rounded-lg transition-colors font-medium">{t.yes}</button>
                <button onClick={() => setShowDeletePerson(false)} className="text-sm bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 px-4 py-1.5 rounded-lg transition-colors font-medium">{t.no}</button>
              </div>
            </div>
          ) : (
            <button 
              onClick={() => setShowDeletePerson(true)} 
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors self-start"
            >
              <Trash2 className="w-4 h-4" />
              {t.deleteRecord}
            </button>
          )}
        </div>

        <div className="p-6 sm:p-8 bg-slate-50/50">
          <h3 className="text-sm font-semibold text-slate-900 mb-4 uppercase tracking-wider">{t.contactDetails}</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {person.mobileNumber && (
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-slate-500">{t.mobileNumber}</p>
                  <p className="text-sm text-slate-900 mt-0.5">{person.mobileNumber}</p>
                </div>
              </div>
            )}
            {person.date && (
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-slate-500">{t.dateAdded}</p>
                  <p className="text-sm text-slate-900 mt-0.5">{person.date}</p>
                </div>
              </div>
            )}
            {person.sakanPakistan && (
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-slate-500">{t.sakanPakistan}</p>
                  <p className="text-sm text-slate-900 mt-0.5">{person.sakanPakistan}</p>
                </div>
              </div>
            )}
            {person.sakanIraq && (
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-slate-400 mt-0.5" />
                <div>
                  <p className="text-xs font-medium text-slate-500">{t.sakanIraq}</p>
                  <p className="text-sm text-slate-900 mt-0.5">{person.sakanIraq}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
          <p className="text-sm font-medium text-slate-500 mb-2">{t.total6Month}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-medium text-slate-400">PKR</span>
            <p className="text-3xl font-bold tracking-tight text-slate-900 font-mono">{sixMonthAmount.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
          <p className="text-sm font-medium text-slate-500 mb-2">{t.total12Month}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-medium text-slate-400">PKR</span>
            <p className="text-3xl font-bold tracking-tight text-slate-900 font-mono">{twelveMonthAmount.toLocaleString()}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-sm relative overflow-hidden ring-1 ring-emerald-500/20">
          <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>
          <p className="text-sm font-medium text-slate-500 mb-2">{t.totalAmount}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-xs font-medium text-emerald-600">PKR</span>
            <p className="text-3xl font-bold tracking-tight text-emerald-600 font-mono">{totalAmount.toLocaleString()}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
