export const PARAMETERS = {
  headX: { min: -1, max: 1, default: 0 }, headY: { min: -1, max: 1, default: 0 }, headRoll: { min: -1, max: 1, default: 0 },
  eyeX: { min: -1, max: 1, default: 0 }, eyeY: { min: -1, max: 1, default: 0 },
  eyeLOpen: { min: 0, max: 1, default: 1 }, eyeROpen: { min: 0, max: 1, default: 1 },
  browL: { min: -1, max: 1, default: 0 }, browR: { min: -1, max: 1, default: 0 },
  mouthOpen: { min: 0, max: 1, default: 0 }, mouthWidth: { min: -1, max: 1, default: 0 },
  breathe: { min: 0, max: 1, default: 0 }, bodySway: { min: -1, max: 1, default: 0 },
} as const;
export type Param = keyof typeof PARAMETERS;
export type RigValues = Record<Param, number>;
export type Vec2 = [number, number];
export interface FaceMesh {
  schema: 'NOIR_MESH_V1'; vertices: Vec2[]; uvs: Vec2[];
  triangles: [number, number, number][]; landmarkVertexIndices: number[]; pinnedVertices: number[];
}
export interface RigDefinition {
  schema: 'NOIR_RIG_V1'; parameters: typeof PARAMETERS;
  fit: { eyes: Record<'L' | 'R', { center: Vec2 }> };
  deformations: Record<Param, Vec2[]>;
  limits: { minTriangleAreaRatio: number };
}
export interface Manifest {
  schema: 'NOIR_PUPPET_V1'|'NOIR_PUPPET_V2'; rigVersion: 'NOIR_RIG_V1'; name: string;
  displayName?:string;layers?:string;neutralGaze?:string;speech?:string;
  imageSize: Vec2; contentRect: [number, number, number, number];
  texture: string; mesh: string; rig: string; source: string;
  debug: { landmarks: string; mesh: string };
  stats: { landmarks: number; vertices: number; triangles: number };
  limitations: string[];
}
export function neutral(): RigValues {
  return Object.fromEntries(Object.entries(PARAMETERS).map(([key, value]) => [key, value.default])) as RigValues;
}
export function sanitize(values: Partial<RigValues>): RigValues {
  const result = neutral();
  for (const key of Object.keys(PARAMETERS) as Param[]) {
    const value = values[key]; const spec = PARAMETERS[key];
    result[key] = typeof value === 'number' && Number.isFinite(value) ? Math.max(spec.min, Math.min(spec.max, value)) : spec.default;
  }
  return result;
}
