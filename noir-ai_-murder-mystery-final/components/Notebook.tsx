import React, { useState } from 'react';
import { Scenario, Evidence } from '../types';

interface NotebookProps {
  scenario: Scenario;
  evidence: Evidence[];
  onClose: () => void;
  onAddNote: (text: string) => void;
  onRemoveEvidence: (id: string) => void;
}

const Notebook: React.FC<NotebookProps> = ({ 
  scenario, 
  evidence, 
  onClose,
  onAddNote,
  onRemoveEvidence
}) => {
  const [activeTab, setActiveTab] = useState<'info' | 'evidence'>('info');
  const [newNote, setNewNote] = useState('');
  const [viewImage, setViewImage] = useState<string | null>(null);
  const [isRotated, setIsRotated] = useState(false);

  const handleAddNote = () => {
    if (newNote.trim()) {
      onAddNote(newNote);
      setNewNote('');
    }
  };

  const handleViewImage = (url: string) => {
    setViewImage(url);
    setIsRotated(false);
  };

  // Calculate secrets found
  const secretsFound = scenario.suspects.filter(s => s.secretFound).length;
  const totalSuspects = scenario.suspects.length;

  return (
    <div className="fixed inset-0 bg-noir-900/95 backdrop-blur-sm z-[60] p-4 md:p-8 overflow-y-auto flex justify-center">
      <div className="max-w-3xl w-full bg-noir-paper text-noir-900 rounded shadow-2xl relative flex flex-col h-[85vh]">
        
        {/* Header Row 1: Tabs & Close */}
        <div className="flex border-b border-noir-300 relative">
          <button 
            className={`flex-1 py-4 font-serif font-bold text-lg ${activeTab === 'info' ? 'bg-white text-noir-900 border-b-4 border-noir-accent' : 'bg-gray-100 text-gray-500 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('info')}
          >
            Police Report
          </button>
          <button 
            className={`flex-1 py-4 font-serif font-bold text-lg ${activeTab === 'evidence' ? 'bg-white text-noir-900 border-b-4 border-noir-accent' : 'bg-gray-100 text-gray-500 hover:bg-gray-50'}`}
            onClick={() => setActiveTab('evidence')}
          >
            Evidence Log ({evidence.length})
          </button>
        </div>

        {/* Header Row 2: Secrets Sub-bar */}
        <div className="bg-noir-800 text-gray-300 py-2 px-4 flex justify-between items-center text-xs">
           <span className="uppercase tracking-widest font-bold text-noir-accent">Investigation Rrogress</span>
           <div className="flex items-center gap-2">
             <span className="hidden sm:inline">SECRETS UNCOVERED:</span>
             <div className="flex gap-1">
               {Array.from({ length: totalSuspects }).map((_, i) => (
                 <div 
                   key={i} 
                   className={`w-3 h-3 rounded-full border border-noir-600 transition-all duration-500 ${i < secretsFound ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]' : 'bg-noir-900'}`}
                   title={i < secretsFound ? "Secret Found" : "Secret Hidden"}
                 ></div>
               ))}
             </div>
             <span className="ml-2 text-noir-muted">({secretsFound}/{totalSuspects})</span>
           </div>
        </div>

        <button 
          onClick={onClose}
          className="absolute -top-3 -right-3 md:-top-4 md:-right-10 text-gray-100 hover:text-white z-50 bg-noir-900 rounded-full p-2 border border-noir-700 shadow-lg"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 font-serif">
          {activeTab === 'info' ? (
            <div className="animate-fadeIn">
               <h2 className="text-3xl font-bold mb-6 border-b-2 border-noir-900 pb-2">Initial Findings</h2>
              
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div>
                  <p className="text-xs font-sans font-bold uppercase text-noir-muted">Victim</p>
                  <p className="text-xl font-bold">{scenario.crimeScene.victimName}</p>
                </div>
                <div>
                  <p className="text-xs font-sans font-bold uppercase text-noir-muted">Time of Death</p>
                  <p className="text-xl font-bold">{scenario.crimeScene.timeOfDeath}</p>
                </div>
                <div>
                  <p className="text-xs font-sans font-bold uppercase text-noir-muted">Location</p>
                  <p className="text-lg">{scenario.crimeScene.location}</p>
                </div>
                <div>
                  <p className="text-xs font-sans font-bold uppercase text-noir-muted">Cause</p>
                  <p className="text-lg">{scenario.crimeScene.causeOfDeath}</p>
                </div>
              </div>

              <div className="mb-6 bg-yellow-50 p-4 border border-yellow-200 rounded-sm transform -rotate-1 shadow-sm">
                 <p className="text-xs font-sans font-bold uppercase text-yellow-800 mb-2">Forensic Clues</p>
                 <ul className="list-disc list-inside space-y-1">
                   {scenario.crimeScene.clues.map((clue, i) => (
                     <li key={i} className="text-noir-800">{clue}</li>
                   ))}
                 </ul>
              </div>

              <div>
                <p className="text-xs font-sans font-bold uppercase text-noir-muted mb-2">Background</p>
                <p className="leading-relaxed whitespace-pre-line">{scenario.crimeScene.backgroundStory}</p>
              </div>
            </div>
          ) : (
            <div className="animate-fadeIn h-full flex flex-col">
               <div className="flex justify-between items-center mb-6 border-b-2 border-noir-900 pb-2">
                 <h2 className="text-3xl font-bold">Evidence Log</h2>
               </div>
               
               {/* New Note Input */}
               <div className="mb-6 flex gap-2">
                 <input 
                    type="text" 
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddNote()}
                    placeholder="Jot down a manual note..."
                    className="flex-1 p-3 border border-gray-300 rounded-sm focus:outline-none focus:border-noir-900 font-sans"
                 />
                 <button 
                   onClick={handleAddNote}
                   className="bg-noir-900 text-white px-4 py-2 font-bold uppercase text-xs tracking-wider hover:bg-noir-800"
                 >
                   Add Note
                 </button>
               </div>

               {/* List */}
               <div className="flex-1 overflow-y-auto space-y-4">
                 {evidence.length === 0 && (
                   <div className="text-center mt-10 p-10 border-2 border-dashed border-gray-300 rounded">
                      <p className="text-gray-400 italic">No evidence collected yet.</p>
                      <p className="text-xs text-gray-400 mt-2">Click the '+' on chat messages or add manual notes to fill your notebook.</p>
                   </div>
                 )}
                 
                 {[...evidence].reverse().map((item) => (
                   <div key={item.id} className="bg-white p-4 border-l-4 border-noir-900 shadow-sm relative group hover:shadow-md transition-shadow">
                     <button 
                       onClick={() => onRemoveEvidence(item.id)}
                       className="absolute top-2 right-2 text-gray-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                       title="Remove Evidence"
                     >
                       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                         <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 00-1.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                       </svg>
                     </button>
                     
                     {/* Image Attachment */}
                     {item.imageUrl && (
                        <div 
                          className="mb-3 cursor-pointer overflow-hidden rounded border border-gray-200 hover:border-noir-accent transition-colors relative group/image"
                          onClick={() => handleViewImage(item.imageUrl!)}
                        >
                           <img src={item.imageUrl} alt="Evidence Attachment" className="w-full h-32 object-cover" />
                           <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover/image:opacity-100 transition-opacity">
                              <span className="text-white text-xs font-bold uppercase tracking-widest bg-black/60 px-2 py-1 rounded">View</span>
                           </div>
                        </div>
                     )}

                     <p className="text-noir-900 mb-3 whitespace-pre-line font-medium">{item.text}</p>
                     <div className="flex justify-between items-center text-xs text-gray-500 font-sans uppercase tracking-wider">
                       <span className={`px-2 py-0.5 rounded ${item.source === 'Case Briefing' ? 'bg-gray-200 text-gray-700' : 'bg-noir-accent text-noir-900 font-bold'}`}>
                         {item.source}
                       </span>
                       <span>{new Date(item.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                     </div>
                   </div>
                 ))}
               </div>
            </div>
          )}
        </div>
      </div>

      {/* Image Modal */}
      {viewImage && (
         <div 
           className={`fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm animate-fadeIn ${isRotated ? '' : 'flex items-center justify-center p-4'}`}
           onClick={() => setViewImage(null)}
         >
           {/* Controls - Relocated for rotated view */}
           <div 
             className={`absolute z-[110] flex gap-3 transition-all duration-300 ${
               isRotated 
                 ? 'bottom-8 right-8 flex-col' // Physical bottom-right is Visual top-right when rotated clockwise
                 : 'top-4 right-4' // Standard top-right
             }`}
           >
              {/* Rotate Button */}
              <button 
                onClick={(e) => { e.stopPropagation(); setIsRotated(!isRotated); }}
                className="bg-noir-accent hover:bg-yellow-500 text-noir-900 p-3 rounded-full transition-colors shadow-lg border-2 border-noir-900"
                title={isRotated ? "Reset View" : "Rotate for Mobile"}
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <path fillRule="evenodd" d="M4.755 10.059a7.5 7.5 0 0112.548-3.364l1.903 1.903h-3.183a.75.75 0 100 1.5h4.992a.75.75 0 00.75-.75V4.356a.75.75 0 00-1.5 0v3.18l-1.9-1.9A9 9 0 003.306 9.67a.75.75 0 101.45.388zm15.408 3.352a.75.75 0 00-.919.53 7.5 7.5 0 01-12.548 3.364l-1.902-1.903h3.183a.75.75 0 000-1.5H2.984a.75.75 0 00-.75.75v4.992a.75.75 0 001.5 0v-3.18l1.9 1.9a9 9 0 0015.059-4.035.75.75 0 00-.53-.918z" clipRule="evenodd" />
                </svg>
              </button>

              {/* Close Button */}
              <button 
                onClick={(e) => { e.stopPropagation(); setViewImage(null); }}
                className="bg-gray-800 hover:bg-gray-700 text-white p-3 rounded-full transition-colors shadow-lg border border-gray-600"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
           </div>

           <div className={`relative ${isRotated ? 'w-full h-full' : 'max-w-5xl w-full max-h-[90vh]'}`}>
             <img 
               src={viewImage} 
               alt="Evidence Full" 
               className={`
                 rounded border border-noir-700 shadow-2xl transition-all duration-300
                 ${isRotated 
                    ? 'fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vh] h-[100vw] rotate-90 object-contain' 
                    : 'w-full h-full object-contain'
                 }
               `}
               onClick={(e) => e.stopPropagation()} 
             />
             
             {!isRotated && (
               <div className="absolute -bottom-8 left-0 right-0 text-center text-gray-400 text-sm font-mono uppercase tracking-widest">
                  Evidence Zoom View
               </div>
             )}
           </div>
         </div>
      )}

    </div>
  );
};

export default Notebook;