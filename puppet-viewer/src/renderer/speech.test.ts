import {describe,it,expect} from 'vitest';
import {readFileSync} from 'node:fs';
import {sampleSpeech,validateSpeech,visemeTarget,POSES,type SpeechClip} from './speech';
import {animate,gazeAt} from './animation';
import {neutral,PARAMETERS,type Param} from './NoirRig';
const clip=validateSpeech(JSON.parse(readFileSync(new URL('../../../generated/ArthurPendelton-v2/speech/sample.json',import.meta.url),'utf8')) as SpeechClip);
describe('audio-driven articulation',()=>{
  it('uses distinct vowels and closes P/B/M and silence',()=>{
    expect(visemeTarget(21).rest).toBe(1);expect(visemeTarget(0).rest).toBe(1);
    expect(visemeTarget(2).aa).toBe(1);expect(visemeTarget(7).oo).toBe(1);expect(visemeTarget(18).fv).toBe(1);
  });
  it('samples the same pose after seeking, keeps weights normalized and ends closed',()=>{
    const seen=new Set<number>();
    for(let t=0;t<16;t+=.013){const frame=sampleSpeech(clip,t);seen.add(frame.id);
      expect(POSES.reduce((sum,p)=>sum+frame.weights[p],0)).toBeCloseTo(1);
      expect(POSES.every(p=>frame.weights[p]>=0&&frame.weights[p]<=1)).toBe(true);
      sampleSpeech(clip,0);expect(sampleSpeech(clip,t)).toEqual(frame);
    }
    expect(seen.size).toBeGreaterThan(10);expect(sampleSpeech(clip,100).mouthOpen).toBe(0);
  });
  it('rejects unsorted or nonfinite audio cues',()=>{
    expect(()=>validateSpeech({...clip,cues:[{id:1,time:NaN,duration:.1}]})).toThrow();
    expect(()=>validateSpeech({...clip,cues:[{id:1,time:2,duration:.1},{id:2,time:1,duration:.1}]})).toThrow();
  });
  it('keeps speech gestures on the recording clock through pause and seeking',()=>{
    const keys=['headX','headY','headRoll','browL','browR'] as const;
    const a=animate(neutral(),'speech',10,100,2),b=animate(neutral(),'speech',40,100,2);
    for(const key of keys)expect(a[key]).toBe(b[key]);
    const later=animate(neutral(),'speech',40,100,7.5);
    expect(a.headX).toBeGreaterThan(0);expect(later.headX).toBeLessThan(0);
    expect(animate(neutral(),'speech',40,100,7).browL).toBeGreaterThan(.2);
    for(const key of keys)expect(animate(neutral(),'manual',40,100,7)[key]).toBe(0);
  });
  it('moves head and eyes during both idle and speech with stable fixations',()=>{
    const motion={idle:new Set<string>(),speech:new Set<string>()};
    for(const mode of ['idle','speech'] as const)for(let t=0;t<30;t+=.05){
      const v=animate(neutral(),mode,t,100);motion[mode].add(`${v.headRoll.toFixed(3)}:${v.eyeX.toFixed(3)}`);
      for(const key of Object.keys(PARAMETERS) as Param[]){expect(v[key]).toBeGreaterThanOrEqual(PARAMETERS[key].min);expect(v[key]).toBeLessThanOrEqual(PARAMETERS[key].max);}
    }
    expect(motion.idle.size).toBeGreaterThan(100);expect(motion.speech.size).toBeGreaterThan(100);
    expect(Math.abs(gazeAt(.5).x-gazeAt(.8).x)).toBeLessThan(.03);
    expect(Math.abs(gazeAt(1).x-gazeAt(1.72).x)).toBeGreaterThan(.1);
  });
});
