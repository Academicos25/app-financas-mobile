import { CheckCircle2 } from "lucide-react";

export function FeedbackToast({ message }: { message: string }) {
  return (
    <div className="absolute bottom-[92px] left-5 right-5 z-40 rounded-2xl bg-blue-950 px-4 py-3 text-sm font-medium text-white shadow-lg">
      <div className="flex items-center gap-2">
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        <span>{message}</span>
      </div>
    </div>
  );
}
