import {Container,Filter,GlProgram,type FilterSystem,type Texture,type RenderSurface} from 'pixi.js';

export type FaceBounds=[number,number,number,number];
const smooth=(a:number,b:number,x:number)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
export function turnAmount(bounds:FaceBounds,y:number,yaw:number){
  const height=bounds[3]-bounds[1];
  return Math.max(-1,Math.min(1,yaw))*.085*smooth(bounds[1],bounds[1]+height*.18,y)*(1-smooth(bounds[3]-height*.18,bounds[3],y));
}
export function projectFaceX(x:number,y:number,yaw:number,bounds:FaceBounds){
  const half=(bounds[2]-bounds[0])/2,center=(bounds[0]+bounds[2])/2,s=(x-center)/half;
  return Math.abs(s)>=1?x:x+half*turnAmount(bounds,y,yaw)*(1-s*s)**2;
}
export function unprojectFaceX(x:number,y:number,yaw:number,bounds:FaceBounds){
  const half=(bounds[2]-bounds[0])/2,center=(bounds[0]+bounds[2])/2,t=(x-center)/half;
  if(Math.abs(t)>=1)return x;
  const amount=turnAmount(bounds,y,yaw);let s=t;
  for(let i=0;i<5;i++)s-=(s+amount*(1-s*s)**2-t)/(1-4*amount*s*(1-s*s));
  return center+half*s;
}

const vertex=`
precision highp float;
in vec2 aPosition;
out vec2 vTextureCoord;
uniform vec4 uInputSize;
uniform vec4 uOutputFrame;
uniform vec4 uOutputTexture;
void main(){
  vec2 p=aPosition*uOutputFrame.zw+uOutputFrame.xy;
  p.x=p.x*2.0/uOutputTexture.x-1.0;
  p.y=p.y*(2.0*uOutputTexture.z/uOutputTexture.y)-uOutputTexture.z;
  gl_Position=vec4(p,0.0,1.0);
  vTextureCoord=aPosition*uOutputFrame.zw*uInputSize.zw;
}`;
const fragment=`
precision highp float;
in vec2 vTextureCoord;
out vec4 finalColor;
uniform sampler2D uTexture;
uniform vec4 uInputSize;
uniform vec4 uInputClamp;
uniform vec4 uOutputFrame;
uniform vec4 uInverse;
uniform vec4 uTranslationAndAxis;
uniform vec4 uFaceBounds;
uniform float uYaw;
void main(){
  vec2 screen=vTextureCoord*uInputSize.xy+uOutputFrame.xy;
  vec2 p=vec2(dot(screen,uInverse.xz),dot(screen,uInverse.yw))+uTranslationAndAxis.xy;
  float center=(uFaceBounds.x+uFaceBounds.z)*.5;
  float halfWidth=(uFaceBounds.z-uFaceBounds.x)*.5;
  float t=(p.x-center)/halfWidth;
  float height=uFaceBounds.w-uFaceBounds.y;
  float envelope=smoothstep(uFaceBounds.y,uFaceBounds.y+height*.18,p.y)
    *(1.0-smoothstep(uFaceBounds.w-height*.18,uFaceBounds.w,p.y));
  float amount=uYaw*.085*envelope;
  float s=t;
  if(abs(t)<1.0){
    for(int i=0;i<5;i++){
      float edge=1.0-s*s;
      s-=(s+amount*edge*edge-t)/(1.0-4.0*amount*s*edge);
    }
  }
  vec2 uv=vTextureCoord+uTranslationAndAxis.zw*((s-t)*halfWidth)*uInputSize.zw;
  finalColor=texture(uTexture,clamp(uv,uInputClamp.xy,uInputClamp.zw));
}`;

/** Warp the composited head once, so every feature and its mask stay aligned. */
export class FaceTurn extends Filter {
  constructor(private readonly head:Container,bounds:FaceBounds){
    super({glProgram:GlProgram.from({vertex,fragment,name:'noir-fixed-outline-turn'}),
      resolution:'inherit',antialias:'inherit',clipToViewport:false,
      resources:{turnUniforms:{uInverse:{value:new Float32Array([1,0,0,1]),type:'vec4<f32>'},
        uTranslationAndAxis:{value:new Float32Array([0,0,1,0]),type:'vec4<f32>'},
        uFaceBounds:{value:new Float32Array(bounds),type:'vec4<f32>'},uYaw:{value:0,type:'f32'}}}});
    this.enabled=false;
  }
  setYaw(yaw:number){this.resources.turnUniforms.uniforms.uYaw=Math.max(-1,Math.min(1,yaw));this.enabled=Math.abs(yaw)>1e-6;}
  override apply(manager:FilterSystem,input:Texture,output:RenderSurface,clear:boolean){
    const m=this.head.worldTransform,inverse=m.clone().invert(),u=this.resources.turnUniforms.uniforms;
    u.uInverse.set([inverse.a,inverse.b,inverse.c,inverse.d]);
    u.uTranslationAndAxis.set([inverse.tx,inverse.ty,m.a,m.b]);
    super.apply(manager,input,output,clear);
  }
}
