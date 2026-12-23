/**
 * SlidingNumber — Motion Primitives (https://motion-primitives.com). MIT, see THIRD_PARTY_NOTICES.md.
 * Changes: em-based offsets instead of react-use-measure, thousands separators, reduced motion,
 * and a plain text copy for screen readers.
 */
import { motion, useReducedMotion, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { useEffect } from 'react';

const TRANSITION = { stiffness: 280, damping: 30, mass: 0.6 };

function Digit({ value, reduce }: { value: number; reduce: boolean }) {
  const spring = useSpring(value, TRANSITION);
  useEffect(() => {
    if (reduce) spring.jump(value);
    else spring.set(value);
  }, [reduce, spring, value]);
  return (
    <span className="relative inline-block h-[1em] w-[1ch] overflow-hidden leading-none">
      {Array.from({ length: 10 }, (_, i) => (
        <Numeral key={i} mv={spring} number={i} />
      ))}
    </span>
  );
}

function Numeral({ mv, number }: { mv: MotionValue<number>; number: number }) {
  const y = useTransform(mv, (latest) => {
    const offset = (10 + number - (latest % 10)) % 10;
    return `${offset > 5 ? offset - 10 : offset}em`;
  });
  return (
    <motion.span style={{ y }} className="absolute inset-0 flex items-center justify-center">
      {number}
    </motion.span>
  );
}

export function SlidingNumber({ value }: { value: number }) {
  const reduce = useReducedMotion() ?? false;
  const text = Math.round(Math.abs(value)).toLocaleString('en-US');
  return (
    <span className="inline-flex">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="tnum inline-flex">
        {text.split('').map((ch, i) => {
          const key = text.length - i; // 從個位數起算，位數增加時不會整排重來 / keyed from the units digit
          return ch === ',' ? <span key={key} className="leading-none">,</span> : <Digit key={key} value={Number(ch)} reduce={reduce} />;
        })}
      </span>
    </span>
  );
}
