import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { NoirPuppet } from './renderer/NoirPuppet';
import { neutral, PARAMETERS, type Manifest, type Param, type RigValues } from './renderer/NoirRig';
import { animate, type Mode } from './renderer/animation';
import './style.css';
import { LayerInspector } from './LayerInspector';
import { sampleSpeech, validateSpeech, type SpeechClip } from './renderer/speech';

const groups: {title:string;keys:Param[]}[]=[
  {title:'Head',keys:['headX','headY','headRoll']},
  {title:'Eyes & gaze',keys:['eyeX','eyeY','eyeLOpen','eyeROpen']},
  {title:'Expression',keys:['browL','browR','mouthOpen','mouthWidth']},
  {title:'Body',keys:['breathe','bodySway']},
];
const labels:Record<Param,string>={headX:'Horizontal',headY:'Vertical',headRoll:'Roll',eyeX:'Gaze horizontal',eyeY:'Gaze vertical',eyeLOpen:'Left eye open',eyeROpen:'Right eye open',browL:'Left brow',browR:'Right brow',mouthOpen:'Mouth open',mouthWidth:'Mouth width',breathe:'Breathing',bodySway:'Body sway'};
function App(){
  const host=useRef<HTMLDivElement>(null),puppet=useRef<NoirPuppet|null>(null);
  const audioRef=useRef<HTMLAudioElement>(null),clipRef=useRef<SpeechClip|null>(null);
  const [clip,setClip]=useState<SpeechClip|null>(null),[audioUrl,setAudioUrl]=useState(''),[speechError,setSpeechError]=useState(''),[spokenWord,setSpokenWord]=useState('');
  const [playbackRate,setPlaybackRate]=useState(1);
  const values=useRef<RigValues>(neutral()),modeRef=useRef<Mode>('manual'),blinkAt=useRef(-100),startAt=useRef(0);
  const [display,setDisplay]=useState(neutral),[mode,setMode]=useState<Mode>('manual');
  const [catalog,setCatalog]=useState<{name:string;displayName?:string;url:string}[]>([]),[url,setUrl]=useState('');
  const [manifest,setManifest]=useState<Manifest|null>(null),[error,setError]=useState(''),[ready,setReady]=useState(false);
  const [wire,setWire]=useState(false),[stats,setStats]=useState({fps:0,scale:1}),[showSource,setShowSource]=useState(false);
  useEffect(()=>{
    fetch('/puppets.json').then(r=>r.json()).then((items:{name:string;url:string}[])=>{
      setCatalog(items);
      const requested=new URLSearchParams(location.search).get('puppet');
      setUrl(items.find(i=>i.name===requested)?.url??items[0]?.url??'');
      if(!items.length)setError('No puppet packages found. Run the Python build command, then refresh.');
    }).catch(()=>setError('Cannot load the local puppet catalog. Start with npm run puppet-viewer.'));
  },[]);
  useEffect(()=>{
    if(!url||!host.current)return;
    const current=new NoirPuppet();puppet.current=current;
    setReady(false);setError('');setManifest(null);setWire(false);setShowSource(false);
    audioRef.current?.pause();clipRef.current=null;setClip(null);setAudioUrl('');setSpeechError('');
    values.current=neutral();setDisplay(neutral());modeRef.current='manual';setMode('manual');
    let active=true,frame=0,last=performance.now(),samples=0,lastStats=last,nextBlink=4.2;
    current.init(host.current,url).then(()=>{
      if(!active)return;
      setManifest(current.manifest);setReady(true);startAt.current=performance.now()/1000;blinkAt.current=-100;
      if(current.manifest.speech){
        const speechUrl=new URL(current.manifest.speech,new URL(url,location.href));
        fetch(speechUrl).then(r=>{if(!r.ok)throw new Error('Sample speech is unavailable.');return r.json();}).then(data=>{
          const speech=validateSpeech(data);if(!active)return;clipRef.current=speech;setClip(speech);setAudioUrl(new URL(speech.audio,speechUrl).href);
        }).catch(e=>{if(active)setSpeechError(String(e.message));});
      }
      const tick=(now:number)=>{
        const time=now/1000-startAt.current;
        if(modeRef.current!=='manual'&&time>nextBlink){blinkAt.current=time;nextBlink=time+3.5+Math.random()*3;}
        else if(modeRef.current==='manual')nextBlink=time+3.5;
        const performanceTime=modeRef.current==='speech'&&audioRef.current?audioRef.current.currentTime:time;
        const state=animate(values.current,modeRef.current,time,time-blinkAt.current,performanceTime);
        let word='';
        if(modeRef.current==='speech'&&clipRef.current&&audioRef.current){
          const speech=sampleSpeech(clipRef.current,audioRef.current.currentTime);
          current.layered?.setSpeechWeights(speech.weights);state.mouthOpen=speech.mouthOpen;state.mouthWidth=speech.mouthWidth;word=speech.word;
        }else current.layered?.setSpeechWeights(null);
        current.update(state);samples++;
        if(now-lastStats>100){setDisplay(state);setSpokenWord(word);setStats({fps:Math.round(samples*1000/(now-last)),scale:current.safetyScale});samples=0;last=now;lastStats=now;}
        frame=requestAnimationFrame(tick);
      };frame=requestAnimationFrame(tick);
    }).catch(e=>{if(active)setError(e instanceof Error?e.message:String(e));});
    return()=>{active=false;cancelAnimationFrame(frame);current.destroy();if(puppet.current===current)puppet.current=null;};
  },[url]);
  function stopSpeech(){audioRef.current?.pause();if(audioRef.current)audioRef.current.currentTime=0;puppet.current?.layered?.setSpeechWeights(null);}
  function reset(){stopSpeech();values.current=neutral();setDisplay(neutral());modeRef.current='manual';setMode('manual');blinkAt.current=-100;}
  function toggleMode(next:Mode){stopSpeech();const mode=modeRef.current===next?'manual':next;modeRef.current=mode;setMode(mode);}
  function change(key:Param,value:number){stopSpeech();values.current={...display,[key]:value};setDisplay(values.current);modeRef.current='manual';setMode('manual');blinkAt.current=-100;}
  function beginSpeech(){values.current=neutral();modeRef.current='speech';setMode('speech');setSpeechError('');}
  function finishSpeech(){puppet.current?.layered?.setSpeechWeights(null);values.current=neutral();modeRef.current='idle';setMode('idle');}
  function playSample(){const audio=audioRef.current;if(!audio)return;audio.currentTime=0;audio.play().catch(e=>{setSpeechError(`Could not play sample: ${e.message}`);finishSpeech();});}
  function changePlaybackRate(rate:number){setPlaybackRate(rate);if(audioRef.current)audioRef.current.playbackRate=rate;}
  const name=(manifest?.displayName??manifest?.name??'Portrait study').replace(/([a-z])([A-Z])/g,'$1 $2');
  const speaker=name.split(' · ')[0].split(' ')[0];
  const source=url?new URL(manifest?.source??'source_normalized.png',new URL(url,location.href)).href:'';
  return <div className="app">
    <header className="topbar"><a className="brand" href="/" aria-label="Noir Puppet Studio home"><span className="mark">N</span><b>NOIR</b><span className="divider"/><span>PUPPET STUDIO</span></a><span className="build-tag">OFFLINE WORKBENCH <i/> V2.0</span></header>
    <main>
      <div className="page-heading"><div><div className="eyebrow">CHARACTER LAB / GEOMETRY STUDY 001</div><h1>A photograph, <em>almost alive.</em></h1><p>Explore the smallest movements that make a character feel present.</p></div><div className="local-badge"><span/> Local renderer · WebGL</div></div>
      <div className="workspace">
        <section className="preview-panel" aria-label="Portrait preview">
          <div className="panel-heading"><div><span className="eyebrow">ON THE EASEL</span><h2>{name}</h2></div><label className="package-picker"><span>Portrait</span><select aria-label="Puppet package" value={url} onChange={e=>setUrl(e.target.value)}>{catalog.map(p=><option key={p.url} value={p.url}>{p.name}</option>)}</select></label></div>
          <div className="stage-wrap"><div className="stage" ref={host}/>{showSource&&manifest&&<div className="source-compare"><img src={source} alt="Original normalized portrait"/></div>}
            <div className="stage-badge">{showSource?'SOURCE PORTRAIT':wire?'MESH INSPECTION':'LIVE PORTRAIT'}</div>
            {!ready&&!error&&<div className="stage-message" role="status">Preparing the portrait…</div>}
            {error&&<div className="stage-message error" role="alert"><b>Could not load puppet</b><p>{error}</p></div>}
            <div className="stage-corner">{manifest?.schema??'NOIR_PUPPET'}{manifest?.neutralGaze==='at-player'?' · PLAYER-FACING':''}</div>
          </div>
          <div className="transport"><div className="actions"><button aria-label="Neutral" disabled={!ready} onClick={reset}>↺ <span>Neutral</span></button><button aria-label="Blink" disabled={!ready} onClick={()=>{blinkAt.current=performance.now()/1000-startAt.current;}}>◡ <span>Blink</span></button><button aria-label="Talk Test" disabled={!ready} className={mode==='talk'?'active':''} aria-pressed={mode==='talk'} onClick={()=>toggleMode('talk')}>≋ <span>Talk Test</span></button><button aria-label="Idle" disabled={!ready} className={mode==='idle'?'active':''} aria-pressed={mode==='idle'} onClick={()=>toggleMode('idle')}>◌ <span>Idle</span></button>{clip&&<button onClick={playSample} disabled={!ready}>▶ Play sample line</button>}</div><div className="play-status"><span className={mode==='manual'?'':'pulsing'}/>{mode==='manual'?'Manual control':mode==='talk'?'Motion test':mode==='speech'?'Spoken performance':'Living photograph'}</div></div>
          <div className="preview-tools"><label><input type="checkbox" checked={wire} disabled={!ready} onChange={e=>{setWire(e.target.checked);puppet.current?.setWireframe(e.target.checked);}}/> Show mesh</label><label><input type="checkbox" checked={showSource} disabled={!ready} onChange={e=>setShowSource(e.target.checked)}/> Compare source</label><span className="fps">{ready?`${stats.fps} FPS`:'— FPS'}</span></div>
          <div className="study-note"><span>{manifest?.layers?'02':'01'}</span><div><b>{manifest?.layers?'A face that meets your gaze.':'Motion, with restraint.'}</b><p>{manifest?.layers?'Independent irises, real eyelid skin, a reconstructed mouth and gentle head movement. GPT Image plates, animated locally.':'One photograph. No generated features. Mouth and eyelid motion reveal the limits of the original pixels.'}</p></div></div>
          {clip&&<section className="speech-panel" aria-label="Spoken performance"><div className="speech-heading"><b>A statement from {speaker}</b><label className="playback-speed">Playback <select aria-label="Speech playback speed" value={playbackRate} onChange={e=>changePlaybackRate(Number(e.target.value))}><option value="0.25">0.25× · inspect</option><option value="0.5">0.5× · slow</option><option value="1">1× · normal</option></select></label></div><p className="speech-transcript">“{clip.text}”</p><audio ref={audioRef} controls preload="metadata" src={audioUrl} onLoadedMetadata={()=>{if(audioRef.current)audioRef.current.playbackRate=playbackRate;}} onPlay={beginSpeech} onEnded={finishSpeech} onError={()=>setSpeechError('The local sample audio could not be loaded.')} aria-label={`${speaker} sample audio`}/><div className="speech-caption"><span>{mode==='speech'?'Mouth follows the recorded speech':`Play to hear ${speaker} and preview speech-matched mouth shapes`}</span><strong data-testid="spoken-word">{spokenWord}</strong></div><small>Continuous lip and jaw mesh · Local demo voice: {clip.voice}. Talk Test is an unvoiced motion test.</small></section>}
          {speechError&&<p role="alert">{speechError}</p>}
          {ready&&puppet.current?.layered&&<LayerInspector key={url} puppet={puppet.current.layered}/>}
          {manifest&&<div className="asset-stats"><span><b>{manifest.stats.landmarks}</b> landmarks</span><span><b>{manifest.stats.vertices.toLocaleString()}</b> vertices</span><span><b>{manifest.stats.triangles.toLocaleString()}</b> triangles</span><span className="status" role="status">Package ready</span></div>}
        </section>
        <aside className="rig-panel"><div className="rig-heading"><div><span className="eyebrow">NOIR_RIG_V1</span><h2>Performance controls</h2></div><span className="parameter-count">13</span></div><p className="rig-hint">Left & right refer to the character.</p>
          <div className="rig-groups">{groups.map((group,index)=><fieldset key={group.title} disabled={!ready}><legend><span>0{index+1}</span>{group.title}</legend>{group.keys.map(key=><label className="slider-row" key={key}><div><span>{labels[key]}</span><output htmlFor={key}>{display[key].toFixed(2)}</output></div><input id={key} aria-label={key} title={key} type="range" min={PARAMETERS[key].min} max={PARAMETERS[key].max} step="0.01" value={display[key]} onChange={e=>change(key,Number(e.target.value))}/></label>)}</fieldset>)}</div>
          <div className="rig-footer"><span className={stats.scale<0.995?'limit-dot':'safe-dot'}/>{stats.scale<0.995?`Mesh protection · ${Math.round(stats.scale*100)}% motion`:'Geometry protection active'}</div>
        </aside>
      </div>
      <footer><span>NOIR / PORTRAIT-TO-PUPPET</span><span>{manifest?.layers?'Layered puppet':'Single-layer geometry'} · {clip?'Local speech preview':'No audio connected'} · Offline runtime</span></footer>
    </main>
  </div>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App/></React.StrictMode>);
