import React from 'react';
import { StyleOption } from '../types';
import { Check, Upload } from 'lucide-react';

interface StyleSelectorProps {
  options: StyleOption[];
  selectedId: string | null;
  onSelect: (option: StyleOption) => void;
  onUploadReference?: () => void;
  hasUploadedReference?: boolean;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ 
  options, 
  selectedId, 
  onSelect,
  onUploadReference,
  hasUploadedReference
}) => {
  return (
    <div className="space-y-12">
      {/* Reference Section */}
      {onUploadReference && (
        <div 
          onClick={onUploadReference}
          className={`relative overflow-hidden rounded-3xl cursor-pointer transition-all border-2 group p-8
            ${hasUploadedReference 
              ? 'border-brand-primary bg-brand-card shadow-[0_0_40px_rgba(147,51,234,0.1)]' 
              : 'border-white/5 bg-brand-card/50 hover:border-brand-surface hover:bg-brand-card hover:shadow-xl'}`}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 rounded-full -mr-32 -mt-32 transition-transform group-hover:scale-110"></div>
          <div className="relative flex flex-col md:flex-row items-center gap-8">
            <div className="w-24 h-24 rounded-2xl bg-brand-surface flex items-center justify-center shrink-0 shadow-inner group-hover:scale-105 transition-transform">
               <Upload className={`w-10 h-10 ${hasUploadedReference ? 'text-brand-primary' : 'text-white/60'}`} />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-2xl font-bold text-white mb-2">Upload Reference Image</h3>
              <p className="text-brand-muted text-lg max-w-md">Found a photo on Instagram or Pinterest? Upload it and we'll apply it to your face.</p>
            </div>
            {hasUploadedReference && (
              <div className="w-12 h-12 rounded-full bg-brand-primary flex items-center justify-center text-white shadow-lg">
                <Check size={24} strokeWidth={3} />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Grid Section */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-2xl font-extrabold text-white">Trending Styles</h3>
          <div className="flex gap-2">
            <div className="px-3 py-1 rounded-full bg-brand-surface border border-white/5 text-[10px] font-bold text-brand-muted uppercase">Curated</div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {options.map((option) => (
            <div 
              key={option.id}
              onClick={() => onSelect(option)}
              className={`relative aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer transition-all border-2 group
                ${selectedId === option.id 
                  ? 'border-brand-primary shadow-[0_0_30px_rgba(147,51,234,0.3)] scale-[1.02]' 
                  : 'border-white/5 hover:border-white/20'}`}
            >
              <img 
                src={option.imageUrl} 
                alt={option.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/95 via-brand-dark/20 to-transparent flex flex-col justify-end p-5">
                <span className="font-bold text-white text-lg mb-1">{option.name}</span>
                <span className="text-xs text-brand-muted line-clamp-2 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {option.description}
                </span>
              </div>
              
              {selectedId === option.id && (
                <div className="absolute top-4 right-4 w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center text-white shadow-lg">
                  <Check size={16} strokeWidth={3} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};