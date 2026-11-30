import { Assets, Container, Graphics, MeshSimple, Sprite, Texture } from 'pixi.js';
import { sanitize, type RigValues, type Vec2 } from './NoirRig';
import { POSES, type MouthWeights } from './speech';
import {MouthMesh,type MouthMeshData} from './MouthMesh';
import {FaceTurn,type FaceBounds} from './FaceTurn';

export interface LayerSpec {
  id:string;texture:string;mask:string;rect:[number,number,number,number];role:string;
  geometry?:{vertices:Vec2[];targetVertices:Vec2[];uvs:Vec2[];triangles:number[][]};
}
export interface Feature {
  xs:number[];upper:number[];lower:number[];closed?:number[];openUpper?:number[];openLower?:number[];
  center:Vec2;offset:Vec2;radius?:number;gazeRange?:Vec2;
}
export interface LayerData {
  schema:'NOIR_LAYERS_V2';layers:LayerSpec[];features:Record<string,Feature>;headPivot:Vec2;neutralGaze:string;
  mouthMesh?:MouthMeshData;
  faceBounds?:FaceBounds;
}
export interface FeatureCorrection { offset:Vec2 }
export function featureBoundary(feature:Feature,amount:number,mouth=false) {
  const top=mouth?feature.openUpper!:feature.closed!,bottom=mouth?feature.openLower!:feature.closed!;
  return {upper:feature.upper.map((v,i)=>v+(top[i]-v)*amount),lower:feature.lower.map((v,i)=>v+(bottom[i]-v)*amount)};
}
export function headTransform(values:Partial<RigValues>){
  const v=sanitize(values);
  return {x:v.headX*6/2048,y:v.headY*5/2048,rotation:v.headRoll*Math.PI/180*.9};
}

export class LayeredPuppet {
  readonly root=new Container();
  readonly head=new Container();
  private sprites=new Map<string,Sprite|MeshSimple>();
  private masks=new Map<string,Graphics>();
  private groups=new Map<string,Container>();
  private debug=new Graphics();
  private hidden=new Set<string>();
  private wire=false;
  private values=sanitize({});
  private speechWeights:MouthWeights|null=null;
  private speechGroup=new Container();
  private mouthMesh?:MouthMesh;
  private faceTurn?:FaceTurn;
  corrections:Record<string,FeatureCorrection>={};
  constructor(readonly data:LayerData){
    if(data.schema!=='NOIR_LAYERS_V2'||!data.layers.length)throw new Error('Invalid layered puppet package.');
    for(const spec of data.layers){
      if(spec.rect.length!==4||spec.rect.some(n=>!Number.isFinite(n))||spec.rect[2]<=0||spec.rect[3]<=0)throw new Error(`Invalid layer bounds: ${spec.id}`);
      const g=spec.geometry;
      if(g&&(g.vertices.length!==g.targetVertices.length||g.uvs.length!==g.vertices.length||g.triangles.flat().some(i=>i<0||i>=g.vertices.length)))throw new Error(`Invalid layer mesh: ${spec.id}`);
    }
    for(const name of ['eye-L','eye-R','mouth']){
      const feature=data.features[name];if(!feature||feature.xs.length!==feature.upper.length||feature.upper.length!==feature.lower.length)throw new Error(`Invalid feature: ${name}`);
      this.corrections[name]={offset:[...feature.offset]};
    }
  }
  async init(base:URL){
    const textures=await Promise.all(this.data.layers.map(layer=>Assets.load<Texture>(new URL(layer.texture,base).href)));
    if(this.data.faceBounds){
      this.faceTurn=new FaceTurn(this.head,this.data.faceBounds);this.head.filters=[this.faceTurn];
      this.head.on('destroyed',()=>this.faceTurn?.destroy());
    }
    if(this.data.mouthMesh)this.mouthMesh=new MouthMesh(this.data.mouthMesh,this.data.layers,textures);
    const background=new Container(),body=new Container();this.root.addChild(background,body,this.head);
    for(const name of ['eye-L','eye-R','mouth']){
      const group=new Container();this.groups.set(name,group);
      const aperture=new Graphics();this.masks.set(name,aperture);group.addChild(aperture);
    }
    for(let index=0;index<this.data.layers.length;index++){
      const spec=this.data.layers[index],texture=textures[index];let object:Sprite|MeshSimple;
      if(spec.role.startsWith('mouth-mesh-'))continue;
      if(spec.id==='face'&&this.mouthMesh)object=this.mouthMesh.createFace(texture,spec.rect);
      else if(spec.geometry){const g=spec.geometry;object=new MeshSimple({texture,vertices:new Float32Array(g.vertices.flat()),uvs:new Float32Array(g.uvs.flat()),indices:new Uint32Array(g.triangles.flat())});}
      else{object=new Sprite(texture);const[x,y,w,h]=spec.rect;object.position.set(x,y);object.width=w;object.height=h;}
      object.label=spec.id;this.sprites.set(spec.id,object);
      const side=spec.role.match(/^(?:sclera|iris|lid)-(L|R)/)?.[1];
      const feature=side?`eye-${side}`:spec.role.startsWith('lip-')||spec.role==='mouth-interior'?'mouth':null;
      if(spec.role.startsWith('speech-'))this.speechGroup.addChild(object);
      else if(feature){
        this.groups.get(feature)!.addChild(object);
        if(spec.role.startsWith('sclera-')||spec.role.startsWith('iris-')||spec.role==='mouth-interior')object.mask=this.masks.get(feature)!;
      }else if(spec.role==='background')background.addChild(object);
      else if(spec.role==='body')body.addChild(object);
      else this.head.addChild(object);
    }
    // Place ocular and oral features above face/hair, glasses above all facial motion.
    for(const group of this.groups.values())this.head.addChild(group);
    this.head.addChild(this.speechGroup);
    if(this.mouthMesh){this.head.addChild(this.mouthMesh.root);for(const[id,object]of this.mouthMesh.objects)this.sprites.set(id,object);}
    const glasses=this.sprites.get('glasses');if(glasses)this.head.addChild(glasses);
    this.head.addChild(this.debug);
    this.update(sanitize({}));
  }
  update(input:RigValues){
    const v=sanitize(input);this.values=v;const transform=headTransform(v),pivot=this.data.headPivot;
    this.head.pivot.set(...pivot);this.head.position.set(pivot[0]+transform.x,pivot[1]+transform.y);this.head.rotation=transform.rotation;
    this.faceTurn?.setYaw(v.headX);
    for(const spec of this.data.layers){
      const object=this.sprites.get(spec.id);if(!object)continue;object.visible=!this.hidden.has(spec.id);
      if(this.mouthMesh&&(spec.id==='face'||spec.role.startsWith('mouth-mesh-')))continue;
      if(!spec.geometry){
        let dx=0,dy=0;
        if(spec.role==='body'){dx=v.bodySway*3/2048;dy=-v.breathe*2.5/2048;}
        if(spec.role==='hair-front'){dx=v.headX*.65/2048;dy=v.headY*.3/2048;}
        if(spec.role==='brow-L')dy=-v.browL*8/2048;
        if(spec.role==='brow-R')dy=-v.browR*8/2048;
        if(spec.role.startsWith('iris-')){const side=spec.role.slice(-1);const f=this.data.features[`eye-${side}`];dx=v.eyeX*f.gazeRange![0];dy=v.eyeY*f.gazeRange![1];}
        object.position.set(spec.rect[0]+dx,spec.rect[1]+dy);
      }
      if(spec.geometry){
        const side=spec.role.match(/^lid-(L|R)/)?.[1];
        const amount=side?1-(side==='L'?v.eyeLOpen:v.eyeROpen):v.mouthOpen;
        const geometry=spec.geometry,positions=(object as MeshSimple).vertices;
        for(let i=0;i<geometry.vertices.length;i++){
          positions[i*2]=geometry.vertices[i][0]+(geometry.targetVertices[i][0]-geometry.vertices[i][0])*amount;
          positions[i*2+1]=geometry.vertices[i][1]+(geometry.targetVertices[i][1]-geometry.vertices[i][1])*amount;
        }
        object.alpha=spec.role.endsWith('-closed')||spec.role==='lip-open'?amount:1;
      }
    }
    for(const name of ['eye-L','eye-R','mouth']){
      const f=this.data.features[name],mouth=name==='mouth';
      const amount=mouth?v.mouthOpen:1-(name==='eye-L'?v.eyeLOpen:v.eyeROpen);
      const boundary=featureBoundary(f,amount,mouth);const mask=this.masks.get(name)!;
      mask.clear();
      // A genuinely closed eye has no ocular aperture; no iris sliver remains.
      if(mouth?amount>.001:amount<.999){
        mask.moveTo(f.xs[0],boundary.upper[0]);for(let i=1;i<f.xs.length;i++)mask.lineTo(f.xs[i],boundary.upper[i]);
        for(let i=f.xs.length-1;i>=0;i--)mask.lineTo(f.xs[i],boundary.lower[i]);mask.closePath().fill(0xffffff);
      }
      const group=this.groups.get(name)!,offset=this.corrections[name].offset;
      group.position.set(...offset);
      if(mouth){group.pivot.set(...f.center);group.position.set(f.center[0]+offset[0],f.center[1]+offset[1]);group.scale.x=1+v.mouthWidth*.10;}
    }
    const authored=this.sprites.has('speech-aa');
    if(this.mouthMesh){
      const weights=this.speechWeights??{rest:1-v.mouthOpen,aa:v.mouthOpen*(1-Math.abs(v.mouthWidth)),ee:v.mouthOpen*Math.max(0,v.mouthWidth),oo:v.mouthOpen*Math.max(0,-v.mouthWidth),fv:0};
      this.groups.get('mouth')!.visible=false;this.speechGroup.visible=false;
      this.mouthMesh.root.position.set(...this.corrections.mouth.offset);
      this.mouthMesh.update(weights);
    }else if(authored){
      const weights=this.speechWeights??{rest:1-v.mouthOpen,aa:v.mouthOpen*(1-Math.abs(v.mouthWidth)),ee:v.mouthOpen*Math.max(0,v.mouthWidth),oo:v.mouthOpen*Math.max(0,-v.mouthWidth),fv:0};
      const active=this.speechWeights!==null||v.mouthOpen>0;
      this.groups.get('mouth')!.visible=!active;
      this.speechGroup.visible=active;
      this.speechGroup.position.set(...this.corrections.mouth.offset);
      let coverage=0;
      // Convert mixture weights to ordered source-over alphas. At the opaque
      // centre this is an exact weighted blend, not five translucent mouths.
      for(const pose of POSES){
        coverage+=weights[pose];const object=this.sprites.get(`speech-${pose}`);
        if(object)object.alpha=coverage>0?weights[pose]/coverage:0;
      }
    }
    if(this.wire)this.drawDebug();
  }
  setSpeechWeights(weights:MouthWeights|null){this.speechWeights=weights;}
  setWireframe(enabled:boolean){this.wire=enabled;this.debug.clear();if(enabled)this.drawDebug();}
  private drawDebug(){
    this.debug.clear();
    for(const spec of this.data.layers){
      if(!spec.geometry)continue;const object=this.sprites.get(spec.id) as MeshSimple;
      if(!object.visible||!object.parent?.visible||object.alpha<.01)continue;const p=object.vertices;
      for(const[a,b,c]of spec.geometry.triangles)this.debug.moveTo(p[a*2],p[a*2+1]).lineTo(p[b*2],p[b*2+1]).lineTo(p[c*2],p[c*2+1]).closePath();
    }this.mouthMesh?.drawDebug(this.debug);this.debug.stroke({color:0x86d9c4,width:.00045,alpha:.7});
  }
  setLayerVisible(id:string,visible:boolean){if(visible)this.hidden.delete(id);else this.hidden.add(id);this.update(this.values);}
  correct(feature:string,axis:0|1,value:number){if(!this.corrections[feature]||!Number.isFinite(value))return;this.corrections[feature].offset[axis]=Math.max(-.025,Math.min(.025,value));this.update(this.values);}
  exportCorrections(){return {schema:'NOIR_LAYER_CORRECTIONS_V1',corrections:this.corrections};}
}
