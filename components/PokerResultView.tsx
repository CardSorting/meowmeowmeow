import React, { useState } from 'react';
import { Download, Loader2, StopCircle } from 'lucide-react';
import JSZip from 'jszip';
import FileSaver from 'file-saver';
import { GeneratedPokerCard, PokerCard } from '../types';
import { getSuitColor, getSuitSymbol } from '../utils/pokerUtils';

interface PokerResultViewProps {
  results: GeneratedPokerCard[];
  queueLength: number;
  totalCards: number;
  isGenerating: boolean;
  onStop: () => void;
  onReset: () => void;
}

export const PokerResultView: React.FC<PokerResultViewProps> = ({ 
  results, 
  queueLength, 
  totalCards, 
  isGenerating, 
  onStop,
  onReset 
}) => {
  const [isZipping, setIsZipping] = useState(false);

  const completedCount = results.length;
  const progress = Math.round((completedCount / totalCards) * 100);

  const handleDownloadAll = async () => {
    if (results.length === 0) return;
    
    try {
      setIsZipping(true);
      const zip = new JSZip();
      const folder = zip.folder("meowacc_poker_deck");

      results.forEach((card) => {
        // Remove data:image/png;base64, prefix
        const base64Data = card.imageUrl.split(',')[1];
        folder?.file(`${card.rank}_of_${card.suit}.png`, base64Data, { base64: true });
      });

      const content = await zip.generateAsync({ type: "blob" });
      FileSaver.saveAs(content, "meowacc_poker_set.zip");
    } catch (e) {
      console.error("Error creating zip", e);
      alert("Could not create zip file.");
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <div className="w-full flex flex-col gap-6 animate-fade-in">
      
      {/* Progress Header */}
      <div className="bg-white/70 backdrop-blur-md rounded-2xl p-6 shadow-sm border border-pink-100 sticky top-0 z-20">
        <div className="flex justify-between items-end mb-2">
          <div>
            <h3 className="font-display font-bold text-xl text-meow-text">Poker Deck Generation</h3>
            <p className="text-sm text-meow-text/60">
              {isGenerating 
                ? `Forging card ${completedCount + 1} of ${totalCards}...` 
                : completedCount === totalCards ? "Deck Complete!" : "Generation Paused"}
            </p>
          </div>
          <div className="text-2xl font-bold text-pink-400">{progress}%</div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-pink-300 to-purple-300 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Controls */}
        <div className="flex gap-3 mt-4">
           {isGenerating && (
             <button 
               onClick={onStop}
               className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-red-100 text-red-500 font-bold hover:bg-red-200 transition-colors"
             >
               <StopCircle size={18} /> Stop Generation
             </button>
           )}
           
           {!isGenerating && completedCount > 0 && (
             <button 
               onClick={handleDownloadAll}
               disabled={isZipping}
               className="flex-1 flex items-center justify-center gap-2 py-2 rounded-xl bg-gradient-to-r from-pink-400 to-purple-400 text-white font-bold hover:shadow-md transition-all disabled:opacity-70"
             >
               {isZipping ? <Loader2 className="animate-spin" size={18} /> : <Download size={18} />}
               Download Deck ({results.length})
             </button>
           )}

           {!isGenerating && (
             <button 
               onClick={onReset}
               className="px-6 py-2 rounded-xl bg-white border border-gray-200 text-meow-text font-bold hover:bg-gray-50 transition-colors"
             >
               Reset
             </button>
           )}
        </div>
      </div>

      {/* Card Grid (The Buffer) */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 max-h-[60vh] overflow-y-auto custom-scrollbar p-2">
        {results.map((card) => (
          <div key={card.id} className="group relative aspect-[2.5/3.5] bg-white rounded-xl shadow-sm border border-pink-100 overflow-hidden hover:shadow-md transition-all hover:-translate-y-1">
            <img 
              src={card.imageUrl} 
              alt={card.id} 
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2">
              <span className={`font-bold text-white text-sm drop-shadow-md`}>
                {card.rank} {getSuitSymbol(card.suit)}
              </span>
            </div>
            {/* Corner Rank Indicator */}
            <div className="absolute top-1 left-1 bg-white/80 rounded-md px-1.5 py-0.5 text-xs font-bold shadow-sm backdrop-blur-sm">
               <span className={getSuitColor(card.suit)}>
                  {card.rank}{getSuitSymbol(card.suit)}
               </span>
            </div>
          </div>
        ))}
        
        {/* Placeholder for next item */}
        {isGenerating && (
          <div className="aspect-[2.5/3.5] bg-gray-50 rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-300 animate-pulse">
            <Loader2 className="animate-spin mb-2" />
            <span className="text-xs font-medium">Painting...</span>
          </div>
        )}
      </div>

    </div>
  );
};