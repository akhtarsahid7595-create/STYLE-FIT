import React, { useState } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { StyleSelector } from './components/StyleSelector';
import { ResultComparison } from './components/ResultComparison';
import { ProcessingView } from './components/ProcessingView';
import { Button } from './components/Button';
import { AppStep, AppState, StyleCategory, StyleOption } from './types';
import { HAIRSTYLES, BEARDSTYLES, HAIR_COLORS } from './constants';
import { generateStylePreview } from './services/geminiService';
import { Sparkles, ChevronLeft, AlertCircle, ArrowRight, MessageSquareText, Plus, User, ChevronRight } from 'lucide-react';

const INITIAL_STATE: AppState = {
  step: AppStep.LANDING,
  userImage: null,
  selectedCategory: null,
  selectedStyle: null,
  uploadedReferenceImage: null,
  customDescription: null,
  generatedImage: null,
  error: null
};

function App() {
  const [state, setState] = useState<AppState>(INITIAL_STATE);
  const [isLoading, setIsLoading] = useState(false);

  const handleUserImageUpload = (base64: string) => {
    setState(prev => ({
      ...prev,
      userImage: base64,
      // Do not auto advance, wait for user to click "USE"
    }));
  };

  const handleCameraContinue = () => {
    if (state.userImage) {
      setState(prev => ({ ...prev, step: AppStep.SELECT_TYPE }));
    }
  }

  const handleTypeSelect = (category: StyleCategory) => {
    setState(prev => ({
      ...prev,
      selectedCategory: category,
      step: AppStep.SELECT_STYLE
    }));
  };

  const handleStyleSelect = (style: StyleOption) => {
    setState(prev => ({
      ...prev,
      selectedStyle: style,
      uploadedReferenceImage: null, 
      customDescription: null
    }));
  };

  const handleReferenceUpload = (base64: string) => {
    setState(prev => ({
      ...prev,
      uploadedReferenceImage: base64,
      selectedStyle: null, 
      customDescription: null
    }));
  };

  const handleDescriptionChange = (text: string) => {
    setState(prev => ({
      ...prev,
      customDescription: text,
      selectedStyle: null, 
      uploadedReferenceImage: null 
    }));
  };

  const handleGenerate = async () => {
    if (!state.userImage || (!state.selectedStyle && !state.uploadedReferenceImage && !state.customDescription) || !state.selectedCategory) return;

    // Move to Processing State immediately for UI feedback
    setState(prev => ({ ...prev, step: AppStep.GENERATING, error: null }));
    setIsLoading(true);

    try {
      const resultImage = await generateStylePreview(
        state.userImage,
        state.selectedCategory,
        state.selectedStyle,
        state.uploadedReferenceImage,
        state.customDescription
      );

      setState(prev => ({
        ...prev,
        generatedImage: resultImage,
        step: AppStep.RESULT
      }));
    } catch (error: any) {
      setState(prev => ({
        ...prev,
        step: AppStep.SELECT_STYLE, // Go back to style select on error
        error: error.message || "Something went wrong. Please try again."
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const resetApp = () => {
    setState(prev => ({ ...INITIAL_STATE, step: AppStep.LANDING }));
  };

  const goBack = () => {
    if (state.step === AppStep.UPLOAD_USER) {
      setState(prev => ({ ...prev, step: AppStep.LANDING }));
    } else if (state.step === AppStep.SELECT_TYPE) {
      setState(prev => ({ ...prev, step: AppStep.UPLOAD_USER }));
    } else if (state.step === AppStep.SELECT_STYLE) {
      setState(prev => ({ ...prev, step: AppStep.SELECT_TYPE, selectedCategory: null }));
    } else if (state.step === AppStep.RESULT) {
       setState(prev => ({ ...prev, step: AppStep.SELECT_STYLE }));
    }
  };

  // Render Step Content
  const renderContent = () => {
    switch (state.step) {
      case AppStep.LANDING:
        return (
          <div className="flex flex-col h-full items-center justify-between py-10 px-6 max-w-lg mx-auto w-full">
            <div className="mt-10 flex flex-col items-center">
              <div className="w-20 h-20 rounded-[2rem] bg-brand-primary flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(147,51,234,0.4)]">
                <Sparkles size={40} className="text-white" />
              </div>
              <h1 className="text-4xl font-extrabold text-white text-center mb-4">
                Future Self
              </h1>
              <p className="text-brand-muted text-center max-w-xs">
                Visualize your new look instantly with AI.
              </p>
            </div>

            <div className="w-full relative h-[400px] mb-8">
               {/* Decorative Cards mimicking screenshot 2 */}
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-80 bg-brand-card rounded-3xl border border-white/10 overflow-hidden transform -rotate-6 z-10">
                 <img src="https://images.unsplash.com/photo-1599351431202-6e0000000000?w=400&h=500&fit=crop" className="w-full h-full object-cover opacity-60" />
               </div>
               <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-80 bg-brand-card rounded-3xl border border-white/10 overflow-hidden transform rotate-6 z-20 shadow-2xl">
                  <img src="https://images.unsplash.com/photo-1621600411688-4be93cd68504?w=400&h=500&fit=crop" className="w-full h-full object-cover" />
                  <div className="absolute bottom-4 left-0 w-full text-center">
                    <div className="inline-block px-3 py-1 rounded-full bg-brand-primary/80 backdrop-blur text-xs font-bold text-white">New You</div>
                  </div>
               </div>
            </div>

            <div className="w-full space-y-4">
              <div className="flex justify-between items-center bg-brand-card p-4 rounded-2xl border border-white/5">
                 <div className="flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400">
                     <User size={20} />
                   </div>
                   <div className="text-left">
                     <h3 className="font-bold text-white">New Transformation</h3>
                     <p className="text-xs text-brand-muted">Upload selfie + choose style</p>
                   </div>
                 </div>
                 <Button onClick={() => setState(prev => ({ ...prev, step: AppStep.UPLOAD_USER }))} className="!w-auto !rounded-full !p-3">
                   <ArrowRight size={20} />
                 </Button>
              </div>

              <p className="text-xs text-brand-muted text-center">Join 2M+ users finding their style</p>
            </div>
          </div>
        );

      case AppStep.UPLOAD_USER:
        return (
          <>
            <Header onBack={goBack} title="Let's see your face" />
            <div className="flex-1 w-full pt-4">
              <ImageUploader 
                onImageSelect={handleUserImageUpload} 
                onContinue={handleCameraContinue}
                preview={state.userImage}
              />
            </div>
          </>
        );

      case AppStep.SELECT_TYPE:
        return (
          <>
             <Header onBack={goBack} title="What to change?" />
             <div className="max-w-lg mx-auto w-full px-6 pt-8 space-y-6">
                <h2 className="text-2xl font-bold text-white mb-2">Choose category</h2>
                <div 
                  onClick={() => handleTypeSelect(StyleCategory.HAIR)}
                  className="bg-brand-card hover:bg-brand-surface p-6 rounded-3xl cursor-pointer transition-all border border-white/5 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4">
                     <div className="text-4xl bg-brand-dark p-3 rounded-2xl">💇‍♂️</div>
                     <div>
                       <h3 className="text-xl font-bold text-white">Hairstyle</h3>
                       <p className="text-sm text-brand-muted">Cut, Style, Length</p>
                     </div>
                  </div>
                  <ChevronRight className="text-brand-muted group-hover:text-brand-primary" />
                </div>

                <div 
                  onClick={() => handleTypeSelect(StyleCategory.BEARD)}
                  className="bg-brand-card hover:bg-brand-surface p-6 rounded-3xl cursor-pointer transition-all border border-white/5 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4">
                     <div className="text-4xl bg-brand-dark p-3 rounded-2xl">🧔</div>
                     <div>
                       <h3 className="text-xl font-bold text-white">Beard</h3>
                       <p className="text-sm text-brand-muted">Full, Stubble, Clean</p>
                     </div>
                  </div>
                  <ChevronRight className="text-brand-muted group-hover:text-brand-primary" />
                </div>

                <div 
                  onClick={() => handleTypeSelect(StyleCategory.HAIR_COLOR)}
                  className="bg-brand-card hover:bg-brand-surface p-6 rounded-3xl cursor-pointer transition-all border border-white/5 flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4">
                     <div className="text-4xl bg-brand-dark p-3 rounded-2xl">🎨</div>
                     <div>
                       <h3 className="text-xl font-bold text-white">Color</h3>
                       <p className="text-sm text-brand-muted">Blonde, Silver, Red</p>
                     </div>
                  </div>
                  <ChevronRight className="text-brand-muted group-hover:text-brand-primary" />
                </div>
             </div>
          </>
        );

      case AppStep.SELECT_STYLE:
        let options: StyleOption[] = [];
        let title = '';
        
        if (state.selectedCategory === StyleCategory.HAIR) {
          options = HAIRSTYLES;
          title = 'Choose Your Look';
        } else if (state.selectedCategory === StyleCategory.BEARD) {
          options = BEARDSTYLES;
          title = 'Choose Beard Style';
        } else {
          options = HAIR_COLORS;
          title = 'Choose Color';
        }

        const canGenerate = !!state.selectedStyle || !!state.uploadedReferenceImage || (!!state.customDescription && state.customDescription.trim().length > 0);

        return (
          <>
            <Header onBack={goBack} title={title} />
            <div className="max-w-lg mx-auto w-full px-6 pt-4 pb-32">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white">How do you want to look?</h2>
                <p className="text-brand-muted text-sm">Upload a style or pick from our collection.</p>
              </div>

              {/* Hidden Input for Reference Upload */}
              <input 
                type="file"
                id="ref-upload-hidden"
                className="hidden"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if(file) {
                      const reader = new FileReader();
                      reader.onloadend = () => handleReferenceUpload(reader.result as string);
                      reader.readAsDataURL(file);
                  }
                }}
              />

              <StyleSelector 
                options={options} 
                selectedId={state.selectedStyle?.id || null} 
                onSelect={handleStyleSelect}
                onUploadReference={() => document.getElementById('ref-upload-hidden')?.click()}
                hasUploadedReference={!!state.uploadedReferenceImage}
              />
              
              {/* Text Description Box */}
              <div className="mt-6">
                 <h3 className="text-white font-bold text-lg mb-2">Or Describe It</h3>
                 <div className={`relative bg-brand-card rounded-2xl p-4 border transition-colors ${state.customDescription ? 'border-brand-primary' : 'border-white/5'}`}>
                  <div className="flex gap-3">
                    <MessageSquareText className={`mt-1 ${state.customDescription ? 'text-brand-primary' : 'text-brand-muted'}`} size={20} />
                    <textarea
                      className="w-full bg-transparent text-white placeholder-brand-muted/50 focus:outline-none resize-none min-h-[60px] text-sm"
                      placeholder="e.g. Messy textured fringe with faded sides..."
                      value={state.customDescription || ''}
                      onChange={(e) => handleDescriptionChange(e.target.value)}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Current Selection / Continue Sticky Footer */}
            <div className="fixed bottom-0 left-0 w-full bg-brand-dark/95 backdrop-blur border-t border-white/5 p-4 z-40">
              <div className="max-w-lg mx-auto">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-surface overflow-hidden border border-white/10 shrink-0">
                    {state.selectedStyle ? (
                      <img src={state.selectedStyle.imageUrl} className="w-full h-full object-cover" />
                    ) : state.uploadedReferenceImage ? (
                      <img src={state.uploadedReferenceImage} className="w-full h-full object-cover" />
                    ) : state.customDescription ? (
                      <div className="w-full h-full flex items-center justify-center text-brand-primary"><MessageSquareText size={20} /></div>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-brand-muted"><Plus size={20} /></div>
                    )}
                  </div>
                  <div>
                    <div className="text-xs text-brand-muted uppercase font-bold tracking-wider">Current Selection</div>
                    <div className="text-sm font-medium text-white">
                      {state.selectedStyle?.name || (state.uploadedReferenceImage ? 'Custom Upload' : (state.customDescription ? 'Custom Description' : 'None selected'))}
                    </div>
                  </div>
                </div>
                <Button 
                   onClick={handleGenerate} 
                   className="w-full" 
                   disabled={!canGenerate}
                   isLoading={isLoading}
                 >
                   Continue <ArrowRight size={18} />
                 </Button>
              </div>
            </div>
          </>
        );
      
      case AppStep.GENERATING:
        return (
           <ProcessingView userImage={state.userImage!} />
        );

      case AppStep.RESULT:
        if (!state.generatedImage || !state.userImage) return null;
        return (
          <>
            <Header onBack={goBack} title="Preview" />
            <ResultComparison 
              originalImage={state.userImage}
              generatedImage={state.generatedImage}
              onReset={resetApp}
            />
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark text-brand-text font-sans selection:bg-brand-primary selection:text-white">
      <main className="flex flex-col h-full min-h-screen">
        {state.error && state.step !== AppStep.LANDING && (
          <div className="fixed top-20 left-4 right-4 z-50 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 flex items-center gap-3 backdrop-blur-md">
            <AlertCircle size={20} />
            <span className="text-sm font-medium">{state.error}</span>
          </div>
        )}
        
        {renderContent()}
      </main>
    </div>
  );
}

export default App;