"use client";

import { Check } from "lucide-react";
import { hapticSelection } from "@/lib/haptics";

// One compact single-choice list, shared by the reciter, translation and tafsir pickers.
export default function PickerList({ title, items, selected, onSelect, empty }: {
  title?: string;
  items: { id: number; label: string; detail?: string }[];
  selected: number;
  onSelect: (id: number) => void;
  empty?: string;
}) {
  if (items.length === 0) {
    return empty ? <p className="text-center text-sm text-gray-400 py-10">{empty}</p> : null;
  }
  return (
    <section>
      {title && <h2 className="px-3 mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">{title}</h2>}
      <div className="bg-white rounded-2xl shadow-sm divide-y divide-gray-100 overflow-hidden">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => { hapticSelection(); onSelect(item.id); }}
            aria-pressed={item.id === selected}
            className="w-full min-h-14 px-4 py-3 flex items-center gap-3 text-left active:bg-gray-100 transition-colors"
          >
            <span className="flex-1 min-w-0">
              <span className={`block text-base font-medium ${item.id === selected ? "text-primary" : "text-gray-900"}`}>{item.label}</span>
              {item.detail && <span className="block text-sm text-gray-500 truncate">{item.detail}</span>}
            </span>
            {item.id === selected && <Check size={18} className="text-primary shrink-0" />}
          </button>
        ))}
      </div>
    </section>
  );
}
