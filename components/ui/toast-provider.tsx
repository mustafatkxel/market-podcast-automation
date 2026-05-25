"use client";

import * as React from "react";
import * as ToastPrimitives from "@radix-ui/react-toast";
import { CheckCircle2 } from "lucide-react";

type ToastPayload = {
  title: string;
  description?: string;
};

const TOAST_EVENT = "podcoast:toast";

export function showToast(payload: ToastPayload | string) {
  if (typeof window === "undefined") return;
  const detail = typeof payload === "string" ? { title: payload } : payload;
  window.dispatchEvent(new CustomEvent<ToastPayload>(TOAST_EVENT, { detail }));
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toast, setToast] = React.useState<ToastPayload | null>(null);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const handler = (event: Event) => {
      const custom = event as CustomEvent<ToastPayload>;
      setToast(custom.detail);
      setOpen(false);
      window.setTimeout(() => setOpen(true), 40);
    };

    window.addEventListener(TOAST_EVENT, handler);
    return () => window.removeEventListener(TOAST_EVENT, handler);
  }, []);

  return (
    <ToastPrimitives.Provider swipeDirection="right">
      {children}
      <ToastPrimitives.Root
        open={open}
        onOpenChange={setOpen}
        duration={2600}
        className="glass-strong fixed right-4 top-4 z-50 grid w-[calc(100vw-2rem)] max-w-sm gap-1 rounded-3xl p-4 text-white shadow-2xl data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out data-[state=open]:slide-in-from-top-2"
      >
        <div className="flex items-start gap-3">
          <div className="mt-0.5 rounded-full bg-emerald-300/15 p-1 text-emerald-100">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <ToastPrimitives.Title className="text-sm font-semibold">{toast?.title}</ToastPrimitives.Title>
            {toast?.description ? (
              <ToastPrimitives.Description className="mt-1 text-sm text-slate-300">
                {toast.description}
              </ToastPrimitives.Description>
            ) : null}
          </div>
        </div>
      </ToastPrimitives.Root>
      <ToastPrimitives.Viewport className="fixed right-4 top-4 z-50" />
    </ToastPrimitives.Provider>
  );
}
