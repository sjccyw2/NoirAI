import {describe,it,expect} from 'vitest';
import {projectFaceX,unprojectFaceX,type FaceBounds} from './FaceTurn';
const bounds:FaceBounds=[.4,.3,.6,.65];
describe('fixed-width facial perspective',()=>{
  it('pins the outline while exchanging width between the two sides',()=>{
    for(const yaw of [-1,-.6,0,.6,1]){
      expect(projectFaceX(.4,.48,yaw,bounds)).toBe(.4);
      expect(projectFaceX(.6,.48,yaw,bounds)).toBe(.6);
      const center=projectFaceX(.5,.48,yaw,bounds);
      expect((center-.4)+(.6-center)).toBeCloseTo(.2,12);
      if(yaw>0)expect(center).toBeGreaterThan(.5);
      if(yaw<0)expect(center).toBeLessThan(.5);
      expect(projectFaceX(.5,.3,yaw,bounds)).toBe(.5);
      expect(projectFaceX(.5,.65,yaw,bounds)).toBe(.5);
    }
  });
  it('never folds and inverse sampling recovers the same position at every turn',()=>{
    for(let yaw=-1;yaw<=1;yaw+=.2)for(const y of [.3,.33,.4,.48,.6,.65]){
      let previous=-Infinity;
      for(let i=0;i<=200;i++){
        const x=.38+i*.0012,turned=projectFaceX(x,y,yaw,bounds);
        expect(turned).toBeGreaterThan(previous);previous=turned;
        expect(unprojectFaceX(turned,y,yaw,bounds)).toBeCloseTo(x,9);
        expect(projectFaceX(x,y,0,bounds)).toBe(x);
      }
    }
  });
});
