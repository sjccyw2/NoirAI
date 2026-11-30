
import React, { useState } from 'react';
import { Scenario } from '../types';

interface BriefingProps {
  scenario: Scenario;
  onStart: () => void;
}

const Briefing: React.FC<BriefingProps> = ({ scenario, onStart }) => {
  const [showImageModal, setShowImageModal] = useState(false);

  return (
    <div className="h-dvh w-full flex flex-col items-center bg-noir-900 p-4 md:p-12 relative overflow-y-auto">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-noir-800 to-noir-900 opacity-50 fixed"></div>
      
      <div className="max-w-3xl w-full relative z-10 flex flex-col flex-1 py-10 md:py-0 animate-slideUp">
        <div className="text-center mb-6 md:mb-8 flex-shrink-0">
          <h3 className="text-xs md:text-sm uppercase tracking-[0.3em] text-noir-accent mb-2 opacity-0 animate-fadeIn" style={{animationDelay: '0.2s'}}>Case File Loaded</h3>
          <h1 className="text-3xl md:text-5xl font-serif font-bold text-gray-100 leading-tight">{scenario.title}</h1>
          <p className="text-gray-500 mt-2 italic text-sm md:text-base">{scenario.era}</p>
        </div>

        {scenario.crimeSceneUrl && (
          <div 
             className="w-full mb-6 cursor-pointer group relative rounded-sm overflow-hidden border border-noir-700 hover:border-noir-accent transition-colors shadow-lg opacity-0 animate-fadeIn"
             style={{animationDelay: '0.3s'}}
             onClick={() => setShowImageModal(true)}
             title="Click to examine crime scene"
          >
             <img 
               src={scenario.crimeSceneUrl} 
               alt="Crime Scene" 
               className="w-full h-48 md:h-64 object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
             />
             <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors flex items-center justify-center">
                <span className="bg-black/60 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm border border-white/20">
                   Tap to Examine
                </span>
             </div>
          </div>
        )}

        <div 
          className="flex-1 bg-noir-paper text-noir-900 p-6 md:p-12 rounded-sm shadow-2xl border border-gray-300 font-serif leading-loose text-base md:text-lg relative mb-6 opacity-0 animate-slideUp"
          style={{animationDelay: '0.4s'}}
        >
          {/* Paper texture effect */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-50 pointer-events-none"></div>
          
          <div className="relative z-10 whitespace-pre-line">
            <span className="float-left text-4xl md:text-5xl font-bold mr-3 mt-[-10px] font-serif text-noir-900">"</span>
            {scenario.introText}
          </div>
        </div>

        <div className="flex justify-center pb-6 md:pb-0 flex-shrink-0 opacity-0 animate-fadeIn" style={{animationDelay: '0.8s'}}>
          <button 
            onClick={onStart}
            className="w-full md:w-auto bg-noir-accent hover:bg-yellow-500 text-noir-900 text-base md:text-lg font-bold py-4 px-12 rounded-sm shadow-[0_0_20px_rgba(212,177,6,0.2)] hover:shadow-[0_0_30px_rgba(212,177,6,0.4)] transition-all transform hover:-translate-y-1"
          >
            BEGIN INVESTIGATION
          </button>
        </div>
      </div>

      {/* Image Modal */}
      {showImageModal && scenario.crimeSceneUrl && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 animate-fadeIn"
          onClick={() => setShowImageModal(false)}
        >
          <div className="relative max-w-5xl w-full max-h-[90vh] flex flex-col">
            <button 
              onClick={() => setShowImageModal(false)}
              className="absolute -top-12 right-0 text-white hover:text-noir-accent transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <img 
              src={scenario.crimeSceneUrl} 
              alt="Crime Scene Full" 
              className="w-full h-full object-contain rounded border border-noir-700 shadow-2xl"
              onClick={(e) => e.stopPropagation()} 
            />
            <div className="text-center mt-4 text-gray-400 text-sm font-mono uppercase tracking-widest">
               Crime Scene Evidence #001
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Briefing;
