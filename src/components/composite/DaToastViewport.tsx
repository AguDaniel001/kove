import { AlertCircle, Check, Info } from "lucide-react";
import { useToasts, type ToastVariant } from "../../lib/toast";

const VARIANT_STYLES: Record<
  ToastVariant,
  { icon: typeof Check; dot: string }
> = {
  success: { icon: Check, dot: "bg-primary" },
  error: { icon: AlertCircle, dot: "bg-red-500" },
  info: { icon: Info, dot: "bg-blue-500" },
};

/** Renders the global toast stack. Mounted once by `AppProviders`. */
export function DaToastViewport() {
  const toasts = useToasts();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2">
      {toasts.map((item) => {
        const { icon: Icon, dot } = VARIANT_STYLES[item.variant];
        return (
          <div
            key={item.id}
            className="bg-cta text-white px-4 py-3 rounded-xl shadow-xl border border-neutral-700 text-xs font-medium flex items-center gap-2.5 animate-in fade-in slide-in-from-bottom-2 duration-150"
          >
            <div
              className={`w-4 h-4 rounded-full ${dot} flex items-center justify-center text-white`}
            >
              <Icon className="w-2.5 h-2.5" />
            </div>
            <span>{item.message}</span>
          </div>
        );
      })}
    </div>
  );
}
