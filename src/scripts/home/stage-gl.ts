/*
 * The living painting behind the stage: the picture, softly blurred toward
 * its edges, with a slow drift of light across its bright passages. WebGL 1,
 * one quad, DPR at most 1.5; paused off-screen and in a hidden tab; the
 * still <img> underneath is the fallback and the reduced-motion state.
 */
import { $, reduced } from '@/src/scripts/motion'

const VS = 'attribute vec2 p; varying vec2 vUv; void main(){ vUv = p*.5+.5; gl_Position = vec4(p,0.,1.); }'

const FS = `precision mediump float;
varying vec2 vUv;
uniform sampler2D uTex; uniform vec2 uRes; uniform vec2 uImg; uniform float uTime;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); vec2 u=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x), mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),u.x), u.y); }
float ridged(vec2 p){ float s=0., a=.55;
  for(int i=0;i<5;i++){ float n=1.-abs(noise(p)*2.-1.); s+=n*n*a; p=mat2(1.6,1.2,-1.2,1.6)*p+vec2(3.1,1.7); a*=.5; }
  return s; }
void main(){
  float rs=uRes.x/uRes.y, ri=uImg.x/uImg.y;
  vec2 s = rs>ri ? vec2(1., ri/rs) : vec2(rs/ri, 1.);
  vec2 pos = vec2(.5, .42);
  vec2 t = vUv*s + (1.-s)*pos;
  float tm = uTime;
  vec2 w = vec2(noise(t*5.+vec2(tm*.04,0.)), noise(t*5.+vec2(5.2,tm*.04)))-.5;
  t += w*.0014;
  float edge = smoothstep(.62,1.,length((vUv-.5)*vec2(1.,1.2))*1.3);
  vec2 rr = (.6+edge*3.)/uRes*s;
  vec3 c = texture2D(uTex,t).rgb*.2;
  for(int i=0;i<8;i++){ float a=float(i)*.785398; c += texture2D(uTex, t+vec2(cos(a),sin(a))*rr).rgb*.1; }
  float lum = dot(c, vec3(.299,.587,.114));
  float cl = ridged(t*vec2(2.2,3.1)+vec2(tm*.035,-tm*.024));
  float cl2 = ridged(t*vec2(1.2,1.7)-vec2(tm*.02,tm*.015));
  float shape = smoothstep(.55,1.05,cl*.62+cl2*.62);
  float bright = smoothstep(.36,.8,lum);
  c += vec3(1.,.94,.82)*bright*shape*.34;
  float l2 = dot(c, vec3(.299,.587,.114));
  c = mix(vec3(l2), c, .86);
  c *= mix(.9,.72,edge);
  gl_FragColor = vec4(c,1.);
}`

function start() {
  const stage = $('#stage')
  const cv = $<HTMLCanvasElement>('#stage-gl')
  const img = $<HTMLImageElement>('.stage__img')
  if (reduced || !stage || !cv || !img) return
  const gl = cv.getContext('webgl', {
    antialias: false,
    alpha: false,
    premultipliedAlpha: false,
    powerPreference: 'low-power',
  })
  if (!gl) return

  const shader = (type: number, src: string) => {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) ?? 'shader')
    return s
  }
  const prog = gl.createProgram()!
  try {
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VS))
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FS))
    gl.linkProgram(prog)
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('link')
  } catch {
    return
  }
  gl.useProgram(prog)
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(prog, 'p')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
  const uRes = gl.getUniformLocation(prog, 'uRes')
  const uImg = gl.getUniformLocation(prog, 'uImg')
  const uTime = gl.getUniformLocation(prog, 'uTime')

  let ready = false
  let running = false
  let vis = false
  let raf = 0
  let t0 = 0
  let time = Math.random() * 40
  let drawn = false

  const resize = () => {
    const dpr = Math.min(devicePixelRatio || 1, 1.5)
    const w = Math.round(stage.clientWidth * dpr)
    const h = Math.round(stage.clientHeight * dpr)
    if (cv.width !== w || cv.height !== h) {
      cv.width = w
      cv.height = h
      gl.viewport(0, 0, w, h)
    }
    gl.uniform2f(uRes, w, h)
  }

  const draw = (now: number) => {
    if (!running) return
    time += Math.min(0.05, (now - t0) / 1000)
    t0 = now
    gl.uniform1f(uTime, time)
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
    if (!drawn) {
      drawn = true
      cv.classList.add('ready')
    }
    raf = requestAnimationFrame(draw)
  }

  const kick = () => {
    const should = ready && vis && !document.hidden && !stage.hasAttribute('data-paused')
    if (should && !running) {
      running = true
      t0 = performance.now()
      raf = requestAnimationFrame(draw)
    }
    if (!should && running) {
      running = false
      cancelAnimationFrame(raf)
    }
  }

  const load = () => {
    const tex = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, tex)
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
    gl.uniform2f(uImg, img.naturalWidth, img.naturalHeight)
    ready = true
    resize()
    kick()
  }

  const loaded =
    img.complete && img.naturalWidth
      ? Promise.resolve()
      : img.decode().catch(() => new Promise((r) => img.addEventListener('load', r, { once: true })))
  loaded.then(load)

  new IntersectionObserver(
    ([e]) => {
      vis = e.isIntersecting
      kick()
    },
    { rootMargin: '80px' },
  ).observe(stage)
  stage.addEventListener('playbackchange', kick)
  document.addEventListener('visibilitychange', kick)
  let rzT = 0
  addEventListener('resize', () => {
    clearTimeout(rzT)
    rzT = window.setTimeout(() => ready && resize(), 120)
  })
}

/* Wait for the demonstration to approach the viewport before decoding
   the painting and compiling its shader. */
const stage = $('#stage')
if (stage && !reduced) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return
    observer.disconnect()
    start()
  }, { rootMargin: '300px' })
  observer.observe(stage)
}
