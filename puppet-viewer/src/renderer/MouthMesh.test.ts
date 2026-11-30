import {describe,it,expect} from 'vitest';
import {readFileSync} from 'node:fs';
import {blendMouthGeometry,jawOffset,type MouthMeshData} from './MouthMesh';
import {POSES,sampleSpeech,type MouthWeights,type SpeechClip} from './speech';
const data=JSON.parse(readFileSync(new URL('../../../generated/ArthurPendelton-v2/layers.json',import.meta.url),'utf8')).mouthMesh as MouthMeshData;
const clip=JSON.parse(readFileSync(new URL('../../../generated/ArthurPendelton-v2/speech/sample.json',import.meta.url),'utf8')) as SpeechClip;
const single=(pose:keyof MouthWeights)=>Object.fromEntries(POSES.map(p=>[p,p===pose?1:0])) as MouthWeights;
function minimumArea(vertices:number[][]){
  let minimum=Infinity;for(const[a,b,c]of data.triangles){const p=vertices[a],q=vertices[b],r=vertices[c];minimum=Math.min(minimum,(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]));}return minimum;
}
describe('continuous lower-face mesh',()=>{
  it('rest is undeformed and every intermediate mouth has positive triangle area',()=>{
    expect(blendMouthGeometry(data,single('rest')).vertices).toEqual(data.vertices);
    for(const from of POSES)for(const to of POSES)for(let i=0;i<=40;i++){
      const weights=single(from);weights[from]=1-i/40;weights[to]+=i/40;
      // Same-pose endpoints need one normalized weight, not a double count.
      if(from===to)weights[from]=1;
      expect(minimumArea(blendMouthGeometry(data,weights).vertices)).toBeGreaterThan(1e-12);
    }
    let seed=7;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
    for(let i=0;i<200;i++){const values=POSES.map(random),sum=values.reduce((a,b)=>a+b,0);const w=Object.fromEntries(POSES.map((p,i)=>[p,values[i]/sum])) as MouthWeights;
      expect(minimumArea(blendMouthGeometry(data,w).vertices)).toBeGreaterThan(1e-12);
    }
  },60000);
  it('creates actual intermediate positions while preserving the same UV coordinates',()=>{
    const uv=JSON.stringify(data.uvs),a=blendMouthGeometry(data,single('rest')),b=blendMouthGeometry(data,single('aa'));
    const steps=new Set<string>();for(let i=0;i<=100;i++)steps.add(JSON.stringify(blendMouthGeometry(data,{rest:1-i/100,aa:i/100,ee:0,oo:0,fv:0}).vertices[16]));
    expect(steps.size).toBe(101);expect(a.vertices[16]).not.toEqual(b.vertices[16]);expect(JSON.stringify(data.uvs)).toBe(uv);
    expect(jawOffset(data,data.chin[0],data.chin[1],8/2048)).toBeGreaterThan(6/2048);
    expect(jawOffset(data,data.center[0],data.center[1]-.03,8/2048)).toBe(0);
  });
  it('has no jump at any cue or coarticulation-window boundary, including duplicate timestamps',()=>{
    const times=new Set(clip.cues.flatMap(c=>[c.time-.075,c.time,c.time+.075]));
    for(const t of times){if(t<.001)continue;
      const a=blendMouthGeometry(data,sampleSpeech(clip,t-1e-6).weights).vertices,b=blendMouthGeometry(data,sampleSpeech(clip,t+1e-6).weights).vertices;
      let jump=0;for(let i=0;i<a.length;i++)jump=Math.max(jump,Math.hypot(a[i][0]-b[i][0],a[i][1]-b[i][1])*2048);
      expect(jump).toBeLessThan(.02);
    }
  },60000);
});
