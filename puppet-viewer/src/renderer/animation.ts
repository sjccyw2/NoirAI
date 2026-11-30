import { type RigValues } from './NoirRig';
export type Mode = 'manual' | 'talk' | 'idle' | 'speech';
const smooth=(x:number)=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
const fixation:[[number,number],...[number,number][]]=[[0,0],[.22,-.10],[.04,.02],[-.17,.06],[0,0],[.12,.09],[-.06,-.06]];
export function gazeAt(time:number){
  const phase=Math.max(0,time)/1.73,index=Math.floor(phase),fraction=phase-index;
  const a=fixation[index%fixation.length],b=fixation[(index+1)%fixation.length];
  // Hold a fixation, make a short saccade, then settle. Never orbit the pupil.
  const t=smooth((fraction-.91)/.055);
  return {x:a[0]+(b[0]-a[0])*t+.009*Math.sin(time*11.1),y:a[1]+(b[1]-a[1])*t+.007*Math.sin(time*8.7)};
}
export function blinkEnvelope(age: number) {
  if(age<0 || age>0.28) return 0;
  return age<0.10 ? age/0.10 : age<0.14 ? 1 : (0.28-age)/0.14;
}
const ease=(x:number)=>{x=Math.max(0,Math.min(1,x));return x*x*x*(x*(x*6-15)+10);};
// Small shifts of attention, with uneven holds instead of a continuous sway.
const turns=[ [0,0],[.25,0],[1.85,.28],[2.1,.28],[3.85,-.19],[4,-.19],
  [5.6,.09],[5.8,.09],[7.55,-.31],[7.85,-.31],[9.65,.21],[10.05,.21],[12.1,0],[13,0] ];
const accent=(t:number,start:number,rise:number,fall:number)=>t<start||t>start+rise+fall?0:t<start+rise?ease((t-start)/rise):1-ease((t-start-rise)/fall);
export function speechGesture(time:number){
  const t=Math.max(0,time)%13;
  let yaw=0;for(let i=1;i<turns.length;i++)if(t<=turns[i][0]){
    const a=turns[i-1],b=turns[i];yaw=a[1]+(b[1]-a[1])*ease((t-a[0])/(b[0]-a[0]));break;
  }
  const appeal=accent(t,.3,.7,1.35),thought=accent(t,3.35,.8,1.4),question=accent(t,6.25,.8,1.4),resolve=accent(t,8.75,.8,1.3);
  return {yaw,nod:.12*accent(t,1.4,.65,1)-.08*accent(t,6.5,.7,1.1)+.10*accent(t,9.4,.65,1),
    browL:.26*appeal-.11*thought+.30*question+.13*resolve,
    browR:.19*appeal-.07*thought+.21*question+.18*resolve};
}
export function animate(base: RigValues, mode: Mode, time: number, blinkAge: number, performanceTime=time): RigValues {
  const value={...base};
  if(mode==='talk') {value.mouthOpen=0.12+0.85*Math.pow(Math.max(0,Math.sin(time*10.7)*0.62+Math.sin(time*17.3)*0.38),1.1);value.mouthWidth=.55*Math.sin(time*5.1);}
  if(mode!=='manual') {
    const gaze=gazeAt(time),speaking=mode==='talk'||mode==='speech';
    value.eyeX=gaze.x;value.eyeY=gaze.y;
    value.breathe=0.45+0.40*Math.sin(time*1.25);
    value.headX=.42*Math.sin(time*.47)+gaze.x*.35;
    value.headY=.22*Math.sin(time*.63)+(speaking?.18*Math.sin(time*2.1)*Math.sin(time*.7):0);
    value.headRoll=.42*Math.sin(time*.34)+(speaking?.15*Math.sin(time*1.2):0);
    value.bodySway=.20*Math.sin(time*.5);
    if(speaking){
      const gesture=speechGesture(performanceTime);
      value.headX=gesture.yaw;
      value.headY=.05*Math.sin(performanceTime*.45)+gesture.nod;
      value.headRoll=.11*Math.sin(performanceTime*.5)+gesture.yaw*.1;
      value.browL=gesture.browL;value.browR=gesture.browR;
      value.bodySway=.12*Math.sin(time*.36);
      value.breathe=.45+.30*Math.sin(time*.95);
    }
  }
  const closure=blinkEnvelope(blinkAge);
  value.eyeLOpen*=1-closure; value.eyeROpen*=1-closure;
  return value;
}
