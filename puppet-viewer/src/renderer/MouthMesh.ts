import {Container,Graphics,MeshSimple,Sprite,Texture} from 'pixi.js';
import {POSES,type MouthWeights} from './speech';
import type {Vec2} from './NoirRig';
import type {LayerSpec} from './LayeredPuppet';

export interface MouthMeshData {
  schema:'NOIR_MOUTH_MESH_V1';vertices:Vec2[];uvs:Vec2[];triangles:number[][];
  poses:Record<keyof MouthWeights,Vec2[]>;apertures:Record<keyof MouthWeights,Vec2[]>;
  center:Vec2;chin:Vec2;width:number;jawDrop:MouthWeights;
  skinLayer:string;cavityLayer:string;upperTeethLayer:string;lowerTeethLayer:string;
  lipLayer:string;lipUvs:Vec2[];lipTriangleCount:number;
}
const smooth=(x:number)=>{x=Math.max(0,Math.min(1,x));return x*x*(3-2*x);};
export function jawOffset(data:MouthMeshData,x:number,y:number,drop:number){
  const across=Math.exp(-Math.pow((x-data.center[0])/(data.width*.90),4));
  return drop*across*smooth((y-data.center[1])/(data.chin[1]-data.center[1]));
}
export function blendMouthGeometry(data:MouthMeshData,weights:MouthWeights){
  const jaw=POSES.reduce((sum,pose)=>sum+weights[pose]*data.jawDrop[pose],0);
  const blend=(sets:Record<keyof MouthWeights,Vec2[]>)=>sets.rest.map((_,i)=>{
    let x=0,y=0;for(const pose of POSES){x+=sets[pose][i][0]*weights[pose];y+=sets[pose][i][1]*weights[pose];}
    return [x,y+jawOffset(data,x,y,jaw)] as Vec2;
  });
  return {vertices:blend(data.poses),aperture:blend(data.apertures),jaw};
}

/** One fixed-UV lip/skin mesh; aperture masks separate oral and dental layers. */
export class MouthMesh {
  readonly root=new Container();
  readonly objects=new Map<string,Sprite|MeshSimple>();
  readonly skin:MeshSimple;
  readonly lips:MeshSimple;
  private aperture=new Graphics();
  private lowerTeeth:Sprite;
  private lowerRestY:number;
  private face?:MeshSimple;
  private faceRest?:Float32Array;
  private current:Vec2[]=[];
  constructor(readonly data:MouthMeshData,layers:LayerSpec[],textures:Texture[]){
    if(data.schema!=='NOIR_MOUTH_MESH_V1'||!data.vertices.length)throw new Error('Invalid continuous mouth mesh.');
    for(const pose of POSES){
      if(data.poses[pose]?.length!==data.vertices.length||data.apertures[pose]?.length!==data.apertures.rest.length)throw new Error(`Invalid mouth shape: ${pose}`);
    }
    const layer=(id:string)=>{const i=layers.findIndex(l=>l.id===id);if(i<0)throw new Error(`Missing mouth layer: ${id}`);return {spec:layers[i],texture:textures[i]};};
    const sprite=(id:string)=>{const {spec,texture}=layer(id),object=new Sprite(texture);object.position.set(spec.rect[0],spec.rect[1]);object.width=spec.rect[2];object.height=spec.rect[3];object.label=id;this.objects.set(id,object);return object;};
    const cavity=sprite(data.cavityLayer),upper=sprite(data.upperTeethLayer);this.lowerTeeth=sprite(data.lowerTeethLayer);this.lowerRestY=this.lowerTeeth.y;
    this.root.addChild(this.aperture,cavity,upper,this.lowerTeeth);
    for(const object of [cavity,upper,this.lowerTeeth])object.mask=this.aperture;
    this.skin=new MeshSimple({texture:layer(data.skinLayer).texture,vertices:new Float32Array(data.vertices.flat()),uvs:new Float32Array(data.uvs.flat()),indices:new Uint32Array(data.triangles.slice(data.lipTriangleCount).flat())});
    this.skin.autoUpdate=true;this.skin.label=data.skinLayer;this.root.addChild(this.skin);this.objects.set(data.skinLayer,this.skin);
    this.lips=new MeshSimple({texture:layer(data.lipLayer).texture,vertices:new Float32Array(data.vertices.flat()),uvs:new Float32Array(data.lipUvs.flat()),indices:new Uint32Array(data.triangles.slice(0,data.lipTriangleCount).flat())});
    this.lips.autoUpdate=true;this.lips.label=data.lipLayer;this.root.addChild(this.lips);this.objects.set(data.lipLayer,this.lips);
  }
  createFace(texture:Texture,rect:number[]){
    const vertices:number[]=[],uvs:number[]=[],indices:number[]=[],cols=32,rows=40;
    for(let y=0;y<=rows;y++)for(let x=0;x<=cols;x++){vertices.push(rect[0]+rect[2]*x/cols,rect[1]+rect[3]*y/rows);uvs.push(x/cols,y/rows);}
    for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const a=y*(cols+1)+x,b=a+1,c=a+cols+1;indices.push(a,b,c,b,c+1,c);}
    this.faceRest=new Float32Array(vertices);this.face=new MeshSimple({texture,vertices:new Float32Array(vertices),uvs:new Float32Array(uvs),indices:new Uint32Array(indices)});this.face.autoUpdate=true;return this.face;
  }
  update(weights:MouthWeights){
    const shape=blendMouthGeometry(this.data,weights);this.current=shape.vertices;
    const positions=this.skin.vertices;
    shape.vertices.forEach(([x,y],i)=>{positions[2*i]=x;positions[2*i+1]=y;});
    this.lips.vertices.set(positions);
    this.aperture.clear();
    if(1-weights.rest>1e-5){
      shape.aperture.forEach(([x,y],i)=>{if(i===0)this.aperture.moveTo(x,y);else this.aperture.lineTo(x,y);});this.aperture.closePath().fill(0xffffff);
    }
    this.lowerTeeth.y=this.lowerRestY+shape.jaw-this.data.jawDrop.aa;
    if(this.face&&this.faceRest){
      const p=this.face.vertices;for(let i=0;i<this.faceRest.length;i+=2){const x=this.faceRest[i],y=this.faceRest[i+1];p[i]=x;p[i+1]=y+jawOffset(this.data,x,y,shape.jaw);}
    }
  }
  drawDebug(graphics:Graphics){
    for(const[a,b,c]of this.data.triangles){const p=this.current;if(!p.length)break;graphics.moveTo(...p[a]).lineTo(...p[b]).lineTo(...p[c]).closePath();}
  }
}
