import React, { useRef, useState, useCallback } from 'react';
import { Camera, Image as ImageIcon, RotateCcw, Zap, Upload, Monitor } from 'lucide-react';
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
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelect(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) handleFile(file);
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const triggerUpload = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex flex-col h-full w-full max-w-2xl mx-auto relative group">
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />
      
      {/* Main Viewfinder / Drag Zone */}
      <div 
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`flex-1 relative bg-brand-card rounded-[2.5rem] overflow-hidden border-2 transition-all duration-300 shadow-2xl
          ${isDragging ? 'border-brand-primary bg-brand-primary/10 scale-[1.02]' : 'border-white/5'}
          ${!preview ? 'hover:border-white/20' : ''}`}
      >
        {preview ? (
          <div className="relative w-full h-full">
            <img 
              src={preview} 
              alt="Preview" 
              className={`w-full h-full object-cover ${isFlipped ? 'scale-x-[-1]' : ''}`} 
            />
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent"></div>
            
            {/* Top Badge */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2">
              <div className="px-4 py-1.5 rounded-full bg-brand-primary/80 backdrop-blur-md border border-white/20 text-[10px] font-black text-white uppercase tracking-widest">
                Source Captured
              </div>
            </div>
          </div>
        ) : (
          <div className="relative w-full h-full bg-gradient-to-b from-brand-surface to-brand-dark flex flex-col items-center justify-center p-8 text-center">
            {/* Desktop Upload View */}
            <div className="mb-8 p-6 rounded-full bg-brand-primary/10 border border-brand-primary/20">
               <Upload className={`w-12 h-12 transition-all ${isDragging ? 'text-brand-accent scale-110' : 'text-brand-primary'}`} />
            </div>
            
            <h3 className="text-2xl font-bold text-white mb-2">Drag & Drop Your Image</h3>
            <p className="text-brand-muted max-w-xs mb-8">Or click to browse from your computer. Front-facing photos work best.</p>
            
            <Button onClick={triggerUpload} variant="outline" className="px-8 border-white/10 text-white hover:bg-white hover:text-brand-dark">
               Browse Files
            </Button>

            {/* Hint icons */}
            <div className="mt-12 flex gap-8">
              <div className="flex flex-col items-center gap-2 opacity-40">
                <Monitor size={20} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Desktop</span>
              </div>
              <div className="flex flex-col items-center gap-2 opacity-40">
                <Camera size={20} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Webcam</span>
              </div>
            </div>

            {/* Face Guide Overlay (Subtle) */}
            <div className="absolute inset-0 border-[40px] border-brand-dark/20 pointer-events-none"></div>
            <div className="w-64 h-80 border border-dashed border-white/10 rounded-[50%] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
          </div>
        )}

        {/* Action Controls Overlay */}
        <div className="absolute bottom-0 left-0 w-full p-8 flex items-center justify-between">
            {preview ? (
               <button 
                 onClick={triggerUpload}
                 className="w-14 h-14 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-all"
                 title="Retake"
               >
                 <RotateCcw size={24} />
               </button>
            ) : (
               <div className="w-14" />
            )}

            {preview ? (
               <button 
                onClick={onContinue}
                className="group relative flex items-center gap-3 pr-2 pl-6 py-2 rounded-full bg-brand-primary shadow-[0_0_40px_rgba(147,51,234,0.5)] hover:scale-105 transition-all"
              >
                <span className="text-white font-bold text-lg uppercase tracking-wider">Analyze Face</span>
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-brand-primary">
                  <Zap size={24} fill="currentColor" />
                </div>
              </button>
            ) : (
              <div className="w-14" />
            )}

            {preview ? (
               <button 
                 onClick={() => setIsFlipped(!isFlipped)}
                 className="w-14 h-14 rounded-full bg-black/40 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-all"
                 title="Flip Image"
               >
                 <ImageIcon size={24} />
               </button>
            ) : (
               <div className="w-14" />
            )}
        </div>
      </div>

      {/* Security Pills */}
      <div className="flex justify-center gap-6 mt-6">
        <div className="flex items-center gap-2 text-[10px] font-bold text-brand-muted uppercase tracking-widest">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
          Cloud Processing Secure
        </div>
        <div className="flex items-center gap-2 text-[10px] font-bold text-brand-muted uppercase tracking-widest">
          <div className="w-1.5 h-1.5 rounded-full bg-brand-primary"></div>
          AI Analysis Active
        </div>
      </div>
    </div>
  );
};