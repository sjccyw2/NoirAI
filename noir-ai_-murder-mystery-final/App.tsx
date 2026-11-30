
import React, { useState, useEffect, useRef } from 'react';
import { checkForSecretReveal, getHint, getAutoTesterMove } from './services/gemini';
import { Scenario, GameState, Message, Evidence, Suspect, TesterAction, TesterLogEntry } from './types';
import SuspectCard from './components/SuspectCard';
import ChatInterface from './components/ChatInterface';
import CaseSelection from './components/CaseSelection';
import Briefing from './components/Briefing';
import Notebook from './components/Notebook';

// Type for tracking history
export type CaseResult = {
  status: 'solved' | 'failed';
  secretsFound: number;
};

function App() {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [scenario, setScenario] = useState<Scenario | null>(null);
  const [activeSuspectId, setActiveSuspectId] = useState<string | null>(null);
  const [chats, setChats] = useState<Record<string, Message[]>>({});
  const [loadingMessage, setLoadingMessage] = useState('');
  const [showNotebook, setShowNotebook] = useState(false);
  const [evidenceLog, setEvidenceLog] = useState<Evidence[]>([]);
  const [hasUnreadEvidence, setHasUnreadEvidence] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  
  // Persistent History State
  const [caseHistory, setCaseHistory] = useState<Record<string, CaseResult>>({});

  // DEV MODE / HINT SYSTEM STATES
  const [isDevMode, setIsDevMode] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [testerThoughts, setTesterThoughts] = useState<TesterAction[]>([]);
  const [testerGameLog, setTesterGameLog] = useState<TesterLogEntry[]>([]); // Full transcript
  const [isTesterThinking, setIsTesterThinking] = useState(false);
  const [hintLoading, setHintLoading] = useState(false);
  const [hintDebugLog, setHintDebugLog] = useState<any>(null); // New state for Hint Debugging
  const testerEndRef = useRef<HTMLDivElement>(null);

  // Global user query history for "Repeat Last Question" feature
  const [userQueryHistory, setUserQueryHistory] = useState<string[]>([]);

  // Clear toast after time
  useEffect(() => {
    if (toast) {
      // Longer duration for Hints (usually longer text), shorter for short alerts
      const duration = toast.includes("HINT") ? 8000 : 4000;
      const timer = setTimeout(() => setToast(null), duration);
      return () => clearTimeout(timer);
    }
  }, [toast]);

  // Scroll tester logs
  useEffect(() => {
    testerEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [testerThoughts]);

  // AUTO-TESTER LOOP
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const runTesterLoop = async () => {
      if (!isAutoPlaying || gameState !== 'playing' || !scenario || !activeSuspectId || isTesterThinking) return;

      setIsTesterThinking(true);
      
      try {
        // 1. Get Move from AI
        const move = await getAutoTesterMove(scenario, activeSuspectId, chats, evidenceLog);
        
        // 2. Log Thought (Sidebar)
        setTesterThoughts(prev => [...prev, move]);
        
        // 3. Execute Action
        if (move.action === 'SWITCH' && move.targetId) {
            setActiveSuspectId(move.targetId);
            
            // SUPPORT SWITCH-AND-ASK
            if (move.content && move.content.trim().length > 0) {
                 const response = await handleSendFromTester(move.content, move.targetId);
                 
                 // Log Interaction
                 setTesterGameLog(prev => [...prev, {
                     timestamp: Date.now(),
                     action: 'SWITCH',
                     suspectName: scenario.suspects.find(s => s.id === move.targetId)?.name,
                     question: move.content,
                     answer: response || "(No response captured)",
                     reasoning: move.reasoning
                 }]);
            } else {
                 // Just a switch
                 setTesterGameLog(prev => [...prev, {
                     timestamp: Date.now(),
                     action: 'SWITCH',
                     suspectName: scenario.suspects.find(s => s.id === move.targetId)?.name,
                     reasoning: move.reasoning
                 }]);
            }

        } else if (move.action === 'ACCUSE' && move.targetId) {
            setIsAutoPlaying(false); // Stop loop
            
            const suspectName = scenario.suspects.find(s => s.id === move.targetId)?.name;
            setToast(`AI DETECTIVE SOLUTION: Accuse ${suspectName}`);
            
            // Log Accusation
            setTesterGameLog(prev => [...prev, {
                 timestamp: Date.now(),
                 action: 'ACCUSE',
                 suspectName: suspectName,
                 reasoning: move.reasoning
            }]);

            setActiveSuspectId(move.targetId);
            // Trigger Accusation after short delay
            setTimeout(() => handleAccusation(move.targetId!), 1000);

        } else if (move.action === 'ASK') {
            // Ask current suspect
            const response = await handleSendFromTester(move.content);
            const suspectName = scenario.suspects.find(s => s.id === activeSuspectId)?.name;

            setTesterGameLog(prev => [...prev, {
                 timestamp: Date.now(),
                 action: 'ASK',
                 suspectName: suspectName,
                 question: move.content,
                 answer: response || "(No response captured)",
                 reasoning: move.reasoning
            }]);
        }

      } catch (err) {
          console.error("Auto Tester Error", err);
          setIsAutoPlaying(false);
      } finally {
          setIsTesterThinking(false);
      }
    };

    if (isAutoPlaying) {
        // Add a small delay so it feels natural and doesn't spam API
        timeoutId = setTimeout(runTesterLoop, 3000); 
    }

    return () => clearTimeout(timeoutId);
  }, [isAutoPlaying, gameState, scenario, activeSuspectId, chats, evidenceLog, isTesterThinking]);

  // Wrapper to allow Tester to use the chat function
  // UPDATED: Returns string for logging
  const handleSendFromTester = async (text: string, targetSuspectId?: string): Promise<string> => {
      const targetId = targetSuspectId || activeSuspectId;
      if (!targetId || !scenario) return "";
      
      const suspect = scenario.suspects.find(s => s.id === targetId);
      if (!suspect) return "";

      const userMsg: Message = { role: 'user', content: text, timestamp: Date.now() };
      const currentHistory = chats[targetId] || [];
      const newHistory = [...currentHistory, userMsg];
      
      // Update UI immediately for the specific suspect
      setChats(prev => ({ ...prev, [targetId]: newHistory }));
      
      try {
        const { chatWithSuspectNonStreaming } = await import('./services/gemini');
        const cleanResponse = await chatWithSuspectNonStreaming(scenario, suspect, currentHistory, text);

        handleAiResponse(suspect, text, cleanResponse); // Check for secrets
        
        const aiMsg: Message = { role: 'model', content: cleanResponse.replace('[[SECRET_REVEALED]]', '').trim(), timestamp: Date.now() };
        
        setChats(prev => ({
            ...prev,
            [suspect.id]: [...newHistory, aiMsg]
        }));
        
        return cleanResponse;
      } catch (e) {
          console.error("Tester Chat Error", e);
          return "Error: Could not get response.";
      }
  };

  const handleSelectCase = (selectedScenario: Scenario) => {
    const freshSuspects = selectedScenario.suspects.map(s => ({...s, secretFound: false}));
    setScenario({ ...selectedScenario, suspects: freshSuspects });
    setGameState('briefing');
    setTesterThoughts([]); // Clear dev logs
    setTesterGameLog([]); // Clear transcript
    setHintDebugLog(null); // Clear hint logs
    setUserQueryHistory([]); // Clear input history
  };

  const handleStartInvestigation = async () => {
    if (!scenario) return;
    const initialChats: Record<string, Message[]> = {};
    scenario.suspects.forEach(s => { initialChats[s.id] = []; });
    setChats(initialChats);
    setActiveSuspectId(scenario.suspects[0].id);
    
    setEvidenceLog([{
      id: 'case-intro',
      text: scenario.introText,
      source: 'Case Briefing',
      timestamp: Date.now(),
      imageUrl: scenario.crimeSceneUrl
    }]);
    setHasUnreadEvidence(true);
    setGameState('playing');
  };

  const handleUpdateMessages = (suspectId: string, newMessages: Message[]) => {
    setChats(prev => ({ ...prev, [suspectId]: newMessages }));
  };

  const handleRecordUserMessage = (msg: string) => {
    setUserQueryHistory(prev => {
        // Prevent storing duplicates if it's the exact same as the last one
        if (prev.length > 0 && prev[prev.length - 1] === msg) return prev;
        return [...prev, msg];
    });
  };

  const handleAddToEvidence = (text: string, source: string) => {
    const newEvidence: Evidence = {
      id: Date.now().toString(),
      text,
      source: source as any,
      timestamp: Date.now()
    };
    setEvidenceLog(prev => [...prev, newEvidence]);
    
    if (!showNotebook) setHasUnreadEvidence(true);
    if (!source.includes("Secret Revealed")) setToast("Evidence added to Notebook");
  };

  const handleRemoveEvidence = (id: string) => {
    setEvidenceLog(prev => prev.filter(e => e.id !== id));
  };

  const handleAiResponse = async (suspect: Suspect, userMsg: string, aiMsg: string) => {
    if (suspect.secretFound) return;

    const revealed = await checkForSecretReveal(suspect, userMsg, aiMsg);
    
    if (revealed) {
      setScenario(prev => {
        if (!prev) return null;
        return {
          ...prev,
          suspects: prev.suspects.map(s => s.id === suspect.id ? { ...s, secretFound: true } : s)
        };
      });
      handleAddToEvidence(`[SECRET CONFESSION] ${aiMsg}`, `${suspect.name} (Secret Revealed)`);
      setToast(`SECRET UNCOVERED: ${suspect.name}`);
    }
  };

  const handleAccusation = async (suspectId: string) => {
    if (!scenario) return;
    const suspect = scenario.suspects.find(s => s.id === suspectId);
    if (!suspect) return;

    setLoadingMessage("Analyzing Final Case Report...");
    setGameState('analyzing');
    await new Promise(resolve => setTimeout(resolve, 2000));

    const isCorrect = suspect.isKiller;
    const secretsFoundCount = scenario.suspects.filter(s => s.secretFound).length;

    setCaseHistory(prev => ({
      ...prev,
      [scenario.id]: {
        status: isCorrect ? 'solved' : 'failed',
        secretsFound: secretsFoundCount
      }
    }));

    setGameState(isCorrect ? 'solved' : 'failed');
  };

  const requestHint = async () => {
    if (!scenario) return;
    setHintLoading(true);
    setHintDebugLog(null);
    
    // Updated: Now receives an object { text, debug }
    const result = await getHint(scenario, chats, evidenceLog, activeSuspectId);
    setToast(`💡 HINT: ${result.text}`);
    
    if (isDevMode && result.debug) {
        setHintDebugLog(result.debug);
    }
    setHintLoading(false);
  };

  const toggleNotebook = () => {
    if (!showNotebook) setHasUnreadEvidence(false);
    setShowNotebook(!showNotebook);
  };

  // Renders

  if (gameState === 'intro') {
    return (
      <div className="h-dvh w-full flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center relative">
        <div className="absolute inset-0 bg-noir-900/90"></div>
        {isDevMode && <div className="absolute top-4 right-4 bg-red-900/50 text-red-400 border border-red-500 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Dev Mode Active</div>}
        <div className="relative z-10 max-w-xl text-center p-8">
          <h1 className="text-6xl font-serif font-bold text-noir-paper mb-4 tracking-tight">NOIR<span className="text-noir-accent">.AI</span></h1>
          <p className="text-gray-400 text-lg mb-8 font-light">
            The Detective Agency is now open. The archives are full of unsolved mysteries waiting for your attention. Can you find the truth?
          </p>
          
          <div className="flex flex-col items-center gap-4">
            <button 
              onClick={() => setGameState('selection')}
              className="bg-noir-accent hover:bg-yellow-500 text-noir-900 text-xl font-bold py-4 px-10 rounded-sm transition-transform transform hover:scale-105 shadow-[0_0_20px_rgba(212,177,6,0.4)]"
            >
              OPEN CASE FILES
            </button>

            <button
              onClick={() => {
                  setIsDevMode(!isDevMode);
                  setToast(isDevMode ? "DEV MODE DEACTIVATED" : "DEV MODE ACTIVATED");
              }}
              className={`text-xs font-bold uppercase tracking-widest py-2 px-4 rounded border transition-colors ${
                  isDevMode 
                  ? 'bg-red-900/30 text-red-400 border-red-500 hover:bg-red-900/50' 
                  : 'bg-transparent text-gray-600 border-gray-700 hover:text-gray-400 hover:border-gray-500'
              }`}
            >
              {isDevMode ? "Disable Dev Mode" : "Enable Dev Mode"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (gameState === 'selection') {
    return <CaseSelection onSelectCase={handleSelectCase} caseHistory={caseHistory} />;
  }

  if (gameState === 'briefing' && scenario) {
    return <Briefing scenario={scenario} onStart={handleStartInvestigation} />;
  }

  if (gameState === 'loading_assets' || gameState === 'analyzing') {
     return (
      <div className="h-dvh w-full flex flex-col items-center justify-center bg-noir-900">
        <div className="w-16 h-16 border-4 border-noir-700 border-t-noir-accent rounded-full animate-spin mb-6"></div>
        <h2 className="text-xl font-serif text-gray-200 animate-pulse">{loadingMessage}</h2>
        <p className="text-gray-500 mt-2 text-sm">{gameState === 'analyzing' ? 'Compiling report...' : 'Loading...'}</p>
      </div>
    );
  }

  if ((gameState === 'solved' || gameState === 'failed') && scenario) {
     const correctKiller = scenario.suspects.find(s => s.isKiller);
     const accusedSuspect = scenario.suspects.find(s => s.id === activeSuspectId);
    
    return (
      <div className="h-dvh w-full bg-noir-900 overflow-y-auto">
        <div className="max-w-4xl mx-auto space-y-8 p-8 pb-20">
          
          <div className="text-center mb-12 animate-fadeIn">
             <h1 className={`text-6xl font-serif font-bold mb-4 ${gameState === 'solved' ? 'text-green-500' : 'text-red-500'}`}>
              {gameState === 'solved' ? "CASE CLOSED" : "WRONG ACCUSATION"}
             </h1>
             <p className="text-2xl text-gray-200">
               {gameState === 'solved' 
                 ? `You correctly identified ${correctKiller?.name} as the killer.` 
                 : `You accused ${accusedSuspect?.name}, but they are innocent. The killer was ${correctKiller?.name}.`}
             </p>
          </div>

          <div className="bg-noir-800 border border-noir-accent rounded-lg p-6 shadow-lg">
             <div className="flex flex-col sm:flex-row items-start gap-4">
               <div className="flex-shrink-0 relative">
                  <img src={correctKiller?.portraitUrl} alt="Killer" className="w-24 h-24 object-cover rounded border-2 border-red-900 grayscale" />
                  {/* Status Indicator for Killer */}
                  <div className={`absolute -bottom-2 -right-2 rounded-full p-1 border-2 border-noir-800 ${correctKiller?.secretFound ? 'bg-green-500' : 'bg-red-500'}`} title={correctKiller?.secretFound ? "Secret Discovered" : "Secret Missed"}>
                     {correctKiller?.secretFound ? (
                       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-white">
                         <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                       </svg>
                     ) : (
                       <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-white">
                         <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                       </svg>
                     )}
                   </div>
               </div>
               <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-bold text-red-500 uppercase tracking-wider">The Killer's Confession</h3>
                    <span className={`text-xs font-bold px-2 py-1 rounded uppercase tracking-wide ${correctKiller?.secretFound ? 'bg-green-900 text-green-100 border border-green-700' : 'bg-red-900 text-red-100 border border-red-700'}`}>
                       {correctKiller?.secretFound ? "Secret Uncovered" : "Secret Missed"}
                    </span>
                  </div>
                  
                  <p className="text-gray-300 font-serif text-lg leading-relaxed mb-4">{correctKiller?.postGameReveal}</p>
                  
                  <div className="text-sm border-t border-gray-700 pt-3 text-gray-400">
                     <span className="font-bold text-noir-accent">Hidden Secret:</span> {correctKiller?.secretFound ? correctKiller.secret : "???"}
                  </div>
               </div>
             </div>
          </div>

          {gameState === 'failed' && accusedSuspect && (
            <div className="bg-noir-800 border border-gray-700 rounded-lg p-6">
              <div className="flex flex-col sm:flex-row items-start gap-4">
                <img src={accusedSuspect.portraitUrl} alt="Accused" className="w-20 h-20 object-cover rounded grayscale opacity-70" />
                <div>
                  <h3 className="text-lg font-bold text-gray-400 mb-2 uppercase tracking-wider">Why {accusedSuspect.name} is Innocent</h3>
                  <p className="text-gray-400 font-serif leading-relaxed">{accusedSuspect.postGameReveal}</p>
                </div>
              </div>
            </div>
          )}

          <div className="space-y-4">
            <h2 className="text-2xl font-serif font-bold text-gray-100 border-b border-gray-700 pb-2">Investigative Report: Secrets & Alibis</h2>
            <div className="grid grid-cols-1 gap-4">
              {scenario.suspects.filter(s => !s.isKiller).map(suspect => (
                 <div key={suspect.id} className="bg-noir-paper text-noir-900 rounded p-4 flex flex-col md:flex-row gap-4 items-start shadow-sm">
                    <div className="flex-shrink-0 relative">
                       <img src={suspect.portraitUrl} alt={suspect.name} className="w-16 h-16 object-cover rounded border border-gray-400" />
                       <div className={`absolute -bottom-2 -right-2 rounded-full p-1 border-2 border-white ${suspect.secretFound ? 'bg-green-500' : 'bg-red-500'}`} title={suspect.secretFound ? "Secret Discovered" : "Secret Missed"}>
                         {suspect.secretFound ? (
                           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-white">
                             <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                           </svg>
                         ) : (
                           <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 text-white">
                             <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                           </svg>
                         )}
                       </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                         <h4 className="font-bold text-lg">{suspect.name} <span className="text-xs font-normal text-gray-500 uppercase ml-2">({suspect.role})</span></h4>
                         <span className={`text-xs font-bold px-2 py-1 rounded uppercase tracking-wide ${suspect.secretFound ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                           {suspect.secretFound ? "Secret Uncovered" : "Secret Missed"}
                         </span>
                      </div>
                      <div className="mt-2 text-sm text-gray-600 space-y-2">
                        <p><span className="font-bold">Innocence:</span> {suspect.postGameReveal}</p>
                        <p><span className="font-bold">Hidden Secret:</span> {suspect.secretFound ? suspect.secret : '???'}</p>
                      </div>
                    </div>
                 </div>
              ))}
            </div>
          </div>
          
          {/* AI TESTER MISSION TRANSCRIPT IN RESULT SCREEN */}
          {isDevMode && testerGameLog.length > 0 && (
              <div className="mt-8 bg-black/60 border-2 border-green-800 rounded-lg font-mono text-sm overflow-hidden shadow-2xl">
                  <div className="bg-green-900/40 p-4 border-b border-green-800 flex justify-between items-center">
                      <h3 className="text-green-400 font-bold uppercase tracking-widest text-lg">Mission Transcript</h3>
                      <div className="flex items-center gap-3">
                          <button
                            onClick={() => {
                                navigator.clipboard.writeText(JSON.stringify(testerGameLog, null, 2));
                                setToast("TRANSCRIPT COPIED");
                            }}
                            className="bg-green-800 hover:bg-green-700 text-green-100 px-3 py-1 rounded text-xs font-bold border border-green-600"
                          >
                            COPY LOG
                          </button>
                          <div className="text-xs text-green-600 font-bold hidden sm:block">LOG ID: {scenario.id.toUpperCase()}_AUTO_RUN</div>
                      </div>
                  </div>
                  
                  <div className="space-y-0 text-green-300/80 h-[500px] overflow-y-auto p-0">
                    {testerGameLog.map((log, i) => (
                        <div key={i} className={`p-4 border-b border-green-900/30 ${i % 2 === 0 ? 'bg-transparent' : 'bg-green-900/10'}`}>
                            
                            {/* Header: Reasoning */}
                            <div className="mb-2 text-green-600 text-xs font-bold uppercase flex items-center gap-2">
                                <span className={`px-2 py-0.5 rounded text-[10px] 
                                    ${log.action === 'ASK' ? 'bg-blue-900 text-blue-200' : 
                                      log.action === 'SWITCH' ? 'bg-yellow-900 text-yellow-200' :
                                      log.action === 'ACCUSE' ? 'bg-red-600 text-white' : 'bg-gray-700'}`}>
                                    {log.action}
                                </span>
                                <span>{log.suspectName ? `Target: ${log.suspectName}` : 'System Action'}</span>
                                <span className="ml-auto opacity-50">{new Date(log.timestamp).toLocaleTimeString()}</span>
                            </div>
                            
                            <div className="pl-2 border-l-2 border-green-800/50 ml-1">
                                <p className="italic text-gray-400 mb-3 text-xs">
                                  <span className="text-green-700 font-bold not-italic mr-2">LOGIC:</span>
                                  {log.reasoning}
                                </p>

                                {log.question && (
                                    <div className="mb-2">
                                        <span className="text-blue-400 font-bold mr-2">Q:</span>
                                        <span className="text-gray-200">{log.question}</span>
                                    </div>
                                )}
                                
                                {log.answer && (
                                    <div className="mt-1">
                                        <span className="text-yellow-500 font-bold mr-2">A:</span>
                                        <span className="text-yellow-100">{log.answer}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                  </div>
              </div>
          )}

          <div className="flex justify-center pt-8 pb-12">
            <button 
              onClick={() => setGameState('selection')}
              className="bg-transparent border-2 border-noir-accent text-noir-accent hover:bg-noir-accent hover:text-noir-900 px-8 py-4 rounded font-bold uppercase tracking-widest transition-all"
            >
              Return to Case Files
            </button>
          </div>
        </div>
      </div>
    );
  }

  // MAIN GAME UI
  const activeSuspect = scenario?.suspects.find(s => s.id === activeSuspectId);
  
  return (
    <div className="h-dvh flex flex-col md:flex-row bg-noir-900 overflow-hidden relative">
      {/* Toast Notification */}
      {toast && (
        <div className={`absolute top-6 left-1/2 transform -translate-x-1/2 z-[60] px-6 py-3 rounded shadow-lg font-bold animate-fadeIn w-max max-w-[90%] text-center text-sm md:text-base ${toast.includes("SECRET") ? 'bg-green-500 text-white' : toast.includes("HINT") ? 'bg-blue-600 text-white' : 'bg-noir-accent text-noir-900'}`}>
          {toast}
        </div>
      )}

      {/* DEV MODE HINT DEBUG POPUP */}
      {isDevMode && hintDebugLog && (
        <div className="absolute inset-0 z-[100] bg-black/80 flex items-center justify-center p-8 backdrop-blur-sm">
          <div className="bg-gray-900 border border-green-500 rounded-lg shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col font-mono text-xs">
             <div className="p-4 border-b border-green-800 flex justify-between items-center bg-gray-800 rounded-t-lg">
                <h3 className="text-green-400 font-bold text-lg uppercase">Dev Debug: Gemini Hint Payload</h3>
                <button 
                  onClick={() => setHintDebugLog(null)} 
                  className="text-gray-400 hover:text-white px-3 py-1 border border-gray-600 rounded hover:bg-gray-700"
                >
                  Close
                </button>
             </div>
             <div className="flex-1 overflow-y-auto p-6 space-y-6 text-gray-300">
                
                {hintDebugLog.error && (
                   <div className="p-4 bg-red-900/20 border border-red-500 text-red-300 rounded">
                      <strong className="block text-red-500 mb-1">ERROR:</strong>
                      {JSON.stringify(hintDebugLog.error, null, 2)}
                   </div>
                )}

                <div>
                   <strong className="block text-yellow-500 mb-2 border-b border-gray-700 pb-1">Stage 1: Summary Prompt (Input)</strong>
                   <pre className="whitespace-pre-wrap bg-black/50 p-4 rounded border border-gray-700">{hintDebugLog.stage1_summaryPrompt}</pre>
                </div>

                <div>
                   <strong className="block text-blue-400 mb-2 border-b border-gray-700 pb-1">Stage 1: Summary Output (Intermediate)</strong>
                   <pre className="whitespace-pre-wrap bg-black/50 p-4 rounded border border-gray-700">{hintDebugLog.stage1_summaryOutput}</pre>
                </div>

                <div>
                   <strong className="block text-yellow-500 mb-2 border-b border-gray-700 pb-1">Stage 2: Hint Prompt (Input)</strong>
                   <pre className="whitespace-pre-wrap bg-black/50 p-4 rounded border border-gray-700">{hintDebugLog.stage2_hintPrompt}</pre>
                </div>

                <div>
                   <strong className="block text-green-400 mb-2 border-b border-gray-700 pb-1">Stage 2: Raw Response (Output)</strong>
                   <pre className="whitespace-pre-wrap bg-black/50 p-4 rounded border border-gray-700">{hintDebugLog.stage2_rawResponse}</pre>
                </div>

                {/* SHOW SAFETY BLOCK REASONS IF EMPTY */}
                {(hintDebugLog.stage2_rawResponse === "EMPTY RESPONSE" || hintDebugLog.candidates) && (
                   <div>
                       <strong className="block text-red-500 mb-2 border-b border-gray-700 pb-1">Safety / Block Diagnostics</strong>
                       <pre className="whitespace-pre-wrap bg-red-900/20 p-4 rounded border border-red-800 text-red-200">
                           {JSON.stringify(hintDebugLog.candidates || hintDebugLog.promptFeedback || "No Safety info available", null, 2)}
                       </pre>
                   </div>
                )}
             </div>
          </div>
        </div>
      )}

      {/* LEFT SIDEBAR: Suspects & Context */}
      <div className="w-full md:w-80 h-[38dvh] md:h-full bg-noir-900 border-b md:border-b-0 md:border-r border-noir-800 flex flex-col flex-shrink-0 z-20">
        <div className="p-3 md:p-5 border-b border-noir-800 flex-shrink-0">
          <div className="flex justify-between items-center">
            <h1 className="text-base md:text-xl font-serif font-bold text-noir-paper tracking-wider">CASE FILE</h1>
            <button onClick={() => setGameState('selection')} className="text-xs text-gray-500 hover:text-gray-300 border border-gray-700 px-2 py-1 rounded">Exit</button>
          </div>
          <p className="text-xs text-noir-muted mt-1 uppercase tracking-widest truncate">{scenario?.title}</p>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-2 bg-noir-900/50">
          <div className="text-xs font-bold text-gray-500 uppercase mb-1 px-2">Suspects</div>
          {scenario?.suspects.map(suspect => (
            <SuspectCard 
              key={suspect.id}
              suspect={suspect}
              isActive={activeSuspectId === suspect.id}
              onClick={() => setActiveSuspectId(suspect.id)}
            />
          ))}
        </div>

        <div className="p-3 border-t border-noir-800 bg-noir-800/50 flex-shrink-0 flex flex-row md:flex-col gap-2">
          {/* HINT Button */}
          <button 
             onClick={requestHint}
             disabled={hintLoading}
             className="flex-1 w-full flex items-center justify-center gap-2 bg-noir-700 hover:bg-noir-600 text-gray-200 py-3 rounded text-xs md:text-sm py-3 transition-colors relative"
          >
             {hintLoading ? (
                 <span className="animate-spin h-3 w-3 border-2 border-current border-t-transparent rounded-full"></span>
             ) : (
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                   <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                 </svg>
             )}
             Hint
          </button>

          <button 
            onClick={toggleNotebook}
            className={`flex-1 w-full flex items-center justify-center gap-2 bg-noir-700 hover:bg-noir-600 text-gray-200 py-3 rounded text-xs md:text-sm py-3 transition-colors relative`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
              <path d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a1.875 1.875 0 01-1.875-1.875V5.25A3.75 3.75 0 009 1.5H5.625z" />
              <path d="M12.971 1.816A5.23 5.23 0 0114.25 5.25v1.875c0 .207.168.375.375.375H16.5a5.23 5.23 0 013.434 1.279 9.768 9.768 0 00-6.963-6.963z" />
            </svg>
            {showNotebook ? 'Close' : 'Notes'}
            {hasUnreadEvidence && !showNotebook && (
              <span className="absolute top-1 right-1 md:top-2 md:right-2 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-noir-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-noir-accent"></span>
              </span>
            )}
          </button>
          
          <button 
            onClick={() => activeSuspectId && handleAccusation(activeSuspectId)}
            className="flex-1 w-full bg-red-900/80 hover:bg-red-800 text-red-100 border border-red-800 py-3 rounded text-xs md:text-sm py-3 font-bold uppercase tracking-wide transition-colors"
          >
            Accuse
          </button>
        </div>
      </div>

      {/* CENTER: Chat Interface */}
      <div className="flex-1 relative flex flex-col h-[62dvh] md:h-full">
        {activeSuspect && scenario && (
          <ChatInterface 
            activeSuspect={activeSuspect}
            scenario={scenario}
            evidenceLog={evidenceLog}
            messages={chats[activeSuspect.id] || []}
            userHistory={userQueryHistory}
            onUpdateMessages={handleUpdateMessages}
            onAddToEvidence={handleAddToEvidence}
            onAiResponse={handleAiResponse}
            onRecordUserMessage={handleRecordUserMessage}
            isDevMode={isDevMode}
            isAutoPlaying={isAutoPlaying}
            onToggleAutoPlay={() => setIsAutoPlaying(!isAutoPlaying)}
          />
        )}
      </div>

      {/* RIGHT SIDEBAR: AI TESTER (DEV MODE ONLY) */}
      {isDevMode && (
        <div className="w-80 border-l border-noir-700 bg-black flex flex-col hidden lg:flex">
             <div className="p-4 border-b border-gray-800 bg-gray-900 flex justify-between items-center">
                 <h2 className="text-green-500 font-mono font-bold text-sm">AI DETECTIVE</h2>
                 <button 
                   onClick={() => setIsAutoPlaying(!isAutoPlaying)}
                   className={`px-3 py-1 rounded text-xs font-bold ${isAutoPlaying ? 'bg-red-900 text-red-200' : 'bg-green-900 text-green-200'}`}
                 >
                   {isAutoPlaying ? 'PAUSE' : 'AUTO-PLAY'}
                 </button>
             </div>
             
             <div className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-4">
                 {testerThoughts.length === 0 && (
                     <div className="text-gray-600 italic text-center mt-10">
                         Waiting to start simulation...
                     </div>
                 )}
                 {testerThoughts.map((thought, i) => (
                     <div key={i} className="animate-fadeIn">
                         <div className="flex items-center gap-2 mb-1">
                             <span className={`px-1 rounded text-[10px] font-bold 
                                 ${thought.action === 'ASK' ? 'bg-blue-900 text-blue-200' : 
                                   thought.action === 'SWITCH' ? 'bg-yellow-900 text-yellow-200' :
                                   thought.action === 'ACCUSE' ? 'bg-red-600 text-white' : 'bg-gray-700'}`}>
                                 {thought.action}
                             </span>
                             {thought.targetId && <span className="text-gray-500">→ {thought.targetId}</span>}
                         </div>
                         <p className="text-gray-300 mb-1 leading-relaxed">"{thought.content}"</p>
                         <p className="text-green-700/80 italic border-l-2 border-green-900 pl-2">
                             Reasoning: {thought.reasoning}
                         </p>
                     </div>
                 ))}
                 <div ref={testerEndRef} />
             </div>
             
             {isAutoPlaying && (
                 <div className="p-2 bg-gray-900 border-t border-gray-800 text-center">
                     <span className="inline-flex items-center gap-2 text-green-500 text-xs animate-pulse">
                        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                        AI Thinking...
                     </span>
                 </div>
             )}
        </div>
      )}

      {/* FULL SCREEN OVERLAYS */}
      {showNotebook && scenario && (
        <Notebook 
           scenario={scenario}
           evidence={evidenceLog}
           onClose={() => setShowNotebook(false)}
           onAddNote={(text) => handleAddToEvidence(text, 'User Note')}
           onRemoveEvidence={handleRemoveEvidence}
        />
      )}

    </div>
  );
}

export default App;
