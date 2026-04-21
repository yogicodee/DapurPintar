import React from 'react';
import { generateMenuPlan } from './services/geminiService';
import { MenuPlan, MenuPreferences, SavedPlan } from './types';
import PreferenceForm from './components/PreferenceForm';
import MealPlanDisplay from './components/MealPlanDisplay';
import ShoppingList from './components/ShoppingList';
import SavedPlansList from './components/SavedPlansList';
import { motion, AnimatePresence } from 'motion/react';
import { Utensils, Sparkles, ChefHat, Info, ArrowLeft, Bookmark, History, Plus } from 'lucide-react';

export default function App() {
  const [plan, setPlan] = React.useState<MenuPlan | null>(null);
  const [currentPrefs, setCurrentPrefs] = React.useState<MenuPreferences | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [savedPlans, setSavedPlans] = React.useState<SavedPlan[]>([]);
  const [view, setView] = React.useState<'new' | 'history'>('new');
  const [isSaved, setIsSaved] = React.useState(false);

  // Load from localStorage
  React.useEffect(() => {
    const stored = localStorage.getItem('dapur_pintar_plans');
    if (stored) {
      try {
        setSavedPlans(JSON.parse(stored));
      } catch (e) {
        console.error('Error parsing saved plans', e);
      }
    }
  }, []);

  const saveToLocal = (plans: SavedPlan[]) => {
    localStorage.setItem('dapur_pintar_plans', JSON.stringify(plans));
    setSavedPlans(plans);
  };

  const handleGenerate = async (prefs: MenuPreferences) => {
    setIsLoading(true);
    setError(null);
    setCurrentPrefs(prefs);
    setIsSaved(false);
    try {
      const newPlan = await generateMenuPlan(prefs);
      setPlan(newPlan);
      // Scroll to plan
      window.scrollTo({ top: window.innerHeight * 0.8, behavior: 'smooth' });
    } catch (err) {
      console.error(err);
      setError('Gagal membuat rencana menu. Pastikan koneksi internet Anda stabil.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = () => {
    if (!plan || !currentPrefs) return;
    
    const newSaved: SavedPlan = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      preferences: currentPrefs,
      plan: plan
    };

    const updated = [...savedPlans, newSaved];
    saveToLocal(updated);
    setIsSaved(true);
  };

  const handleDelete = (id: string) => {
    const updated = savedPlans.filter(p => p.id !== id);
    saveToLocal(updated);
  };

  const handleSelectSaved = (saved: SavedPlan) => {
    setPlan(saved.plan);
    setCurrentPrefs(saved.preferences);
    setIsSaved(true);
    setView('new');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen pb-20">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden bg-neutral-900 border-b border-white/10">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=1920" 
            alt="Food Background"
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-900/50 via-neutral-900/80 to-neutral-900" />
        </div>

        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-xs font-bold uppercase tracking-widest mb-6"
          >
            <Sparkles className="w-4 h-4" /> AI Powered Kitchen
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl text-white mb-6 leading-tight"
          >
            Masak Lebih Cerdas,<br/>
            <span className="text-emerald-500 italic">Makan Lebih Sehat.</span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-neutral-400 text-lg md:text-xl max-w-2xl mx-auto mb-10"
          >
            DapurPintar AI merancang menu mingguan personal dan daftar belanja otomatis 
            berdasarkan preferensi diet, anggaran, dan jumlah porsi Anda.
          </motion.p>

          <div className="flex justify-center gap-4">
            <button 
              onClick={() => { setView('new'); setPlan(null); }}
              className={`px-8 py-3 rounded-2xl font-bold transition-all flex items-center gap-2 ${
                view === 'new' && !plan 
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' 
                  : 'bg-white/5 text-white hover:bg-white/10'
              }`}
            >
              <Plus className="w-5 h-5" /> Buat Baru
            </button>
            <button 
              onClick={() => { setView('history'); setPlan(null); }}
              className={`px-8 py-3 rounded-2xl font-bold transition-all flex items-center gap-2 ${
                view === 'history' 
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/20' 
                  : 'bg-white/5 text-white hover:bg-white/10'
              }`}
            >
              <History className="w-5 h-5" /> Riwayat ({savedPlans.length})
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main id="generate" className="container mx-auto px-6 -mt-32 relative z-20">
        <div className="max-w-4xl mx-auto">
          {!plan ? (
            <AnimatePresence mode="wait">
              {view === 'new' ? (
                <motion.div
                  key="new-form"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-6"
                >
                  <PreferenceForm onSubmit={handleGenerate} isLoading={isLoading} />
                  {error && (
                    <div className="p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-medium text-center">
                      {error}
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="history-list"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <div className="bg-white p-8 rounded-3xl shadow-sm border border-neutral-100 mb-8">
                    <h2 className="text-2xl mb-6">Rencana Tersimpan</h2>
                    <SavedPlansList 
                      plans={savedPlans} 
                      onSelect={handleSelectSaved} 
                      onDelete={handleDelete} 
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              {/* Toolbar */}
              <div className="flex items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-neutral-100">
                <button 
                  onClick={() => { setPlan(null); setView('new'); }}
                  className="flex items-center gap-2 text-sm font-bold text-neutral-400 hover:text-emerald-600 transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" /> Kembali
                </button>
                <div className="flex gap-4">
                  {!isSaved ? (
                    <button 
                      onClick={handleSave}
                      className="flex items-center gap-2 text-sm font-bold text-emerald-600 hover:bg-emerald-50 px-4 py-2 rounded-xl transition-all"
                    >
                      <Bookmark className="w-4 h-4" /> Simpan Rencana
                    </button>
                  ) : (
                    <div className="flex items-center gap-2 text-sm font-bold text-neutral-400 px-4 py-2">
                      <Bookmark className="w-4 h-4 fill-emerald-600 text-emerald-600" /> Tersimpan
                    </div>
                  )}
                  <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-bold uppercase">
                    <ChefHat className="w-4 h-4" /> Menu Siap!
                  </div>
                </div>
              </div>

              {/* Day View */}
              <MealPlanDisplay plan={plan} />

              {/* Shopping List */}
              <ShoppingList items={plan.shoppingList} />

              {/* Footer CTA */}
              <div className="bg-neutral-900 rounded-3xl p-12 text-center text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-3xl -translate-y-1/2 translate-x-1/2" />
                <h2 className="text-3xl mb-4 italic">Siap untuk Berbelanja?</h2>
                <p className="text-neutral-400 mb-8 max-w-md mx-auto">
                  Rencana ini telah dioptimalkan untuk mengurangi limbah makanan dan menghemat anggaran Anda.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <button className="bg-emerald-600 px-8 py-3 rounded-xl font-bold hover:bg-emerald-500 transition-all">
                    Sematkan ke Kalender
                  </button>
                  <button className="bg-white/10 px-8 py-3 rounded-xl font-bold hover:bg-white/20 transition-all border border-white/10">
                    Bagikan Menu
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* Features Grid (Show when no plan) */}
          {!plan && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
              {[
                {
                  icon: <ChefHat className="w-6 h-6" />,
                  title: "Resep Beragam",
                  desc: "Ribuan kombinasi menu sehat dari masakan lokal hingga internasional."
                },
                {
                  icon: <ShoppingListIcon className="w-6 h-6" />, // Defined local wrapper
                  title: "Belanja Otomatis",
                  desc: "Daftar belanja disusun rapi berdasarkan kategori lorong supermarket."
                },
                {
                  icon: <Info className="w-6 h-6" />,
                  title: "Hemat Anggaran",
                  desc: "AI memberikan estimasi bahan yang efisien guna menekan biaya makan."
                }
              ].map((f, i) => (
                <div key={i} className="p-8 bg-white rounded-3xl border border-neutral-100 shadow-sm hover:shadow-md transition-all">
                  <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6">
                    {f.icon}
                  </div>
                  <h3 className="text-lg mb-2">{f.title}</h3>
                  <p className="text-neutral-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <footer className="mt-20 border-t border-neutral-100 py-10">
        <div className="container mx-auto px-6 text-center">
          <p className="text-neutral-400 text-xs font-semibold uppercase tracking-widest flex items-center justify-center gap-2">
            <Sparkles className="w-3 h-3 text-emerald-500" /> DapurPintar AI &copy; 2024
          </p>
        </div>
      </footer>
    </div>
  );
}

function ShoppingListIcon(props: any) {
  return (
    <svg 
      {...props}
      xmlns="http://www.w3.org/2000/svg" 
      width="24" 
      height="24" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="m15 11-5 5-3-3"/><path d="M11 20H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v4"/><path d="M19 16v6"/><path d="M16 19h6"/>
    </svg>
  );
}

