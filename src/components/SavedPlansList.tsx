import React from 'react';
import { SavedPlan } from '../types';
import { Calendar, Users, Wallet, Trash2, ArrowRight, History } from 'lucide-react';
import { motion } from 'motion/react';

interface Props {
  plans: SavedPlan[];
  onSelect: (plan: SavedPlan) => void;
  onDelete: (id: string) => void;
}

export default function SavedPlansList({ plans, onSelect, onDelete }: Props) {
  if (plans.length === 0) {
    return (
      <div className="text-center py-12 px-6 bg-white rounded-3xl border border-dashed border-neutral-200">
        <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center mx-auto mb-4 text-neutral-300">
          <History className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-medium text-neutral-600">Belum ada rencana tersimpan</h3>
        <p className="text-neutral-400 text-sm mt-1">Rencana yang Anda simpan akan muncul di sini.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {plans.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).map((saved, idx) => (
        <motion.div
          key={saved.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.05 }}
          className="group bg-white p-6 rounded-3xl border border-neutral-100 shadow-sm hover:shadow-md transition-all relative overflow-hidden"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-1">
                {new Date(saved.createdAt).toLocaleDateString('id-ID', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
              <h4 className="text-lg font-bold text-neutral-800">
                Menu {saved.preferences.duration} Hari
              </h4>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onDelete(saved.id);
              }}
              className="p-2 text-neutral-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-1 text-xs font-medium text-neutral-500">
              <Users className="w-3 h-3" /> {saved.preferences.servings} Porsi
            </div>
            <div className="flex items-center gap-1 text-xs font-medium text-neutral-500">
              <Wallet className="w-3 h-3" /> {saved.preferences.budget}
            </div>
            <div className="flex items-center gap-1 text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
              <Calendar className="w-3 h-3" /> {saved.preferences.diet || 'Umum'}
            </div>
          </div>

          <button
            onClick={() => onSelect(saved)}
            className="w-full py-3 bg-neutral-900 group-hover:bg-emerald-600 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all"
          >
            Lihat Rencana <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      ))}
    </div>
  );
}
