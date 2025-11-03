import React, { useEffect, useState } from 'react';
import type { Toast as ToastType } from '../types';

interface ToastProps {
  toast: ToastType;
  onDismiss: (id: number) => void;
}

const toastStyles = {
  success: {
    bg: 'bg-green-500',
    border: 'border-green-600',
    icon: '✓',
  },
  error: {
    bg: 'bg-red-500',
    border: 'border-red-600',
    icon: '!',
  },
  info: {
    bg: 'bg-blue-500',
    border: 'border-blue-600',
    icon: '🔔',
  },
};


export const Toast: React.FC<ToastProps> = ({ toast, onDismiss }) => {
  const [visible, setVisible] = useState(false);
  
  useEffect(() => {
    setVisible(true); // Animate in
    const timer = setTimeout(() => {
      setVisible(false); // Animate out
      setTimeout(() => onDismiss(toast.id), 300); // Remove after animation
    }, 5000);

    return () => clearTimeout(timer);
  }, [toast.id, onDismiss]);
  
  const style = toastStyles[toast.type];

  return (
    <div
      className={`flex items-center w-full max-w-xs p-4 space-x-4 text-gray-100 ${style.bg} rounded-lg shadow-lg border ${style.border} transition-all duration-300 ease-in-out transform ${visible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}`}
      role="alert"
    >
      <div className="text-xl font-bold">{style.icon}</div>
      <div className="text-sm font-normal">{toast.message}</div>
    </div>
  );
};

interface ToastContainerProps {
  toasts: ToastType[];
  onDismiss: (id: number) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onDismiss }) => {
  return (
    <div className="fixed top-5 right-5 z-50 space-y-4">
      {toasts.map(toast => (
        <Toast key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
};
