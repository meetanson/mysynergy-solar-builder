import { CASE_TYPES, type CaseType } from '../config/components';

export type SceneMode = 'day' | 'night' | 'outage';
export type Pt = [number, number];
interface Geo {
  roof: { tl: Pt; tr: Pt; bl: Pt; br: Pt };
  wall: { x: number; y: number; w: number; h: number };
  equipX: number;
}

export const W = 440;
export const H = 300;
export const GROUND = 262;
export const GEO: Record<CaseType, Geo> = {
  residential: { roof: { tl: [116, 96], tr: [268, 96], bl: [74, 154], br: [310, 154] }, wall: { x: 84, y: 154, w: 216, h: 108 }, equipX: 322 },
  commercial: { roof: { tl: [46, 124], tr: [292, 124], bl: [14, 178], br: [326, 178] }, wall: { x: 22, y: 178, w: 294, h: 84 }, equipX: 336 },
};

const lerp = (a: Pt, b: Pt, t: number): Pt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** 屋頂上 (u,v) 的點，u 左→右，v 遠→近 / point on the roof plane */
export function onRoof(c: CaseType, u: number, v: number): Pt {
  const r = GEO[c].roof;
  return lerp(lerp(r.tl, r.tr, u), lerp(r.bl, r.br, u), v);
}
export const poly = (pts: Pt[]) => pts.map((p) => p.map((n) => n.toFixed(1)).join(',')).join(' ');

/** 每一格板子的位置，從屋簷那一排開始鋪 / panel slot, filled from the eave row */
export function slotRect(c: CaseType, slot: number) {
  const { roofCols: cols, roofSlots } = CASE_TYPES[c];
  const rows = roofSlots / cols;
  const r = rows - 1 - Math.floor(slot / cols);
  const col = slot % cols;
  const u0 = col / cols + 0.006;
  const u1 = (col + 1) / cols - 0.006;
  const v0 = r / rows + 0.035;
  const v1 = (r + 1) / rows - 0.035;
  return { u0, u1, v0, v1, pts: [onRoof(c, u0, v0), onRoof(c, u1, v0), onRoof(c, u1, v1), onRoof(c, u0, v1)] as Pt[] };
}

export function PanelTile({ caseType, slot, hi = false }: { caseType: CaseType; slot: number; hi?: boolean }) {
  const { u0, u1, v0, v1, pts } = slotRect(caseType, slot);
  const at = (u: number, v: number) => onRoof(caseType, u, v);
  const um = (u0 + u1) / 2;
  const third = (v1 - v0) / 3;
  const seg = (a: Pt, b: Pt) => `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
  return (
    <>
      <polygon points={poly(pts)} fill={hi ? 'url(#pvHi)' : 'url(#pv)'} stroke={hi ? '#FBBF24' : '#9CC3DC'} strokeWidth={hi ? 1 : 0.7} />
      <path d={seg(at(um, v0), at(um, v1)) + seg(at(u0, v0 + third), at(u1, v0 + third)) + seg(at(u0, v0 + 2 * third), at(u1, v0 + 2 * third))} stroke="#BAE6FD" strokeOpacity="0.4" strokeWidth="0.45" fill="none" />
      {/* 玻璃反光 / glass reflection */}
      <polygon points={poly([pts[0], at(u0 + (u1 - u0) * 0.55, v0), at(u0 + (u1 - u0) * 0.2, v1), pts[3]])} fill="#FFFFFF" opacity="0.1" />
    </>
  );
}

const Stop = ({ at, c, o }: { at: number; c: string; o?: number }) => <stop offset={at} stopColor={c} stopOpacity={o} />;

/** 全部插畫共用的材質 / materials shared by every illustration */
export function SceneDefs() {
  const v = { x1: 0, y1: 0, x2: 0, y2: 1 };
  return (
    <defs>
      <linearGradient id="skyDay" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={GROUND}><Stop at={0} c="#B9DDF0" /><Stop at={0.6} c="#E3F1F6" /><Stop at={1} c="#FDEBD0" /></linearGradient>
      <linearGradient id="skyNight" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2={GROUND}><Stop at={0} c="#0B1730" /><Stop at={0.65} c="#1E3354" /><Stop at={1} c="#4A5878" /></linearGradient>
      <linearGradient id="pv" x1="0" y1="0" x2="1" y2="1"><Stop at={0} c="#2A5F8E" /><Stop at={1} c="#132F4B" /></linearGradient>
      <linearGradient id="pvHi" x1="0" y1="0" x2="1" y2="1"><Stop at={0} c="#1F3A55" /><Stop at={1} c="#0A1522" /></linearGradient>
      <linearGradient id="roofMetal" {...v}><Stop at={0} c="#5B6169" /><Stop at={1} c="#33383E" /></linearGradient>
      <linearGradient id="roofTile" {...v}><Stop at={0} c="#C06A48" /><Stop at={1} c="#96452D" /></linearGradient>
      <linearGradient id="plaster" {...v}><Stop at={0} c="#E4DFD6" /><Stop at={0.25} c="#FBF9F5" /><Stop at={1} c="#F0ECE4" /></linearGradient>
      <linearGradient id="timber" {...v}><Stop at={0} c="#8A5A34" /><Stop at={1} c="#B57F4E" /></linearGradient>
      <linearGradient id="stone" {...v}><Stop at={0} c="#8E8A83" /><Stop at={1} c="#A9A59D" /></linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1"><Stop at={0} c="#A9CBD8" /><Stop at={0.5} c="#5F8EA3" /><Stop at={1} c="#3C6A80" /></linearGradient>
      <linearGradient id="room" {...v}><Stop at={0} c="#FFE9B0" /><Stop at={1} c="#F6B950" /></linearGradient>
      <linearGradient id="lawn" gradientUnits="userSpaceOnUse" x1="0" y1={GROUND} x2="0" y2={H}><Stop at={0} c="#A9BF93" /><Stop at={1} c="#8CA877" /></linearGradient>
      <linearGradient id="scan"><Stop at={0} c="#67E8F9" o={0} /><Stop at={0.85} c="#67E8F9" o={0.55} /><Stop at={1} c="#ECFEFF" o={0.95} /></linearGradient>
      <radialGradient id="sunGlow"><Stop at={0} c="#FBBF24" o={0.6} /><Stop at={0.35} c="#FBBF24" o={0.18} /><Stop at={1} c="#FBBF24" o={0} /></radialGradient>
      <radialGradient id="lampGlow"><Stop at={0} c="#FFD98A" o={0.75} /><Stop at={1} c="#FFD98A" o={0} /></radialGradient>
    </defs>
  );
}

const FADE = { transition: 'opacity 700ms ease-out' };

const CLUMPS: [number, number, number][] = [[-30, -56, 0.95], [-14, -76, 1], [10, -84, 1.05], [30, -68, 1], [38, -48, 0.85], [2, -60, 1], [-40, -40, 0.75], [20, -46, 0.8]];

/** 緬梔（雞蛋花、kemboja），馬來西亞庭院常見 / frangipani, a common Malaysian garden tree */
function Frangipani({ x, y, s, flip = false }: { x: number; y: number; s: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M0 0C-1-14 1-24 0-34C-8-44-20-46-30-54M0-34C-4-50-12-62-14-74M0-34C6-52 8-66 10-82M0-30C12-42 24-52 30-66M4-34C18-38 28-42 38-46" stroke="#8C7B68" strokeWidth="5" strokeLinecap="round" fill="none" />
      {CLUMPS.map(([cx, cy, k], i) => (
        <g key={i} transform={`translate(${cx} ${cy}) scale(${k})`}>
          <ellipse rx="17" ry="12" fill={i % 2 ? '#3E7D4C' : '#356F44'} />
          {[-80, -48, -16, 16, 48, 80, 125, -125].map((a) => <path key={a} d="M0 0C-5-6-4-15 0-20C4-15 5-6 0 0Z" transform={`rotate(${a})`} fill={(a / 16) % 2 ? '#4F955B' : '#61A868'} />)}
          {[[-5, -6], [5, -8], [1, 1]].map(([fx, fy]) => <g key={fx} transform={`translate(${fx} ${fy})`}><circle r="2.9" fill="#FFFDF4" /><circle r="1.2" fill="#FBBF24" /></g>)}
        </g>
      ))}
    </g>
  );
}

/** 遠處的雨林樹叢 / distant rainforest trees */
function JungleTree({ x, s }: { x: number; s: number }) {
  return (
    <g transform={`translate(${x} ${GROUND}) scale(${s})`}>
      <path d="M0 0V-34M0-20L-10-36M0-24L11-40" stroke="#7D7460" strokeWidth="5" strokeLinecap="round" />
      <path d="M-34-28C-46-34-44-52-32-54C-34-70-14-80-3-72C8-84 30-74 28-58C42-56 44-36 32-29C24-20 10-24 2-22C-10-18-26-20-34-28Z" fill="#6FA377" />
      <path d="M-26-46C-26-60-10-68-1-60C8-66 20-60 20-50C10-44-14-40-26-46Z" fill="#86B58A" />
    </g>
  );
}

/** 盆栽 / potted plant */
function Pot({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-58, -30, 0, 30, 58].map((a) => <path key={a} d="M0-8C-3-14-2-22 0-26C2-22 3-14 0-8Z" transform={`rotate(${a} 0 -8)`} fill={a % 4 ? '#4F955B' : '#2F6F42'} />)}
      <path d="M-5-9H5L3.5 0H-3.5Z" fill="#F4F1EA" stroke="#C9C2B5" strokeWidth="0.5" />
    </g>
  );
}

const BRACTS: Pt[] = [[2, -3], [7, -8], [12, -4], [16, -10], [21, -5], [26, -9], [31, -4], [36, -7], [40, -2], [9, 1], [19, 2], [28, 3], [34, 5], [14, 7], [24, 8]];
/** 九重葛垂在圍牆上 / bougainvillea over the front wall */
function Bougainvillea({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M-3 3C-4-8 6-13 12-9C18-17 28-14 30-9C38-13 47-5 43 3C40 7 36 6 34 10C28 14 24 8 18 11C10 13 6 5-3 3Z" fill="#4B8A52" />
      {BRACTS.map(([bx, by], i) => <path key={bx} d="M0-3C2.6-3 3 0 0 2.6C-3 0-2.6-3 0-3Z" transform={`translate(${bx} ${by}) rotate(${i * 47})`} fill={i % 3 ? '#D6336C' : '#F06595'} />)}
    </g>
  );
}

function Shrub({ x, w = 26, y = GROUND }: { x: number; w?: number; y?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M0 0C-2-9 ${w * 0.2}-13 ${w * 0.32}-9C${w * 0.42}-17 ${w * 0.7}-15 ${w * 0.72}-8C${w * 0.95}-10 ${w}-4 ${w} 0Z`} fill="#4B7F52" />
      <path d={`M${w * 0.12} 0C${w * 0.15}-6 ${w * 0.35}-7 ${w * 0.45}-3C${w * 0.6}-7 ${w * 0.8}-5 ${w * 0.82} 0Z`} fill="#6A9C63" />
    </g>
  );
}

const STARS: Pt[] = [[-150, 40], [-70, 90], [18, 24], [70, 62], [148, 18], [205, 50], [262, 26], [322, 70], [348, 22], [430, 84], [500, 40], [580, 70]];

/** 天空、遠樹、草地 / sky, tree line and lawn, wide enough to bleed past the viewBox */
export function Backdrop({ mode }: { mode: SceneMode }) {
  const night = mode !== 'day';
  return (
    <>
      <rect x={-W * 2} y={-H * 2} width={W * 5} height={H * 2 + GROUND} fill="url(#skyDay)" />
      <g style={{ ...FADE, opacity: night ? 1 : 0 }}>
        <rect x={-W * 2} y={-H * 2} width={W * 5} height={H * 2 + GROUND} fill="url(#skyNight)" />
        {STARS.map(([x, y], i) => <circle key={x} cx={x} cy={y} r={i % 3 ? 0.8 : 1.3} fill="#FFFFFF" opacity="0.8" />)}
      </g>
      <path d="M-880 262V222C-700 196-560 226-420 208S-150 190-40 214S180 196 300 212S520 194 660 214S900 200 1320 222V262Z" fill={night ? '#22364F' : '#B9CFBF'} style={{ transition: 'fill 700ms ease-out' }} />
      <path d="M-880 262V240C-640 222-420 244-220 232S60 240 200 236S420 228 560 240S900 226 1320 240V262Z" fill={night ? '#1B2C3F' : '#8FB08F'} style={{ transition: 'fill 700ms ease-out' }} />
      <rect x={-W * 2} y={GROUND} width={W * 5} height={H * 2} fill="url(#lawn)" />
    </>
  );
}

/** 夜晚的陰影，蓋在建築和庭院上，燈光畫在它上面 / night shade over materials; lights are drawn on top */
function Shade({ on, children }: { on: boolean; children: React.ReactNode }) {
  return <g fill="#0B1730" style={{ ...FADE, opacity: on ? 0.52 : 0 }} aria-hidden="true">{children}</g>;
}

function Villa({ night, lit }: { night: boolean; lit: boolean }) {
  const glow = { ...FADE, opacity: lit ? 1 : 0 };
  return (
    <>
      <g style={{ filter: night ? 'brightness(0.55)' : 'none' }}>
        {[-150, -104, -52, 366, 428, 486, 540].map((x, i) => <JungleTree key={x} x={x} s={i % 2 ? 0.5 : 0.7} />)}
        <Frangipani x={42} y={GROUND + 6} s={1.02} />
      </g>

      {/* 二樓 / upper floor */}
      <rect x={96} y={154} width={194} height={50} fill="url(#plaster)" />
      <rect x={96} y={154} width={22} height={50} fill="url(#timber)" />
      <path d={Array.from({ length: 5 }, (_, i) => `M${99.5 + i * 4} 154V204`).join('')} stroke="#5E3A1E" strokeOpacity="0.55" strokeWidth="1.1" />
      {/* 通風花磚 / ventilation blocks */}
      <rect x={120} y={160} width={24} height={40} fill="#6B5A49" />
      {Array.from({ length: 15 }, (_, i) => {
        const bx = 120 + (i % 3) * 8;
        const by = 160 + Math.floor(i / 3) * 8;
        return <path key={i} d={`M${bx} ${by}h8v8h-8ZM${bx + 4} ${by + 1.4}l2.6 2.6l-2.6 2.6l-2.6-2.6Z`} fillRule="evenodd" fill="#F3EEE4" stroke="#D9D1C2" strokeWidth="0.5" />;
      })}
      <rect x={150} y={161} width={102} height={43} fill="url(#glass)" />
      <rect x={264} y={163} width={14} height={34} fill="url(#glass)" />
      {/* 一樓 / ground floor */}
      <rect x={84} y={210} width={216} height={52} fill="url(#plaster)" />
      <rect x={84} y={210} width={40} height={52} fill="url(#stone)" />
      <path d="M84 217H124M84 224H124M84 231H124M84 238H124M84 245H124M84 252H124M96 210V217M112 210V217M90 217V224M106 217V224M100 224V231M116 224V231M92 231V238M110 231V238M102 238V245M118 238V245M94 245V252M112 245V252M104 252V262" stroke="#6E6A63" strokeWidth="0.7" opacity="0.7" />
      <rect x={130} y={215} width={90} height={47} fill="url(#glass)" />
      <rect x={228} y={214} width={20} height={48} fill="url(#timber)" />
      <rect x={250} y={214} width={5} height={48} fill="url(#glass)" />
      {/* 車棚 / car porch */}
      <rect x={258} y={211} width={42} height={51} fill="#B8AFA1" />
      <path d="M258 211H300V217H258Z" fill="#8F8678" />
      {/* 冷氣外機 / air-con condenser */}
      <rect x={92} y={216} width={20} height={13} rx={1.5} fill="#F1F3F4" stroke="#A7AEB5" strokeWidth="0.7" />
      <circle cx={100} cy={222.5} r={4.6} fill="#D5DADD" stroke="#8A9299" strokeWidth="0.7" /><path d="M100 218V227M95.5 222.5H104.5M107 219H110M107 222H110M107 225H110" stroke="#8A9299" strokeWidth="0.7" />
      <path d="M94 229V232M110 229V232" stroke="#4B5157" strokeWidth="1.2" />
      {/* 出挑樓板 / cantilevered slab */}
      <rect x={74} y={203} width={236} height={7} fill="#F7F4EE" />
      <rect x={74} y={209} width={236} height={2} fill="#B9B2A6" />

      {/* 前院：地磚、車道 / tiled forecourt and driveway */}
      <polygon points="78,262 312,262 326,300 58,300" fill="#E3D8C8" />
      <path d="M74 270H315M70 280H319M66 290H322M110 262L98 300M142 262L136 300M174 262L172 300M206 262L208 300M238 262L244 300M270 262L281 300" stroke="#CBBDA8" strokeWidth="0.8" />
      <Pot x={224} y={264} s={0.9} /><Pot x={132} y={265} s={0.75} />

      <Shade on={night}>
        <rect x={96} y={154} width={194} height={50} /><rect x={74} y={203} width={236} height={59} />
        <rect x={-W * 2} y={GROUND} width={W * 5} height={H * 2} />
      </Shade>

      {/* 室內燈光 / lit interiors */}
      <g style={glow}>
        <rect x={150} y={161} width={102} height={43} fill="url(#room)" />
        <rect x={264} y={163} width={14} height={34} fill="url(#room)" />
        <rect x={130} y={215} width={90} height={47} fill="url(#room)" />
        <rect x={250} y={214} width={5} height={48} fill="url(#room)" />
        {/* 臥室：吊燈、床 / bedroom */}
        <path d="M200 161V170" stroke="#7A4B21" strokeWidth="0.8" /><ellipse cx={200} cy={172} rx={7} ry={2.6} fill="#FFF8E1" />
        <path d="M178 196H222V190H184V186H178Z" fill="#A9683A" opacity="0.75" />
        {/* 客廳：畫、吊燈、沙發、立燈 / living room */}
        <rect x={164} y={224} width={20} height={12} fill="#C77B3B" opacity="0.7" /><path d="M166 234L172 227L176 231L179 229L183 234Z" fill="#FFF3D1" />
        {[196, 204, 212].map((x) => <g key={x}><path d={`M${x} 215V${222 + (x % 3)}`} stroke="#7A4B21" strokeWidth="0.7" /><circle cx={x} cy={224 + (x % 3)} r="2" fill="#FFFDF2" /></g>)}
        <path d="M154 262V247Q154 243 158 243H190Q194 243 194 247V262Z" fill="#8E5830" opacity="0.8" /><path d="M160 252H188" stroke="#C99563" strokeWidth="1.2" />
        <path d="M142 262V236M137 236H147L144.5 229H139.5Z" stroke="#7A4B21" strokeWidth="1" fill="#FFF8E1" />
      </g>
      {/* 窗簾、窗框、欄杆 / curtains, mullions, balustrade */}
      <path d="M150 161H158Q155 182 158 204H150ZM252 161H244Q247 182 244 204H252Z" fill="#FFFFFF" opacity="0.55" />
      <path d="M150 161H252V204M150 161V204M175.5 161V204M201 161V204M226.5 161V204M130 215H220V262M130 215V262M160 215V262M190 215V262M264 163H278V197H264Z" stroke="#2B2F34" strokeWidth="1.3" fill="none" />
      <path d="M264 169H278M264 175H278M264 185H278M264 191H278M268.5 163V197M273.5 163V197" stroke="#2B2F34" strokeWidth="0.6" />
      <path d="M154 200L172 166M205 200L223 166M134 256L154 220M194 256L214 220" stroke="#FFFFFF" strokeWidth="2.4" opacity="0.18" />
      <rect x={144} y={188} width={164} height={15} fill="#D7ECF2" opacity="0.4" />
      <path d="M144 188H308M144 188V203M185 188V203M226 188V203M267 188V203M308 188V203" stroke="#4B5157" strokeWidth="0.9" />
      <path d="M244.5 234V244" stroke="#F3E3C3" strokeWidth="1.4" strokeLinecap="round" />

      {/* 庭園燈、簷下燈 / garden and soffit light */}
      <g style={glow}>
        <path d="M80 211.5H304" stroke="#FFD98A" strokeWidth="1.4" opacity="0.9" />
        <g style={{ ...FADE, opacity: night ? 1 : 0 }}>
          {[104, 238, 288].map((x) => <ellipse key={x} cx={x} cy={226} rx={20} ry={26} fill="url(#lampGlow)" />)}
          <path d="M130 262H220L232 284H118Z" fill="#FFD98A" opacity="0.3" />
        </g>
      </g>
      {/* 電動車 / electric car */}
      <g transform="translate(262 244)">
        <path d="M0 14Q0 8 6 7L13 2Q15 0 19 0H29Q33 0 35 3L38 7Q43 8 43 13V15H0Z" fill="#E8EBEE" stroke="#A7AEB5" strokeWidth="0.6" />
        <path d="M12 7L17 2.5H23V7ZM25 2.5H29Q31.5 2.5 33 5L34 7H25Z" fill="#33444F" />
        <circle cx={9} cy={15} r={4} fill="#1D2125" /><circle cx={9} cy={15} r={1.7} fill="#C6CCD1" /><circle cx={34} cy={15} r={4} fill="#1D2125" /><circle cx={34} cy={15} r={1.7} fill="#C6CCD1" />
        <path d="M1 10H4" stroke="#FFF4CC" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      {/* 圍牆、自動門、九重葛 / boundary wall, sliding gate, bougainvillea */}
      <g style={{ filter: night ? 'brightness(0.62)' : 'none', transition: 'filter 700ms ease-out' }}>
        <path d="M150 276H222M150 281H222M150 286H222M150 291H222" stroke="#5B4632" strokeWidth="3" />
        <path d="M152 273V295M186 273V295M221 273V295" stroke="#33383E" strokeWidth="1.6" />
        <rect x={14} y={280} width={138} height={16} fill="#F3EEE4" /><rect x={12} y={278} width={140} height={3} fill="#B0573A" />
        <rect x={150} y={270} width={11} height={27} fill="#FBF9F5" /><rect x={148.5} y={267.5} width={14} height={3.5} fill="#B0573A" />
        <rect x={306} y={270} width={11} height={27} fill="#FBF9F5" /><rect x={304.5} y={267.5} width={14} height={3.5} fill="#B0573A" />
        <rect x={152.5} y={277} width={6} height={5} rx={0.8} fill="#C0392B" />
        <Bougainvillea x={62} y={279} />
        <Bougainvillea x={18} y={281} />
      </g>
      <g style={{ ...glow, opacity: lit && night ? 1 : 0 }}>
        {[155.5, 311.5].map((x) => <g key={x}><circle cx={x} cy={264} r={13} fill="url(#lampGlow)" /><circle cx={x} cy={265} r={2.6} fill="#FFF3C9" /></g>)}
      </g>
    </>
  );
}

function Headquarters({ night, lit }: { night: boolean; lit: boolean }) {
  const glow = { ...FADE, opacity: lit ? 1 : 0 };
  const docks = [168, 218, 268];
  const office = 'M38 192V262M54 192V262M70 192V262M86 192V262M102 192V262M118 192V262M134 192V262M30 214H146M30 236H146';
  return (
    <>
      <g style={{ filter: night ? 'brightness(0.55)' : 'none' }}>
        {[-150, -104, -52, 2, 428, 486, 540].map((x, i) => <JungleTree key={x} x={x} s={i % 2 ? 0.5 : 0.7} />)}
      </g>
      <rect x={22} y={178} width={294} height={84} fill="url(#plaster)" />
      <path d={Array.from({ length: 15 }, (_, i) => `M${162 + i * 11} 178V262`).join('')} stroke="#D5D0C6" strokeWidth="0.8" />
      <rect x={150} y={178} width={8} height={84} fill="url(#timber)" />
      <rect x={30} y={192} width={116} height={70} fill="url(#glass)" />
      {docks.map((x) => (
        <g key={x}>
          <rect x={x} y={214} width={38} height={48} fill="#59636B" />
          <path d="M0 6H38M0 12H38M0 18H38M0 24H38M0 30H38M0 36H38M0 42H38" transform={`translate(${x} 214)`} stroke="#7D8890" strokeWidth="0.9" />
          <rect x={x - 3} y={208} width={44} height={4} fill="#33383E" />
        </g>
      ))}
      <polygon points="14,262 326,262 344,300 -6,300" fill="#DAD8D2" />
      <path d="M8 274H332M190 262L186 300M240 262L246 300M290 262L304 300" stroke="#C2BFB7" strokeWidth="0.9" />
      <Shrub x={18} w={24} /><Shrub x={146} w={16} />
      <Shade on={night}><rect x={22} y={178} width={294} height={84} /><rect x={-W * 2} y={GROUND} width={W * 5} height={H * 2} /></Shade>
      <g style={glow}>
        <rect x={30} y={192} width={116} height={70} fill="url(#room)" />
        {/* 辦公桌、會議室、接待處 / desks, meeting room, reception */}
        <path d="M42 208H66M46 208V213M62 208V213M50 204H57V200H50ZM92 208H128M98 208V213M122 208V213M40 231H74M44 231V235M70 231V235M50 227H56V223H50ZM62 227H68V223H62Z" stroke="#9A6230" strokeWidth="1.2" fill="#A9683A" fillOpacity="0.7" />
        <path d="M94 262V249H128V262Z" fill="#8E5830" opacity="0.8" />
        <path d="M34 195H142M34 217H142M34 239H142" stroke="#FFFDF2" strokeWidth="1.6" strokeDasharray="10 6" />
        <path d="M166 205H306" stroke="#FFD98A" strokeWidth="1.8" />
        <g style={{ ...FADE, opacity: night ? 1 : 0 }}>{docks.map((x) => <ellipse key={x} cx={x + 19} cy={218} rx={22} ry={24} fill="url(#lampGlow)" />)}</g>
      </g>
      <path d={office} stroke="#2B2F34" strokeWidth="1.1" fill="none" />
      <rect x={30} y={192} width={116} height={70} stroke="#2B2F34" strokeWidth="1.5" fill="none" />
      <path d="M36 258L62 196M90 258L116 196" stroke="#FFFFFF" strokeWidth="4" opacity="0.14" />
      <rect x={26} y={186} width={128} height={5} fill="#F7F4EE" />
      {/* 貨車 / delivery truck */}
      <g transform="translate(222 240)">
        <rect x={0} y={0} width={38} height={24} rx={1.5} fill="#F8FAFB" stroke="#A7AEB5" strokeWidth="0.7" /><path d="M0 15H38" stroke="#D97706" strokeWidth="2.5" />
        <path d="M39 7H49L55 15V24H39Z" fill="#33444F" /><path d="M42 9.5H48L52 15H42Z" fill="#A9CBD8" />
        {[9, 29, 47].map((x) => <g key={x}><circle cx={x} cy={25} r={4.2} fill="#1D2125" /><circle cx={x} cy={25} r={1.7} fill="#C6CCD1" /></g>)}
      </g>
    </>
  );
}

/** 建築主體 + 屋頂（不含板子和設備）/ building and bare roof, without panels or equipment */
export function Building({ caseType, mode, lit }: { caseType: CaseType; mode: SceneMode; lit: boolean }) {
  const { roof } = GEO[caseType];
  const night = mode !== 'day';
  const Body = caseType === 'residential' ? Villa : Headquarters;
  const home = caseType === 'residential';
  const n = home ? 30 : 32;
  const line = (a: Pt, b: Pt) => `M${a.map((v) => v.toFixed(1)).join(' ')}L${b.map((v) => v.toFixed(1)).join(' ')}`;
  const seams = Array.from({ length: n - 1 }, (_, i) => line(onRoof(caseType, (i + 1) / n, 0), onRoof(caseType, (i + 1) / n, 1))).join('');
  const courses = home ? Array.from({ length: 11 }, (_, i) => line(onRoof(caseType, 0, (i + 1) / 12), onRoof(caseType, 1, (i + 1) / 12))).join('') : '';
  return (
    <>
      <Body night={night} lit={lit} />
      {/* 住家用紅瓦，廠房用金屬浪板 / clay tiles for the home, metal sheet for the factory */}
      <polygon points={poly([roof.tl, roof.tr, roof.br, roof.bl])} fill={home ? 'url(#roofTile)' : 'url(#roofMetal)'} />
      <path d={seams} stroke={home ? '#7A3420' : '#7B828A'} strokeOpacity={home ? 0.35 : 0.5} strokeWidth="0.7" />
      <path d={courses} stroke="#6E2D1B" strokeOpacity="0.5" strokeWidth="0.9" />
      <path d={`M${roof.tl.join(' ')}L${roof.tr.join(' ')}`} stroke={home ? '#D08562' : '#8A9199'} strokeWidth={home ? 4 : 2} strokeLinecap="round" />
      <rect x={roof.bl[0] - 3} y={roof.bl[1] - 1} width={roof.br[0] - roof.bl[0] + 6} height={6} fill={home ? '#4A2E20' : '#24282D'} />
      <rect x={roof.bl[0] + 6} y={roof.bl[1] + 5} width={roof.br[0] - roof.bl[0] - 12} height={1.5} fill="#FFD98A" style={{ ...FADE, opacity: lit ? 0.95 : 0 }} />
    </>
  );
}

/** 靜態插畫：首頁和選案件共用 / static artwork for the first page and the site cards */
export function BuildingArt({ caseType, mode = 'day', fit = 'xMidYMax meet' }: { caseType: CaseType; mode?: SceneMode; fit?: string }) {
  const { roofSlots } = CASE_TYPES[caseType];
  const { roof } = GEO[caseType];
  const night = mode !== 'day';
  return (
    <svg viewBox="6 76 328 224" preserveAspectRatio={fit} className="block h-full w-full overflow-visible" aria-hidden="true">
      <SceneDefs />
      <Backdrop mode={mode} />
      {night ? (
        <>
          <radialGradient id="moonGlow"><stop offset="0" stopColor="#E6EBFF" stopOpacity="0.55" /><stop offset="0.35" stopColor="#9DB6F5" stopOpacity="0.2" /><stop offset="1" stopColor="#9DB6F5" stopOpacity="0" /></radialGradient>
          <circle cx={306} cy={104} r={60} fill="url(#moonGlow)" />
          <circle cx={306} cy={104} r={12} fill="#F6F1DF" />
          <g fill="#D9D2BC"><circle cx={302.4} cy={100.8} r={2.7} /><circle cx={310.2} cy={105.6} r={2} /><circle cx={303.6} cy={109} r={1.5} /></g>
        </>
      ) : (
        <><circle cx={306} cy={104} r={52} fill="url(#sunGlow)" /><circle cx={306} cy={104} r={11} fill="#FBBF24" /></>
      )}
      <Building caseType={caseType} mode={mode} lit />
      {night && <polygon points={poly([roof.tl, roof.tr, roof.br, roof.bl])} fill="#0B1730" opacity="0.45" />}
      {Array.from({ length: roofSlots }, (_, i) => <PanelTile key={i} caseType={caseType} slot={i} />)}
    </svg>
  );
}
