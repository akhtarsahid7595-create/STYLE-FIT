import React, { useRef, useState } from 'react';
import { Camera, Image as ImageIcon, RotateCcw, Zap } from 'lucide-react';
import { Button } from './Button';

interface ImageUploaderProps {
  onImageSelect: (base64: string) => void;
  onContinue: () => void;
  preview?: string | null;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ 
  onImageSelect, 
  onContinue,
  preview
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isFlipped, setIsFlipped] = useState(false);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelect(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col h-full w-full max-w-lg mx-auto relative">
      {/* Main Viewfinder Area */}
      <div className="flex-1 relative bg-brand-card rounded-3xl overflow-hidden border border-white/5 shadow-2xl mx-4 my-4">
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          className="hidden" 
        />
        
        {preview ? (
          <div className="relative w-full h-full">
            <img 
              src={preview} 
              alt="Preview" 
              className={`w-full h-full object-cover ${isFlipped ? 'scale-x-[-1]' : ''}`} 
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent"></div>
          </div>
        ) : (
          <div className="relative w-full h-full bg-gradient-to-b from-[#2d1b4e] to-[#0f0716] flex flex-col items-center justify-center">
            {/* Face Guide Overlay */}
            <div className="w-64 h-80 border-2 border-dashed border-white/30 rounded-[50%] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
            
            {/* Crosshair */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 opacity-50">
               <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white"></div>
               <div className="absolute top-0 left-1/2 h-full w-0.5 bg-white"></div>
            </div>

            <p className="absolute top-12 text-white/70 text-sm font-medium">Position your face in the frame</p>
          </div>
        )}

        {/* Camera Controls Overlay */}
        <div className="absolute bottom-0 left-0 w-full p-6 flex items-center justify-between">
            {/* Gallery Button */}
            <button 
              onClick={triggerUpload}
              className="w-12 h-12 rounded-full bg-black/40 backdrop-blur border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-all"
            >
              <ImageIcon size={20} />
            </button>

            {/* Shutter/Action Button */}
            {preview ? (
               <button 
                onClick={onContinue}
                className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center bg-brand-primary shadow-[0_0_30px_rgba(147,51,234,0.6)] hover:scale-105 transition-transform"
              >
                <div className="text-white font-bold text-sm">USE</div>
              </button>
            ) : (
              <button 
                onClick={triggerUpload}
                className="w-20 h-20 rounded-full border-4 border-white/30 flex items-center justify-center relative group"
              >
                <div className="w-16 h-16 rounded-full bg-white group-hover:scale-90 transition-transform"></div>
              </button>
            )}

            {/* Flip/Retake Button */}
            {preview ? (
               <button 
                onClick={triggerUpload}
                className="w-12 h-12 rounded-full bg-black/40 backdrop-blur border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-all"
               >
                 <RotateCcw size={20} />
               </button>
            ) : (
               <button 
                onClick={() => setIsFlipped(!isFlipped)}
                className="w-12 h-12 rounded-full bg-black/40 backdrop-blur border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-all"
               >
                 <RotateCcw size={20} />
               </button>
            )}
        </div>
      </div>

      {/* Settings Pills */}
      {!preview && (
        <div className="flex justify-center gap-4 mb-6">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-brand-card border border-white/10 text-xs text-brand-accent">
            <Camera size={14} /> Front facing
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-brand-card border border-white/10 text-xs text-yellow-400">
            <Zap size={14} /> Good light
          </div>
        </div>
      )}
    </div>
  );
};