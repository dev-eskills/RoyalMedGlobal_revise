"use client";

import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, X } from "lucide-react";
import { cn } from "@/lib/format";

type Toast = { id: number; message: string; type: "success" | "error" };

export function toast(message: string, type: Toast["type"] = "success") {
  window.dispatchEvent(new CustomEvent("rmg-toast", { detail: { message, type } }));
}

export default function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  useEffect(() => {
    let id = 0;
    const onToast = (e: Event) => {
      const { message, type } = (e as CustomEvent<Omit<Toast, "id">>).detail;
      const t = { id: ++id, message, type };
      setToasts((list) => [...list, t]);
      window.setTimeout(() => setToasts((list) => list.filter((x) => x.id !== t.id)), 5000);
    };
    window.addEventListener("rmg-toast", onToast);
    return () => window.removeEventListener("rmg-toast", onToast);
  }, []);
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-4 z-[200] flex flex-col items-center gap-2 px-4">
      {toasts.map((t) => (
        <div
          key={t.id}
          role={t.type === "error" ? "alert" : "status"}
          className={cn(
            "pointer-events-auto flex max-w-md animate-pop-in items-start gap-3 rounded-xl px-4 py-3 text-sm font-medium shadow-lift",
            t.type === "success" ? "bg-primary text-white" : "bg-rose-600 text-white",
          )}
        >
          {t.type === "success" ? <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden /> : <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden />}
          <span>{t.message}</span>
          <button type="button" aria-label="Dismiss" className="-m-1 p-1 opacity-70 hover:opacity-100" onClick={() => setToasts((l) => l.filter((x) => x.id !== t.id))}>
            <X className="size-4" />
          </button>
        </div>
      ))}
    </div>
  );
}
