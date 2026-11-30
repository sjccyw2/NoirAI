
import React, { useEffect, useRef, useState } from 'react';
import { Message, Suspect, Scenario, Evidence } from '../types';
import { chatWithSuspect, chatWithSuspectNonStreaming, generateCharacterSpeech, createTtsScheduler } from '../services/gemini';

interface ChatInterfaceProps {
  activeSuspect: Suspect;
  messages: Message[];
  scenario: Scenario;
  evidenceLog: Evidence[];
  userHistory: string[];
  onUpdateMessages: (suspectId: string, messages: Message[]) => void;
  onAddToEvidence: (text: string, source: string) => void;
  onAiResponse: (suspect: Suspect, userMsg: string, aiMsg: string) => void;
  onRecordUserMessage: (msg: string) => void;
  isDevMode?: boolean;
  isAutoPlaying?: boolean;
  onToggleAutoPlay?: () => void;
}

// Voice configuration map for ALL cases
const SCENARIO_VOICE_MAP: Record<string, Record<string, string>> = {
  'case_001': { 's_001': 'Erinome', 's_002': 'Fenrir', 's_003': 'Algieba', 's_004': 'Despina', 's_005': 'Iapetus' },
  'case_002': { 's_001': 'Kore', 's_002': 'Laomedeia', 's_003': 'Algieba', 's_004': 'Zephyr', 's_005': 'Algenib' },
  'case_003': { 's_001': 'Iapetus', 's_002': 'Despina', 's_003': 'Algenib', 's_004': 'Fenrir', 's_005': 'Algieba' },
  'case_004': { 's_001': 'Vindemiatrix', 's_002': 'Sadachbia', 's_003': 'Zephyr', 's_004': 'Laomedeia', 's_005': 'Algenib' },
  'case_005': { 's_001': 'Leda', 's_002': 'Alnilam', 's_003': 'Vindemiatrix', 's_004': 'Zubenelgenubi', 's_005': 'Algieba' },
  'case_006': { 's_001': 'Zephyr', 's_002': 'Enceladus', 's_003': 'Laomedeia', 's_004': 'Sadachbia', 's_005': 'Rasalgethi' },
  'case_007': { 's_001': 'Zubenelgenubi', 's_002': 'Sulafat', 's_003': 'Aoede', 's_004': 'Puck', 's_005': 'Rasalgethi' },
  'case_008': { 's_001': 'Alnilam', 's_002': 'Zephyr', 's_003': 'Schedar', 's_004': 'Iapetus', 's_005': 'Enceladus' },
  'case_009': { 's_001': 'Kore', 's_002': 'Vindemiatrix', 's_003': 'Algenib', 's_004': 'Sadachbia', 's_005': 'Laomedeia' },
  'case_010': { 's_001': 'Enceladus', 's_002': 'Achernar', 's_003': 'Algieba', 's_004': 'Puck', 's_005': 'Algenib' },
  'case_011': { 's_001': 'Algieba', 's_002': 'Enceladus', 's_003': 'Iapetus', 's_004': 'Achernar', 's_005': 'Fenrir' },
  'case_012': { 's_001': 'Puck', 's_002': 'Sadaltager', 's_003': 'Algieba', 's_004': 'Laomedeia', 's_005': 'Iapetus' },
};

// Accent/Language map for TTS
const CHARACTER_ACCENT_MAP: Record<string, Record<string, string>> = {
  'case_001': { 's_004': 'in Irish accent', 'default': 'in British English' },
  'case_002': { 's_002': 'in robotic voice','default': 'in American English' },
  'case_003': { 'default': 'in New York accent' },
  'case_004': { 's_001': 'in Chinese accent', 's_002': 'in Australian accent', 's_004': 'in robotic voice','default': 'in American English' },
  'case_005': { 'default': 'in Italian accent' },
  'case_006': { 'default': 'in French accent' },
  'case_007': {'s_001': 'in Indian accent', 'default': 'in American English' },
  'case_008': { 'default': 'in Southern US accent' },
  'case_009': { 's_002': 'in Chinese accent', 's_004': 'in Australian accent', 's_005': 'in robotic voice', 'default': 'in American English' },
  'case_010': { 'default': 'in Japanese accent' },
  'case_011': { 'default': 'in Cantonese' },
  'case_012': { 'default': 'in Mandarin' },
};

const ChatInterface: React.FC<ChatInterfaceProps> = ({ 
  activeSuspect, 
  messages, 
  scenario, 
  evidenceLog,
  userHistory,
  onUpdateMessages,
  onAddToEvidence,
  onAiResponse,
  onRecordUserMessage,
  isDevMode = false,
  isAutoPlaying = false,
  onToggleAutoPlay
}) => {
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showEvidencePicker, setShowEvidencePicker] = useState(false);
  
  // Voice Input State
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  // Text-to-Speech State
  const [ttsEnabled, setTtsEnabled] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [ttsAlert, setTtsAlert] = useState<string | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const playbackTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  
  // Playback scheduling refs
  const audioQueueRef = useRef<Promise<void>>(Promise.resolve());
  const nextStartTimeRef = useRef<number>(0);
  const currentStreamIdRef = useRef<string | null>(null);
  const audioSourcesRef = useRef<AudioBufferSourceNode[]>([]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Clean up speech recognition on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      stopAudio();
    };
  }, []);

  // Stop audio when switching suspects
  useEffect(() => {
    stopAudio();
  }, [activeSuspect.id]);

  // Audio Helpers
  const decodeAudioData = async (base64String: string, ctx: AudioContext) => {
    const binaryString = atob(base64String);
    const len = binaryString.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
    }
    
    const dataInt16 = new Int16Array(bytes.buffer);
    const numChannels = 1;
    const sampleRate = 24000;
    const frameCount = dataInt16.length;
    
    const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
    const channelData = buffer.getChannelData(0);
    
    for (let i = 0; i < frameCount; i++) {
        channelData[i] = dataInt16[i] / 32768.0;
    }

    // Tiny fade in to remove start clicks
    const fadeMs = 12; // 12ms
    const fadeSamples = Math.min(
      Math.floor((sampleRate * fadeMs) / 1000),
      frameCount
    );

    for (let i = 0; i < fadeSamples; i++) {
      const gain = i / fadeSamples; // 0 → 1
      channelData[i] *= gain; // fade-in
    }

    return buffer;
  };

  const stopAudio = () => {
    if (playbackTimeoutRef.current) {
        clearTimeout(playbackTimeoutRef.current);
        playbackTimeoutRef.current = null;
    }
    audioSourcesRef.current.forEach(source => {
      try { source.stop(); } catch (e) { /* ignore */ }
    });
    audioSourcesRef.current = [];
    currentStreamIdRef.current = null;
    setIsPlayingAudio(false);
    
    // Reset queue and time
    audioQueueRef.current = Promise.resolve();
    if (audioContextRef.current) {
      nextStartTimeRef.current = audioContextRef.current.currentTime;
    }
  };

  const handleSend = async (overrideInput?: string, isEvidence: boolean = false) => {
    if (isPlayingAudio) {
      stopAudio();
      return;
    }

    // Warm up audio context
    if (ttsEnabled) {
        if (!audioContextRef.current) {
            audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
        }
        if (audioContextRef.current.state === 'suspended') {
            audioContextRef.current.resume().catch(e => console.error("Audio resume failed", e));
        }
    }

    const textToSend = overrideInput || input;
    if (!textToSend.trim() || isTyping) return;

    if (!isEvidence && !overrideInput) {
      onRecordUserMessage(textToSend);
    }

    const userDisplayContent = isEvidence ? `*Presents Evidence:* "${textToSend}"` : textToSend;

    const userMsg: Message = {
      role: 'user',
      content: userDisplayContent,
      timestamp: Date.now()
    };

    const newHistory = [...messages, userMsg];
    onUpdateMessages(activeSuspect.id, newHistory);
    setInput('');
    setIsTyping(true);
    setShowEvidencePicker(false);
    stopAudio(); 

    // Setup for streaming
    const streamId = Date.now().toString();
    currentStreamIdRef.current = streamId;
    // Reset time tracker for new response
    if (audioContextRef.current) {
       nextStartTimeRef.current = audioContextRef.current.currentTime;
    }

    let fullText = "";

    try {
      if (ttsEnabled) {
        // STREAMING MODE (For TTS)
        
        // 1. Prepare Voice Settings
        const caseVoiceMap = SCENARIO_VOICE_MAP[scenario.id];
        const voiceName = caseVoiceMap ? caseVoiceMap[activeSuspect.id] : 'Charon';
        const caseAccentMap = CHARACTER_ACCENT_MAP[scenario.id];
        let languageInstruction = "";
        if (caseAccentMap) {
            languageInstruction = caseAccentMap[activeSuspect.id] || caseAccentMap['default'] || "";
        }

        // 2. Define Sender for Scheduler
        const sendSegmentToTts = async (segment: string) => {
          // Don't send empty or tiny segments
          if (!segment.trim() || currentStreamIdRef.current !== streamId) return;

          // Queue the generation and playback
          audioQueueRef.current = audioQueueRef.current.then(async () => {
            if (currentStreamIdRef.current !== streamId) return;
            
            setIsPlayingAudio(true);
            if (!audioContextRef.current) return;

            const audioStream = generateCharacterSpeech(
              segment, 
              voiceName, 
              activeSuspect.personality, 
              languageInstruction
            );

            for await (const chunkBase64 of audioStream) {
              if (currentStreamIdRef.current !== streamId) break;

              const buffer = await decodeAudioData(chunkBase64, audioContextRef.current);
              const source = audioContextRef.current.createBufferSource();
              source.buffer = buffer;
              source.connect(audioContextRef.current.destination);

              // Gapless scheduling
              const now = audioContextRef.current.currentTime;
              const scheduleTime = Math.max(now, nextStartTimeRef.current);
              
              source.start(scheduleTime);
              nextStartTimeRef.current = scheduleTime + buffer.duration;
              
              audioSourcesRef.current.push(source);
              source.onended = () => {
                  const idx = audioSourcesRef.current.indexOf(source);
                  if (idx > -1) audioSourcesRef.current.splice(idx, 1);
              };
            }
          }).catch(err => console.error("TTS Segment Error:", err));
        };

        // 3. Create Scheduler with batching rules
        const ttsScheduler = createTtsScheduler(sendSegmentToTts, {
          minWords: 7, // tweak to taste
          minChars: 30, // fallback for long words / Chinese etc.
        });

        const stream = chatWithSuspect(
          scenario, 
          activeSuspect, 
          messages, 
          textToSend, 
          isEvidence 
        );
        
        // STREAMING LOOP
        for await (const chunk of stream) {
          if (currentStreamIdRef.current !== streamId) break; // Check for cancellation
          fullText += chunk;
          await ttsScheduler.feed(chunk);
        }

        // STREAM DONE
        await ttsScheduler.flush();
      
      } else {
        // NON-STREAMING MODE (No TTS)
        fullText = await chatWithSuspectNonStreaming(
          scenario, 
          activeSuspect, 
          messages, 
          textToSend, 
          isEvidence
        );

        if (currentStreamIdRef.current !== streamId) return; // Check for cancellation
      }

      // 2. Finalize logic
      const cleanResponse = fullText.replace('[[SECRET_REVEALED]]', '').trim();
      onAiResponse(activeSuspect, textToSend, fullText); // Trigger secret checks on full text
      
      // 3. Ensure UI has clean text (no secret tags)
      onUpdateMessages(activeSuspect.id, [...newHistory, {
          role: 'model',
          content: cleanResponse,
          timestamp: Date.now()
      }]);
      
    } catch (error) {
      console.error("Failed to get response", error);
    } finally {
      setIsTyping(false);
      
      // Safely schedule the end of playback state if needed
      if (ttsEnabled) {
          audioQueueRef.current.finally(() => {
              if (currentStreamIdRef.current === streamId) {
                if (audioContextRef.current) {
                    // Calculate remaining play time
                    const now = audioContextRef.current.currentTime;
                    const endTime = nextStartTimeRef.current;
                    const remainingSec = endTime - now;
                    // Add slight buffer (150ms) to ensure it doesn't flip before the last sample plays
                    const delayMs = Math.max(0, remainingSec * 1000) + 150;
                    
                    playbackTimeoutRef.current = setTimeout(() => {
                        if (currentStreamIdRef.current === streamId) {
                            setIsPlayingAudio(false);
                        }
                    }, delayMs);
                } else {
                    setIsPlayingAudio(false);
                }
              }
          });
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    } else if (e.key === '.' && input.length === 0) {
      if (userHistory.length > 0) {
        e.preventDefault();
        setInput(userHistory[userHistory.length - 1]);
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    if (value === '.' && userHistory.length > 0) {
      setInput(userHistory[userHistory.length - 1]);
    } else {
      setInput(value);
    }
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    
    if (!SpeechRecognition) {
      alert("Voice input is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    
    // Set language based on scenario
    let lang = 'en-US';
    if (scenario.id === 'case_011') {
      lang = 'yue-HK'; // Cantonese
    } else if (scenario.id === 'case_012') {
      lang = 'zh-CN'; // Mandarin
    }
    recognition.lang = lang;
    
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => setIsListening(true);
    
    recognition.onend = () => setIsListening(false);
    
    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
      if (event.error === 'not-allowed') {
        alert("Microphone access was denied. Please allow microphone access in your browser settings.");
      }
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      if (transcript) {
        setInput(prev => {
          const trimmed = prev.trim();
          return trimmed ? `${trimmed} ${transcript}` : transcript;
        });
      }
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const hasInput = input.trim().length > 0;

  return (
    <div className="flex flex-col h-full bg-noir-900/50 rounded-r-xl overflow-hidden relative">
      {/* Header */}
      <div className="h-16 border-b border-noir-700 flex items-center justify-between px-6 bg-noir-800/80 backdrop-blur-sm z-10">
         <h2 className="text-lg font-serif text-gray-100">
           Interrogating: <span className="text-noir-accent">{activeSuspect.name}</span>
         </h2>
         <div className="flex items-center gap-2 relative">
            {/* TTS Toggle */}
            <button
              onClick={() => {
                if (scenario.id === 'case_011') {
                  setTtsAlert("Cantonese TTS is currently unavailable.");
                  setTimeout(() => setTtsAlert(null), 3000);
                  return;
                }
                setTtsEnabled(!ttsEnabled);
                if (ttsEnabled) stopAudio();
              }}
              className={`p-2 rounded-lg transition-colors border ${ttsEnabled ? 'bg-noir-accent text-noir-900 border-noir-accent' : 'bg-transparent text-gray-500 border-gray-700 hover:text-gray-300'}`}
              title={ttsEnabled ? "Text-to-Speech On" : "Text-to-Speech Off"}
            >
              {ttsEnabled ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.114 5.636a9 9 0 010 12.728M16.463 8.288a5.25 5.25 0 010 7.424M6.75 8.25l4.72-4.72a.75.75 0 011.28.53v15.88a.75.75 0 01-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.01 9.01 0 012.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M22 2l-20 20" />
                </svg>
              )}
            </button>
            {ttsAlert && (
              <div className="absolute top-12 right-0 bg-red-900/90 text-white text-xs px-3 py-2 rounded border border-red-500 shadow-lg whitespace-nowrap z-50 animate-fadeIn backdrop-blur-sm">
                  {ttsAlert}
                  <div className="absolute -top-1 right-3 w-2 h-2 bg-red-900/90 border-t border-l border-red-500 transform rotate-45"></div>
              </div>
            )}
         </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-10 italic">
            <p>Approach the suspect.</p>
            <p className="text-xs mt-2">"Do you know why we are here?"</p>
          </div>
        )}

        {messages.map((msg, idx) => {
          const isUser = msg.role === 'user';
          const isEvidenceAction = isUser && msg.content.startsWith('*Presents Evidence:*');

          return (
            <div 
              key={idx} 
              className={`flex ${isUser ? 'justify-end' : 'justify-start'} group relative`}
            >
              <div 
                className={`
                  max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed shadow-lg relative
                  ${isUser 
                    ? (isEvidenceAction ? 'bg-amber-900/50 text-amber-100 border border-amber-700' : 'bg-noir-700 text-gray-100 border border-noir-600') 
                    : 'bg-noir-paper text-noir-900 border border-gray-300 font-serif'}
                  ${isUser ? 'rounded-tr-sm' : 'rounded-tl-sm'}
                `}
              >
                {msg.content}
                
                {!isUser && (
                  <button 
                    onClick={() => onAddToEvidence(msg.content, activeSuspect.name)}
                    className="absolute -bottom-3 -right-3 bg-noir-accent text-noir-900 p-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-sm hover:scale-110 z-10"
                    title="Add to Evidence Log"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                      <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
                    </svg>
                  </button>
                )}
              </div>
            </div>
          );
        })}
        
        {isTyping && (
           <div className="flex justify-start animate-pulse">
             <div className="bg-noir-paper text-noir-900 p-4 rounded-2xl rounded-tl-sm border border-gray-300">
               <div className="flex gap-1">
                 <div className="w-2 h-2 bg-noir-700 rounded-full"></div>
                 <div className="w-2 h-2 bg-noir-700 rounded-full"></div>
                 <div className="w-2 h-2 bg-noir-700 rounded-full"></div>
               </div>
             </div>
           </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 bg-noir-800 border-t border-noir-700">
        
        {/* Evidence Picker Popover */}
        {showEvidencePicker && (
          <div className="absolute bottom-20 left-4 right-4 bg-noir-800 border border-noir-600 rounded-lg shadow-2xl max-h-60 overflow-y-auto z-50 p-2">
             <div className="flex justify-between items-center mb-2 px-2">
               <span className="text-xs font-bold uppercase text-noir-muted">Select Evidence to Present</span>
               <button onClick={() => setShowEvidencePicker(false)} className="text-gray-500 hover:text-gray-300">&times;</button>
             </div>
             {evidenceLog.length === 0 ? (
               <div className="text-center p-4 text-gray-500 text-sm italic">No evidence collected yet.</div>
             ) : (
               <div className="space-y-1">
                 {evidenceLog.map(ev => (
                   <button 
                     key={ev.id}
                     onClick={() => handleSend(ev.text, true)}
                     className="w-full text-left p-2 rounded hover:bg-noir-700 text-sm text-gray-300 truncate transition-colors"
                   >
                     {ev.text}
                   </button>
                 ))}
               </div>
             )}
          </div>
        )}

        <div className="relative flex items-end gap-2">
          <button
            onClick={() => setShowEvidencePicker(!showEvidencePicker)}
            disabled={isPlayingAudio}
            className={`h-14 w-14 bg-gray-700 hover:bg-gray-600 text-gray-200 font-bold rounded-lg transition-colors flex items-center justify-center flex-shrink-0 ${showEvidencePicker ? 'ring-2 ring-white' : ''} ${isPlayingAudio ? 'opacity-50 cursor-not-allowed' : ''}`}
            title="Present Evidence"
          >
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
              <path fillRule="evenodd" d="M7.5 3.75A1.5 1.5 0 006 5.25v13.5a1.5 1.5 0 001.5 1.5h6a1.5 1.5 0 001.5-1.5V15a.75.75 0 011.5 0v3.75a3 3 0 01-3 3h-6a3 3 0 01-3-3V5.25a3 3 0 013-3h6a3 3 0 013 3V9A.75.75 0 0115 9V5.25a1.5 1.5 0 00-1.5-1.5h-6zm10.72 4.72a.75.75 0 011.06 0l3 3a.75.75 0 010 1.06l-3 3a.75.75 0 11-1.06-1.06l1.72-1.72H9a.75.75 0 010-1.5h10.94l-1.72-1.72a.75.75 0 010-1.06z" clipRule="evenodd" />
            </svg>
          </button>

          <textarea
            value={input}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder={isPlayingAudio ? "Speaking..." : (isListening ? "Listening..." : (userHistory.length > 0 ? "Ask... (Type . to repeat)" : "Ask a question..."))}
            disabled={isPlayingAudio}
            className={`w-full bg-noir-900 text-gray-200 border border-noir-600 rounded-lg p-3 focus:outline-none focus:border-noir-accent resize-none h-12 min-h-[48px] max-h-[120px] text-sm leading-normal ${isListening ? 'animate-pulse border-noir-accent' : ''} ${isPlayingAudio ? 'opacity-50 cursor-not-allowed' : ''}`}
            rows={1}
          />
          
          {isPlayingAudio ? (
            <button
              onClick={stopAudio}
              className="h-14 w-14 bg-red-800 hover:bg-red-700 text-white font-bold px-5 rounded-lg transition-colors flex items-center justify-center flex-shrink-0 animate-pulse"
              title="Stop Speaking"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                <path fillRule="evenodd" d="M4.5 7.5a3 3 0 013-3h9a3 3 0 013 3v9a3 3 0 01-3 3h-9a3 3 0 01-3-3v-9z" clipRule="evenodd" />
              </svg>
            </button>
          ) : hasInput ? (
            <button
              onClick={() => handleSend()}
              disabled={isTyping}
              className="h-14 w-14 bg-noir-accent hover:bg-yellow-500 text-noir-900 font-bold px-5 rounded-lg disabled:opacity-50 transition-colors flex items-center justify-center flex-shrink-0"
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
              </svg>
            </button>
          ) : (
            <button
              onClick={toggleListening}
              className={`h-14 w-14 font-bold px-5 rounded-lg transition-all flex items-center justify-center flex-shrink-0 ${isListening ? 'bg-red-900/80 text-white animate-pulse' : 'bg-noir-accent hover:bg-yellow-500 text-noir-900'}`}
              title="Speak"
            >
              {isListening ? (
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
                   <path fillRule="evenodd" d="M4.5 7.5a3 3 0 013-3h9a3 3 0 013 3v9a3 3 0 01-3 3h-9a3 3 0 01-3-3v-9z" clipRule="evenodd" />
                 </svg>
              ) : (
                 <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
                   <path d="M8.25 4.5a3.75 3.75 0 117.5 0v8.25a3.75 3.75 0 11-7.5 0V4.5z" />
                   <path d="M6 10.5a.75.75 0 01.75.75v1.5a5.25 5.25 0 1010.5 0v-1.5a.75.75 0 011.5 0v1.5a6.751 6.751 0 01-6 6.709v2.291h3a.75.75 0 010 1.5h-7.5a.75.75 0 010-1.5h3v-2.291a6.751 6.751 0 01-6-6.709v-1.5A.75.75 0 016 10.5z" />
                 </svg>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Mobile Dev Auto-Play Bar */}
      {isDevMode && (
        <div className="md:hidden bg-black/80 border-t border-green-900/50 p-2 flex items-center justify-between gap-4 backdrop-blur-sm">
            <span className="text-green-500 font-mono text-xs font-bold animate-pulse">AI DETECTIVE</span>
            <button 
              onClick={onToggleAutoPlay}
              className={`flex-1 py-3 rounded text-xs font-bold uppercase tracking-widest transition-colors ${isAutoPlaying ? 'bg-red-900/80 text-red-100 border border-red-700' : 'bg-green-900/80 text-green-100 border border-green-700'}`}
            >
              {isAutoPlaying ? 'PAUSE SIMULATION' : 'AUTO-PLAY CASE'}
            </button>
        </div>
      )}
    </div>
  );
};

export default ChatInterface;
