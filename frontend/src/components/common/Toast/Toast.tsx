import React from 'react';
import { useToast } from '../../../context/ToastContext';

export default function Toast() {
  const { message } = useToast();
  if (!message) return null;

  return (
    <div
      role="status"
      className="fixed bottom-5 right-5 z-50 rounded-full bg-[#111827] px-5 py-3 text-xs font-semibold text-white shadow-xl"
    >
      {message}
    </div>
  );
}