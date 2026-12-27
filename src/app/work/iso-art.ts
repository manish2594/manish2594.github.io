/** Small isometric drawings for the project cards, generated as SVG markup. */
type Tone = 'v' | 'b' | 'd' | 'n' | 'w' | 'p';

const C: Record<Tone, [string, string, string]> = {
  v: ['#c9b8ff', '#8a6cf0', '#5b3fc4'],
  b: ['#b5d3ff', '#5f97f2', '#3565c4'],
  d: ['#3b3280', '#2a2262', '#1e184a'],
  n: ['#2c4f94', '#1f3b74', '#162b58'],
  w: ['#ffffff', '#cfcbe8', '#a19cc6'],
  p: ['#f3cfff', '#cf86f2', '#9450bd'],
};

const iso = (x: number, y: number, z: number): [number, number] => [(x - y) * 0.866, (x + y) * 0.5 - z];
const pt = (a: [number, number, number][]) =>
  a.map((p) => iso(...p).map((n) => n.toFixed(1)).join()).join(' ');

const box = (x: number, y: number, z: number, w: number, d: number, h: number, c: Tone) =>
  `<g><polygon fill="${C[c][0]}" points="${pt([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]])}"/>` +
  `<polygon fill="${C[c][1]}" points="${pt([[x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z]])}"/>` +
  `<polygon fill="${C[c][2]}" points="${pt([[x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z]])}"/></g>`;

const cyl = (x: number, y: number, z: number, r: number, h: number, c: Tone, o = 1, cls = '') => {
  const [a, b] = iso(x, y, z);
  const R = r * 1.22;
  const q = r * 0.71;
  return (
    `<g opacity="${o}"${cls ? ` class="${cls}"` : ''}><path fill="${C[c][1]}" d="M${a - R} ${b - h}V${b}A${R} ${q} 0 0 0 ${a + R} ${b}V${b - h}Z"/>` +
    `<path fill="${C[c][2]}" opacity=".6" d="M${a + R * 0.25} ${b - h}V${b + q * 0.97}A${R} ${q} 0 0 0 ${a + R} ${b}V${b - h}Z"/>` +
    `<ellipse cx="${a}" cy="${b - h}" rx="${R}" ry="${q}" fill="${C[c][0]}"/></g>`
  );
};

const grid = (n: number, m: number, f: (i: number, j: number) => string) => {
  let s = '';
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) s += f(i, j);
  return s;
};

const tones: Tone[] = ['v', 'b', 'p'];

const ART: Record<string, { box: string; draw: () => string }> = {
  lab: {
    box: '-150 -140 300 250',
    draw: () =>
      box(-80, -60, 0, 160, 120, 16, 'd') +
      grid(4, 3, (i, j) => {
        const x = -57 + i * 38;
        const y = -38 + j * 38;
        const l = [34, 22, 44, 28, 40, 18, 30, 46, 24, 38, 20, 42][i * 3 + j];
        return (
          `<g class="tube" style="--i:${i * 3 + j}">` +
          cyl(x, y, 16, 9, l, tones[(i + j) % 3]) +
          cyl(x, y, 16 + l, 9, 66 - l, 'w', 0.28) +
          '</g>'
        );
      }),
  },
  lens: {
    box: '-155 -110 310 210',
    draw: () => {
      const [a, b] = iso(21, 0, 100);
      return (
        box(-85, -65, 0, 170, 130, 14, 'n') +
        grid(4, 3, (i, j) => {
          const x = -61 + i * 41;
          const y = -41 + j * 41;
          return i === 2 && j === 1 ? cyl(x, y, 14, 13, 2, 'd') : cyl(x, y, 14, 14, 5, 'b');
        }) +
        `<path d="M${a} ${b + 20}V${b + 76}" stroke="#c9b8ff" stroke-width="2" stroke-dasharray="4 5"/>` +
        `<g class="lift"><ellipse cx="${a}" cy="${b + 5}" rx="33" ry="19" fill="#5b3fc4"/><ellipse cx="${a}" cy="${b}" rx="33" ry="19" fill="#c9b8ff"/>` +
        `<ellipse cx="${a}" cy="${b}" rx="17" ry="10" fill="#8a6cf0"/>` +
        `<path d="M${a - 24} ${b - 5}Q${a - 14} ${b - 14} ${a + 2} ${b - 14}" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/></g>`
      );
    },
  },
  pay: {
    box: '-150 -132 300 200',
    draw: () => {
      const p = 'M-112 -68C-90 -138 88 -138 112 -46';
      return (
        box(-110, 20, 0, 72, 72, 14, 'd') +
        box(38, -92, 0, 72, 72, 14, 'n') +
        cyl(-74, 56, 14, 20, 12, 'v') +
        cyl(-74, 56, 28, 20, 12, 'v') +
        cyl(-74, 56, 42, 20, 12, 'v') +
        cyl(74, -56, 14, 20, 12, 'b') +
        cyl(74, -56, 28, 20, 12, 'b') +
        `<path d="${p}" fill="none" stroke="#c9b8ff" stroke-width="2.5" stroke-dasharray="3 8" stroke-linecap="round"/>` +
        [0, 1.3, 2.6]
          .map(
            (t, i) =>
              `<g class="fly" style="offset-path:path('${p}');offset-distance:${20 + i * 30}%;animation-delay:-${t}s">` +
              `<ellipse rx="13" ry="8" cy="4" fill="#9450bd"/><ellipse rx="13" ry="8" fill="#f3cfff"/></g>`,
          )
          .join('')
      );
    },
  },
  stock: {
    box: '-150 -108 300 205',
    draw: () =>
      box(-95, -60, 0, 190, 120, 12, 'n') +
      grid(6, 3, (i, j) => {
        const h = [22, 38, 30, 58, 50, 86][i] * [0.55, 0.8, 1][j] + 8;
        return `<g class="bar" style="--i:${i}">${box(-84 + i * 29, -46 + j * 34, 12, 19, 22, h, j === 2 ? 'v' : 'b')}</g>`;
      }),
  },
  bill: {
    box: '-140 -178 280 255',
    draw: () =>
      box(-55, -55, 0, 110, 110, 34, 'd') +
      box(-37, -8, 34, 74, 16, 3, 'v') +
      [0, 1, 2]
        .map((i) => {
          const z = 48 + i * 40;
          return (
            `<g class="drop" style="animation-delay:-${i * 1.1}s">` +
            box(-34, -26, z, 68, 52, 3, 'w') +
            [0, 1, 2]
              .map(
                (k) =>
                  `<polyline points="${pt([[-24, -14 + k * 13, z + 3.2], [k === 2 ? 6 : 24, -14 + k * 13, z + 3.2]])}" stroke="${k ? '#8a86b0' : '#8a6cf0'}" stroke-width="3" fill="none"/>`,
              )
              .join('') +
            '</g>'
          );
        })
        .join(''),
  },
};

export function isoArt(kind: string): { viewBox: string; svg: string } {
  const a = ART[kind];
  return { viewBox: a.box, svg: a.draw() };
}
