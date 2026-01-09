import React, { useState } from 'react';
import { Download, RefreshCw, Share2, Maximize2 } from 'lucide-react';
import { Button } from './Button';

interface ResultComparisonProps {
  originalImage: string;
  generatedImage: string;
  onReset: () => void;
}

export const ResultComparison: React.FC<ResultComparisonProps> = ({ 
  generatedImage,
  onReset
}) => {
  const [intensity, setIntensity] = useState(75);
  const [selectedTint, setSelectedTint] = useState(0);

  const tints = [
    { color: '#2d1b4e', name: 'Original' }, // Original
    { color: '#eab308', name: 'Honey' },    // Yellow/Gold
    { color: '#f5f5f5', name: 'Platinum' }, // White
    { color: '#a855f7', name: 'Neon' },     // Purple
    { color: '#f43f5e', name: 'Rose Gold' },// Pink
  ];

  const downloadImage = () => {
    const link = document.createElement('a');
    link.href = generatedImage;
    link.download = 'future-self-result.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-lg mx-auto pb-safe-bottom animate-fade-in relative flex flex-col h-full">
      {/* Image Preview Card */}
      <div className="flex-1 relative mx-4 mt-4 mb-6">
        <div className="relative w-full h-full aspect-[3/4] rounded-[2.5rem] overflow-hidden border-4 border-white bg-brand-card shadow-2xl">
          <img 
            src={generatedImage} 
            alt="Result" 
            className="w-full h-full object-cover"
          />
          
          <div className="absolute top-4 right-4">
            <button className="w-10 h-10 rounded-full bg-black/30 backdrop-blur flex items-center justify-center text-white">
              <Maximize2 size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Controls Container */}
      <div className="bg-brand-card rounded-t-3xl p-6 pb-8 border-t border-white/5">
        
        {/* Intensity Slider */}
        <div className="mb-8">
          <div className="flex justify-between text-xs font-bold text-white uppercase tracking-wider mb-3">
            <span>Blend Intensity</span>
            <span className="text-brand-accent">{intensity}%</span>
          </div>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={intensity}
            onChange={(e) => setIntensity(parseInt(e.target.value))}
            className="w-full h-1 bg-brand-surface rounded-lg appearance-none cursor-pointer accent-brand-primary"
          />
        </div>

        {/* Tints */}
        <div className="mb-8">
          <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4">Hair Tints</h3>
          <div className="flex justify-between gap-2">
            {tints.map((tint, idx) => (
              <div key={idx} className="flex flex-col items-center gap-2" onClick={() => setSelectedTint(idx)}>
                <div 
                  className={`w-12 h-12 rounded-full border-2 cursor-pointer transition-all ${selectedTint === idx ? 'border-brand-primary scale-110' : 'border-transparent opacity-70'}`}
                  style={{ backgroundColor: tint.color === '#2d1b4e' ? 'transparent' : tint.color, backgroundImage: tint.color === '#2d1b4e' ? 'linear-gradient(135deg, #333 0%, #000 100%)' : 'none' }}
                >
                   {selectedTint === idx && (
                     <div className="w-full h-full flex items-center justify-center text-white drop-shadow-md">
                       <div className="w-4 h-4 rounded-full bg-white"></div>
                     </div>
                   )}
                </div>
                <span className={`text-[10px] font-medium ${selectedTint === idx ? 'text-white' : 'text-brand-muted'}`}>
                  {tint.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
           <button 
             onClick={onReset}
             className="flex-1 py-4 rounded-full border border-white/10 text-white font-bold text-sm flex items-center justify-center gap-2 hover:bg-brand-surface transition-colors"
           >
             <RefreshCw size={18} />
             Try Another
           </button>
           <button 
             onClick={downloadImage}
             className="flex-[2] py-4 rounded-full bg-brand-primary text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-brand-primary/30 hover:bg-purple-500 transition-colors"
           >
             Save & Share
             <Share2 size={18} />
           </button>
        </div>

      </div>
    </div>
  );
};