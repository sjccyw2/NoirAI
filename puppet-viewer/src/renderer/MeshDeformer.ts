import { PARAMETERS, sanitize, type FaceMesh, type Param, type RigDefinition, type RigValues } from './NoirRig';

const cross = (ax: number, ay: number, bx: number, by: number) => ax * by - ay * bx;
/** Pure, allocation-free per-frame deformation; fitted fields live in rig.json. */
export class MeshDeformer {
  readonly base: Float32Array;
  readonly positions: Float32Array;
  private desired: Float64Array;
  private fields: Record<Param, Float64Array>;
  private areas: number[];
  private gazeIsLeft: boolean[];
  safetyScale = 1;
  constructor(readonly mesh: FaceMesh, readonly rig: RigDefinition) {
    if (mesh.schema !== 'NOIR_MESH_V1' || rig.schema !== 'NOIR_RIG_V1') throw new Error('Unsupported mesh or rig version.');
    const validPair = (p: number[]) => Array.isArray(p) && p.length === 2 && p.every(Number.isFinite);
    if (!mesh.vertices.length || !mesh.vertices.every(validPair) || mesh.uvs.length !== mesh.vertices.length || !mesh.uvs.every(validPair)) throw new Error('Invalid mesh vertices or UVs.');
    if (!mesh.triangles.length || mesh.triangles.some(t => t.length !== 3 || t.some(i => !Number.isInteger(i) || i < 0 || i >= mesh.vertices.length))) throw new Error('Invalid triangle indices.');
    if (!Number.isFinite(rig.limits.minTriangleAreaRatio) || rig.limits.minTriangleAreaRatio <= 0 || rig.limits.minTriangleAreaRatio >= 1) throw new Error('Invalid mesh safety limit.');
    this.base = new Float32Array(mesh.vertices.flat());
    const left=rig.fit?.eyes?.L?.center,right=rig.fit?.eyes?.R?.center;
    if(!left||!right||!validPair(left)||!validPair(right))throw new Error('Invalid eye fitting data.');
    this.gazeIsLeft=mesh.vertices.map(([x,y])=>Math.hypot(x-left[0],y-left[1])<Math.hypot(x-right[0],y-right[1]));
    this.positions = this.base.slice(); this.desired = new Float64Array(this.base.length);
    this.fields = {} as Record<Param, Float64Array>;
    for (const key of Object.keys(PARAMETERS) as Param[]) {
      const field = rig.deformations[key];
      if (!field || field.length !== mesh.vertices.length || !field.every(validPair)) throw new Error(`Invalid ${key} deformation field.`);
      const spec = PARAMETERS[key], actual = rig.parameters[key];
      if (!actual || actual.min !== spec.min || actual.max !== spec.max || actual.default !== spec.default) throw new Error(`Incompatible ${key} parameter contract.`);
      this.fields[key] = new Float64Array(field.flat());
    }
    this.areas = mesh.triangles.map(([a,b,c]) => cross(this.base[b*2]-this.base[a*2], this.base[b*2+1]-this.base[a*2+1], this.base[c*2]-this.base[a*2], this.base[c*2+1]-this.base[a*2+1]));
    if (this.areas.some(a => a <= 0)) throw new Error('Mesh contains degenerate or reversed triangles.');
  }
  update(input: Partial<RigValues>): Float32Array {
    const values = sanitize(input);
    this.desired.fill(0);
    for (const key of Object.keys(PARAMETERS) as Param[]) {
      let amount = key === 'eyeLOpen' || key === 'eyeROpen' ? 1-values[key] : values[key];
      if (amount === 0) continue;
      const field = this.fields[key];
      const gaze=key==='eyeX'||key==='eyeY';
      for (let i=0;i<field.length;i++) {
        const openness=gaze?(this.gazeIsLeft[i>>1]?values.eyeLOpen:values.eyeROpen):1;
        this.desired[i] += field[i]*amount*openness;
      }
    }
    // Solve triangle signed-area polynomials along rest -> target. The first
    // positive root is a conservative limit, including intermediate foldovers.
    let scale = 1;
    this.mesh.triangles.forEach(([ia,ib,ic], index) => {
      const a=ia*2,b=ib*2,c=ic*2, p=this.base,d=this.desired;
      const ex=p[b]-p[a],ey=p[b+1]-p[a+1],fx=p[c]-p[a],fy=p[c+1]-p[a+1];
      const dx=d[b]-d[a],dy=d[b+1]-d[a+1],gx=d[c]-d[a],gy=d[c+1]-d[a+1];
      const A=cross(dx,dy,gx,gy),B=cross(ex,ey,gx,gy)+cross(dx,dy,fx,fy),C=this.areas[index]*(1-this.rig.limits.minTriangleAreaRatio);
      if (Math.abs(A)<1e-18) { if (B<0) scale=Math.min(scale,-C/B); }
      else {
        const disc=B*B-4*A*C;
        if (disc>=0) {
          const r1=(-B-Math.sqrt(disc))/(2*A),r2=(-B+Math.sqrt(disc))/(2*A);
          if(r1>0) scale=Math.min(scale,r1);
          if(r2>0) scale=Math.min(scale,r2);
        }
      }
    });
    this.safetyScale = scale < 1 ? Math.max(0,scale*0.995) : 1;
    for(let i=0;i<this.base.length;i++) this.positions[i]=this.base[i]+this.desired[i]*this.safetyScale;
    return this.positions;
  }
}
