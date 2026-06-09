import { createContext, useCallback, useContext, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { fadeUp } from "../../lib/motion-presets";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const push = useCallback((message, kind = "success") => {
    const id = Math.random().toString(36).slice(2);
    setToasts((t) => [...t, { id, message, kind }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3600);
  }, []);

  return (
    <ToastContext.Provider value={{ push }}>
      {children}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 pointer-events-none">
        <AnimatePresence>
          {toasts.map((t) => (
            <motion.div
              key={t.id}
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="card pointer-events-auto flex items-center gap-3 px-4 py-3 min-w-[240px]"
            >
              <Icon
                icon={t.kind === "error" ? "lucide:alert-circle" : "lucide:check-circle-2"}
                className="w-5 h-5 shrink-0"
                style={{ color: t.kind === "error" ? "#dc2626" : "var(--brand)" }}
              />
              <span className="text-sm text-[color:var(--text-1)]">{t.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}