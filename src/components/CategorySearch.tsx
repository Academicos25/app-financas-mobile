type CategorySearchProps = {
  value: string;
  onChange: (value: string) => void;
  categories: string[];
  placeholder?: string;
};

export function CategorySearch({
  value,
  onChange,
  categories,
  placeholder = "Pesquisar por categoria",
}: CategorySearchProps) {
  const uniqueCategories = Array.from(new Set(categories.filter(Boolean)));

  return (
    <div className="w-full rounded-3xl bg-white p-4 shadow-sm ring-1 ring-slate-100 dark:bg-slate-900 dark:ring-slate-800">
      <label className="block">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
          Filtro por categoria
        </span>

        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-950 outline-none transition focus:border-blue-900 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-400"
        />
      </label>

      <div className="mt-3 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
        <button
          type="button"
          onClick={() => onChange("")}
          className={`shrink-0 rounded-full px-3 py-2 text-xs font-bold transition active:scale-95 ${
            value === ""
              ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
              : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
          }`}
        >
          Todas
        </button>

        {uniqueCategories.map((category) => (
          <button
            type="button"
            key={category}
            onClick={() => onChange(category)}
            className={`shrink-0 rounded-full px-3 py-2 text-xs font-bold transition active:scale-95 ${
              value.toLowerCase() === category.toLowerCase()
                ? "bg-blue-950 text-white dark:bg-blue-500"
                : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}