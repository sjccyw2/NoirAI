import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { MeshDeformer } from './MeshDeformer';
import { neutral, PARAMETERS, sanitize, type FaceMesh, type Param, type RigDefinition } from './NoirRig';
import { animate, blinkEnvelope } from './animation';
// Tests run against the actual generated portrait, not an unrelated mock rig.
const actualRoot = new URL('../../../generated/ArthurPendelton/',import.meta.url);
const mesh=JSON.parse(readFileSync(new URL('meshes/face.json',actualRoot),'utf8')) as FaceMesh;
const rig=JSON.parse(readFileSync(new URL('rig.json',actualRoot),'utf8')) as RigDefinition;
const get=()=>new MeshDeformer(mesh,rig);
const area=(p:Float32Array,a:number,b:number,c:number)=>(p[b*2]-p[a*2])*(p[c*2+1]-p[a*2+1])-(p[b*2+1]-p[a*2+1])*(p[c*2]-p[a*2]);

describe('NOIR_RIG_V1 / Arthur integration',()=>{
  it('preserves the exact neutral geometry and returns to rest without drift',()=>{
    const d=get();expect(d.update(neutral())).toEqual(d.base);
    for(let i=0;i<30;i++)d.update({...neutral(),mouthOpen:i/30,headX:1});
    expect(d.update(neutral())).toEqual(d.base);
  });
  it('sanitizes nonfinite and out-of-range controls',()=>{
    expect(sanitize({headX:Infinity,eyeLOpen:-4,mouthOpen:7,headY:NaN})).toMatchObject({headX:0,eyeLOpen:0,mouthOpen:1,headY:0});
  });
  it('all controls move vertices and retain pinned borders at both endpoints',()=>{
    for(const key of Object.keys(PARAMETERS) as Param[])for(const amount of [PARAMETERS[key].min,PARAMETERS[key].max]){
      const d=get(),v=d.update({...neutral(),[key]:amount});
      if(amount!==PARAMETERS[key].default)expect(v.some((n,i)=>n!==d.base[i]),key).toBe(true);
      for(const i of mesh.pinnedVertices)expect([v[2*i],v[2*i+1]]).toEqual([d.base[2*i],d.base[2*i+1]]);
    }
  });
  it('mouth raises upper lip, lowers lower lip and subtly moves the chin',()=>{
    const d=get(),v=d.update({...neutral(),mouthOpen:1});
    const upper=mesh.landmarkVertexIndices[13]*2+1,lower=mesh.landmarkVertexIndices[14]*2+1,chin=mesh.landmarkVertexIndices[152]*2+1;
    expect(v[upper]).toBeLessThan(d.base[upper]);expect(v[lower]).toBeGreaterThan(d.base[lower]);
    expect(v[chin]).toBeGreaterThan(d.base[chin]);
    expect(v[lower]-v[upper]).toBeGreaterThan((d.base[lower]-d.base[upper])*2);
  });
  it.each([['L',386,374,159],['R',159,145,386]] as const)('closes the %s eye independently toward its shared center', (side,upper,lower,opposite)=>{
    const d=get(),v=d.update({...neutral(),[`eye${side}Open`]:0});
    const u=mesh.landmarkVertexIndices[upper]*2+1,l=mesh.landmarkVertexIndices[lower]*2+1,o=mesh.landmarkVertexIndices[opposite]*2+1;
    const closure=1-(v[l]-v[u])/(d.base[l]-d.base[u]);
    expect(closure).toBeGreaterThan(.85);
    expect(Math.abs(v[o]-d.base[o])).toBeLessThan(.00001);
  });
  it('retains gaze in the open eye during an independent wink',()=>{
    const d=get(),without=d.update({...neutral(),eyeLOpen:0}).slice();
    const withGaze=d.update({...neutral(),eyeLOpen:0,eyeX:1});
    const rightIris=mesh.landmarkVertexIndices[468]*2;
    expect(withGaze[rightIris]).toBeGreaterThan(without[rightIris]);
  });
  it('keeps endpoint head translations under eight pixels at 2048',()=>{
    for(const key of ['headX','headY'] as const){const d=get(),v=d.update({...neutral(),[key]:1});
      for(let i=0;i<v.length;i+=2)expect(Math.hypot(v[i]-d.base[i],v[i+1]-d.base[i+1])*2048).toBeLessThanOrEqual(8);
    }
  });
  it('protects triangles under deterministic random parameter combinations',()=>{
    const d=get();let seed=42;
    const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296;};
    for(let run=0;run<200;run++){
      const values=neutral();for(const key of Object.keys(PARAMETERS) as Param[]){const p=PARAMETERS[key];values[key]=p.min+random()*(p.max-p.min);}
      const v=d.update(values);let minimum=Infinity;
      for(const [a,b,c] of mesh.triangles)minimum=Math.min(minimum,area(v,a,b,c)/area(d.base,a,b,c));
      expect(minimum).toBeGreaterThan(.014);
    }
  });
  it('rejects corrupted meshes and incompatible rigs',()=>{
    expect(()=>new MeshDeformer({...mesh,triangles:[[0,0,1]]},rig)).toThrow(/degenerate/);
    expect(()=>new MeshDeformer(mesh,{...rig,deformations:{...rig.deformations,mouthOpen:[]}})).toThrow(/mouthOpen/);
  });
});
describe('procedural animation',()=>{
  it('blink opens, fully closes, then reopens',()=>{
    expect(blinkEnvelope(-1)).toBe(0);expect(blinkEnvelope(.12)).toBe(1);expect(blinkEnvelope(.4)).toBe(0);
  });
  it('idle stays subtle; talking is bounded and moves the mouth',()=>{
    const mouth=new Set<number>();
    for(let i=0;i<100;i++){
      const idle=animate(neutral(),'idle',i/10,100),talk=animate(neutral(),'talk',i/10,100);mouth.add(talk.mouthOpen);
      expect(Math.abs(idle.headX)).toBeLessThanOrEqual(.51);expect(idle.breathe).toBeGreaterThanOrEqual(0);
      expect(talk.mouthOpen).toBeGreaterThanOrEqual(0);expect(talk.mouthOpen).toBeLessThanOrEqual(1);
    }expect(mouth.size).toBeGreaterThan(20);
  });
});
