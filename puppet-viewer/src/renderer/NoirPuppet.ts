import { Application, Assets, Graphics, MeshSimple, Texture } from 'pixi.js';
import { MeshDeformer } from './MeshDeformer';
import type { FaceMesh, Manifest, RigDefinition, RigValues } from './NoirRig';
import { LayeredPuppet, type LayerData } from './LayeredPuppet';

export class NoirPuppet {
  readonly app = new Application();
  deformer!: MeshDeformer;
  manifest!: Manifest;
  layered?:LayeredPuppet;
  get safetyScale(){return this.layered?1:this.deformer?.safetyScale??1;}
  private mesh!: MeshSimple;
  private overlay = new Graphics();
  private observer?: ResizeObserver;
  private destroyed=false;
  private initialized=false;
  private wireframe=false;
  async init(host: HTMLElement, manifestUrl: string) {
    const base = new URL(manifestUrl, location.href);
    const get = async <T>(url: URL): Promise<T> => {
      const response=await fetch(url); if(!response.ok) throw new Error(`Missing asset: ${url.pathname} (${response.status})`);
      return response.json();
    };
    this.manifest=await get<Manifest>(base);
    const m=this.manifest;
    if(!['NOIR_PUPPET_V1','NOIR_PUPPET_V2'].includes(m.schema)||m.rigVersion!=='NOIR_RIG_V1') throw new Error('Expected a NOIR_PUPPET_V1 or V2 package.');
    if(!Array.isArray(m.contentRect)||m.contentRect.length!==4||m.contentRect.some(n=>!Number.isFinite(n))||m.contentRect[2]<=0||m.contentRect[3]<=0) throw new Error('Invalid portrait bounds.');
    const [mesh,rig,texture] = await Promise.all([
      get<FaceMesh>(new URL(m.mesh,base)),get<RigDefinition>(new URL(m.rig,base)),Assets.load<Texture>(new URL(m.texture,base).href),
    ]);
    if(this.destroyed) return;
    this.deformer=new MeshDeformer(mesh,rig);
    await this.app.init({ preference:'webgl', backgroundAlpha:0, antialias:true, autoDensity:true, resolution:Math.min(devicePixelRatio,2), width:100,height:100 });
    this.initialized=true;
    if(this.destroyed){this.app.destroy(true,{children:true});return;}
    if(m.schema==='NOIR_PUPPET_V2'){
      if(!m.layers)throw new Error('Missing V2 layer manifest.');
      const data=await get<LayerData>(new URL(m.layers,base));
      this.layered=new LayeredPuppet(data);await this.layered.init(base);
      if(this.destroyed){this.layered.root.destroy({children:true});return;}
      this.app.stage.addChild(this.layered.root);
    }else{
      this.mesh = new MeshSimple({texture,vertices:this.deformer.positions,uvs:new Float32Array(mesh.uvs.flat()),indices:new Uint32Array(mesh.triangles.flat())});
      this.mesh.autoUpdate=true;
      this.app.stage.addChild(this.mesh,this.overlay);
    }
    host.appendChild(this.app.canvas);
    this.app.canvas.setAttribute('aria-label','Animated portrait');
    const resize=()=> {
      const width=host.clientWidth, height=host.clientHeight;
      this.app.renderer.resize(width,height);
      const [x,y,w,h]=m.contentRect;
      const scale=Math.min(width/w,height/h);
      this.app.stage.scale.set(scale);
      this.app.stage.position.set((width-w*scale)/2-x*scale,(height-h*scale)/2-y*scale);
    };
    this.observer=new ResizeObserver(resize);this.observer.observe(host);resize();
  }
  update(values: RigValues) {
    if(this.layered&&!this.destroyed){this.layered.update(values);return;}
    if(!this.mesh || this.destroyed) return;
    this.deformer.update(values);
    if(this.wireframe) this.drawWireframe();
  }
  setWireframe(enabled: boolean) { if(this.layered){this.layered.setWireframe(enabled);return;}this.wireframe=enabled;this.overlay.clear();if(enabled)this.drawWireframe(); }
  private drawWireframe() {
    this.overlay.clear();const p=this.deformer.positions;
    for(const [a,b,c] of this.deformer.mesh.triangles) this.overlay.moveTo(p[a*2],p[a*2+1]).lineTo(p[b*2],p[b*2+1]).lineTo(p[c*2],p[c*2+1]).closePath();
    this.overlay.stroke({color:0x86d9c4,width:0.0004,alpha:0.6});
  }
  destroy() { this.destroyed=true;this.observer?.disconnect();if(this.initialized)this.app.destroy(true,{children:true}); }
}
