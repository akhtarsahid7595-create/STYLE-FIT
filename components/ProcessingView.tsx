import React, { useEffect, useState } from 'react';
import { Sparkles, Lightbulb } from 'lucide-react';

interface ProcessingViewProps {
  userImage: string;
}

export const ProcessingView: React.FC<ProcessingViewProps> = ({ userImage }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) return 95;
        return prev + 1;
      });
    }, 100); // 10s roughly to 95%

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full px-6 text-center">
      {/* Face Scan Animation */}
      <div className="relative w-64 h-64 mb-12">
        <div className="absolute inset-0 rounded-full border-4 border-brand-primary/30"></div>
        <div className="absolute inset-0 rounded-full border-t-4 border-brand-primary animate-spin"></div>
        
        <div className="absolute inset-2 rounded-full overflow-hidden bg-brand-card border-4 border-brand-dark">
          <img src={userImage} alt="Scanning" className="w-full h-full object-cover opacity-50" />
          
          {/* Laser Scan Line */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-primary/80 to-transparent h-1/2 w-full animate-scan opacity-80 blur-sm"></div>
          <div className="absolute inset-0 bg-brand-primary/20 animate-pulse"></div>
        </div>

        {/* Orbiting Particles */}
        <div className="absolute -top-4 -right-4 w-4 h-4 bg-brand-accent rounded-full animate-bounce"></div>
        <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-brand-primary rounded-full animate-ping"></div>
      </div>

      <div className="space-y-2 mb-12">
        <h2 className="text-3xl font-bold text-white flex items-center justify-center gap-2">
          Working Magic <Sparkles className="text-yellow-400 fill-yellow-400" />
        </h2>
        <p className="text-brand-muted">Mapping facial structure...</p>
      </div>

      {/* Progress Bar */}
      <div className="w-full max-w-xs mb-2 flex justify-between text-xs font-bold text-brand-accent uppercase tracking-wider">
        <span>Processing</span>
        <span>{progress}%</span>
      </div>
      <div className="w-full max-w-xs h-2 bg-brand-surface rounded-full overflow-hidden mb-12">
        <div 
          className="h-full bg-gradient-to-r from-brand-primary to-brand-accent transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      {/* Tip Card */}
      <div className="w-full max-w-sm bg-brand-card/50 border border-white/5 rounded-2xl p-4 flex gap-4 text-left">
        <div className="w-10 h-10 rounded-full bg-brand-surface flex items-center justify-center shrink-0 text-brand-accent">
          <Lightbulb size={20} />
        </div>
        <div>
           <h4 className="font-bold text-white text-sm mb-1">Did you know?</h4>
           <p className="text-xs text-brand-muted leading-relaxed">
             Good lighting makes for the best results! Try facing a window next time for cleaner edges.
           </p>
        </div>
      </div>
    </div>
  );
};