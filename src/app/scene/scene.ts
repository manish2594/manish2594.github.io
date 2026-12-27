import { Component, ElementRef, NgZone, afterNextRender, inject, viewChild, OnDestroy } from '@angular/core';

/**
 * The 3D stack of glass layers behind the hero and the skills tour, in plain WebGL.
 * It turns slowly in the hero, can be dragged, and comes apart layer by layer
 * as the visitor scrolls through the skills. It pauses when off screen and stays
 * still for people who turn off motion.
 */
@Component({
  selector: 'app-scene',
  template: `<canvas #gl id="gl" aria-hidden="true"></canvas>
    <div #tags id="tags" aria-hidden="true"></div>`,
})
export class Scene implements OnDestroy {
  private canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('gl');
  private tagBox = viewChild.required<ElementRef<HTMLDivElement>>('tags');
  private cleanup: (() => void)[] = [];

  constructor() {
    const zone = inject(NgZone);
    afterNextRender(() => zone.runOutsideAngular(() => this.start()));
  }

  ngOnDestroy() {
    this.cleanup.forEach((f) => f());
  }

  private on<K extends keyof WindowEventMap>(
    t: Window | HTMLElement | MediaQueryList,
    name: K | string,
    fn: (e: any) => void,
    opts?: AddEventListenerOptions,
  ) {
    t.addEventListener(name, fn, opts);
    this.cleanup.push(() => t.removeEventListener(name, fn, opts));
  }

  private start() {
    const HEAD = 61;
    const cv = this.canvas().nativeElement;
    const tagBox = this.tagBox().nativeElement;
    const hero = document.getElementById('top')!;
    const tour = document.getElementById('skills')!;
    const steps = [...tour.querySelectorAll<HTMLElement>('.step')];
    const calm = matchMedia('(prefers-reduced-motion: reduce)');
    const gl = cv.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: false });

    const LAY = [
      { n: 'Interface', c: [0.655, 0.545, 0.98], b: [[-0.1, -1.02, 2.3, 0.3, 0.1], [-0.88, 0.1, 0.74, 1.5, 0.16], [0.32, -0.36, 1.36, 0.6, 0.3], [-0.02, 0.5, 0.66, 0.66, 0.16], [0.72, 0.5, 0.62, 0.66, 0.46]] },
      { n: 'Services', c: [0.48, 0.69, 1], b: [[-0.95, -0.7, 0.5, 0.5, 0.42], [0, -0.7, 0.5, 0.5, 0.62], [0.95, -0.7, 0.5, 0.5, 0.42], [-0.95, 0.5, 0.5, 0.9, 0.24], [0, 0.5, 0.5, 0.9, 0.24], [0.95, 0.5, 0.5, 0.9, 0.24]] },
      { n: 'Intelligence', c: [0.86, 0.6, 1], b: [[0, 0, 0.84, 0.84, 0.62], [-1.05, -1.05, 0.36, 0.36, 0.3], [1.05, -1.05, 0.36, 0.36, 0.3], [-1.05, 1.05, 0.36, 0.36, 0.3], [1.05, 1.05, 0.36, 0.36, 0.3], [0, -1.08, 0.26, 0.26, 0.2], [0, 1.08, 0.26, 0.26, 0.2], [-1.08, 0, 0.26, 0.26, 0.2], [1.08, 0, 0.26, 0.26, 0.2]] },
      { n: 'Data', c: [0.42, 0.52, 1], b: [[-0.8, -0.72, 0.9, 0.7, 0.14], [-0.8, -0.72, 0.9, 0.7, 0.14, 0.18], [-0.8, -0.72, 0.9, 0.7, 0.14, 0.36], [0.62, -0.72, 1.1, 0.7, 0.14], [0.62, -0.72, 1.1, 0.7, 0.14, 0.18], [0, 0.62, 2.3, 0.8, 0.16]] },
    ];

    const tags = LAY.map((l) => {
      const s = document.createElement('span') as HTMLSpanElement & { w?: number };
      s.textContent = l.n;
      s.style.color = `rgb(${l.c.map((v) => Math.round(140 + v * 115))})`;
      tagBox.append(s);
      return s;
    });

    const fallback = () => {
      cv.hidden = true;
      tagBox.hidden = true;
      hero.classList.add('no-gl');
      tour.classList.add('no-gl');
    };
    if (!gl) return fallback();

    const V = `uniform vec4 uR;uniform vec4 uV;uniform vec2 uH;uniform float uT;
vec3 rot(vec3 w){w=vec3(uR.x*w.x+uR.y*w.z,w.y,-uR.y*w.x+uR.x*w.z);return vec3(w.x,uR.z*w.y-uR.w*w.z,uR.w*w.y+uR.z*w.z);}
vec4 prj(vec3 w){w.y-=uT;vec3 p=rot(w);p.z-=9.;return vec4(p.x*uV.x+uH.x*-p.z,p.y*uV.y+uH.y*-p.z,p.z*-1.0202-.4040,-p.z);}`;

    const mk = (v: string, f: string) => {
      const p = gl.createProgram()!;
      for (const [t, s] of [
        [gl.VERTEX_SHADER, 'precision highp float;' + V + v],
        [gl.FRAGMENT_SHADER, 'precision highp float;' + f],
      ] as [number, string][]) {
        const h = gl.createShader(t)!;
        gl.shaderSource(h, s);
        gl.compileShader(h);
        if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(h));
        gl.attachShader(p, h);
      }
      gl.linkProgram(p);
      const u: Record<string, WebGLUniformLocation | null> = {};
      for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
        const n = gl.getActiveUniform(p, i)!.name;
        u[n] = gl.getUniformLocation(p, n);
      }
      return { p, u };
    };

    const A = mk(
      `attribute vec3 aP,aN;uniform vec3 uS,uO;varying vec3 vL,vN,vR;varying float vD;void main(){vL=aP*uS;vN=aN;vR=rot(aN);gl_Position=prj(vL+uO);vD=gl_Position.w;}`,
      `uniform vec3 uS,uC;uniform float uA,uK;varying vec3 vL,vN,vR;varying float vD;void main(){vec3 q=uS*.5-abs(vL)+abs(vN)*9.;float e=min(q.x,min(q.y,q.z));float ln=1.-smoothstep(.006,.026,e);float gw=exp(-e*7.)*.34;float li=.26+.6*max(dot(vR,normalize(vec3(-.45,.8,.5))),0.);float sp=pow(max(dot(vR,normalize(vec3(-.2,.75,.65))),0.),14.)*.22;vec3 c=uC*li*mix(.38,.86,uK)+uC*gw+sp*.5;if(uK<.5&&vN.y>.5){vec2 g=abs(fract(vL.xz*2.5)-.5);c+=uC*.16*smoothstep(.47,.5,max(g.x,g.y));}c=mix(c,mix(uC,vec3(1.),.45),ln*.85);c*=mix(1.12,.72,clamp((vD-6.8)/4.,0.,1.));gl_FragColor=vec4(c*mix(.42,1.,uA),mix(mix(.5,.86,uA),1.,max(uK*.9,ln)));}`,
    );
    const B = mk(
      `attribute vec3 aP;attribute vec4 aC;uniform float uZ;varying vec4 vC;void main(){vC=vec4(aC.rgb,min(aC.a,1.));gl_Position=prj(aP);gl_PointSize=uZ*(aC.a>1.?aC.a:.55+aC.a*.5)/gl_Position.w;}`,
      `varying vec4 vC;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(1.-d,0.),2.2);gl_FragColor=vec4(mix(vC.rgb,vec3(1.),pow(a,3.)),a*vC.a);}`,
    );

    // A unit cube: position and normal for each of its 36 vertices.
    const F: number[] = [];
    for (const [n, u, v] of [[0, 1, 2], [1, 2, 0], [2, 0, 1]])
      for (const s of [-1, 1])
        for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]) {
          const p = [0, 0, 0];
          const m = [0, 0, 0];
          p[n] = s * 0.5;
          p[u] = a * 0.5;
          p[v] = b * 0.5;
          m[n] = s;
          F.push(...p, ...m);
        }
    const vb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(F), gl.STATIC_DRAW);
    const pb = gl.createBuffer();

    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const dust = Array.from({ length: 110 }, () => [(rnd() - 0.5) * 11, (rnd() - 0.5) * 7, (rnd() - 0.5) * 7, 0.12 + rnd() * 0.35, rnd() * 6]);
    const cols = [[-1.32, -1.32], [1.32, -1.32], [-1.32, 1.32], [1.32, 1.32], [0, 0]];

    let W = 0, H = 0, G = 1, D = 1, drag = 0, px = 0, py = 0, sx = 0, sy = 0, ex = 0, fo = -1, tg = 0, cx = 0, cy = 0, hp = 1;
    let run = false, raf = 0, last = 0, first = true;
    const yaw = 0.72;
    const born = performance.now();
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
    const cl = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };
    const size = () => {
      D = Math.min(devicePixelRatio || 1, 1.75);
      W = innerWidth;
      H = innerHeight;
      G = Math.max(1, H - HEAD);
      cv.width = W * D;
      cv.height = G * D;
      first = true;
      kick();
    };

    function draw(now: number) {
      raf = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      const hr = hero.getBoundingClientRect();
      const tr = tour.getBoundingClientRect();
      const inT = hr.bottom <= 0;
      const sm = W <= 860;
      const still = calm.matches;
      let gE: number, gF: number, gX: number, gY: number, gP: number;
      if (!inT) {
        gE = 0;
        gF = -1;
        gX = sm ? W * 0.43 : W * 0.715;
        gY = (sm ? HEAD + 138 : HEAD + (H - HEAD) * 0.5) + (hr.top - HEAD);
        gP = sm ? Math.min(W * 0.29, 150) : Math.min(W * 0.18, H * 0.33, 330);
      } else {
        gF = cl((H * 0.35 - steps[0].getBoundingClientRect().top) / steps[0].offsetHeight - 0.35, 0, 3);
        gE = 1;
        gX = sm ? W * 0.43 : W * 0.7;
        gY = sm ? HEAD + (H - HEAD) * 0.27 : HEAD + (H - HEAD) * 0.5;
        gP = sm ? Math.min(W * 0.31, H * 0.17, 170) : Math.min(W * 0.18, H * 0.32, 330);
      }
      const k = first || still ? 1 : 1 - Math.exp(-dt * 5);
      first = false;
      ex = lerp(ex, gE, k);
      fo = gF < 0 ? -1 : fo < 0 ? gF : lerp(fo, gF, k);
      cx = gX;
      cy = gY;
      hp = lerp(hp, gP, k);
      sx = lerp(sx, px, k);
      sy = lerp(sy, py, k);
      const t = still ? 2 : now / 1000;
      const gap = lerp(0.86, 1.22, ex);
      const ys = LAY.map((_, i) => (1.5 - i) * gap);
      tg = lerp(tg, fo < 0 ? 0.06 : (1.5 - fo) * gap * (sm ? 0.95 : 0.72), k);
      const y = yaw + drag + (still ? 0 : Math.sin(t * 0.35) * 0.22) + sx * 0.25;
      const pi = 0.56 + sy * 0.1;
      const cyw = Math.cos(y), syw = Math.sin(y), cp = Math.cos(pi), sp = Math.sin(pi);
      const f = (hp / (G / 2)) * (9 / 2.12);
      const fx = (f * G) / W;
      const hx = (cx / W) * 2 - 1;
      const hy = 1 - ((cy - HEAD) / G) * 2;
      const un = (u: Record<string, WebGLUniformLocation | null>) => {
        gl!.uniform4f(u['uR'], cyw, syw, cp, sp);
        gl!.uniform4f(u['uV'], fx, f, 0, 0);
        gl!.uniform2f(u['uH'], hx, hy);
        gl!.uniform1f(u['uT'], tg);
      };
      const g = gl!;
      g.viewport(0, 0, cv.width, cv.height);
      g.clearColor(0, 0, 0, 0);
      g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
      g.enable(g.DEPTH_TEST);
      g.enable(g.BLEND);
      g.blendFuncSeparate(g.SRC_ALPHA, g.ONE_MINUS_SRC_ALPHA, g.ONE, g.ONE_MINUS_SRC_ALPHA);
      g.useProgram(A.p);
      un(A.u);
      g.bindBuffer(g.ARRAY_BUFFER, vb);
      for (const [n, o] of [['aP', 0], ['aN', 12]] as [string, number][]) {
        const l = g.getAttribLocation(A.p, n);
        g.enableVertexAttribArray(l);
        g.vertexAttribPointer(l, 3, g.FLOAT, false, 24, o);
      }
      const put = (s: number[], o: number[], c: number[], a: number, kk: number) => {
        g.uniform3f(A.u['uS'], s[0], s[1], s[2]);
        g.uniform3f(A.u['uO'], o[0], o[1], o[2]);
        g.uniform3f(A.u['uC'], c[0], c[1], c[2]);
        g.uniform1f(A.u['uA'], a);
        g.uniform1f(A.u['uK'], kk);
        g.drawArrays(g.TRIANGLES, 0, 36);
      };
      const pts: number[] = [];
      for (let i = 3; i >= 0; i--) {
        const L = LAY[i];
        const a = fo < 0 ? 1 : cl(1.25 - Math.abs(i - fo) * 1.05, 0.12, 1);
        const inn = still ? 1 : cl((now - born) / 900 - (3 - i) * 0.16, 0, 1);
        const es = 1 - Math.pow(1 - inn, 3);
        const yy = ys[i] + (1 - es) * (1.6 - i * 0.2) + (still ? 0 : Math.sin(t * 0.9 + i * 0.9) * 0.025);
        const lift = fo < 0 ? 1 : 1 + a * 0.25;
        put([3, 0.12, 3], [0, yy, 0], L.c, a, 0);
        L.b
          .map((b) => ({ b, d: -syw * b[0] + cyw * b[1] + (b[5] || 0) * 0.1 }))
          .sort((m, n) => m.d - n.d)
          .forEach(({ b }) => {
            const h = b[4] * lift;
            put([b[2], h, b[3]], [b[0], yy + 0.065 + h / 2 + (b[5] || 0), b[1]], L.c, a, 1);
          });
        const vx = [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]
          .map(([x, z]) => {
            const X = cyw * x + syw * z, Z = -syw * x + cyw * z, Y = yy - tg;
            const P = cp * Y - sp * Z, q = 9 - (sp * Y + cp * Z);
            return [cx + ((X * f) / q) * (G / 2), cy - ((P * f) / q) * (G / 2)];
          })
          .sort((m, n) => n[0] - m[0])[0];
        const tag = tags[i];
        const show = inT ? tr.top < H * 0.6 && tr.bottom > H * 0.5 : hr.bottom > 120;
        tag.style.opacity = String(show ? (fo < 0 ? es : cl(a, 0.4, 1)) : 0);
        tag.style.transform = `translate(${Math.min(vx[0] + 10, W - (tag.w || (tag.w = tag.offsetWidth)) - 6)}px,${vx[1] - 12}px)`;
        if (i < 3)
          cols.forEach(([x, z], n) => {
            for (let m = 0; m < 2; m++) {
              const u = (t * 0.32 + n * 0.37 + i * 0.21 + m * 0.5) % 1;
              const r = n % 2 ? u : 1 - u;
              const yb = ys[i + 1] + 0.1, yt = ys[i] - 0.08;
              pts.push(x, lerp(yb, yt, r), z, ...L.c, 1.6 * Math.sin(u * Math.PI) + 0.02);
              for (let s = 1; s < 4; s++) {
                const r2 = cl(r + (n % 2 ? -1 : 1) * s * 0.05, 0, 1);
                pts.push(x, lerp(yb, yt, r2), z, ...L.c, Math.sin(u * Math.PI) * (0.5 - s * 0.1));
              }
            }
          });
      }
      dust.forEach((d) => pts.push(d[0], d[1] + tg + (still ? 0 : Math.sin(t * 0.2 + d[4]) * 0.3), d[2], 0.62, 0.58, 1, d[3]));
      g.useProgram(B.p);
      un(B.u);
      g.uniform1f(B.u['uZ'], f * G * D * 0.075);
      g.depthMask(false);
      g.blendFuncSeparate(g.SRC_ALPHA, g.ONE, g.ONE, g.ONE_MINUS_SRC_ALPHA);
      g.bindBuffer(g.ARRAY_BUFFER, pb);
      g.bufferData(g.ARRAY_BUFFER, new Float32Array(pts), g.DYNAMIC_DRAW);
      for (const [n, c, o] of [['aP', 3, 0], ['aC', 4, 12]] as [string, number, number][]) {
        const l = g.getAttribLocation(B.p, n);
        g.enableVertexAttribArray(l);
        g.vertexAttribPointer(l, c, g.FLOAT, false, 28, o);
      }
      g.drawArrays(g.POINTS, 0, pts.length / 7);
      g.depthMask(true);
      if (run && !still) kick();
    }

    const seen = new Set<Element>();
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      run = seen.size > 0;
      tags.forEach((t) => (t.style.visibility = run ? '' : 'hidden'));
      if (run) kick();
    });
    io.observe(hero);
    io.observe(tour);
    this.cleanup.push(() => io.disconnect(), () => cancelAnimationFrame(raf));

    this.on(window, 'scroll', () => calm.matches && run && kick(), { passive: true });
    this.on(window, 'resize', size);
    this.on(calm, 'change', kick);
    this.on(window, 'pointermove', (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        px = (e.clientX / W) * 2 - 1;
        py = (e.clientY / H) * 2 - 1;
      }
    });
    let gx: number | null = null;
    this.on(hero, 'pointerdown', (e: PointerEvent) => {
      if (!(e.target as Element).closest('a')) gx = e.clientX;
    });
    this.on(window, 'pointermove', (e: PointerEvent) => {
      if (gx === null) return;
      drag += (e.clientX - gx) * 0.008;
      gx = e.clientX;
      if (calm.matches) kick();
    });
    for (const n of ['pointerup', 'pointercancel']) this.on(window, n, () => (gx = null));
    this.on(cv, 'webglcontextlost', (e: Event) => {
      e.preventDefault();
      run = false;
      fallback();
    });
    document.fonts?.ready.then(() => tags.forEach((t) => (t.w = 0)));
    size();
  }
}
