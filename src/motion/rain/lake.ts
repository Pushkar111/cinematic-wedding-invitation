import { optics } from "./optics";

export type Plates = Record<
  | "lake"
  | "tree"
  | "sky"
  | "diya"
  | "tea"
  | "court"
  | "lamp"
  | "gate"
  | "organza"
  | "pair"
  | "bougainvillea",
  HTMLImageElement
>;
export type Frame = {
  shot: number;
  time: number;
  steer: number;
  aspect: number;
};
export const smooth = (n: number) => {
  const x = Math.min(1, Math.max(0, n));
  return x * x * (3 - 2 * x);
};

const vertex = `attribute vec2 p;
varying vec2 uv;
void main(){
  uv=vec2(.5+.5*p.x,.5-.5*p.y);
  gl_Position=vec4(p,0.,1.);
}`;

// One full-screen triangle. No intermediate framebuffers or simulation textures.
export function lens(canvas: HTMLCanvasElement, art: Plates) {
  const gl = canvas.getContext("webgl", {
    alpha: false,
    depth: false,
    antialias: false,
    stencil: false,
  });
  if (!gl) return;
  const program = gl.createProgram();
  if (!program) return;
  const textures: WebGLTexture[] = [];
  const plane = gl.createBuffer();
  const release = () => {
    gl.useProgram(null);
    gl.deleteProgram(program);
    gl.deleteBuffer(plane);
    textures.forEach((t) => gl.deleteTexture(t));
  };
  try {
    for (const [type, src] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, optics],
    ] as const) {
      const stage = gl.createShader(type);
      if (!stage) throw Error("No shader");
      gl.shaderSource(stage, src);
      gl.compileShader(stage);
      gl.attachShader(program, stage);
      gl.deleteShader(stage);
    }
    gl.bindAttribLocation(program, 0, "p");
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw Error("Unsupported lens");
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, plane);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    (["sky", "lake"] as const).forEach((key, i) => {
      const texture = gl.createTexture();
      if (!texture) throw Error("Missing surface");
      textures.push(texture);
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        art[key],
      );
      gl.uniform1i(gl.getUniformLocation(program, key), i);
    });
    if (gl.getError() !== gl.NO_ERROR) throw Error("Texture upload failed");
    const uniforms = (["shot", "time", "steer", "aspect"] as const).map(
      (name) => ({ name, location: gl.getUniformLocation(program, name) }),
    );
    return {
      release,
      draw(frame: Frame) {
        gl.viewport(0, 0, canvas.width, canvas.height);
        for (const u of uniforms) gl.uniform1f(u.location, frame[u.name]);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      },
    };
  } catch {
    release();
  }
}

export type Paint = CanvasRenderingContext2D;
export const ease = (start: number, end: number, t: number) =>
  smooth((t - start) / (end - start));
export function opening(
  c: Paint,
  art: Plates,
  { aspect, shot, time, steer }: Frame,
) {
  const w = Math.max(1.78, aspect),
    h = ease(0, 1.35, shot),
    d = ease(1.25, 3.75, shot);
  c.drawImage(art.sky, -w / 2, 0, w, 1);
  const r = (0.172 + 0.041 * h + 0.195 * d) / (1 - 0.97 * d),
    x = steer * 0.019 - 0.34 * d,
    y = 0.465 + 0.003 * Math.sin(time * 1.46) - 0.023 * h + 0.43 * d;
  c.save();
  c.beginPath();
  c.ellipse(x, y, r, r / (0.986 - 0.13 * h + 0.115 * d), 0, 0, Math.PI * 2);
  c.clip();
  const z = 0.4 + 0.6 * d;
  c.drawImage(art.lake, (-w * z) / 2, 0.5 - 0.075 * d - 0.646 * z, w * z, z);
  const gradient = c.createRadialGradient(x, y, r * 0.77, x, y, r);
  gradient.addColorStop(0, "transparent");
  gradient.addColorStop(0.78, "#04102266");
  gradient.addColorStop(1, "#eddabeac");
  c.fillStyle = gradient;
  c.fillRect(-w, 0, 2 * w, 1);
  c.strokeStyle = "#edf1f7b0";
  c.lineWidth = 0.004;
  c.stroke();
  c.restore();
  const wave = ease(2.12, 3.6, shot);
  if (wave > 0 && wave < 1) {
    c.save();
    c.translate(0, 2.25 * wave - 0.62);
    c.rotate(-0.415);
    c.beginPath();
    for (let u = -w; u < w; u += 0.01)
      c.lineTo(u, 0.032 * Math.sin(u * 15 + time) + 0.023 * Math.sin(29 * u));
    c.lineWidth = 0.003;
    c.strokeStyle = "#ffefcd";
    c.stroke();
    c.lineTo(w, 3);
    c.lineTo(-w, 3);
    c.fillStyle = "#00436157";
    c.fill();
    c.restore();
  }
}
