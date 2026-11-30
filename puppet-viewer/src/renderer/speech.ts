export const POSES=['rest','aa','ee','oo','fv'] as const;
export type MouthPose=typeof POSES[number];
export type MouthWeights=Record<MouthPose,number>;
export interface SpeechCue {time:number;duration:number;id:number}
export interface SpeechWord {time:number;text:string;start:number;length:number}
export interface SpeechClip {schema:'NOIR_SPEECH_V1';text:string;audio:string;voice:string;cues:SpeechCue[];words:SpeechWord[]}
const rest=():MouthWeights=>({rest:1,aa:0,ee:0,oo:0,fv:0});
// SAPI US-English IDs: Microsoft System.Speech VisemeReached documentation.
export function visemeTarget(id:number):MouthWeights {
  const result=rest();let pose:MouthPose='rest';
  if([1,2,9,11,12,20].includes(id))pose='aa';
  else if([3,7,8,13,16].includes(id))pose='oo';
  else if([4,5,6,10,14,15,17,19].includes(id))pose='ee';
  else if(id===18)pose='fv';
  // Silence and P/B/M close the lips, irrespective of neighbouring vowels.
  // These are geometric blend-shape weights, never image-opacity weights.
  const strength=pose==='rest'?0:pose==='aa'&&id!==2?.78:pose==='ee'&&id!==6?.72:1;
  result.rest=1-strength;if(pose!=='rest')result[pose]=strength;return result;
}
export function validateSpeech(value:SpeechClip):SpeechClip {
  if(value.schema!=='NOIR_SPEECH_V1'||!value.cues?.length||!value.audio||!Array.isArray(value.words))throw new Error('Invalid speech clip.');
  let previous=-1;
  for(const cue of value.cues){
    if(!Number.isFinite(cue.time)||cue.time<previous||cue.time<0||!Number.isFinite(cue.duration)||cue.duration<0||!Number.isInteger(cue.id)||cue.id<0||cue.id>21)throw new Error('Invalid speech timing.');
    previous=cue.time;
  }return value;
}
const cueCache=new WeakMap<SpeechClip,SpeechCue[]>();
function uniqueCues(clip:SpeechClip){
  let cues=cueCache.get(clip);if(cues)return cues;
  cues=[];for(const cue of clip.cues){if(cues.length&&cues[cues.length-1].time===cue.time)cues[cues.length-1]=cue;else cues.push(cue);}
  cueCache.set(clip,cues);return cues;
}
export function sampleSpeech(clip:SpeechClip,time:number){
  const last=clip.cues[clip.cues.length-1];
  if(time<0||time>last.time+last.duration+.08)return {weights:rest(),id:0,mouthOpen:0,mouthWidth:0,word:''};
  const cues=uniqueCues(clip);let index=-1;
  for(let i=0;i<cues.length&&cues[i].time<=time;i++)index=i;
  const cue=cues[index];let weights=cue?visemeTarget(cue.id):rest();
  // Nonoverlapping transition windows anticipate the next sound. Quintic
  // easing gives zero velocity and acceleration where each window meets a
  // held pose. Short consonants retain a closed-lip interval at their centre.
  for(const i of [index,index+1]){
    if(i<0||i>=cues.length)continue;
    const previousGap=i>0?cues[i].time-cues[i-1].time:.15;
    const nextGap=i+1<cues.length?cues[i+1].time-cues[i].time:.15;
    const half=Math.min(.075,previousGap*.42,nextGap*.42);
    if(half<=0||time<cues[i].time-half||time>cues[i].time+half)continue;
    const t=(time-cues[i].time+half)/(2*half),blend=t*t*t*(t*(t*6-15)+10);
    const from=i>0?visemeTarget(cues[i-1].id):rest(),to=visemeTarget(cues[i].id);
    weights=Object.fromEntries(POSES.map(p=>[p,from[p]+(to[p]-from[p])*blend])) as MouthWeights;break;
  }
  let word='';for(const w of clip.words){if(w.time>time)break;word=w.text;}
  return {weights,id:cue?.id??0,mouthOpen:weights.aa+weights.ee*.45+weights.oo*.5+weights.fv*.15,mouthWidth:weights.ee*.8-weights.oo,word};
}
