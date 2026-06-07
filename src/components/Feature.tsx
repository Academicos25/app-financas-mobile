import type { ElementType } from "react";

type FeatureProps = {
  icon: ElementType;
  title: string;
  text: string;
};

export function Feature({ icon: Icon, title, text }: FeatureProps) {
  return (
    <div className="rounded-3xl bg-slate-50 p-4 ring-1 ring-slate-100">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-sm">
        <Icon className="h-5 w-5 text-blue-900" />
      </div>
      <h3 className="font-bold text-slate-950">{title}</h3>
      <p className="mt-1 text-sm text-slate-600">{text}</p>
    </div>
  );
}
