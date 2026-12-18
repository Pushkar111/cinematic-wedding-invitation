import { optics } from "./optics";

export type Plates = Record<
  "rain" | "island" | "sky" | "diya",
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
    (["rain", "sky", "island"] as const).forEach((key, i) => {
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

// Cache feathered edges once so the mobile artwork can dissolve into the
// panoramic horizon on wide windows, even when a GL context has been lost.
function feather(image: HTMLImageElement, top: boolean) {
  const canvas = document.createElement("canvas");
  canvas.width = image.naturalWidth;
  canvas.height = image.naturalHeight;
  const c = canvas.getContext("2d");
  if (!c) return image;
  c.drawImage(image, 0, 0);
  c.globalCompositeOperation = "destination-in";
  const horizontal = c.createLinearGradient(0, 0, canvas.width, 0);
  horizontal.addColorStop(0, "transparent");
  horizontal.addColorStop(0.118, "black");
  horizontal.addColorStop(0.882, "black");
  horizontal.addColorStop(1, "transparent");
  c.fillStyle = horizontal;
  c.fillRect(0, 0, canvas.width, canvas.height);
  if (top) {
    const sky = c.createLinearGradient(0, 0, 0, canvas.height * 0.14);
    sky.addColorStop(0, "transparent");
    sky.addColorStop(1, "black");
    c.fillStyle = sky;
    c.fillRect(0, 0, canvas.width, canvas.height);
  }
  return canvas;
}

export function makeLake(art: Plates) {
  const rain = feather(art.rain, false),
    island = feather(art.island, true);
  return function simpleLake(
    c: CanvasRenderingContext2D,
    { aspect, shot, steer, time }: Frame,
  ) {
    const passage = smooth((shot - 1.25) / 2.45),
      hold = smooth(shot / 1.35);
    const approach = smooth((shot - 2.8) / 8);
    const bank = Math.sin(approach * 6.28) * Math.sin(approach * 3.14);
    const crest =
      smooth((shot - 1.68) / 1.25) * (1 - smooth((shot - 2.93) / 1.49));
    const size =
      (0.35 + 0.195 * passage) / (1 - 0.68 * approach) / (1 - 0.56 * crest);
    const w = Math.max(1.78, aspect);
    const horizon =
      0.53 - 0.08 * passage + 0.148 * approach + 0.028 * bank - 0.148 * crest;
    c.drawImage(art.sky, -w / 2, 0, w, 1.046);
    c.save();
    if (passage < 1) {
      const s = 1 + hold * 0.18 + passage * 0.8;
      c.drawImage(rain, -s * 0.23685, 0.465 * (1 - s), s * 0.4737, s);
      if (shot === 0) {
        c.restore();
        return;
      }
      c.beginPath();
      c.ellipse(
        steer * 0.016,
        0.465,
        0.156 * s + passage * aspect,
        0.156 * s + passage * 0.62,
        0,
        0,
        Math.PI * 2,
      );
      c.clip();
      c.globalAlpha = smooth(shot);
    }
    c.save();
    c.translate(steer * 0.048 + 0.023 * bank, horizon);
    c.rotate(0.049 * bank + 0.016 * steer);
    // Register both shores, extending the last water line below the matte.
    c.drawImage(art.sky, -w * 0.65, -0.764, w * 1.3, 1.04);
    c.drawImage(
      art.sky,
      0,
      650,
      art.sky.naturalWidth,
      50,
      -w * 0.65,
      0.275,
      w * 1.3,
      0.62,
    );
    c.scale(size, size);
    c.drawImage(island, -0.917, -0.702, 1.777, 1);
    for (
      let row = 0;
      row < 31 && horizon + (0.297 + row * 0.036) * size < 1.05;
      row++
    ) {
      c.drawImage(
        island,
        0,
        810 + 76 * Math.sin(row * 0.5),
        1672,
        32,
        -0.917 + 0.006 * Math.sin(row + time * 3),
        0.297 + row * 0.036,
        1.777,
        0.038,
      );
    }
    c.restore();
    if (crest) {
      c.translate(0, 1.89 * smooth((shot - 1.9) / 2.1) - 0.38);
      c.rotate(-0.415);
      const film = c.createLinearGradient(0, -0.04, 0, 0.2);
      film.addColorStop(0, "#bcffff9c");
      film.addColorStop(0.4, "#51acd55e");
      film.addColorStop(1, "#002a4999");
      c.beginPath();
      for (let x = -w; x <= w; x += 0.012) {
        const surface =
          0.043 * Math.sin(13 * x + shot * 3) +
          0.011 * Math.cos(23 * x - shot * 4);
        c.lineTo(x, surface);
      }
      c.globalAlpha = crest;
      c.strokeStyle = "#f3feff";
      c.shadowColor = "#bde9ff";
      c.shadowBlur = 14;
      c.lineWidth = 0.004;
      c.stroke();
      c.shadowBlur = 0;
      c.lineTo(w, 3);
      c.lineTo(-w, 3);
      c.fillStyle = film;
      c.fill();
    }
    c.restore();
  };
}
