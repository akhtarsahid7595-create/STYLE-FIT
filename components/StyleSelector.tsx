import React from 'react';
import { StyleOption } from '../types';
import { Check, Upload, ChevronRight } from 'lucide-react';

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
    <div className="space-y-6">
      {/* Upload Card */}
      {onUploadReference && (
        <div 
          onClick={onUploadReference}
          className={`relative overflow-hidden rounded-2xl cursor-pointer transition-all border-2 group
            ${hasUploadedReference 
              ? 'border-brand-primary bg-brand-card' 
              : 'border-transparent bg-brand-card hover:border-brand-surface'}`}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-brand-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
          <div className="p-4 flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-brand-surface flex items-center justify-center shrink-0">
               <Upload className={`w-8 h-8 ${hasUploadedReference ? 'text-brand-primary' : 'text-white'}`} />
            </div>
            <div className="flex-1">
              <h3 className="text-white font-bold text-lg">Upload from Camera Roll</h3>
              <p className="text-brand-muted text-sm">Use your own photo reference</p>
            </div>
            {hasUploadedReference && (
              <div className="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center text-white">
                <Check size={16} />
              </div>
            )}
          </div>
        </div>
      )}

      <div>
        <h3 className="text-white font-bold text-lg mb-4">Trending Styles</h3>
        <div className="grid grid-cols-2 gap-4">
          {options.map((option) => (
            <div 
              key={option.id}
              onClick={() => onSelect(option)}
              className={`relative aspect-[4/5] rounded-2xl overflow-hidden cursor-pointer transition-all border-2 group
                ${selectedId === option.id 
                  ? 'border-brand-primary ring-4 ring-brand-primary/20' 
                  : 'border-transparent'}`}
            >
              <img 
                src={option.imageUrl} 
                alt={option.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-4">
                <span className="font-bold text-white">{option.name}</span>
                <span className="text-xs text-brand-muted opacity-80 line-clamp-1">{option.description}</span>
              </div>
              
              {selectedId === option.id && (
                <div className="absolute top-3 right-3 w-8 h-8 bg-brand-primary rounded-full flex items-center justify-center text-white shadow-lg">
                  <Check size={16} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};