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
import { Sparkles, ChevronLeft, AlertCircle, ArrowRight, MessageSquareText, Plus, User, ChevronRight, LayoutGrid, Palette, Scissors, Camera, Zap, Download } from 'lucide-react';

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
    setState(prev => ({ ...prev, userImage: base64 }));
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
        step: AppStep.SELECT_STYLE,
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

  const renderContent = () => {
    switch (state.step) {
      case AppStep.LANDING:
        return (
          <div className="w-full">
            {/* Hero Section */}
            <section className="relative overflow-hidden pt-20 pb-32">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 opacity-20">
                <div className="absolute top-20 left-10 w-96 h-96 bg-brand-primary rounded-full blur-[120px]"></div>
                <div className="absolute bottom-20 right-10 w-80 h-80 bg-brand-accent rounded-full blur-[120px]"></div>
              </div>

              <div className="container mx-auto px-6 grid md:grid-cols-2 items-center gap-16">
                <div className="space-y-8">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-surface border border-white/10 text-brand-accent text-sm font-bold uppercase tracking-widest">
                    <Sparkles size={16} /> Powered by Advanced AI
                  </div>
                  <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-tight">
                    Your Future Look, <span className="text-brand-primary">Visualized.</span>
                  </h1>
                  <p className="text-xl text-brand-muted max-w-md">
                    Skip the regret. Preview thousands of hairstyles, beards, and colors on your own face instantly.
                  </p>
                  <div className="flex flex-wrap gap-4 pt-4">
                    <Button onClick={() => setState(prev => ({ ...prev, step: AppStep.UPLOAD_USER }))} className="text-lg px-10 h-16">
                      Get Started <ArrowRight size={20} />
                    </Button>
                    <div className="flex items-center gap-4 text-brand-muted">
                      <div className="flex -space-x-3">
                        {[1, 2, 3, 4].map(i => (
                          <div key={i} className="w-10 h-10 rounded-full border-2 border-brand-dark bg-brand-surface overflow-hidden">
                            <img src={`https://i.pravatar.cc/100?u=${i + 10}`} alt="user" />
                          </div>
                        ))}
                      </div>
                      <span className="font-medium text-sm">2M+ Users Worldwide</span>
                    </div>
                  </div>
                </div>

                <div className="relative">
                   <div className="relative z-10 grid grid-cols-2 gap-4">
                     <div className="space-y-4 pt-12">
                       <div className="aspect-[3/4] rounded-3xl overflow-hidden border border-white/10 shadow-2xl rotate-[-4deg] group cursor-pointer">
                         <img src="https://images.unsplash.com/photo-1599351431202-6e0000000000?w=400&h=500&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                       </div>
                       <div className="aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl rotate-3 bg-brand-card flex items-center justify-center">
                          <Palette size={48} className="text-brand-primary" />
                       </div>
                     </div>
                     <div className="space-y-4">
                       <div className="aspect-square rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-brand-surface flex items-center justify-center">
                          <Scissors size={48} className="text-brand-accent" />
                       </div>
                       <div className="aspect-[3/4] rounded-3xl overflow-hidden border border-white/10 shadow-2xl rotate-[4deg] group cursor-pointer">
                         <img src="https://images.unsplash.com/photo-1621600411688-4be93cd68504?w=400&h=500&fit=crop" className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                       </div>
                     </div>
                   </div>
                   {/* Background Elements */}
                   <div className="absolute -top-10 -right-10 w-64 h-64 bg-brand-primary/10 rounded-full blur-3xl"></div>
                   <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-brand-accent/10 rounded-full blur-3xl"></div>
                </div>
              </div>
            </section>

            {/* How It Works Section */}
            <section className="py-24 bg-brand-dark border-t border-white/5">
              <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                  <h2 className="text-4xl font-bold text-white mb-4">How It Works</h2>
                  <p className="text-brand-muted">Transforming your look is a seamless three-step process designed for accuracy and realism.</p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-12">
                  {[
                    { icon: <Camera />, title: "Capture Selfie", desc: "Upload or take a front-facing photo in good lighting for the best neural mapping." },
                    { icon: <LayoutGrid />, title: "Pick Your Style", desc: "Choose from our curated trending library or upload any reference photo from the web." },
                    { icon: <Zap />, title: "AI Generation", desc: "Our vision models realistically layer the new style onto your facial geometry in seconds." }
                  ].map((step, idx) => (
                    <div key={idx} className="relative p-8 rounded-3xl bg-brand-card border border-white/5 hover:border-brand-primary/30 transition-all group">
                      <div className="w-16 h-16 rounded-2xl bg-brand-primary/10 flex items-center justify-center text-brand-primary mb-6 group-hover:bg-brand-primary group-hover:text-white transition-all">
                        {step.icon}
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                      <p className="text-brand-muted leading-relaxed">{step.desc}</p>
                      <div className="absolute -bottom-4 -right-4 text-9xl font-black text-white/5 pointer-events-none">{idx + 1}</div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Transformations Section */}
            <section className="bg-brand-card/30 py-24 border-y border-white/5">
               <div className="container mx-auto px-6">
                 <div className="flex justify-between items-end mb-12">
                   <div>
                     <h2 className="text-3xl font-bold text-white mb-2">Latest Transformations</h2>
                     <p className="text-brand-muted">See what others are creating in real-time.</p>
                   </div>
                   <Button variant="ghost" className="text-brand-accent">See All Gallery</Button>
                 </div>
                 
                 <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                   {HAIRSTYLES.concat(BEARDSTYLES).slice(0, 6).map((item, i) => (
                     <div key={i} className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-white/5 hover:border-brand-primary/50 transition-all cursor-pointer">
                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4">
                          <span className="text-xs font-bold text-white">{item.name}</span>
                        </div>
                     </div>
                   ))}
                 </div>
               </div>
            </section>
            
            {/* CTA Section */}
            <section className="py-24">
              <div className="container mx-auto px-6">
                 <div className="relative rounded-[3rem] overflow-hidden bg-gradient-to-r from-brand-primary to-brand-accent p-12 md:p-20 text-center">
                    <div className="relative z-10 space-y-8">
                       <h2 className="text-4xl md:text-6xl font-black text-white">Ready for a change?</h2>
                       <p className="text-white/80 text-xl max-w-2xl mx-auto">Join thousands of users who discovered their perfect look before visiting the barber.</p>
                       <Button onClick={() => setState(prev => ({ ...prev, step: AppStep.UPLOAD_USER }))} className="bg-white text-brand-dark hover:bg-slate-100 text-xl px-12 h-20 shadow-2xl">
                          Start Transformation
                       </Button>
                    </div>
                    {/* Background decorations */}
                    <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -ml-20 -mt-20"></div>
                    <div className="absolute bottom-0 right-0 w-80 h-80 bg-black/10 rounded-full blur-3xl -mr-20 -mb-20"></div>
                 </div>
              </div>
            </section>

            {/* Simple Footer */}
            <footer className="py-12 border-t border-white/5">
              <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-brand-primary flex items-center justify-center text-white">
                    <Sparkles size={16} />
                  </div>
                  <span className="font-bold text-white">Future Self AI</span>
                </div>
                <div className="flex gap-8 text-sm text-brand-muted">
                   <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                   <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                   <a href="#" className="hover:text-white transition-colors">Contact</a>
                </div>
                <div className="text-sm text-brand-muted">© 2024 Future Self AI. All rights reserved.</div>
              </div>
            </footer>
          </div>
        );

      case AppStep.UPLOAD_USER:
        return (
          <div className="flex-1 w-full max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-16 items-center">
            <div className="md:w-1/2 space-y-8">
               <div className="space-y-4">
                 <h1 className="text-5xl md:text-6xl font-black text-white tracking-tighter">Let's see your face</h1>
                 <p className="text-xl text-brand-muted">Our AI needs a high-quality base photo to map your features accurately.</p>
               </div>
               
               <div className="space-y-6">
                 {[
                   { icon: <User />, label: "Clear Front View", desc: "Keep your face level and centered in the frame." },
                   { icon: <Zap />, label: "Natural Lighting", desc: "Find a bright spot with even light on both sides of your face." },
                   { icon: <Download />, label: "Privacy Guaranteed", desc: "Photos are processed securely and never shared." }
                 ].map((item, idx) => (
                   <div key={idx} className="flex gap-4 p-4 rounded-2xl bg-brand-card border border-white/5">
                     <div className="w-12 h-12 rounded-xl bg-brand-surface flex items-center justify-center text-brand-primary shrink-0">
                       {item.icon}
                     </div>
                     <div>
                       <h4 className="font-bold text-white">{item.label}</h4>
                       <p className="text-sm text-brand-muted">{item.desc}</p>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
            <div className="md:w-1/2 w-full min-h-[500px]">
              <ImageUploader 
                onImageSelect={handleUserImageUpload} 
                onContinue={handleCameraContinue}
                preview={state.userImage}
              />
            </div>
          </div>
        );

      case AppStep.SELECT_TYPE:
        return (
          <div className="flex-1 w-full max-w-6xl mx-auto px-6 py-12">
             <div className="text-center mb-16">
                <div className="inline-block px-4 py-1.5 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-[10px] font-black text-brand-primary uppercase tracking-widest mb-4">Step 02: Selection</div>
                <h1 className="text-5xl font-black text-white mb-4 tracking-tighter">What to change?</h1>
                <p className="text-brand-muted text-xl max-w-2xl mx-auto">Choose the category you'd like to visualize. You can come back and try others later.</p>
             </div>
             <div className="grid md:grid-cols-3 gap-8">
                {[
                  { cat: StyleCategory.HAIR, label: 'Hairstyle', icon: '💇‍♂️', desc: 'Cut, Style, Length', color: 'bg-blue-500/10' },
                  { cat: StyleCategory.BEARD, label: 'Beard Style', icon: '🧔', desc: 'Full, Stubble, Clean', color: 'bg-green-500/10' },
                  { cat: StyleCategory.HAIR_COLOR, label: 'Hair Color', icon: '🎨', desc: 'Blonde, Silver, Red', color: 'bg-purple-500/10' }
                ].map((item) => (
                  <div 
                    key={item.cat}
                    onClick={() => handleTypeSelect(item.cat)}
                    className="group bg-brand-card hover:bg-brand-surface p-12 rounded-[3rem] cursor-pointer transition-all border border-white/5 hover:border-brand-primary/50 text-center relative overflow-hidden shadow-2xl flex flex-col items-center"
                  >
                    <div className={`absolute top-0 right-0 w-32 h-32 ${item.color} rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700 opacity-50`}></div>
                    <div className="text-8xl mb-8 transform group-hover:scale-110 transition-transform">{item.icon}</div>
                    <h3 className="text-3xl font-black text-white mb-2">{item.label}</h3>
                    <p className="text-lg text-brand-muted">{item.desc}</p>
                    <div className="mt-12 w-14 h-14 rounded-full bg-brand-primary flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100">
                      <ArrowRight size={24} />
                    </div>
                  </div>
                ))}
             </div>
          </div>
        );

      case AppStep.SELECT_STYLE:
        let options: StyleOption[] = [];
        if (state.selectedCategory === StyleCategory.HAIR) options = HAIRSTYLES;
        else if (state.selectedCategory === StyleCategory.BEARD) options = BEARDSTYLES;
        else options = HAIR_COLORS;

        const canGenerate = !!state.selectedStyle || !!state.uploadedReferenceImage || (!!state.customDescription && state.customDescription.trim().length > 0);

        return (
          <div className="flex-1 w-full max-w-[1500px] mx-auto flex flex-col md:flex-row h-[calc(100vh-64px)] overflow-hidden">
            {/* Left Sidebar Workspace */}
            <div className="w-full md:w-80 lg:w-[400px] bg-brand-card border-r border-white/5 p-8 overflow-y-auto hide-scrollbar flex flex-col shrink-0">
               <div className="flex items-center gap-2 mb-10 text-brand-muted hover:text-white cursor-pointer transition-colors group" onClick={goBack}>
                 <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> 
                 <span className="text-xs font-black uppercase tracking-widest">Change Category</span>
               </div>
               
               <h2 className="text-3xl font-black text-white mb-8 tracking-tighter">Workspace</h2>
               
               <div className="space-y-8">
                 {/* Current Selfie Section */}
                 <div>
                   <h3 className="text-[10px] font-black text-brand-muted uppercase tracking-widest mb-4">Target Face</h3>
                   <div className="aspect-square rounded-[2rem] overflow-hidden border-2 border-white/10 group relative shadow-xl">
                     <img src={state.userImage!} className="w-full h-full object-cover" />
                     <button onClick={() => setState(prev => ({...prev, step: AppStep.UPLOAD_USER}))} className="absolute inset-0 bg-brand-primary/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white text-xs font-black uppercase tracking-widest">
                       Update Photo
                     </button>
                   </div>
                 </div>

                 {/* Current Style Preview Section */}
                 <div>
                   <h3 className="text-[10px] font-black text-brand-muted uppercase tracking-widest mb-4">Selection</h3>
                   <div className="bg-brand-dark p-6 rounded-[2rem] border border-white/5 shadow-inner">
                     {state.selectedStyle ? (
                       <div className="flex items-center gap-4">
                         <div className="w-16 h-16 rounded-2xl overflow-hidden border border-white/10">
                           <img src={state.selectedStyle.imageUrl} className="w-full h-full object-cover" />
                         </div>
                         <div className="flex-1">
                           <div className="text-sm font-black text-white uppercase tracking-tight">{state.selectedStyle.name}</div>
                           <div className="text-xs text-brand-muted line-clamp-1">{state.selectedStyle.description}</div>
                         </div>
                       </div>
                     ) : state.uploadedReferenceImage ? (
                        <div className="flex items-center gap-4">
                          <div className="w-16 h-16 rounded-2xl overflow-hidden border border-white/10">
                            <img src={state.uploadedReferenceImage} className="w-full h-full object-cover" />
                          </div>
                          <div className="flex-1">
                            <div className="text-sm font-black text-white uppercase tracking-tight">Custom Upload</div>
                            <div className="text-xs text-brand-muted">Neural reference</div>
                          </div>
                        </div>
                     ) : state.customDescription ? (
                       <div className="flex items-center gap-4">
                         <div className="w-16 h-16 rounded-2xl bg-brand-surface flex items-center justify-center text-brand-primary border border-white/5">
                           <MessageSquareText size={20} />
                         </div>
                         <div className="flex-1">
                           <div className="text-sm font-black text-white uppercase tracking-tight">Description</div>
                           <div className="text-xs text-brand-muted line-clamp-1">{state.customDescription}</div>
                         </div>
                       </div>
                     ) : (
                       <div className="text-xs text-brand-muted italic py-4 text-center">Awaiting style selection...</div>
                     )}
                   </div>
                 </div>

                 {/* Description Textarea */}
                 <div>
                   <h3 className="text-[10px] font-black text-brand-muted uppercase tracking-widest mb-4">Manual Prompting</h3>
                   <div className="relative">
                     <textarea
                        className="w-full bg-brand-dark rounded-[2rem] p-6 text-white placeholder-brand-muted/30 focus:outline-none focus:ring-2 focus:ring-brand-primary/50 border border-white/5 resize-none h-32 text-sm leading-relaxed"
                        placeholder="e.g. A sharp tapered fade with a textured crop on top..."
                        value={state.customDescription || ''}
                        onChange={(e) => handleDescriptionChange(e.target.value)}
                      />
                      <div className="absolute bottom-4 right-4 text-[10px] text-brand-muted opacity-50">GPT-4 Enabled</div>
                   </div>
                 </div>
               </div>

               <div className="mt-auto pt-10">
                 <Button onClick={handleGenerate} className="w-full h-16 text-lg" disabled={!canGenerate} isLoading={isLoading}>
                   Process Look <Sparkles size={20} className="fill-white" />
                 </Button>
               </div>
            </div>

            {/* Right Main Style Library */}
            <div className="flex-1 p-10 overflow-y-auto hide-scrollbar bg-brand-dark/50">
              <div className="max-w-5xl mx-auto">
                <div className="mb-12">
                  <div className="flex items-center gap-2 text-brand-primary text-[10px] font-black uppercase tracking-widest mb-2">
                    <LayoutGrid size={14} /> Style Library
                  </div>
                  <h1 className="text-5xl font-black text-white mb-4 tracking-tighter">Choose Your Vision</h1>
                  <p className="text-brand-muted text-lg">Pick a trending preset or provide your own neural reference image.</p>
                </div>

                <input type="file" id="ref-upload-hidden" className="hidden" accept="image/*" onChange={(e) => {
                  const file = e.target.files?.[0];
                  if(file) {
                    const reader = new FileReader();
                    reader.onloadend = () => handleReferenceUpload(reader.result as string);
                    reader.readAsDataURL(file);
                  }
                }} />

                <StyleSelector 
                  options={options} 
                  selectedId={state.selectedStyle?.id || null} 
                  onSelect={handleStyleSelect}
                  onUploadReference={() => document.getElementById('ref-upload-hidden')?.click()}
                  hasUploadedReference={!!state.uploadedReferenceImage}
                />
              </div>
            </div>
          </div>
        );
      
      case AppStep.GENERATING:
        return (
           <ProcessingView userImage={state.userImage!} />
        );

      case AppStep.RESULT:
        return (
          <div className="flex-1 w-full bg-brand-dark h-[calc(100vh-64px)] overflow-hidden">
            <ResultComparison 
              originalImage={state.userImage!}
              generatedImage={state.generatedImage!}
              onReset={resetApp}
            />
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-brand-dark text-brand-text font-sans flex flex-col">
      <Header 
        onBack={goBack} 
        title={state.step === AppStep.LANDING ? "Future Self AI" : undefined}
        showBack={state.step !== AppStep.LANDING}
      />
      
      <main className={`flex-1 flex flex-col ${state.step === AppStep.LANDING ? '' : 'pt-16'}`}>
        {state.error && state.step !== AppStep.LANDING && (
          <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[110] w-full max-w-lg p-6 bg-red-500/10 border border-red-500/20 rounded-[2rem] text-red-400 flex items-center gap-4 backdrop-blur-2xl shadow-2xl animate-bounce-in">
            <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center shrink-0">
               <AlertCircle size={24} />
            </div>
            <div className="flex-1">
               <h4 className="font-bold text-red-300">Neural Error</h4>
               <p className="text-xs opacity-80">{state.error}</p>
            </div>
            <button onClick={() => setState(prev => ({...prev, error: null}))} className="text-white/20 hover:text-white transition-colors">
               <Plus className="rotate-45" size={24} />
            </button>
          </div>
        )}
        
        {renderContent()}
      </main>
    </div>
  );
}

export default App;