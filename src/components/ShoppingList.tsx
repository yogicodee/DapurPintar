import React from 'react';
import { GroceryItem } from '../types';
import { ShoppingBasket, CheckCircle2, Circle, Printer, Download } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Props {
  items: GroceryItem[];
}

export default function ShoppingList({ items: initialItems }: Props) {
  const [items, setItems] = React.useState(initialItems);

  const toggleItem = (name: string) => {
    setItems(items.map(item => 
      item.name === name ? { ...item, checked: !item.checked } : item
    ));
  };

  const categorizedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) acc[item.category] = [];
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, GroceryItem[]>);

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-neutral-100 overflow-hidden">
      <div className="p-8 border-b border-neutral-50 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-600">
            <ShoppingBasket className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl">Daftar Belanja</h2>
            <p className="text-neutral-400 text-xs font-semibold uppercase tracking-wider">
              {items.filter(i => i.checked).length} / {items.length} Barang Dibeli
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button className="p-2 hover:bg-neutral-100 rounded-lg text-neutral-400 transition-colors">
            <Printer className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-neutral-100 rounded-lg text-neutral-400 transition-colors">
            <Download className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="p-8 space-y-8">
        {(Object.entries(categorizedItems) as [string, GroceryItem[]][]).map(([category, catItems]) => (
          <div key={category} className="space-y-4">
            <h3 className="text-sm font-bold text-neutral-400 uppercase tracking-widest px-1">
              {category}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <AnimatePresence>
                {catItems.map((item, idx) => (
                  <motion.button
                    key={item.name}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => toggleItem(item.name)}
                    className={`group flex items-center justify-between p-4 rounded-xl border transition-all ${
                      item.checked
                        ? 'bg-neutral-50 border-transparent opacity-60'
                        : 'bg-white border-neutral-100 hover:border-emerald-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {item.checked ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <Circle className="w-5 h-5 text-neutral-300 group-hover:text-emerald-400 transition-colors" />
                      )}
                      <span className={`text-sm font-medium ${item.checked ? 'line-through text-neutral-400' : 'text-neutral-700'}`}>
                        {item.name}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-neutral-400">
                      {item.amount}
                    </span>
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
