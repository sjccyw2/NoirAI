import { useState } from 'react';
import type { LayeredPuppet } from './renderer/LayeredPuppet';

export function LayerInspector({puppet}:{puppet:LayeredPuppet}){
  const [open,setOpen]=useState(false),[feature,setFeature]=useState('eye-L'),[revision,setRevision]=useState(0);
  function download(){const blob=new Blob([JSON.stringify(puppet.exportCorrections(),null,2)],{type:'application/json'});const url=URL.createObjectURL(blob);const link=document.createElement('a');link.href=url;link.download='layer-corrections.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
  return <section className="layer-inspector"><button aria-expanded={open} onClick={()=>setOpen(!open)}>▱ Layer review & alignment <span>{puppet.data.layers.length} layers</span></button>{open&&<div>
    <p>Inspect reconstructed pixels and adjust feature registration. Export corrections to reuse in the offline build.</p>
    <div className="layer-toggles">{puppet.data.layers.map(layer=><label key={layer.id}><input type="checkbox" defaultChecked onChange={e=>puppet.setLayerVisible(layer.id,e.target.checked)}/>{layer.id}</label>)}</div>
    <label className="feature-select">Alignment region <select aria-label="Alignment region" value={feature} onChange={e=>setFeature(e.target.value)}><option value="eye-L">Left eye</option><option value="eye-R">Right eye</option><option value="mouth">Mouth</option></select></label>
    {([0,1] as const).map(axis=><label className="slider-row" key={`${feature}-${axis}`}><div><span>{axis?'Vertical offset':'Horizontal offset'}</span><output>{(puppet.corrections[feature].offset[axis]*2048).toFixed(1)} px</output></div><input aria-label={axis?'Layer vertical offset':'Layer horizontal offset'} type="range" min="-0.012" max="0.012" step="0.00025" value={puppet.corrections[feature].offset[axis]} onChange={e=>{puppet.correct(feature,axis,Number(e.target.value));setRevision(revision+1);}}/></label>)}
    <button onClick={download}>Export alignment corrections</button>
  </div>}</section>;
}
