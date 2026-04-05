/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { useStore } from './store';
import { Dashboard } from './components/Dashboard';
import { PeopleList } from './components/PeopleList';
import { PersonDetail } from './components/PersonDetail';
import { Expenditures } from './components/Expenditures';
import { LayoutDashboard, Users, Globe, Receipt } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useTranslation, Language } from './translations';

type View = 'dashboard' | 'people' | 'person' | 'expenditures';

export default function App() {
  const store = useStore();
  const { language } = store.state;
  const t = useTranslation(language);
  
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [selectedPersonId, setSelectedPersonId] = useState<string | null>(null);

  const navigateToPerson = (id: string) => {
    setSelectedPersonId(id);
    setCurrentView('person');
  };

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    store.setLanguage(e.target.value as Language);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 overflow-hidden relative">
      {/* Decorative background blobs for watery effect */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-300/30 blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-300/30 blur-[100px] pointer-events-none"></div>

      {/* Top Navigation Bar */}
      <header className="glass-panel sticky top-0 z-50 px-4 sm:px-6 py-3 flex items-center justify-between">
        {/* Left: Title */}
        <div className="flex items-center gap-3">
          <h1 className="text-xl font-bold tracking-tight text-slate-800 hidden sm:block">
            Kathaa
          </h1>
        </div>

        {/* Center: Navigation Buttons */}
        <div className="flex items-center gap-2 bg-white/40 p-1 rounded-2xl backdrop-blur-md border border-white/50 shadow-inner overflow-x-auto">
          <button
            onClick={() => setCurrentView('dashboard')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap ${
              currentView === 'dashboard'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" />
            <span className="hidden sm:inline">{t.dashboard}</span>
          </button>
          <button
            onClick={() => setCurrentView('people')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap ${
              currentView === 'people' || currentView === 'person'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">{t.peopleRecords}</span>
          </button>
          <button
            onClick={() => setCurrentView('expenditures')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 whitespace-nowrap ${
              currentView === 'expenditures'
                ? 'bg-white text-indigo-600 shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Receipt className="w-4 h-4" />
            <span className="hidden sm:inline">{t.expenditures}</span>
          </button>
        </div>

        {/* Right: Language Selector */}
        <div className="flex items-center gap-2">
          <div className="relative flex items-center glass-button rounded-xl px-3 py-2">
            <Globe className="w-4 h-4 text-slate-500 mr-2" />
            <select
              value={language}
              onChange={handleLanguageChange}
              className="bg-transparent text-sm font-medium text-slate-700 outline-none cursor-pointer appearance-none pr-4"
            >
              <option value="en">English</option>
              <option value="ar">العربية</option>
              <option value="fa">فارسی</option>
            </select>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-auto relative z-10 p-4 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 15, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -15, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="max-w-6xl mx-auto min-h-full"
          >
            {currentView === 'dashboard' && <Dashboard store={store} onNavigate={navigateToPerson} />}
            {currentView === 'people' && <PeopleList store={store} onNavigate={navigateToPerson} />}
            {currentView === 'expenditures' && <Expenditures store={store} />}
            {currentView === 'person' && selectedPersonId && (
              <PersonDetail
                store={store}
                personId={selectedPersonId}
                onBack={() => setCurrentView('people')}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
