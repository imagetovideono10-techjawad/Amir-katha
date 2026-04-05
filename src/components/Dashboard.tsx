import React from 'react';
import { AppState } from '../store';
import { TrendingUp, Briefcase, Calculator, Users, ArrowUpRight, Receipt, Wallet, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { useTranslation } from '../translations';
import { exportToExcel } from '../lib/export';

export function Dashboard({ store, onNavigate }: { store: any; onNavigate: (id: string) => void }) {
  const { people, expenditures = [], language } = store.state as AppState;
  const t = useTranslation(language);

  const totalSixMonth = people.reduce((sum, p) => sum + (Number(p.sixMonth) || 0), 0);
  const totalTwelveMonth = people.reduce((sum, p) => sum + (Number(p.twelveMonth) || 0), 0);
  const grandTotal = totalSixMonth + totalTwelveMonth;
  
  const totalExpenditures = expenditures.reduce((sum, e) => sum + (Number(e.amount) || 0), 0);
  const netTotal = grandTotal - totalExpenditures;

  const handleExport = () => {
    exportToExcel(people, expenditures, language);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">{t.overview}</h2>
          <p className="text-sm text-slate-500 mt-1">{t.overviewDesc}</p>
        </div>
        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors shadow-sm shadow-indigo-200 active:scale-95"
        >
          <Download className="w-4 h-4" />
          {t.exportData}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div variants={item}>
          <StatCard
            title={t.total6Month}
            amount={totalSixMonth}
            icon={<Briefcase className="w-5 h-5 text-blue-600" />}
            bg="bg-blue-50 ring-blue-100"
          />
        </motion.div>
        <motion.div variants={item}>
          <StatCard
            title={t.total12Month}
            amount={totalTwelveMonth}
            icon={<TrendingUp className="w-5 h-5 text-purple-600" />}
            bg="bg-purple-50 ring-purple-100"
          />
        </motion.div>
        <motion.div variants={item}>
          <StatCard
            title={t.totalExpenditure}
            amount={totalExpenditures}
            icon={<Receipt className="w-5 h-5 text-rose-600" />}
            bg="bg-rose-50 ring-rose-100"
          />
        </motion.div>
        <motion.div variants={item}>
          <StatCard
            title={t.netTotal}
            amount={netTotal}
            icon={<Wallet className="w-5 h-5 text-emerald-600" />}
            bg="bg-emerald-50 ring-emerald-100"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

function StatCard({ title, amount, icon, bg }: { title: string; amount: number; icon: React.ReactNode; bg: string }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 p-6 relative overflow-hidden group hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <div className={`p-2.5 rounded-xl ring-1 ${bg}`}>
          {icon}
        </div>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-xs font-medium text-slate-400">PKR</span>
        <p className="text-3xl font-bold tracking-tight text-slate-900 font-mono">{amount.toLocaleString()}</p>
      </div>
    </div>
  );
}
