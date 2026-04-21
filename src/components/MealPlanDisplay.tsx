import React from 'react';
import { MenuPlan, DayPlan, Meal } from '../types';
import { motion } from 'motion/react';
import { Clock, ChefHat, Info } from 'lucide-react';

interface Props {
  plan: MenuPlan;
}

export default function MealPlanDisplay({ plan }: Props) {
  const [selectedDay, setSelectedDay] = React.useState<number>(0);

  if (!plan.days || plan.days.length === 0) return null;

  return (
    <div className="space-y-8">
      {/* Day Selector */}
      <div className="flex gap-2 overflow-x-auto pb-4 no-scrollbar">
        {plan.days.map((day, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedDay(idx)}
            className={`px-6 py-3 rounded-2xl font-semibold transition-all whitespace-nowrap ${
              selectedDay === idx
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100'
                : 'bg-white text-neutral-500 hover:bg-neutral-50 border border-neutral-100'
            }`}
          >
            {day.day}
          </button>
        ))}
      </div>

      {/* Selected Day Meals */}
      <motion.div
        key={selectedDay}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {plan.days[selectedDay].meals.map((meal, idx) => (
          <MealCard key={`${selectedDay}-${idx}`} meal={meal} />
        ))}
      </motion.div>
    </div>
  );
}

interface MealCardProps {
  meal: Meal;
  key?: string;
}

function MealCard({ meal }: MealCardProps) {
  const [showInfo, setShowInfo] = React.useState(false);

  return (
    <div className="group bg-white rounded-3xl overflow-hidden shadow-sm border border-neutral-100 hover:shadow-xl transition-all duration-500 flex flex-col">
      <div className="p-6 flex-1">
        <div className="flex items-center justify-between mb-4">
          <span className="px-3 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full uppercase tracking-wider">
            {meal.type}
          </span>
          {meal.calories && (
            <span className="text-xs font-medium text-neutral-400 flex items-center gap-1">
              <Clock className="w-3 h-3" /> {meal.calories} kkal
            </span>
          )}
        </div>
        
        <h3 className="text-xl mb-3 group-hover:text-emerald-700 transition-colors leading-tight">
          {meal.title}
        </h3>
        
        <p className="text-neutral-500 text-sm mb-6 line-clamp-3">
          {meal.description}
        </p>

        <div className="space-y-3">
          <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-widest flex items-center gap-2">
            <ChefHat className="w-3 h-3" /> Bahan Utama
          </h4>
          <ul className="grid grid-cols-1 gap-1">
            {meal.ingredients.slice(0, 4).map((ing, i) => (
              <li key={i} className="text-sm text-neutral-600 flex justify-between">
                <span>{ing.name}</span>
                <span className="text-neutral-400 text-xs font-medium">{ing.amount}</span>
              </li>
            ))}
            {meal.ingredients.length > 4 && (
              <li className="text-xs text-emerald-600 font-medium pt-1">
                + {meal.ingredients.length - 4} bahan lainnya
              </li>
            )}
          </ul>
        </div>
      </div>

      <button 
        onClick={() => setShowInfo(!showInfo)}
        className="p-4 border-t border-neutral-50 flex items-center justify-center gap-2 text-sm font-semibold text-neutral-500 hover:bg-neutral-50 transition-colors"
      >
        <Info className="w-4 h-4" /> Detail Resep
      </button>

      {showInfo && (
        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="px-6 pb-6"
        >
          <div className="bg-neutral-50 rounded-2xl p-4 space-y-4">
            <div className="space-y-2">
              <h5 className="text-xs font-bold text-neutral-400 uppercase">Semua Bahan:</h5>
              <div className="flex flex-wrap gap-2">
                {meal.ingredients.map((ing, idx) => (
                  <span key={idx} className="bg-white px-2 py-1 rounded-lg text-xs border border-neutral-200">
                    {ing.name} ({ing.amount})
                  </span>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <h5 className="text-xs font-bold text-neutral-400 uppercase">Instruksi:</h5>
              <p className="text-xs text-neutral-600 italic">Disediakan dalam panduan lengkap belanja Anda.</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
