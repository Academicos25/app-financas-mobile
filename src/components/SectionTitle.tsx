type SectionTitleProps = {
  title: string;
  action?: string;
  onAction?: (message: string) => void;
};

export function SectionTitle({ title, action = "Ver tudo", onAction }: SectionTitleProps) {
  return (
    <div className="mb-3 flex items-center justify-between px-5">
      <h3 className="text-base font-bold text-slate-950">{title}</h3>
      <button
        type="button"
        onClick={() => onAction?.(`${action}: ${title}`)}
        className="text-sm font-semibold text-blue-800 transition active:scale-95"
      >
        {action}
      </button>
    </div>
  );
}
