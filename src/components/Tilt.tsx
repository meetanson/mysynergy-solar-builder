import { motion, useReducedMotion, useSpring } from 'framer-motion';
import type { PointerEvent, ReactNode } from 'react';

const SPRING = { stiffness: 160, damping: 22 };

/**
 * 像建築模型一樣，跟著滑鼠微微轉動。做法參考 Aceternity UI 的 3D Card，但程式是自己寫的（它的授權不允許散布原始檔）。
 * Tilts like an architect's model. The interaction follows Aceternity UI's 3D Card; this code is our own.
 */
export function Tilt({ children, className = '', max = 5 }: { children: ReactNode; className?: string; max?: number }) {
  const reduce = useReducedMotion();
  const rotateX = useSpring(0, SPRING);
  const rotateY = useSpring(0, SPRING);
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 2 * max);
    rotateX.set((0.5 - (e.clientY - r.top) / r.height) * max);
  };
  const leave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };
  return (
    <div className={className} style={{ perspective: 900 }} onPointerMove={move} onPointerLeave={leave}>
      <motion.div className="h-full w-full" style={{ rotateX, rotateY, scale: 1.02 }}>
        {children}
      </motion.div>
    </div>
  );
}
