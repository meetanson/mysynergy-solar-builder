import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CASE_TYPES, type CaseType } from '../config/components';
import type { Summary } from '../lib/calc';
import type { PowerSource } from '../lib/scenePower';
import { Backdrop, Building, GEO, GROUND, H, PanelTile, SceneDefs, W, onRoof, poly, slotRect, type Pt, type SceneMode } from './Buildings';

const DROP = { type: 'spring', stiffness: 360, damping: 14, mass: 0.9 } as const;

/** 畫不下時的數量，加底色才不會和樹疊在一起 / how many there are when not all fit, on a tag so it reads over the trees */
function Count({ x, y, n }: { x: number; y: number; n: number }) {
  const w = 12 + String(n).length * 7;
  return (
    <g>
      <rect x={x - w} y={y} width={w} height={14} rx={7} fill="#FEF3C7" />
      <text x={x - w / 2} y={y + 10.7} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#92400E" style={{ fontVariantNumeric: 'tabular-nums' }}>×{n}</text>
    </g>
  );
}

interface Props {
  caseType: CaseType;
  summary: Summary;
  /** 0–1，用來控制太陽亮度和電流速度 / drives sun glow and flow speed */
  intensity: number;
  mode: SceneMode;
  power: PowerSource;
  /** 上面有警告時收起讀數，不然會露出半截 / off while a warning covers that corner */
  readout: boolean;
}

export function Scene({ caseType, summary, intensity, mode, power, readout }: Props) {
  const reduce = useReducedMotion();
  const g = GEO[caseType];
  const cfg = CASE_TYPES[caseType];

  // ── 板子格子 / panel tiles ──
  const tiles: { key: string; hi: boolean }[] = [];
  for (const { comp, qty } of summary.items.filter((i) => i.comp.category === 'panel')) {
    const n = Math.ceil(qty / cfg.panelsPerTile);
    for (let i = 0; i < n; i++) tiles.push({ key: `${comp.id}-${i}`, hi: comp.tier > 1 });
  }
  const overflow = Math.max(0, tiles.length - cfg.roofSlots);
  // 一次裝很多片時依序落下 / a batch of panels lands one after another
  const placed = useRef(0);
  const step = Math.min(0.03, 0.8 / Math.max(1, tiles.length - placed.current));
  useEffect(() => { placed.current = tiles.length; });

  // ── 設備 / equipment ──
  const inverters = summary.items.filter((i) => i.comp.category === 'inverter');
  const invUnits = inverters.flatMap(({ comp, qty }) => Array.from({ length: qty }, (_, i) => `${comp.id}-${i}`));
  const invShown = invUnits.slice(0, 3);
  const batteryPacks = summary.items.filter((i) => i.comp.category === 'battery').reduce((s, i) => s + i.qty, 0);
  const cellsShown = Math.min(batteryPacks, 10);
  const ctrlUnits = summary.items
    .filter((i) => i.comp.category === 'controller')
    .flatMap(({ comp, qty }) => Array.from({ length: Math.min(qty, 2) }, (_, i) => `${comp.id}-${i}`))
    .slice(0, 3);

  const invW = 20;
  const invH = 30;
  const invY = GROUND - invH;
  const rackX = g.equipX + 76;
  const rackW = 26;
  const cellH = 7;
  const cellGap = 1.6;

  const hasPanels = tiles.length > 0;
  const hasInverter = invUnits.length > 0;
  const night = mode !== 'day';
  const fromSolar = power === 'solar' && hasPanels && hasInverter;
  const fromBattery = power === 'battery';
  const flowing = fromSolar || fromBattery;
  const lit = flowing || (mode === 'night' && power !== 'off');
  const flowDur = `${(2.2 - 1.7 * intensity).toFixed(2)}s`;

  const roofOut = onRoof(caseType, 0.97, 0.98);
  const invTop: Pt = [g.equipX + invW / 2, invY];
  const pathRoof = `M ${roofOut[0]} ${roofOut[1]} C ${roofOut[0] + 18} ${roofOut[1] + 2}, ${invTop[0]} ${roofOut[1] + 6}, ${invTop[0]} ${invTop[1]}`;
  const houseY = GROUND - 16;
  const pathHouse = `M ${g.equipX} ${houseY} L ${g.wall.x + g.wall.w - 2} ${houseY}`;
  const invRight = g.equipX + Math.max(1, invShown.length) * 24 - 4;
  const batY = GROUND - 12;
  const pathBattery = `M ${invRight} ${batY} L ${rackX} ${batY}`;

  const sunGlow = 0.25 + 0.75 * intensity;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="h-full w-full overflow-visible" preserveAspectRatio="xMidYMax meet" role="img" aria-hidden="true">
      <SceneDefs />
      <Backdrop mode={mode} />

      {/* 太陽、月亮 / sun and moon */}
      <g style={{ opacity: night ? 1 : 0, transition: 'opacity 700ms ease-out' }}>
        <path d="M397.34 30.02A14 14 0 1 0 410.66 49.98A12 12 0 0 1 397.34 30.02Z" fill="#F4F1E4" />
      </g>
      <g style={{ opacity: night ? 0 : 1, transition: 'opacity 700ms ease-out' }}>
      <motion.circle cx={398} cy={44} r={90} fill="url(#sunGlow)" initial={{ opacity: sunGlow }} animate={{ opacity: sunGlow }} transition={{ duration: 0.8 }} />
      <g className="sun-rays" style={{ transformOrigin: '398px 44px' }}>
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return (
            <line
              key={i}
              x1={398 + Math.cos(a) * 24}
              y1={44 + Math.sin(a) * 24}
              x2={398 + Math.cos(a) * 31}
              y2={44 + Math.sin(a) * 31}
              stroke="#F59E0B"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity={0.35 + 0.55 * intensity}
            />
          );
        })}
      </g>
      <circle cx={398} cy={44} r={17} fill="#F59E0B" />
      </g>

      <Building caseType={caseType} mode={mode} lit={lit} />
      {Array.from({ length: cfg.roofSlots }).map((_, slot) => (
        <polygon key={`s${slot}`} points={poly(slotRect(caseType, slot).pts)} fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.28)" strokeWidth="0.6" strokeDasharray="2 2" />
      ))}
      <AnimatePresence>
        {tiles.slice(0, cfg.roofSlots).map((tile, slot) => (
            <motion.g
              key={tile.key}
              initial={reduce ? { opacity: 0 } : { y: -90, opacity: 0 }}
              animate={reduce ? { opacity: 1 } : { y: 0, opacity: 1 }}
              exit={reduce ? { opacity: 0 } : { y: -18, opacity: 0, transition: { duration: 0.18 } }}
              transition={reduce ? { duration: 0.2 } : { y: { ...DROP, delay: Math.max(0, slot - placed.current) * step }, opacity: { duration: 0.1, delay: Math.max(0, slot - placed.current) * step } }}
            >
              <PanelTile caseType={caseType} slot={slot} hi={tile.hi} />
            </motion.g>
        ))}
      </AnimatePresence>
      <polygon points={poly([g.roof.tl, g.roof.tr, g.roof.br, g.roof.bl])} fill="#0B1730" style={{ opacity: night ? 0.45 : 0, transition: 'opacity 700ms ease-out' }} />
      {/* 裝好板子時掃描一次 / one scan pass when the array changes */}
      {hasPanels && !reduce && (
        <g clipPath="url(#roofClip)">
          <clipPath id="roofClip"><polygon points={poly([g.roof.tl, g.roof.tr, g.roof.br, g.roof.bl])} /></clipPath>
          <motion.rect key={`${caseType}-${summary.kwp}`} x={0} y={g.roof.tl[1]} width={46} height={g.roof.bl[1] - g.roof.tl[1]} fill="url(#scan)" initial={{ x: -60, opacity: 1 }} animate={{ x: 340, opacity: [1, 1, 0] }} transition={{ duration: 1.1, delay: 0.45, ease: 'easeInOut' }} />
        </g>
      )}
      {/* 即時讀數 / live readout */}
      {fromSolar && readout && (
        <g>
          <path d={`M${onRoof(caseType, 0.86, 0.3).join(' ')}L${g.roof.tr[0] + 14} ${g.roof.tr[1] - 16}H${g.roof.tr[0] + 22}`} stroke="#0E7490" strokeWidth="1" fill="none" />
          <circle cx={onRoof(caseType, 0.86, 0.3)[0]} cy={onRoof(caseType, 0.86, 0.3)[1]} r="2.4" fill="#FFFFFF" stroke="#0E7490" strokeWidth="1.2" />
          <rect x={g.roof.tr[0] + 22} y={g.roof.tr[1] - 26} width={56} height={20} rx={5} fill="#0B1730" />
          <circle cx={g.roof.tr[0] + 28.5} cy={g.roof.tr[1] - 16} r="1.9" fill="#67E8F9" />
          <text x={g.roof.tr[0] + 74.5} y={g.roof.tr[1] - 12.2} textAnchor="end" fontSize="10.5" fontWeight="600" fill="#ECFEFF" style={{ fontVariantNumeric: 'tabular-nums' }}>{summary.peakKw >= 100 ? Math.round(summary.peakKw) : summary.peakKw.toFixed(1)}kW</text>
        </g>
      )}
      {overflow > 0 && (
        <g>
          <rect x={g.roof.tr[0] - 34} y={g.roof.tr[1] - 18} width={42} height={15} rx={7.5} fill="#F59E0B" />
          <text x={g.roof.tr[0] - 13} y={g.roof.tr[1] - 7.5} textAnchor="middle" fontSize="11" fontWeight="600" fill="#09090B" style={{ fontVariantNumeric: 'tabular-nums' }}>
            +{overflow * cfg.panelsPerTile}
          </text>
        </g>
      )}

      {/* 電流 / energy flow */}
      {flowing && (
        <g fill="none" strokeLinecap="round" stroke="#D97706">
          {[fromSolar && pathRoof, pathHouse, cellsShown > 0 && pathBattery].map((d) => d && (
            <g key={d}>
              <path d={d} strokeOpacity="0.3" strokeWidth="3.5" />
              <path d={d} stroke={night ? '#FBBF24' : '#D97706'} strokeWidth="2" className="flow" style={{ animationDuration: flowDur, animationDirection: fromBattery && d === pathBattery ? 'reverse' : undefined }} />
              {/* 能量光點 / energy pulses */}
              {!reduce && [0, 0.5].map((o) => (
                <circle key={o} r="2.6" fill="#FFF7D6" stroke="#F59E0B" strokeWidth="1.2">
                  <animateMotion path={d} dur="1.8s" begin={`${-o * 1.8}s`} repeatCount="indefinite" keyPoints={fromBattery && d === pathBattery ? '1;0' : '0;1'} keyTimes="0;1" calcMode="linear" />
                </circle>
              ))}
            </g>
          ))}
        </g>
      )}

      {/* 控制器 / controllers */}
      <AnimatePresence>
        {ctrlUnits.map((k, i) => (
          <motion.g
            key={k}
            initial={reduce ? { opacity: 0 } : { y: -120, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { y: 0, opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={reduce ? { duration: 0.2 } : { y: DROP, opacity: { duration: 0.1 } }}
          >
            <rect x={g.equipX + i * 19} y={invY - 26} width={15} height={18} rx={2.5} fill="#18181B" stroke="#09090B" strokeWidth="0.8" />
            <circle cx={g.equipX + i * 19 + 7.5} cy={invY - 13} r={1.8} fill="#F59E0B" />
            <rect x={g.equipX + i * 19 + 3.5} y={invY - 22} width={8} height={2} rx={1} fill="rgba(255,255,255,0.5)" />
          </motion.g>
        ))}
      </AnimatePresence>

      {/* 逆變器 / inverters */}
      <AnimatePresence>
        {invShown.map((k, i) => (
          <motion.g
            key={k}
            style={{ transformBox: 'fill-box', originY: 1 }}
            initial={reduce ? { opacity: 0 } : { y: -150, opacity: 0 }}
            animate={reduce ? { opacity: 1 } : { y: 0, opacity: 1, scaleY: [1, 1, 0.84, 1.04, 1] }}
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            transition={
              reduce
                ? { duration: 0.2 }
                : { y: { type: 'spring', stiffness: 420, damping: 16 }, opacity: { duration: 0.1 }, scaleY: { duration: 0.55, times: [0, 0.32, 0.45, 0.7, 1] } }
            }
          >
            <rect x={g.equipX + i * 24} y={invY} width={invW} height={invH} rx={3} fill="#FAFAFA" stroke="#D4D4D8" strokeWidth="1" />
            <rect x={g.equipX + i * 24} y={invY + invH - 3} width={invW} height={3} rx={1} fill="#D4D4D8" />
            <rect x={g.equipX + i * 24 + 4} y={invY + 5} width={12} height={7} rx={1.2} fill="#18181B" />
            <circle cx={g.equipX + i * 24 + 10} cy={invY + 17} r={1.8} fill={flowing ? '#F59E0B' : '#A1A1AA'} />
          </motion.g>
        ))}
      </AnimatePresence>
      {invUnits.length > 3 && <Count x={rackX - 3} y={invY - 16} n={invUnits.length} />}
      {/* 從第一台逆變器的左邊寫起：置中會壓到門柱，廠房還會和電池的字疊在一起 / starts at the first inverter: centred text ran into the gatepost and the battery's label */}
      {hasInverter && (
        <text x={g.equipX} y={GROUND + 13} fontSize="11" fontWeight="600" fill={night ? '#F4F4F5' : '#27272A'} style={{ fontVariantNumeric: 'tabular-nums' }}>
          {summary.inverterKw}kW
        </text>
      )}

      {/* 電池櫃 / battery rack */}
      {cellsShown > 0 && (
        <rect
          x={rackX - 2}
          y={GROUND - cellsShown * (cellH + cellGap) - 3}
          width={rackW + 4}
          height={cellsShown * (cellH + cellGap) + 3}
          rx={3}
          fill="#E4E4E7"
        />
      )}
      <AnimatePresence>
        {Array.from({ length: cellsShown }).map((_, i) => {
          const y = GROUND - (i + 1) * (cellH + cellGap);
          return (
            <motion.g
              key={i}
              initial={reduce ? { opacity: 0 } : { y: -140, opacity: 0 }}
              animate={reduce ? { opacity: 1 } : { y: 0, opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.12 } }}
              transition={reduce ? { duration: 0.2 } : { y: { type: 'spring', stiffness: 420, damping: 15 }, opacity: { duration: 0.1 } }}
            >
              <rect x={rackX} y={y} width={rackW} height={cellH} rx={1.5} fill="#18181B" />
              <rect
                x={rackX + 2}
                y={y + 1.6}
                width={rackW - 4}
                height={cellH - 3.2}
                rx={1}
                fill="#F59E0B"
                className={flowing ? 'charge' : undefined}
                style={{ animationDelay: `${i * 0.12}s` }}
              />
            </motion.g>
          );
        })}
      </AnimatePresence>
      {batteryPacks > 10 && <Count x={rackX + rackW + 2} y={GROUND - cellsShown * (cellH + cellGap) - 19} n={batteryPacks} />}
      {cellsShown > 0 && (
        <text x={caseType === 'commercial' ? rackX + rackW + 2 : rackX + rackW / 2} y={GROUND + 13} textAnchor={caseType === 'commercial' ? 'end' : 'middle'} fontSize="11" fontWeight="600" fill={night ? '#F4F4F5' : '#27272A'} style={{ fontVariantNumeric: 'tabular-nums' }}>
          {summary.batteryKwh}kWh
        </text>
      )}
    </svg>
  );
}
