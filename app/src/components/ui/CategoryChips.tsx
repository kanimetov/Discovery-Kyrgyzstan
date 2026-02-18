"use client";

import { categories, type Category } from "@/lib/data";
import { useLocale } from "@/lib/locale";
import { Mountain, Waves, Landmark, Compass, Snowflake } from "lucide-react";

const icons: Record<Category, React.ReactNode> = {
  lakes: <Waves className="h-4 w-4" />,
  mountains: <Mountain className="h-4 w-4" />,
  cultural: <Landmark className="h-4 w-4" />,
  adventure: <Compass className="h-4 w-4" />,
  winter: <Snowflake className="h-4 w-4" />,
};

interface Props {
  active?: Category | null;
  onSelect: (cat: Category | null) => void;
}

export default function CategoryChips({ active, onSelect }: Props) {
  const { t } = useLocale();

  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onSelect(null)}
        className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition ${
          active === null || active === undefined
            ? "bg-accent text-black"
            : "bg-white/10 text-white/70 hover:bg-white/20"
        }`}
      >
        {t({ en: "All", ru: "Все" })}
      </button>
      {categories.map((c) => (
        <button
          key={c.id}
          onClick={() => onSelect(c.id)}
          className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition ${
            active === c.id
              ? "bg-accent text-black"
              : "bg-white/10 text-white/70 hover:bg-white/20"
          }`}
        >
          {icons[c.id]}
          {t(c.label)}
        </button>
      ))}
    </div>
  );
}
