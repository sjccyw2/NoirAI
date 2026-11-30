import React, { useState } from 'react';
import { Suspect } from '../types';

interface SuspectCardProps {
  suspect: Suspect;
  isActive: boolean;
  onClick: () => void;
}

const SuspectCard: React.FC<SuspectCardProps> = ({ suspect, isActive, onClick }) => {
  const [showModal, setShowModal] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    if (isActive) {
      e.stopPropagation();
      setShowModal(true);
    } else {
      onClick();
    }
  };

  return (
    <>
      <div 
        onClick={handleClick}
        className={`
          flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-200 border group
          ${isActive 
            ? 'bg-noir-800 border-noir-accent shadow-[0_0_15px_rgba(212,177,6,0.2)]' 
            : 'bg-transparent border-transparent hover:bg-noir-800 hover:border-noir-700 opacity-70 hover:opacity-100'}
        `}
        title={isActive ? "Click to view full portrait" : "Click to interrogate"}
      >
        <div className="relative w-12 h-12 sm:w-14 sm:h-14 flex-shrink-0">
          {suspect.portraitUrl ? (
            <img 
              src={suspect.portraitUrl} 
              alt={suspect.name} 
              className="w-full h-full object-cover rounded-md border border-noir-700"
            />
          ) : (
             <div className="w-full h-full bg-noir-700 rounded-md flex items-center justify-center text-xs">
               ?
             </div>
          )}
          {isActive && (
            <>
              <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-noir-accent rounded-full border-2 border-noir-900"></div>
              {/* Zoom icon overlay on hover when active */}
              <div className="absolute inset-0 bg-black/40 rounded-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 text-white">
                  <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
                </svg>
              </div>
            </>
          )}
        </div>
        
        <div className="min-w-0">
          <h3 className={`text-sm font-bold truncate ${isActive ? 'text-noir-accent' : 'text-gray-200'}`}>
            {suspect.name}
          </h3>
          <p className="text-xs text-gray-500 truncate">{suspect.role}</p>
        </div>
      </div>

      {/* Portrait Modal */}
      {showModal && (
        <div 
          className="fixed inset-0 z-[100] flex items-center justify-center bg-noir-900/90 backdrop-blur-sm p-6 animate-fadeIn"
          onClick={(e) => { e.stopPropagation(); setShowModal(false); }}
        >
          <div 
            className="relative w-full max-w-md bg-noir-800 rounded-lg border-2 border-noir-accent shadow-2xl overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              onClick={() => setShowModal(false)}
              className="absolute top-4 right-4 z-10 bg-black/50 text-white p-2 rounded-full hover:bg-noir-accent hover:text-noir-900 transition-colors backdrop-blur-md"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Image Container - Square Aspect Ratio */}
            <div className="w-full aspect-square relative">
               <img 
                 src={suspect.portraitUrl} 
                 alt={suspect.name} 
                 className="w-full h-full object-cover"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-noir-900 via-transparent to-transparent opacity-80"></div>
            </div>

            {/* Info Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
              <h2 className="text-3xl font-serif font-bold text-white mb-1 shadow-black drop-shadow-lg">{suspect.name}</h2>
              <p className="text-noir-accent font-bold uppercase tracking-widest text-sm mb-3 shadow-black drop-shadow-md">{suspect.role}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SuspectCard;