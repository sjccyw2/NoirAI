// A small panorama viewer: one picture of a room, looked around from the middle.
//
// The picture is equirectangular, linear in both angles. Yaw 0 is its
// horizontal centre and grows to the right; pitch 0 is its vertical centre and
// grows upward:  u = yaw / hspan + 0.5,  v = 0.5 - pitch / vspan.
//
// It is drawn by WebGL as one triangle covering the canvas, whose fragment
// shader turns each pixel into a view ray and looks the ray up in the picture.
// Nothing is drawn unless something has changed. Where WebGL is missing, the
// same picture is shown flat (as the canvas's CSS background) and panned, and
// everything else here (dragging, lookAt, project) works the same way.
//
// All angles in the API are degrees; positions are CSS pixels inside the canvas.

export interface PanoOptions {
  /** Address of the picture. */
  src: string;
  /** Degrees of yaw the picture covers. 360 wraps; anything less stops at its edges. */
  hspan: number;
  /** Degrees of pitch the picture covers, centred on pitch 0. */
  vspan: number;
  /** Where to look to begin with. */
  yaw?: number;
  pitch?: number;
  /** No easing and no inertia. Defaults to the system's "reduce motion" setting. */
  still?: boolean;
  /** False shows the flat fallback even where WebGL works (for testing it). */
  webgl?: boolean;
}

export interface PanoView {
  yaw: number;
  pitch: number;
  /** Vertical field of view. */
  fov: number;
  /** Horizontal field of view. */
  hfov: number;
}

export interface PanoPoint {
  x: number;
  y: number;
  /** False when the point is behind the viewer or off the canvas. */
  visible: boolean;
}

export interface Pano {
  /** How the picture is being drawn. */
  readonly mode: 'webgl' | 'flat';
  /** Settles when the picture has loaded (or failed to). */
  readonly ready: Promise<void>;
  view(): PanoView;
  /**
   * Turn to look at a point, eased over `ms` (by default a little longer for a longer turn).
   * `anchor` is where on the canvas the point should end up, as fractions of
   * its width and height; the middle by default.
   */
  lookAt(yaw: number, pitch: number, ms?: number, anchor?: { x: number; y: number }): void;
  /** Where a point in the picture is on the canvas right now. */
  project(yaw: number, pitch: number): PanoPoint;
  /** Called after every frame drawn. Returns a function that stops the calls. */
  onChange(cb: (view: PanoView) => void): () => void;
  /** Zoom in (factor above 1) or out. */
  zoomBy(factor: number): void;
  /**
   * Look around by moving the phone. Must be called from a tap: an iPhone asks
   * the player's permission. Resolves to whether tilting is now on.
   */
  tilt(on: boolean): Promise<boolean>;
  /** Draw now, without waiting for the next frame. */
  render(): void;
  destroy(): void;
}

const RAD = Math.PI / 180;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
/** An angle brought into -180..180. */
const turn = (deg: number) => ((((deg + 180) % 360) + 360) % 360) - 180;

const MAX_ZOOM = 3;
const MIN_ZOOM = 0.85;
/** The tallest view allowed, in degrees: beyond this the edges stretch badly. */
const MAX_VFOV = 112;
/** With a full sphere, how far up or down the middle of the view may go. */
const POLE = 75;
/** A point this many pixels off the canvas still counts as visible, so markers slide off rather than vanish. */
const MARGIN = 28;

type DeviceOrientationStatic = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<'granted' | 'denied'> };

/** True where the device can report how it is being held: a phone or tablet. */
export function canTilt(): boolean {
  return typeof window !== 'undefined' && 'DeviceOrientationEvent' in window && navigator.maxTouchPoints > 0;
}

/**
 * How wide the view is, by the shape of the canvas: about 65 degrees across an
 * upright phone, about 95 across a wide desktop window.
 */
function restHfov(aspect: number): number {
  return clamp(65 + (aspect - 0.5) * 27, 62, 100);
}

const VERTEX = `
attribute vec2 aPos;
varying vec2 vPos;
void main() {
  vPos = aPos;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

// The view ray for this pixel, turned by the camera's pitch and then its yaw,
// and its longitude and latitude looked up in the picture.
const RAY = `
uniform sampler2D uTex;
uniform vec4 uRot;  // sin yaw, cos yaw, sin pitch, cos pitch
uniform vec2 uLens; // tan(half the horizontal view), tan(half the vertical view)
uniform vec2 uSpan; // radians of yaw and pitch the picture covers
uniform float uWrap;
vec3 ray(vec2 p) {
  vec2 c = p * uLens;
  float y = c.y * uRot.w + uRot.z;
  float z = uRot.w - c.y * uRot.z;
  return vec3(c.x * uRot.y + z * uRot.x, y, z * uRot.y - c.x * uRot.x);
}
float inside(vec2 uv) {
  float x = uWrap > 0.5 ? 1.0 : step(0.0, uv.x) * step(uv.x, 1.0);
  return x * step(0.0, uv.y) * step(uv.y, 1.0);
}`;

const FRAGMENT_1 = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 vPos;
${RAY}
void main() {
  vec3 d = ray(vPos);
  vec2 uv = vec2(atan(d.x, d.z) / uSpan.x + 0.5, 0.5 - atan(d.y, length(d.xz)) / uSpan.y);
  vec2 at = vec2(uWrap > 0.5 ? fract(uv.x) : uv.x, uv.y);
  gl_FragColor = vec4(texture2D(uTex, at).rgb * inside(uv), 1.0);
}`;

// WebGL 2 can use smaller copies of the picture where it is drawn small, which
// needs to know how fast the lookup moves from pixel to pixel. The longitude
// jumps from +180 to -180 behind the viewer, so there its rate of change is
// taken from the same angle measured from the other side.
const FRAGMENT_2 = `#version 300 es
precision highp float;
#define varying in
out vec4 outColor;
varying vec2 vPos;
${RAY}
void main() {
  vec3 d = ray(vPos);
  float lon = atan(d.x, d.z);
  float back = atan(-d.x, -d.z);
  vec2 uv = vec2(lon / uSpan.x + 0.5, 0.5 - atan(d.y, length(d.xz)) / uSpan.y);
  float ub = back / uSpan.x;
  vec2 fx = dFdx(uv);
  vec2 fy = dFdy(uv);
  float bx = dFdx(ub);
  float by = dFdy(ub);
  if (d.z < 0.0) {
    fx.x = bx;
    fy.x = by;
  }
  outColor = vec4(textureGrad(uTex, uv, fx, fy).rgb * inside(uv), 1.0);
}`;

const VERTEX_2 = `#version 300 es
#define attribute in
#define varying out
${VERTEX}`;

export function createPano(canvas: HTMLCanvasElement, options: PanoOptions): Pano {
  const hspan = clamp(options.hspan, 1, 360);
  const vspan = clamp(options.vspan, 1, 180);
  const wraps = hspan >= 360;
  const still = options.still ?? window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  // ---- the view ----
  let yaw = options.yaw ?? 0;
  let pitch = options.pitch ?? 0;
  let zoom = 1;
  let width = 1; // CSS pixels
  let height = 1;
  let ax = 1; // tan of half the horizontal view (WebGL)
  let ay = 1; // tan of half the vertical view (WebGL)
  let ppd = 1; // pixels per degree (flat)
  let destroyed = false;

  const listeners = new Set<(view: PanoView) => void>();

  // ---- drawing ----
  type GL = WebGLRenderingContext | WebGL2RenderingContext;
  let gl: GL | null = null;
  let gl2 = false;
  let program: WebGLProgram | null = null;
  let buffer: WebGLBuffer | null = null;
  let texture: WebGLTexture | null = null;
  let uniforms: Record<'uRot' | 'uLens' | 'uSpan' | 'uWrap' | 'uTex', WebGLUniformLocation | null> | null = null;
  let lost = false;
  let mode: 'webgl' | 'flat' = 'flat';
  const image = new Image();
  let loaded = false;

  function compile(context: GL, type: number, source: string): WebGLShader {
    const shader = context.createShader(type)!;
    context.shaderSource(shader, source.trim());
    context.compileShader(shader);
    if (!context.getShaderParameter(shader, context.COMPILE_STATUS)) throw new Error(context.getShaderInfoLog(shader) ?? 'shader');
    return shader;
  }

  /** Builds everything WebGL needs. False if this browser cannot do it. */
  function setup(): boolean {
    let context: GL | null = null;
    try {
      const attributes: WebGLContextAttributes = { alpha: false, antialias: false, depth: false, stencil: false };
      const second = canvas.getContext('webgl2', attributes) as WebGL2RenderingContext | null;
      context = second ?? (canvas.getContext('webgl', attributes) as WebGLRenderingContext | null);
      if (!context) return false;
      gl2 = Boolean(second);
      const made = context.createProgram()!;
      context.attachShader(made, compile(context, context.VERTEX_SHADER, gl2 ? VERTEX_2 : VERTEX));
      context.attachShader(made, compile(context, context.FRAGMENT_SHADER, gl2 ? FRAGMENT_2 : FRAGMENT_1));
      context.bindAttribLocation(made, 0, 'aPos');
      context.linkProgram(made);
      if (!context.getProgramParameter(made, context.LINK_STATUS)) throw new Error(context.getProgramInfoLog(made) ?? 'link');
      context.useProgram(made);
      // One triangle that covers the whole canvas.
      buffer = context.createBuffer();
      context.bindBuffer(context.ARRAY_BUFFER, buffer);
      context.bufferData(context.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), context.STATIC_DRAW);
      context.enableVertexAttribArray(0);
      context.vertexAttribPointer(0, 2, context.FLOAT, false, 0, 0);
      uniforms = {
        uRot: context.getUniformLocation(made, 'uRot'),
        uLens: context.getUniformLocation(made, 'uLens'),
        uSpan: context.getUniformLocation(made, 'uSpan'),
        uWrap: context.getUniformLocation(made, 'uWrap'),
        uTex: context.getUniformLocation(made, 'uTex'),
      };
      context.uniform1i(uniforms.uTex, 0);
      context.clearColor(0, 0, 0, 1);
      gl = context;
      program = made;
      texture = null;
      return true;
    } catch (err) {
      console.warn('[pano] WebGL could not be set up; showing the picture flat.', err);
      gl = null;
      // A canvas that has a WebGL context paints over its own background, which is where the flat picture goes,
      // unless the context is given up.
      try {
        context?.getExtension('WEBGL_lose_context')?.loseContext();
      } catch {
        /* nothing more can be done */
      }
      return false;
    }
  }

  /** Hands the picture to WebGL, made smaller first if it is larger than the device can hold. */
  function upload(): void {
    if (!gl || !loaded) return;
    const coarse = window.matchMedia?.('(pointer: coarse)').matches;
    const limit = Math.min(gl.getParameter(gl.MAX_TEXTURE_SIZE) as number, coarse ? 4096 : 8192);
    const scale = Math.min(1, limit / image.naturalWidth, limit / image.naturalHeight);
    let source: TexImageSource = image;
    if (scale < 1) {
      const small = document.createElement('canvas');
      small.width = Math.max(1, Math.floor(image.naturalWidth * scale));
      small.height = Math.max(1, Math.floor(image.naturalHeight * scale));
      small.getContext('2d')!.drawImage(image, 0, 0, small.width, small.height);
      source = small;
    }
    texture = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    if (gl2) {
      // WebGL 2 may repeat and mipmap a picture of any size.
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wraps ? gl.REPEAT : gl.CLAMP_TO_EDGE);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      const sharp = gl.getExtension('EXT_texture_filter_anisotropic');
      if (sharp) gl.texParameterf(gl.TEXTURE_2D, sharp.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(4, gl.getParameter(sharp.MAX_TEXTURE_MAX_ANISOTROPY_EXT) as number));
    } else {
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    }
  }

  // ---- keeping the view inside the picture ----

  /** Works out the lens for the current zoom and canvas, and pulls the view back inside the picture. */
  function fit(): void {
    const aspect = width / height;
    const rest = restHfov(aspect);
    if (mode === 'webgl') {
      const ax0 = Math.tan((rest / 2) * RAD);
      const ay0 = ax0 / aspect;
      // The widest view is limited by distortion and by the picture itself.
      let widest = Math.max(MIN_ZOOM, ay0 / Math.tan((MAX_VFOV / 2) * RAD));
      if (vspan < 180) widest = Math.max(widest, ay0 / Math.tan((vspan / 2) * RAD * 0.999));
      if (!wraps && hspan < 180) widest = Math.max(widest, ax0 / Math.tan((hspan / 2) * RAD * 0.999));
      zoom = clamp(zoom, widest, Math.max(widest, MAX_ZOOM));
      ax = ax0 / zoom;
      ay = ay0 / zoom;
      const half = Math.atan(ay) / RAD;
      // Up and down: the top and bottom edges of the view are highest and lowest at their middles.
      let most = vspan >= 180 ? POLE : vspan / 2 - half;
      if (!wraps) {
        // Left and right: tilted up or down, the corners of the view reach further round than its middle.
        // The far corner is at yaw atan2(ax, cos p - ay sin|p|) from the centre, which must stay within hspan / 2.
        const k = ax / Math.tan((hspan / 2) * RAD);
        most = Math.min(most, Math.acos(clamp(k / Math.hypot(1, ay), -1, 1)) / RAD - half);
      }
      most = Math.max(0, most);
      pitch = clamp(pitch, -most, most);
      if (wraps) yaw = turn(yaw);
      else {
        const p = Math.abs(pitch) * RAD;
        const reach = Math.atan2(ax, Math.cos(p) - ay * Math.sin(p)) / RAD;
        const side = Math.max(0, hspan / 2 - reach);
        yaw = clamp(yaw, -side, side);
      }
    } else {
      let widest = Math.max(MIN_ZOOM, (rest * height) / (width * vspan));
      if (!wraps) widest = Math.max(widest, rest / hspan);
      zoom = clamp(zoom, widest, Math.max(widest, MAX_ZOOM));
      ppd = (width * zoom) / rest;
      const most = Math.max(0, vspan / 2 - height / ppd / 2);
      pitch = clamp(pitch, -most, most);
      if (wraps) yaw = turn(yaw);
      else {
        const side = Math.max(0, hspan / 2 - width / ppd / 2);
        yaw = clamp(yaw, -side, side);
      }
    }
  }

  function view(): PanoView {
    if (mode === 'webgl') return { yaw, pitch, fov: (2 * Math.atan(ay)) / RAD, hfov: (2 * Math.atan(ax)) / RAD };
    return { yaw, pitch, fov: height / ppd, hfov: width / ppd };
  }

  function project(atYaw: number, atPitch: number): PanoPoint {
    let x: number;
    let y: number;
    if (mode === 'webgl') {
      const lon = atYaw * RAD;
      const lat = atPitch * RAD;
      const dx = Math.cos(lat) * Math.sin(lon);
      const dy = Math.sin(lat);
      const dz = Math.cos(lat) * Math.cos(lon);
      // Undo the camera's yaw, then its pitch: the reverse of the shader.
      const sy = Math.sin(yaw * RAD);
      const cy = Math.cos(yaw * RAD);
      const sp = Math.sin(pitch * RAD);
      const cp = Math.cos(pitch * RAD);
      const x1 = dx * cy - dz * sy;
      const z1 = dx * sy + dz * cy;
      const y2 = dy * cp - z1 * sp;
      const z2 = dy * sp + z1 * cp;
      if (z2 <= 1e-4) return { x: -1e5, y: -1e5, visible: false };
      x = (x1 / z2 / ax + 1) * 0.5 * width;
      y = (1 - y2 / z2 / ay) * 0.5 * height;
    } else {
      x = width / 2 + (wraps ? turn(atYaw - yaw) : atYaw - yaw) * ppd;
      y = height / 2 - (atPitch - pitch) * ppd;
    }
    return { x, y, visible: x > -MARGIN && x < width + MARGIN && y > -MARGIN && y < height + MARGIN };
  }

  /** Where the camera must point for a place in the picture to appear at `anchor` on the canvas. */
  function aim(atYaw: number, atPitch: number, anchor: { x: number; y: number }): { yaw: number; pitch: number } {
    if (mode !== 'webgl') return { yaw: atYaw - (anchor.x - 0.5) * (width / ppd), pitch: atPitch + (anchor.y - 0.5) * (height / ppd) };
    const cx = (2 * anchor.x - 1) * ax;
    const cy = (1 - 2 * anchor.y) * ay;
    // In camera space the point is along (cx, cy, 1). Its height in the world fixes the pitch, then its bearing fixes the yaw.
    const c = Math.sin(atPitch * RAD) * Math.hypot(cx, cy, 1);
    const p = Math.asin(clamp(c / Math.hypot(cy, 1), -1, 1)) - Math.atan(cy);
    const z = Math.cos(p) - cy * Math.sin(p);
    return { yaw: atYaw - Math.atan2(cx, z) / RAD, pitch: p / RAD };
  }

  function draw(): void {
    if (mode === 'webgl') {
      if (!gl || lost || !uniforms) return;
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (!texture) return void gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform4f(uniforms.uRot, Math.sin(yaw * RAD), Math.cos(yaw * RAD), Math.sin(pitch * RAD), Math.cos(pitch * RAD));
      gl.uniform2f(uniforms.uLens, ax, ay);
      gl.uniform2f(uniforms.uSpan, hspan * RAD, vspan * RAD);
      gl.uniform1f(uniforms.uWrap, wraps ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    } else {
      // Flat: the picture is the canvas's background, sized and slid so the view's centre is at the canvas's centre.
      const style = canvas.style;
      style.backgroundSize = `${hspan * ppd}px ${vspan * ppd}px`;
      style.backgroundPosition = `${width / 2 - (yaw + hspan / 2) * ppd}px ${height / 2 - (vspan / 2 - pitch) * ppd}px`;
    }
  }

  // ---- frames: drawn only when something has changed ----
  let frame = 0;
  let before = 0;
  let glide: { yaw: number; pitch: number } | null = null; // degrees per millisecond
  let easing: { fromYaw: number; fromPitch: number; byYaw: number; byPitch: number; start: number; ms: number } | null = null;

  function invalidate(): void {
    if (!frame && !destroyed) frame = requestAnimationFrame(tick);
  }

  function tick(now: number): void {
    frame = 0;
    const dt = before ? Math.min(64, now - before) : 16;
    if (easing) {
      const t = easing.ms <= 0 ? 1 : clamp((now - easing.start) / easing.ms, 0, 1);
      const e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      yaw = easing.fromYaw + easing.byYaw * e;
      pitch = easing.fromPitch + easing.byPitch * e;
      if (t >= 1) easing = null;
    } else if (glide) {
      yaw += glide.yaw * dt;
      pitch += glide.pitch * dt;
      const keep = Math.exp(-dt / 240);
      glide.yaw *= keep;
      glide.pitch *= keep;
      if (Math.hypot(glide.yaw, glide.pitch) < 0.004) glide = null;
    }
    render();
    if (easing || glide) {
      before = now;
      invalidate();
    } else before = 0;
  }

  function render(): void {
    if (destroyed) return;
    fit();
    draw();
    const v = view();
    listeners.forEach((cb) => cb(v));
  }

  function settle(): void {
    easing = null;
    glide = null;
  }

  function lookAt(toYaw: number, toPitch: number, ms?: number, anchor = { x: 0.5, y: 0.5 }): void {
    fit();
    const to = aim(toYaw, toPitch, anchor);
    const byYaw = wraps ? turn(to.yaw - yaw) : to.yaw - yaw;
    const byPitch = to.pitch - pitch;
    glide = null;
    const time = still ? 0 : (ms ?? clamp(320 + Math.hypot(byYaw, byPitch) * 7, 380, 1100));
    easing = { fromYaw: yaw, fromPitch: pitch, byYaw, byPitch, start: performance.now(), ms: time };
    if (time <= 0) {
      yaw += byYaw;
      pitch += byPitch;
      easing = null;
      render();
    } else invalidate();
  }

  // ---- size ----
  function measure(): void {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    width = w;
    height = h;
    if (mode === 'webgl') {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const pw = Math.max(1, Math.round(w * ratio));
      const ph = Math.max(1, Math.round(h * ratio));
      // Setting a canvas's size clears it, so it is only done when the size has really changed, and it is redrawn at once.
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
    }
    render();
  }
  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
  observer?.observe(canvas);
  window.addEventListener('resize', measure);
  window.addEventListener('orientationchange', measure);

  // ---- looking: drag, pinch, wheel, keys ----
  const pointers = new Map<number, { x: number; y: number }>();
  let spread = 0;
  let lastMove = 0;
  let speed = { yaw: 0, pitch: 0 };

  /** Degrees turned per pixel dragged, so the picture stays under the finger. */
  const perPixel = () => (mode === 'webgl' ? (2 * ay) / height / RAD : 1 / ppd);
  const apart = () => {
    const [a, b] = [...pointers.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };

  function onDown(e: PointerEvent): void {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      /* a pointer that has already gone cannot be captured */
    }
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    settle();
    speed = { yaw: 0, pitch: 0 };
    lastMove = e.timeStamp;
    if (pointers.size === 2) spread = apart();
  }

  function onMove(e: PointerEvent): void {
    const was = pointers.get(e.pointerId);
    if (!was) return;
    const now = { x: e.clientX, y: e.clientY };
    pointers.set(e.pointerId, now);
    if (pointers.size === 1) {
      const k = perPixel();
      // Looking steeply up or down, a sideways drag has to turn further to keep up with the finger.
      const byYaw = (-(now.x - was.x) * k) / Math.max(0.5, Math.cos(pitch * RAD));
      const byPitch = (now.y - was.y) * k;
      yaw += byYaw;
      pitch += byPitch;
      const dt = Math.max(1, e.timeStamp - lastMove);
      speed = { yaw: speed.yaw * 0.4 + (byYaw / dt) * 0.6, pitch: speed.pitch * 0.4 + (byPitch / dt) * 0.6 };
      lastMove = e.timeStamp;
      invalidate();
    } else if (pointers.size === 2) {
      const d = apart();
      if (spread > 0 && d > 0) zoom *= d / spread;
      spread = d;
      invalidate();
    }
  }

  function onUp(e: PointerEvent): void {
    if (!pointers.delete(e.pointerId)) return;
    if (pointers.size === 0) {
      // Let go while moving, the view carries on a little and comes to rest.
      if (!still && e.type === 'pointerup' && e.timeStamp - lastMove < 90 && Math.hypot(speed.yaw, speed.pitch) > 0.03) {
        glide = { yaw: clamp(speed.yaw, -0.45, 0.45), pitch: clamp(speed.pitch, -0.45, 0.45) };
        invalidate();
      }
    } else speed = { yaw: 0, pitch: 0 }; // one finger of a pinch lifted: the other carries on from where it is
  }

  function onWheel(e: WheelEvent): void {
    e.preventDefault();
    settle();
    // A trackpad pinch arrives as a wheel event with the control key set, in much smaller steps.
    zoom *= Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0012));
    invalidate();
  }

  function onKey(e: KeyboardEvent): void {
    const v = view();
    const step = v.hfov / 6;
    const move = (byYaw: number, byPitch: number) => {
      e.preventDefault();
      glide = null;
      if (still) {
        yaw += byYaw;
        pitch += byPitch;
        return render();
      }
      easing = { fromYaw: yaw, fromPitch: pitch, byYaw, byPitch, start: performance.now(), ms: 180 };
      invalidate();
    };
    if (e.key === 'ArrowLeft') move(-step, 0);
    else if (e.key === 'ArrowRight') move(step, 0);
    else if (e.key === 'ArrowUp') move(0, step / 2);
    else if (e.key === 'ArrowDown') move(0, -step / 2);
    else if (e.key === '+' || e.key === '=') zoomBy(1.2);
    else if (e.key === '-' || e.key === '_') zoomBy(1 / 1.2);
  }

  function zoomBy(factor: number): void {
    if (!(factor > 0)) return;
    zoom *= factor;
    invalidate();
  }

  canvas.style.touchAction = 'none'; // a drag looks around; it never scrolls or stretches the page
  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);
  canvas.addEventListener('wheel', onWheel, { passive: false });
  canvas.addEventListener('keydown', onKey);

  // ---- tilt to look ----
  // The way the back of the phone is facing, as a yaw and a pitch. Each reading
  // moves the view by however far the phone has turned since the last one, so
  // dragging and tilting can be mixed and the view never jumps when tilting starts.
  let tilting = false;
  let held: { yaw: number; pitch: number } | null = null;
  let firstReading: ((ok: boolean) => void) | null = null;

  function onOrientation(e: DeviceOrientationEvent): void {
    if (e.alpha == null || e.beta == null || e.gamma == null) return;
    const a = e.alpha * RAD;
    const b = e.beta * RAD;
    const g = e.gamma * RAD;
    // The direction the back of the device points, in the world: east, north, up.
    const east = -Math.sin(g) * Math.cos(a) - Math.cos(g) * Math.sin(b) * Math.sin(a);
    const north = -Math.sin(g) * Math.sin(a) + Math.cos(g) * Math.sin(b) * Math.cos(a);
    const up = -Math.cos(g) * Math.cos(b);
    const now = { yaw: Math.atan2(east, north) / RAD, pitch: Math.asin(clamp(up, -1, 1)) / RAD };
    firstReading?.(true);
    firstReading = null;
    if (!held) return void (held = now);
    // Pointing nearly straight up or down, the compass bearing means nothing; only the pitch is followed.
    const steep = Math.abs(up) > 0.97;
    // A little smoothing takes the tremble out of a hand-held phone.
    const next = { yaw: steep ? held.yaw : held.yaw + turn(now.yaw - held.yaw) * 0.5, pitch: held.pitch + (now.pitch - held.pitch) * 0.5 };
    const byYaw = turn(next.yaw - held.yaw);
    const byPitch = next.pitch - held.pitch;
    held = next;
    if (easing || pointers.size > 0) return; // a camera move or a drag in progress wins
    if (Math.abs(byYaw) < 0.01 && Math.abs(byPitch) < 0.01) return;
    glide = null;
    yaw += byYaw;
    pitch += byPitch;
    invalidate();
  }

  function stopTilt(): void {
    tilting = false;
    held = null;
    firstReading?.(false);
    firstReading = null;
    window.removeEventListener('deviceorientation', onOrientation);
  }

  async function tilt(on: boolean): Promise<boolean> {
    if (!on || destroyed) {
      stopTilt();
      return false;
    }
    if (tilting) return true;
    const api = (window as { DeviceOrientationEvent?: DeviceOrientationStatic }).DeviceOrientationEvent;
    if (!api) return false;
    if (typeof api.requestPermission === 'function') {
      try {
        if ((await api.requestPermission()) !== 'granted') return false;
      } catch {
        return false;
      }
    }
    if (destroyed) return false;
    tilting = true;
    held = null;
    window.addEventListener('deviceorientation', onOrientation);
    // A device with no sensor never sends a reading; give up quietly if none comes.
    const ok = await new Promise<boolean>((resolve) => {
      firstReading = resolve;
      setTimeout(() => resolve(false), 1500);
    });
    firstReading = null;
    if (!ok) stopTilt();
    return ok && tilting;
  }

  // ---- losing and regaining the graphics context (a phone does this when memory is short) ----
  function onLost(e: Event): void {
    e.preventDefault();
    lost = true;
  }
  function onRestored(): void {
    lost = false;
    if (setup()) {
      upload();
      render();
    }
  }
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', onRestored);

  // ---- start ----
  mode = options.webgl !== false && setup() ? 'webgl' : 'flat';
  if (mode === 'flat') {
    canvas.style.backgroundRepeat = wraps ? 'repeat-x' : 'no-repeat';
    canvas.style.backgroundColor = '#000';
  }
  const ready = new Promise<void>((resolve, reject) => {
    image.onload = () => {
      if (destroyed) return resolve();
      loaded = true;
      if (mode === 'webgl') {
        try {
          upload();
        } catch (err) {
          console.warn('[pano] the picture could not be handed to WebGL.', err);
        }
      } else canvas.style.backgroundImage = `url("${image.src}")`;
      render();
      resolve();
    };
    image.onerror = () => reject(new Error('The picture of the scene could not be loaded.'));
  });
  ready.catch(() => undefined); // a caller that does not listen should not see an unhandled rejection
  image.decoding = 'async';
  image.src = options.src;
  measure();

  return {
    mode,
    ready,
    view() {
      fit();
      return view();
    },
    lookAt,
    project(atYaw, atPitch) {
      return project(atYaw, atPitch);
    },
    onChange(cb) {
      listeners.add(cb);
      return () => void listeners.delete(cb);
    },
    zoomBy,
    tilt,
    render,
    destroy() {
      if (destroyed) return;
      destroyed = true;
      cancelAnimationFrame(frame);
      stopTilt();
      settle();
      listeners.clear();
      observer?.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('orientationchange', measure);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('keydown', onKey);
      canvas.removeEventListener('webglcontextlost', onLost);
      canvas.removeEventListener('webglcontextrestored', onRestored);
      image.onload = null;
      image.onerror = null;
      // The context itself is left alone: a canvas keeps the one it was given, and the next viewer on it will reuse it.
      if (gl && !lost) {
        gl.deleteTexture(texture);
        gl.deleteProgram(program);
        gl.deleteBuffer(buffer);
      }
      if (mode === 'flat') canvas.style.backgroundImage = '';
    },
  };
}
