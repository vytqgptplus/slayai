'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { useEffect, useState, useCallback } from 'react';
import { cn } from '@/lib/utils';

type ToastType = 'success' | 'error' | 'info';

interface Toast {
  id: string;
  type: ToastType;
  message: string;
}

// Toast store using useState + useEffect pattern
function createToastStore() {
  let listeners: Array<(toasts: Toast[]) => void> = [];
  let toasts: Toast[] = [];

  const subscribe = (listener: (toasts: Toast[]) => void) => {
    listeners.push(listener);
    return () => {
      listeners = listeners.filter((l) => l !== listener);
    };
  };

  const notify = () => {
    listeners.forEach((listener) => listener([...toasts]));
  };

  return {
    subscribe,
    addToast: (type: ToastType, message: string) => {
      const id = Math.random().toString(36).substring(7);
      toasts = [...toasts, { id, type, message }];
      notify();
      setTimeout(() => {
        toasts = toasts.filter((t) => t.id !== id);
        notify();
      }, 3000);
    },
    removeToast: (id: string) => {
      toasts = toasts.filter((t) => t.id !== id);
      notify();
    },
  };
}

const store = createToastStore();

export const toast = {
  success: (message: string) => store.addToast('success', message),
  error: (message: string) => store.addToast('error', message),
  info: (message: string) => store.addToast('info', message),
};

const icons = {
  success: CheckCircle,
  error: XCircle,
  info: Info,
};

const colors = {
  success: 'bg-success/20 border-success/50 text-success',
  error: 'bg-error/20 border-error/50 text-error',
  info: 'bg-primary/20 border-primary/50 text-primary',
};

function ToastItem({ toast: t, onClose }: { toast: Toast; onClose: () => void }) {
  const Icon = icons[t.type];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      className={cn(
        'flex items-center gap-3 px-4 py-3 rounded-xl border backdrop-blur-sm',
        colors[t.type]
      )}
    >
      <Icon className="w-5 h-5 flex-shrink-0" />
      <p className="text-sm font-medium flex-1">{t.message}</p>
      <button onClick={onClose} className="opacity-60 hover:opacity-100 transition-opacity">
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<Toast[]>([]);

  useEffect(() => {
    return store.subscribe(setToasts);
  }, []);

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] flex flex-col gap-2 w-[calc(100%-32px)] max-w-sm">
      <AnimatePresence>
        {toasts.map((t) => (
          <ToastItem
            key={t.id}
            toast={t}
            onClose={() => store.removeToast(t.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}
