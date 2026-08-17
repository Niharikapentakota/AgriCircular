import React from 'react';
import { useWaste } from '../context/WasteContext';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';

export const Toast = () => {
  const { toastMessage } = useWaste();

  if (!toastMessage) return null;

  return (
    <div
      className="animate-fade-in"
      style={{
        position: 'fixed',
        bottom: '2rem',
        right: '2rem',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        padding: '0.9rem 1.4rem',
        borderRadius: '12px',
        backgroundColor: toastMessage.type === 'error' ? '#ef4444' : '#1b4332',
        color: 'white',
        boxShadow: '0 10px 25px rgba(0,0,0,0.2)',
        fontSize: '0.9rem',
        fontWeight: '600'
      }}
    >
      {toastMessage.type === 'error' ? <AlertCircle size={20} /> : <CheckCircle2 size={20} color="#52b788" />}
      <span>{toastMessage.message}</span>
    </div>
  );
};
