import { describe, expect, it } from 'vitest';
import {readFileSync} from 'node:fs';
import {featureBoundary,headTransform,type LayerData} from './LayeredPuppet';
const data=JSON.parse(readFileSync(new URL('../../../generated/ArthurPendelton-v2/layers.json',import.meta.url),'utf8')) as LayerData;
describe('V2 layer geometry contract',()=>{
  it('closes both apertures completely with no residual iris gap',()=>{
    for(const name of ['eye-L','eye-R']){
      const f=data.features[name],open=featureBoundary(f,0),closed=featureBoundary(f,1);
      expect(open.upper).toEqual(f.upper);expect(open.lower).toEqual(f.lower);
      for(let i=0;i<f.xs.length;i++)expect(Math.abs(closed.upper[i]-closed.lower[i])).toBeLessThan(1e-12);
    }
  });
  it('opens a real mouth aperture monotonically',()=>{
    const f=data.features.mouth;const middle=Math.floor(f.xs.length/2);let previous=-1;
    for(let amount=0;amount<=1;amount+=.1){const b=featureBoundary(f,amount,true);const gap=b.lower[middle]-b.upper[middle];expect(gap).toBeGreaterThanOrEqual(previous);previous=gap;}
  });
  it('head attachment ignores blink, brow, mouth and gaze controls',()=>{
    expect(headTransform({headX:.4,headY:.2})).toEqual(headTransform({headX:.4,headY:.2,eyeLOpen:0,mouthOpen:1,browL:1,eyeX:1}));
    const t=headTransform({headX:1,headY:1});expect(Math.hypot(t.x,t.y)*2048).toBeLessThan(8);
  });
  it('all independent feature groups have their required texture roles',()=>{
    const ids=new Set(data.layers.map(l=>l.id));
    for(const id of ['iris-L','iris-R','sclera-L','sclera-R','glasses','mouth-interior','lip-upper-open','lip-lower-open','hair-front','hair-back'])expect(ids.has(id)).toBe(true);
  });
});
