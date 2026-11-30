
import React, { useState } from 'react';
import { CASES } from '../data/cases';
import { Scenario } from '../types';
import { CaseResult } from '../App';

interface CaseSelectionProps {
  onSelectCase: (scenario: Scenario) => void;
  caseHistory: Record<string, CaseResult>;
}

const CaseSelection: React.FC<CaseSelectionProps> = ({ onSelectCase, caseHistory }) => {
  const [openingCaseId, setOpeningCaseId] = useState<string | null>(null);
  const [photoOnTop, setPhotoOnTop] = useState(false);

  const handleCaseClick = (scenario: Scenario) => {
    if (openingCaseId) return; // Prevent multiple clicks
    setOpeningCaseId(scenario.id);
    setPhotoOnTop(false);
    
    // Sequence: 
    // 1. Folder Zooms In (0s -> 0.5s)
    // 2. Pause (0.5s -> 0.6s) -> Reduced to 0.1s
    // 3. Folder opens DOWN (starts at 0.6s, duration 2.5s)
    // 4. Force Photo Z-Index Jump (at 1.8s) to ensure it clears the cover
    setTimeout(() => {
      setPhotoOnTop(true);
    }, 1800);

    // 5. Photo zooms (starts at 1.9s, duration 2s via CSS) -> 0.1s pause after swap
    // 6. Trigger navigation at 4.0s (1.9s start + 2.0s duration + 0.1s buffer)
    setTimeout(() => {
      onSelectCase(scenario);
    }, 4000); 
  };

  const activeScenario = CASES.find(c => c.id === openingCaseId);

  return (
    <div className="h-full bg-noir-900 flex flex-col items-center p-8 overflow-y-auto relative">
      <div className="max-w-6xl w-full relative z-10">
        <h1 className="text-4xl font-serif font-bold text-gray-100 mb-2 text-center opacity-0 animate-slideUp">Select a Case</h1>
        <p className="text-noir-muted text-center mb-6 font-light opacity-0 animate-slideUp" style={{animationDelay: '0.1s'}}>Choose a file from the archives to begin your investigation.</p>
        
        {/* Gameplay Guidelines */}
        <div className="max-w-3xl mx-auto bg-noir-800/50 border border-noir-700 rounded-lg p-6 mb-10 text-center opacity-0 animate-slideUp" style={{animationDelay: '0.2s'}}>
           <h3 className="text-noir-accent font-bold uppercase tracking-widest text-sm mb-4">Investigator Guidelines</h3>
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-100 leading-relaxed">
             <div className="flex flex-col items-center">
                <span className="bg-noir-700 rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs mb-2">1</span>
                <p>Every suspect hides a <span className="text-white font-bold">secret</span>. They may lie to protect it. Reveal their secrets to get one step closer to the truth.</p>
             </div>
             <div className="flex flex-col items-center">
                <span className="bg-noir-700 rounded-full w-6 h-6 flex items-center justify-center font-bold text-xs mb-2">2</span>
                <p>Add testimony to your <span className="text-white font-bold">Notebook</span>, then use the <span className="font-bold">"Present Evidence"</span> button to catch them in a lie.</p>
             </div>
           </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16 pb-12 px-4">
          {CASES.map((scenario, index) => {
            const history = caseHistory[scenario.id];

            return (
              <div 
                key={scenario.id}
                onClick={() => handleCaseClick(scenario)}
                className={`
                  relative h-80 w-full perspective-1000 group cursor-pointer 
                  transition-all duration-500 opacity-0 animate-slideUp
                  ${openingCaseId ? 'pointer-events-none' : 'hover:-translate-y-2'}
                `}
                style={{animationDelay: `${0.2 + (index * 0.05)}s`}}
              >
                <FolderContent scenario={scenario} history={history} />
              </div>
            );
          })}
        </div>
      </div>

      {/* FULL SCREEN CINEMATIC OPENING OVERLAY */}
      {openingCaseId && activeScenario && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-noir-900/95 perspective-2000">
           {/* Folder Container - Zooms In First */}
           <div className="w-[90vw] max-w-2xl aspect-[4/3] relative transform-style-3d animate-[zoomIn_0.5s_ease-out_forwards]">
              
              {/* 1. Back of Folder (Static Base) - Z=10 */}
              <div className="absolute inset-0 bg-[#2a2a2a] rounded-t-lg border-2 border-noir-900 shadow-2xl overflow-hidden z-10">
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20"></div>
                 
                 {/* SCATTERED PAPERS DECORATION (Under Photo) */}
                 <div className="absolute top-4 left-4 w-48 h-64 bg-yellow-50/90 shadow-sm rotate-[-4deg] p-4 border border-yellow-200/20">
                    <div className="border-b border-gray-300 pb-1 mb-1 text-[8px] uppercase tracking-widest text-gray-500">Witness Statement A</div>
                    <div className="space-y-1 opacity-40">
                       <div className="h-1 bg-gray-400 w-full"></div>
                       <div className="h-1 bg-gray-400 w-5/6"></div>
                       <div className="h-1 bg-gray-400 w-full"></div>
                       <div className="h-1 bg-gray-400 w-4/6"></div>
                    </div>
                 </div>
                 
                 <div className="absolute top-1/2 right-8 w-40 h-40 bg-white shadow-md rotate-[8deg] p-3 flex flex-col items-center justify-center border border-gray-200">
                    <div className="w-16 h-16 rounded-full border-2 border-red-800/30 flex items-center justify-center rotate-[-12deg] mb-2">
                       <span className="text-[10px] text-red-800 font-bold uppercase">Rejected</span>
                    </div>
                 </div>

                 <div className="absolute bottom-4 left-12 w-64 h-32 bg-noir-paper shadow border border-gray-400 rotate-[-2deg] p-4">
                    <div className="font-serif text-[10px] text-noir-900 italic">"Suspect was seen leaving the premises at approx 2300 hours..."</div>
                 </div>

                 {/* Extra Scribbles */}
                 <div className="absolute top-20 right-20 w-32 h-32 bg-yellow-100/30 rotate-12 p-2">
                     <div className="w-full h-full border border-gray-300 flex items-center justify-center text-[8px] text-gray-500 font-mono">LAB RESULTS</div>
                 </div>
                 <div className="absolute bottom-10 right-10 w-24 h-24 bg-white/80 rotate-[-5deg] shadow-sm p-2">
                    <div className="w-full h-px bg-gray-300 my-1"></div>
                    <div className="w-3/4 h-px bg-gray-300 my-1"></div>
                 </div>
              </div>

              {/* 2. The Photo Wrapper - Jumps to Z-50 via state to prevent blocking */}
              <div className={`absolute inset-0 flex items-center justify-center pointer-events-none transform-style-3d ${photoOnTop ? 'z-50' : 'z-20'}`}>
                <div 
                  className="relative w-[75%] aspect-video bg-white p-3 shadow-2xl animate-[polaroidZoom_2s_forwards_ease-in-out_1.9s]"
                  style={{ transform: 'rotate(-2deg) translateZ(0px)' }}
                >
                    <div className="w-full h-full bg-gray-900 overflow-hidden relative">
                      {activeScenario.crimeSceneUrl ? (
                        <img src={activeScenario.crimeSceneUrl} alt="Crime Scene" className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-500 text-sm">EVIDENCE PHOTO</div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent pointer-events-none"></div>
                    </div>
                    {/* Tape */}
                    <div className="absolute -top-3 left-1/2 w-20 h-6 bg-yellow-100/50 transform -rotate-2 backdrop-blur-[1px] shadow-sm"></div>
                 </div>
              </div>

              {/* 3. Back Tab (Visual only) - Z=10 - RECTANGULAR */}
              <div className="absolute -top-6 right-0 w-1/3 h-8 bg-[#232323] border-t border-r border-l border-[#333] z-10"></div>

              {/* 4. Front Cover - Animates OPEN DOWN (Rotate X) - Z=30 */}
              {/* Delay = 0.5s (zoom) + 0.1s (pause) = 0.6s */}
              <div 
                className="absolute inset-0 bg-[#1c1c1c] rounded-t-lg border border-[#333] shadow-2xl origin-bottom transform-style-3d animate-[folderOpen_2.5s_cubic-bezier(0.25,1,0.5,1)_forwards_0.6s] p-10 flex flex-col z-30"
                style={{ transform: 'translateZ(10px)' }}
              >
                 <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
                 
                 {/* Tab on Front Cover (Sticks to top of front cover) */}
                 <div className="absolute -top-8 left-0 w-2/5 h-8 bg-[#1c1c1c] rounded-t-md border-t border-l border-r border-[#333] flex items-center px-4">
                    <span className="text-xs font-mono font-bold text-noir-muted uppercase">CASE #{activeScenario.id.split('_')[1]}</span>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

// Sub-component for the Folder visual to ensure consistency
const FolderContent: React.FC<{ scenario: Scenario, history?: CaseResult }> = ({ scenario, history }) => {
  const status = history?.status;
  const secretsFound = history?.secretsFound || 0;
  const totalSecrets = scenario.suspects.length;

  return (
    <>
      {/* 1. Back of Folder */}
      <div className="absolute inset-0 bg-[#2a2a2a] rounded-b-md border-r border-b border-l border-noir-900 shadow-xl overflow-hidden">
         {/* Static Papers Decoration for the preview */}
         <div className="absolute top-6 left-6 w-32 h-40 bg-white rotate-[-4deg] opacity-70 p-2 shadow-sm">
            <div className="w-full h-full border border-gray-200">
                <div className="h-2 w-12 bg-gray-300 mb-2 mt-1 ml-1"></div>
                <div className="space-y-1 px-1">
                    <div className="h-1 bg-gray-200 w-full"></div>
                    <div className="h-1 bg-gray-200 w-full"></div>
                    <div className="h-1 bg-gray-200 w-3/4"></div>
                </div>
            </div>
         </div>
         <div className="absolute bottom-6 right-6 w-32 h-20 bg-yellow-50 rotate-[2deg] opacity-60 shadow-sm border border-yellow-200"></div>
         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[75%] aspect-video bg-noir-800 border-2 border-dashed border-gray-600 flex items-center justify-center opacity-40 rotate-1">
            <span className="text-[10px] uppercase text-gray-500 font-bold tracking-widest">Photographic Evidence</span>
         </div>
      </div>
      
      {/* 2. Back Tab (Right side for visual balance) - RECTANGULAR */}
      <div className="absolute -top-4 right-0 w-1/3 h-6 bg-[#232323] border-t border-r border-l border-[#333]"></div>

      {/* 3. Front Cover - Opens UP on hover */}
      {/* Added duration-1000 for slower hover animation */}
      <div className="absolute inset-0 bg-[#1c1c1c] rounded-b-md border border-[#333] shadow-lg flex flex-col px-4 pt-4 pb-4 transition-transform duration-1000 origin-top transform-style-3d group-hover:rotate-x-180 z-20 backface-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>

          {/* Tab on Front (Left side) */}
          <div className="absolute -top-6 left-0 w-2/5 h-6 bg-[#1c1c1c] rounded-t-md border-t border-l border-r border-[#333] flex items-center px-3 group-hover:bg-[#222] transition-colors">
            <span className="text-[10px] font-mono font-bold text-noir-muted uppercase group-hover:text-noir-accent transition-colors">
              CASE #{scenario.id.split('_')[1]}
            </span>
          </div>

          {/* Status Stamps */}
          {status && (
            <div className={`absolute top-4 right-4 rotate-12 border-2 px-2 py-1 rounded text-center font-bold uppercase tracking-widest opacity-90 shadow-sm z-10 pointer-events-none ${
                status === 'solved' 
                ? 'border-green-600 text-green-500 bg-green-900/30' 
                : 'border-red-600 text-red-500 bg-red-900/30'
            }`}>
              <div className="text-xs mb-0.5">{status === 'solved' ? 'SOLVED' : 'FAILED'}</div>
              <div className="text-[9px] font-mono opacity-80 border-t border-current pt-0.5">
                 SECRETS: {secretsFound}/{totalSecrets}
              </div>
            </div>
          )}

          {/* Content - Updated spacing and font size */}
          <div className="flex-1 flex flex-col min-h-0 mt-2">
            {/* Difficulty */}
            <div className="border-b border-dashed border-gray-700 pb-2 mb-3">
              <span className="text-xs font-bold text-noir-accent uppercase tracking-widest">{scenario.difficulty}</span>
            </div>
            
            {/* Title: 2XL with margin */}
            <h2 className="text-2xl font-serif font-bold text-gray-200 mb-3 group-hover:text-noir-accent transition-colors leading-tight line-clamp-2">
              {scenario.title}
            </h2>
            
            {/* Summary: SM with margin */}
            <p className="text-sm font-medium text-gray-400 leading-relaxed line-clamp-4 overflow-hidden mb-auto">
              {scenario.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-1">
              {scenario.tags.slice(0, 3).map(tag => (
                <span key={tag} className="text-xs bg-noir-800 text-gray-400 px-1.5 py-0.5 rounded border border-gray-700">
                  {tag}
                </span>
              ))}
            </div>
          </div>
      </div>
    </>
  );
};

export default CaseSelection;
