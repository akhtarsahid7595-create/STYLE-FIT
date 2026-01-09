import React, { useEffect, useState } from 'react';
import { Sparkles, Lightbulb, Activity, Database, ShieldCheck, Terminal } from 'lucide-react';

interface ProcessingViewProps {
  userImage: string;
}

export const ProcessingView: React.FC<ProcessingViewProps> = ({ userImage }) => {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([
    'Initializing neural network...',
    'Calibrating facial landmarks...',
    'Normalizing pixel depth...',
  ]);

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 98) return 98;
        return prev + Math.floor(Math.random() * 3) + 1;
      });
    }, 150);

    const logList = [
      'Segmenting hair follicles...',
      'Adjusting facial lighting...',
      'Optimizing texture maps...',
      'Calculating volumetric shadow...',
      'Refining hairline contrast...',
      'Applying style reference...',
      'Finalizing rendering engine...',
    ];

    let logIdx = 0;
    const logInterval = setInterval(() => {
      if (logIdx < logList.length) {
        setLogs(prev => [...prev.slice(-4), logList[logIdx]]);
        logIdx++;
      }
    }, 1200);

    return () => {
      clearInterval(progressInterval);
      clearInterval(logInterval);
    };
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full px-6 bg-brand-dark relative overflow-hidden">
      {/* Background Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-[600px] bg-brand-primary/5 rounded-full blur-[150px] -z-10"></div>
      
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Visualization */}
        <div className="flex flex-col items-center justify-center space-y-8">
          <div className="relative w-80 h-80 md:w-96 md:h-96">
            <div className="absolute inset-0 rounded-full border border-brand-primary/20 scale-110"></div>
            <div className="absolute inset-0 rounded-full border border-brand-primary/10 scale-125"></div>
            
            <div className="absolute inset-0 rounded-full border-4 border-brand-primary/30"></div>
            <div className="absolute inset-0 rounded-full border-t-4 border-brand-primary animate-spin duration-[2s]"></div>
            
            <div className="absolute inset-4 rounded-full overflow-hidden bg-brand-card border-8 border-brand-dark shadow-2xl">
              <img src={userImage} alt="Scanning" className="w-full h-full object-cover opacity-40 grayscale" />
              
              {/* Laser Scan Line */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-primary/80 to-transparent h-1/2 w-full animate-scan opacity-90 blur-md"></div>
              
              {/* Scanning Overlay Grid */}
              <div className="absolute inset-0 opacity-20 pointer-events-none" style={{backgroundImage: 'radial-gradient(circle, #9333ea 1px, transparent 1px)', backgroundSize: '16px 16px'}}></div>
            </div>

            {/* Orbiting UI Elements */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-brand-primary text-white text-[10px] font-black px-3 py-1 rounded-full border border-white/20 shadow-lg tracking-widest uppercase">
              Analyzing
            </div>
          </div>
          
          <div className="w-full max-w-md">
            <div className="flex justify-between items-end mb-4">
              <div className="text-left">
                <div className="text-[10px] font-black text-brand-primary uppercase tracking-widest mb-1">System Load</div>
                <div className="text-3xl font-black text-white italic tracking-tighter">PROCESSING <span className="animate-pulse">...</span></div>
              </div>
              <div className="text-right">
                <div className="text-4xl font-black text-brand-accent tracking-tighter">{progress}%</div>
              </div>
            </div>
            
            <div className="h-2 w-full bg-brand-surface rounded-full overflow-hidden border border-white/5">
              <div 
                className="h-full bg-gradient-to-r from-brand-primary via-brand-accent to-white transition-all duration-300 ease-out shadow-[0_0_20px_rgba(147,51,234,0.5)]"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Right: Detailed Logs & Info */}
        <div className="space-y-8 hidden lg:block">
           <div className="bg-brand-card/50 backdrop-blur-md border border-white/10 rounded-[2rem] p-8 space-y-6">
              <div className="flex items-center gap-4 text-brand-accent border-b border-white/5 pb-6">
                <Terminal size={24} />
                <h3 className="font-bold text-xl uppercase tracking-wider">Operation Console</h3>
              </div>
              
              <div className="space-y-4 font-mono">
                {logs.map((log, i) => (
                  <div key={i} className={`flex items-start gap-4 text-sm transition-all duration-300 ${i === logs.length - 1 ? 'text-white' : 'text-brand-muted opacity-50'}`}>
                    <span className="text-brand-primary/50">[{new Date().toLocaleTimeString()}]</span>
                    <span className="flex-1">{log}</span>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/5">
                <div className="bg-brand-dark/50 p-4 rounded-2xl flex items-center gap-3">
                   <Activity className="text-brand-primary" size={20} />
                   <div className="text-[10px] font-bold text-brand-muted uppercase">Latency: <span className="text-white">~120ms</span></div>
                </div>
                <div className="bg-brand-dark/50 p-4 rounded-2xl flex items-center gap-3">
                   <Database className="text-brand-primary" size={20} />
                   <div className="text-[10px] font-bold text-brand-muted uppercase">Model: <span className="text-white">v2.5-F</span></div>
                </div>
              </div>
           </div>

           <div className="bg-gradient-to-br from-brand-primary/20 to-transparent border border-brand-primary/20 rounded-[2rem] p-8 flex gap-6 items-center">
              <div className="w-16 h-16 rounded-2xl bg-brand-primary flex items-center justify-center text-white shrink-0 shadow-lg">
                <ShieldCheck size={32} />
              </div>
              <div>
                <h4 className="font-bold text-white text-lg mb-1">Safety Filter Active</h4>
                <p className="text-xs text-brand-muted leading-relaxed">
                  Our advanced AI ensures all output adheres to our community standards. Your privacy is protected with end-to-end encryption.
                </p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};