import React from 'react';
import { MenuPreferences } from '../types';
import { Sparkles, Users, Calendar, Wallet } from 'lucide-react';

interface Props {
  onSubmit: (prefs: MenuPreferences) => void;
  isLoading: boolean;
}

export default function PreferenceForm({ onSubmit, isLoading }: Props) {
  const [prefs, setPrefs] = React.useState<MenuPreferences>({
    diet: '',
    duration: 7,
    servings: 2,
    budget: 'Sedang',
    exclusions: []
  });

  const [exp, setExp] = React.useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(prefs);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8 bg-white p-8 rounded-3xl shadow-sm border border-neutral-100">
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-semibold text-neutral-600 mb-2">Preferensi Diet</label>
          <input
            type="text"
            placeholder="Contoh: Keto, Vegan, Rendah Karbohidrat..."
            className="input-field"
            value={prefs.diet}
            onChange={(e) => setPrefs({ ...prefs, diet: e.target.value })}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-neutral-600 mb-2">
              <Calendar className="w-4 h-4" /> Durasi (Hari)
            </label>
            <select
              className="input-field appearance-none"
              value={prefs.duration}
              onChange={(e) => setPrefs({ ...prefs, duration: parseInt(e.target.value) })}
            >
              {[1, 3, 5, 7, 10, 14].map(d => (
                <option key={d} value={d}>{d} Hari</option>
              ))}
            </select>
          </div>

          <div>
            <label className="flex items-center gap-2 text-sm font-semibold text-neutral-600 mb-2">
              <Users className="w-4 h-4" /> Jumlah Orang
            </label>
            <input
              type="number"
              min="1"
              max="20"
              className="input-field"
              value={prefs.servings}
              onChange={(e) => setPrefs({ ...prefs, servings: parseInt(e.target.value) })}
            />
          </div>
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-semibold text-neutral-600 mb-2">
            <Wallet className="w-4 h-4" /> Anggaran
          </label>
          <div className="grid grid-cols-3 gap-3">
            {(['Hemat', 'Sedang', 'Mewah'] as const).map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setPrefs({ ...prefs, budget: b })}
                className={`py-3 rounded-xl font-medium transition-all ${
                  prefs.budget === b
                    ? 'bg-emerald-600 text-white shadow-md'
                    : 'bg-neutral-50 text-neutral-600 hover:bg-neutral-100'
                }`}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-neutral-600 mb-2">Pengecualian Bahan</label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Contoh: Kacang, Kerang..."
              className="input-field"
              value={exp}
              onChange={(e) => setExp(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  if (exp.trim()) {
                    setPrefs({ ...prefs, exclusions: [...prefs.exclusions, exp.trim()] });
                    setExp('');
                  }
                }
              }}
            />
            <button
              type="button"
              onClick={() => {
                if (exp.trim()) {
                  setPrefs({ ...prefs, exclusions: [...prefs.exclusions, exp.trim()] });
                  setExp('');
                }
              }}
              className="px-4 py-2 bg-neutral-100 rounded-xl hover:bg-neutral-200"
            >
              Tambah
            </button>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            {prefs.exclusions.map((x, i) => (
              <span key={i} className="px-3 py-1 bg-neutral-100 text-xs font-medium rounded-full flex items-center gap-2">
                {x}
                <button
                  type="button"
                  onClick={() => setPrefs({ ...prefs, exclusions: prefs.exclusions.filter((_, idx) => idx !== i) })}
                  className="hover:text-red-500"
                >
                  &times;
                </button>
              </span>
            ))}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="btn-primary w-full flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            Buat Rencana Menu
          </>
        )}
      </button>
    </form>
  );
}
