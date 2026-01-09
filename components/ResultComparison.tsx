
import React, { useState } from 'react';
// Added missing Sparkles icon to the lucide-react imports
import { Download, RefreshCw, Share2, Maximize2, Layers, Check, ChevronLeft, Sparkles } from 'lucide-react';
import { Button } from './Button';

interface ResultComparisonProps {
  originalImage: string;
  generatedImage: string;
  onReset: () => void;
}

export const ResultComparison: React.FC<ResultComparisonProps> = ({ 
  originalImage,
  generatedImage,
  onReset
}) => {
  const [intensity, setIntensity] = useState(75);
  const [selectedTint, setSelectedTint] = useState(0);
  const [viewMode, setViewMode] = useState<'single' | 'side-by-side'>('side-by-side');

  const tints = [
    { color: '#2d1b4e', name: 'Original' },
    { color: '#eab308', name: 'Honey' },
    { color: '#f5f5f5', name: 'Platinum' },
    { color: '#a855f7', name: 'Neon' },
    { color: '#f43f5e', name: 'Rose Gold' },
  ];

  const downloadImage = () => {
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = 'future-self-transformation.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col md:flex-row h-full">
      {/* Main Preview Area */}
      <div className="flex-1 p-8 md:p-12 overflow-y-auto bg-brand-dark flex flex-col items-center">
        <div className="w-full max-w-6xl flex flex-col h-full">
          {/* Top Bar for Result */}
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-extrabold text-white">Transformation Result</h2>
            <div className="flex bg-brand-card p-1 rounded-full border border-white/5">
               <button 
                 onClick={() => setViewMode('side-by-side')}
                 className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${viewMode === 'side-by-side' ? 'bg-brand-primary text-white shadow-lg' : 'text-brand-muted hover:text-white'}`}
               >
                 Side-by-Side
               </button>
               <button 
                 onClick={() => setViewMode('single')}
                 className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${viewMode === 'single' ? 'bg-brand-primary text-white shadow-lg' : 'text-brand-muted hover:text-white'}`}
               >
                 Full View
               </button>
            </div>
          </div>

          {/* Image Canvas */}
          <div className="flex-1 flex items-center justify-center">
            {viewMode === 'side-by-side' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                <div className="space-y-4">
                  <span className="text-xs font-bold text-brand-muted uppercase tracking-widest text-center block">Original</span>
                  <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden border-4 border-brand-surface shadow-2xl relative">
                    <img src={originalImage} className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="space-y-4">
                  <span className="text-xs font-bold text-brand-accent uppercase tracking-widest text-center block">Transformed</span>
                  <div className="aspect-[3/4] rounded-[2.5rem] overflow-hidden border-4 border-brand-primary shadow-[0_0_50px_rgba(147,51,234,0.3)] relative">
                    <img src={generatedImage} className="w-full h-full object-cover" />
                    <div className="absolute top-6 right-6">
                      <div className="w-12 h-12 rounded-full bg-brand-primary flex items-center justify-center text-white">
                        <Sparkles size={20} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-2xl w-full">
                <div className="aspect-[3/4] rounded-[3rem] overflow-hidden border-8 border-brand-card shadow-[0_0_100px_rgba(0,0,0,0.5)] relative">
                  <img src={generatedImage} className="w-full h-full object-cover" />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Professional Inspector Sidebar */}
      <div className="w-full md:w-96 bg-brand-card border-l border-white/5 p-8 overflow-y-auto shrink-0 flex flex-col">
         <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
           <Layers className="text-brand-primary" size={20} /> Adjustment Panel
         </h3>

         <div className="space-y-12">
            {/* Blend Section */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-bold text-white uppercase tracking-wider">Blend Strength</span>
                <span className="text-brand-accent font-mono">{intensity}%</span>
              </div>
              <input 
                type="range" 
                min="0" max="100" 
                value={intensity} 
                onChange={(e) => setIntensity(parseInt(e.target.value))}
                className="w-full h-1.5 bg-brand-surface rounded-full appearance-none cursor-pointer accent-brand-primary"
              />
              <div className="flex justify-between mt-2">
                <span className="text-[10px] text-brand-muted">Subtle</span>
                <span className="text-[10px] text-brand-muted">Maximized</span>
              </div>
            </div>

            {/* Tint Section */}
            <div>
              <span className="text-sm font-bold text-white uppercase tracking-wider block mb-6">Hair Tint Overlay</span>
              <div className="grid grid-cols-5 gap-3">
                {tints.map((tint, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2">
                    <div 
                      onClick={() => setSelectedTint(idx)}
                      className={`w-12 h-12 rounded-full border-2 cursor-pointer transition-all flex items-center justify-center
                        ${selectedTint === idx ? 'border-brand-primary scale-110 shadow-lg' : 'border-transparent opacity-60 hover:opacity-100'}`}
                      style={{ backgroundColor: tint.color === '#2d1b4e' ? '#111' : tint.color }}
                    >
                      {selectedTint === idx && <Check size={16} className="text-white drop-shadow-md" strokeWidth={3} />}
                    </div>
                    <span className={`text-[10px] font-bold ${selectedTint === idx ? 'text-white' : 'text-brand-muted'}`}>{tint.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Info Card */}
            <div className="p-6 rounded-3xl bg-brand-surface/40 border border-white/5">
              <h4 className="text-xs font-bold text-brand-accent uppercase mb-2">AI Insights</h4>
              <p className="text-xs text-brand-muted leading-relaxed">
                Our model preserved your facial geometry while realistically layering {tints[selectedTint].name} tones. Use the blend slider to adjust opacity.
              </p>
            </div>
         </div>

         {/* Final Actions */}
         <div className="mt-auto pt-12 space-y-4">
            <Button onClick={downloadImage} className="w-full h-14 bg-white text-brand-dark hover:bg-slate-200">
              <Download size={18} /> Download Result
            </Button>
            <div className="grid grid-cols-2 gap-4">
              <Button variant="secondary" onClick={onReset} className="h-12 text-xs">
                <RefreshCw size={14} /> Start Over
              </Button>
              <Button variant="secondary" className="h-12 text-xs">
                <Share2 size={14} /> Share Look
              </Button>
            </div>
         </div>
      </div>
    </div>
  );
};
