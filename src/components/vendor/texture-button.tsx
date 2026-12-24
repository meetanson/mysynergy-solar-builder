/**
 * TextureButton — Cult UI (https://www.cult-ui.com). MIT, see THIRD_PARTY_NOTICES.md.
 * Changes: one amber variant in the brand palette, pill radius, 48px target, disabled state; no cva or Radix Slot.
 */
import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { cn } from '../../lib/cn';

export const TextureButton = forwardRef<HTMLButtonElement, ButtonHTMLAttributes<HTMLButtonElement> & { innerClassName?: string }>(
  function TextureButton({ children, className, innerClassName, ...props }, ref) {
    return (
      <button
        ref={ref}
        className={cn(
          'ui group/texture rounded-full border border-amber-deep/40 bg-gradient-to-b from-[#FCD34D] to-amber p-px text-on-amber shadow-[0_1px_2px_rgba(9,9,11,0.12)] active:scale-[0.98]',
          'disabled:cursor-not-allowed disabled:border-zinc-200 disabled:from-zinc-100 disabled:to-zinc-100 disabled:text-zinc-500 disabled:shadow-none disabled:active:scale-100',
          className,
        )}
        {...props}
      >
        <span
          className={cn(
            'ui flex min-h-[44px] w-full items-center justify-center rounded-full bg-gradient-to-b from-amber-bright to-[#E08A0B] font-semibold group-hover/texture:from-[#FBBF24] group-hover/texture:to-amber-bright group-disabled/texture:from-zinc-100 group-disabled/texture:to-zinc-100',
            innerClassName,
          )}
        >
          {children}
        </span>
      </button>
    );
  },
);
