import React from 'react';
import { ArrowLeft, Settings } from 'lucide-react';

interface HeaderProps {
  onBack?: () => void;
  title?: string;
  showBack?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onBack, title, showBack = true }) => {
  return (
    <header className="fixed top-0 w-full z-50 bg-brand-dark/90 backdrop-blur-md pt-safe-top">
      <div className="max-w-lg mx-auto px-4 h-16 flex items-center justify-between">
        {showBack ? (
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-brand-surface flex items-center justify-center text-white hover:bg-brand-card transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
        ) : (
          <div className="w-10" />
        )}
        
        <h1 className="text-lg font-bold text-white">{title || 'Future Self'}</h1>
        
        <button className="w-10 h-10 rounded-full bg-brand-surface flex items-center justify-center text-white hover:bg-brand-card transition-colors">
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
};