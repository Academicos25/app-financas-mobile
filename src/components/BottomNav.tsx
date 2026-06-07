import { tabs } from "../data/initialData";
import type { Screen } from "../types/finance";

type BottomNavProps = {
  activeTab: Screen;
  setActiveTab: (tab: Screen) => void;
};

export function BottomNav({ activeTab, setActiveTab }: BottomNavProps) {
  return (
    <div className="absolute bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 px-3 pb-5 pt-3 backdrop-blur">
      <div className="grid grid-cols-5 gap-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center rounded-2xl px-1 py-2 text-[10px] font-semibold transition active:scale-95 ${
                active ? "bg-orange-600 text-white" : "text-stone-500 hover:bg-orange-50"
              }`}
            >
              <Icon className="mb-1 h-5 w-5" />
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
