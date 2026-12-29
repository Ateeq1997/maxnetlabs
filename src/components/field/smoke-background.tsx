"use client";

import * as React from "react";

import { getExperience } from "@/lib/experience-store";
import { startWhenIdle } from "@/lib/start-when-idle";

const VERTEX = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`;

// Domain-warped fractal noise: slow, dark smoke with a faint warm
// (gold) tint on the near-black background.
const FRAGMENT = `
precision mediump float;
uniform vec2 r;
uniform float t;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; }
  return v;
}
void main() {
  vec2 uv = gl_FragCoord.xy / r.xy;
  vec2 p = (gl_FragCoord.xy - 0.5 * r.xy) / r.y * 1.6;
  float s = t * 0.025;
  vec2 q = vec2(fbm(p + s), fbm(p + vec2(5.2, 1.3) - s));
  vec2 w = vec2(fbm(p + 3.0 * q + vec2(1.7, 9.2) + s * 1.3), fbm(p + 3.0 * q + vec2(8.3, 2.8) - s));
  float f = fbm(p + 2.5 * w);

  vec3 ink = vec3(0.026, 0.025, 0.034);
  vec3 haze = vec3(0.105, 0.100, 0.098);
  vec3 gold = vec3(0.150, 0.112, 0.045);
  vec3 col = mix(ink, haze, smoothstep(0.35, 0.95, f));
  col = mix(col, gold, smoothstep(0.45, 1.0, w.x) * 0.55);
  col += vec3(0.07, 0.06, 0.04) * pow(f, 4.0);

  // Vignette.
  float v = smoothstep(1.25, 0.25, length(uv - 0.5) * 1.6);
  col *= mix(0.55, 1.0, v);
  gl_FragColor = vec4(col, 1.0);
}
`;

/** Starts the animation loop with a compiled program; returns its cleanup. */
function play(canvas: HTMLCanvasElement, gl: WebGLRenderingContext, program: WebGLProgram): void | (() => void) {
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
  const uRes = gl.getUniformLocation(program, "r");
  const uTime = gl.getUniformLocation(program, "t");

  // Phones get fewer pixels to shade; the smoke is too soft to show it.
  const SCALE = window.matchMedia("(max-width: 767px)").matches ? 0.25 : 0.4;
  const resize = () => {
    canvas.width = Math.max(1, Math.round(window.innerWidth * SCALE));
    canvas.height = Math.max(1, Math.round(window.innerHeight * SCALE));
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(uRes, canvas.width, canvas.height);
  };
  resize();
  window.addEventListener("resize", resize);

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = performance.now() - 40_000;
  let raf = 0;
  let last = 0;
  const draw = (now: number) => {
    raf = requestAnimationFrame(draw);
    // ~30fps is plenty for slow smoke.
    // Nothing to see while the home intro covers the page.
    if (now - last < 33 || getExperience().phase === "intro") return;
    last = now;
    gl.uniform1f(uTime, (now - start) / 1000);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  };

  if (reduced) {
    gl.uniform1f(uTime, 40);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  } else {
    raf = requestAnimationFrame(draw);
  }
  canvas.dataset.ready = "true";

  const onVisibility = () => {
    cancelAnimationFrame(raf);
    if (!document.hidden && !reduced) raf = requestAnimationFrame(draw);
  };
  document.addEventListener("visibilitychange", onVisibility);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener("resize", resize);
    document.removeEventListener("visibilitychange", onVisibility);
  };
}

/**
 * Fixed, full-screen animated smoke behind every page. Renders at a reduced
 * resolution (it is soft anyway), pauses when the tab is hidden, and draws a
 * single still frame for reduced-motion visitors. Falls back to the plain
 * ink background when WebGL is unavailable.
 */
function SmokeBackground() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => startWhenIdle(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;

    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT));
    gl.linkProgram(program);

    // Asking for the result too early freezes the page until the graphics
    // driver has compiled the shader, so wait for it to finish by itself.
    const parallel = gl.getExtension("KHR_parallel_shader_compile");
    let compileTimer = 0;
    let stop: void | (() => void);
    const whenLinked = () => {
      if (parallel && !gl.isContextLost() && !gl.getProgramParameter(program, parallel.COMPLETION_STATUS_KHR)) {
        compileTimer = window.setTimeout(whenLinked, 50);
        return;
      }
      stop = play(canvas, gl, program);
    };
    whenLinked();

    return () => {
      window.clearTimeout(compileTimer);
      stop?.();
    };
  }), []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[-2] size-full opacity-0 transition-opacity duration-1000 data-[ready=true]:opacity-100 print:hidden"
    />
  );
}

export { SmokeBackground };
