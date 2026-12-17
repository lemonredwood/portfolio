/**
 * The portrait, redrawn with WebGL so the face can turn towards a point.
 *
 * A flat picture has no depth, so the fragment shader supplies one: a dome
 * for the head, a bump where the glasses and nose stand out, a smaller bump
 * on each eye (so the eyes lead the turn) and a low dome for the shoulders.
 * Nearer parts slide further towards the gaze than farther ones, which reads
 * as the head turning. The shapes are fractions of `content/portrait.jpg`
 * (640 × 640); if that picture changes, re-measure them.
 */

const VERTEX = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  // Image coordinates: (0, 0) top left, (1, 1) bottom right.
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`;

const FRAGMENT = `
precision mediump float;
uniform sampler2D uImage;
uniform vec2 uLook;
varying vec2 vUv;

float dome(vec2 p, vec2 centre, vec2 radius) {
  vec2 d = (p - centre) / radius;
  return sqrt(max(0.0, 1.0 - dot(d, d)));
}

float bump(vec2 p, vec2 centre, float radius) {
  vec2 d = (p - centre) / radius;
  return exp(-dot(d, d));
}

void main() {
  // Zoomed in a little, as the plain picture is, so no edge ever shows.
  vec2 uv = (vUv - 0.5) / 1.08 + 0.5;

  float head = dome(uv, vec2(0.494, 0.37), vec2(0.29, 0.31))
    + 0.3 * bump(uv, vec2(0.445, 0.47), 0.15);
  float eyes = 0.7 * (bump(uv, vec2(0.356, 0.444), 0.045) + bump(uv, vec2(0.536, 0.443), 0.045));
  float body = 0.4 * dome(uv, vec2(0.5, 1.12), vec2(0.55, 0.47));
  float depth = max(head + eyes, body);

  // The background (depth 0) drifts slightly the other way.
  vec2 shift = uLook * vec2(0.04, 0.03) * (depth - 0.15);
  gl_FragColor = texture2D(uImage, uv - shift);
}
`;

export type Look = {
  /** Match the canvas to its on-screen size (device pixels, at most 2×). */
  resize(): void;
  /** Draw the face turned towards (x, y), each from -1 to 1 (y down). */
  draw(x: number, y: number): void;
  /** Free the GPU context. */
  dispose(): void;
};

function compile(gl: WebGLRenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  return gl.getShaderParameter(shader, gl.COMPILE_STATUS) ? shader : null;
}

/** Set up the warp on `canvas`, or return null where WebGL isn't available. */
export function createLook(canvas: HTMLCanvasElement, image: HTMLImageElement): Look | null {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
  if (!gl) return null;

  const vertex = compile(gl, gl.VERTEX_SHADER, VERTEX);
  const fragment = compile(gl, gl.FRAGMENT_SHADER, FRAGMENT);
  const program = gl.createProgram();
  if (!vertex || !fragment || !program) return null;
  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  // One triangle that covers the whole canvas.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "aPos");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
  const look = gl.getUniformLocation(program, "uLook");

  return {
    resize() {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
    },
    draw(x, y) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(look, x, y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}
