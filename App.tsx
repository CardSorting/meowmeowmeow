import React, { useState } from 'react';
import { Cat, Wand2, Loader2, Info } from 'lucide-react';
import { ImageUpload } from './components/ImageUpload';
import { ResultView } from './components/ResultView';
import { Sparkles } from './components/Sparkles';
import { CatDecoration } from './components/CatDecoration';
import { generateMeowaccImage } from './services/geminiService';
import { fileToBase64 } from './utils/imageUtils';
import { AppState, GeneratedImage } from './types';

function App() {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [result, setResult] = useState<GeneratedImage | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = async (file: File) => {
    try {
      setAppState(AppState.LOADING);
      setError(null);

      // Create preview of original
      const originalUrl = URL.createObjectURL(file);
      const base64 = await fileToBase64(file);

      // Call API
      const generatedBase64 = await generateMeowaccImage(base64, file.type);
      
      setResult({
        originalUrl,
        generatedUrl: generatedBase64,
        timestamp: Date.now()
      });
      setAppState(AppState.SUCCESS);

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Something went wrong while reimagining your image.");
      setAppState(AppState.ERROR);
    }
  };

  const resetApp = () => {
    setAppState(AppState.IDLE);
    setResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 relative overflow-hidden font-sans text-meow-text selection:bg-pink-200 selection:text-pink-600">
      <Sparkles />

      <main className="container mx-auto px-4 py-8 md:py-16 relative z-10 max-w-5xl">
        
        {/* Header */}
        <div className="text-center mb-12 relative">
           <div className="inline-block relative">
             <div className="absolute -top-6 -right-8 animate-bounce-slow">
                <span className="text-4xl">✨</span>
             </div>
             <h1 className="text-5xl md:text-7xl font-display font-bold bg-clip-text text-transparent bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 drop-shadow-sm mb-2">
              MEOWACC
            </h1>
           </div>
           <p className="text-xl md:text-2xl text-meow-text/80 font-medium mt-2 flex items-center justify-center gap-2">
             <Cat className="text-pink-300" />
             <span>Reimagine reality, but cuter.</span>
             <Cat className="text-blue-300" />
           </p>
        </div>

        {/* Main Content Card */}
        <div className="relative mx-auto max-w-4xl">
          <CatDecoration />
          
          <div className="glass-panel rounded-[3rem] p-8 md:p-12 shadow-xl shadow-purple-100/50 relative overflow-hidden transition-all duration-500">
            
            {/* Loading State Overlay */}
            {appState === AppState.LOADING && (
              <div className="absolute inset-0 z-50 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center p-8 text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-pink-200 to-blue-200 flex items-center justify-center mb-6 animate-spin-slow">
                   <Loader2 className="w-12 h-12 text-white animate-spin" />
                </div>
                <h3 className="text-2xl font-display font-bold text-meow-text mb-2 animate-pulse">
                  Creating Digital Art...
                </h3>
                <p className="text-meow-text/60">Redrawing your image with maximum neko energy.</p>
                <div className="mt-8 flex gap-2">
                   <span className="inline-block w-3 h-3 rounded-full bg-pink-300 animate-bounce" style={{animationDelay: '0s'}}></span>
                   <span className="inline-block w-3 h-3 rounded-full bg-purple-300 animate-bounce" style={{animationDelay: '0.2s'}}></span>
                   <span className="inline-block w-3 h-3 rounded-full bg-blue-300 animate-bounce" style={{animationDelay: '0.4s'}}></span>
                </div>
              </div>
            )}

            {/* Error State */}
            {appState === AppState.ERROR && (
              <div className="text-center py-10">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 text-red-400 mb-4">
                  <Info size={32} />
                </div>
                <h3 className="text-2xl font-bold text-red-400 mb-2">Oopsies!</h3>
                <p className="text-meow-text/70 mb-6 max-w-md mx-auto">{error}</p>
                <button 
                  onClick={resetApp}
                  className="px-6 py-2 rounded-full bg-pink-100 text-pink-500 font-bold hover:bg-pink-200 transition-colors"
                >
                  Try Again
                </button>
              </div>
            )}

            {/* Content Views */}
            {appState === AppState.IDLE && (
              <div className="flex flex-col items-center">
                <div className="w-full max-w-xl">
                  <ImageUpload onImageSelect={handleImageSelect} isLoading={false} />
                </div>
                
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                   <div className="p-4 rounded-2xl bg-pink-50/50 border border-pink-100">
                     <div className="text-2xl mb-2">🌸</div>
                     <h4 className="font-bold text-meow-text mb-1">Pastel Palette</h4>
                     <p className="text-sm text-meow-text/70">Soft pinks, blues & creams.</p>
                   </div>
                   <div className="p-4 rounded-2xl bg-purple-50/50 border border-purple-100">
                     <div className="text-2xl mb-2">🐱</div>
                     <h4 className="font-bold text-meow-text mb-1">Neko Charm</h4>
                     <p className="text-sm text-meow-text/70">Subtle cat ears & whimsy.</p>
                   </div>
                   <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100">
                     <div className="text-2xl mb-2">✨</div>
                     <h4 className="font-bold text-meow-text mb-1">Y2K Soft</h4>
                     <p className="text-sm text-meow-text/70">Nostalgic digital warmth.</p>
                   </div>
                </div>
              </div>
            )}

            {appState === AppState.SUCCESS && result && (
              <ResultView result={result} onReset={resetApp} />
            )}

          </div>
        </div>
        
        {/* Footer */}
        <div className="text-center mt-12 text-meow-text/40 text-sm font-medium">
          <p>Powered by Gemini 2.5 • Made with 💖 and 🐾</p>
        </div>

      </main>
    </div>
  );
}

export default App;