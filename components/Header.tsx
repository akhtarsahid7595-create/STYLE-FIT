import React from 'react';
import { ChevronLeft, Settings, User, Sparkles, LayoutGrid, Heart } from 'lucide-react';

interface HeaderProps {
  onBack?: () => void;
  title?: string;
  showBack?: boolean;
}

export const Header: React.FC<HeaderProps> = ({ onBack, showBack = true }) => {
  return (
    <header className="fixed top-0 w-full z-[100] bg-brand-dark/60 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          {/* Logo Area */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary to-brand-accent flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
              <Sparkles size={24} />
            </div>
            <span className="text-xl font-black text-white tracking-tighter hidden sm:block">FUTURE SELF <span className="text-brand-primary">AI</span></span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6">
            <a href="#" className="text-sm font-bold text-white flex items-center gap-2 hover:text-brand-primary transition-colors">
              <LayoutGrid size={16} /> Explore
            </a>
            <a href="#" className="text-sm font-bold text-brand-muted flex items-center gap-2 hover:text-white transition-colors">
              <Heart size={16} /> Saved Looks
            </a>
            <a href="#" className="text-sm font-bold text-brand-muted flex items-center gap-2 hover:text-white transition-colors">
               Community
            </a>
          </nav>
        </div>
        
        <div className="flex items-center gap-3">
          {showBack && onBack && (
            <button 
              onClick={onBack}
              className="px-4 h-10 rounded-full bg-brand-surface/50 border border-white/5 flex items-center gap-2 text-white hover:bg-brand-surface transition-colors text-xs font-bold"
            >
              <ChevronLeft size={16} /> BACK
            </button>
          )}
          
          <div className="h-8 w-px bg-white/10 mx-2 hidden sm:block"></div>
          
          <button className="w-10 h-10 rounded-full bg-brand-surface/50 border border-white/5 flex items-center justify-center text-white hover:text-brand-primary transition-colors">
            <Settings size={20} />
          </button>
          
          <button className="flex items-center gap-3 bg-brand-primary/10 hover:bg-brand-primary/20 border border-brand-primary/20 pl-1 pr-4 py-1 rounded-full transition-all group">
             <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center text-white overflow-hidden border border-white/20">
               <User size={16} />
             </div>
             <span className="text-xs font-bold text-brand-primary">MY STUDIO</span>
          </button>
        </div>
      </div>
    </header>
  );
};