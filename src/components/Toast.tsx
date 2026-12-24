import { AnimatePresence, motion } from 'framer-motion';

export interface ToastAction { label: string; run: () => void }

export function Toast({ message, action }: { message: string | null; action?: ToastAction }) {
  return (
    <div className="pointer-events-none fixed inset-x-0 top-20 z-[60] flex justify-center px-4" role="status" aria-live="polite">
      <AnimatePresence>
        {message && (
          <motion.div
            key={message}
            initial={{ y: -8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -8, opacity: 0 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="flex items-center gap-2 rounded-full border border-zinc-700/40 bg-toast px-4 py-2 text-sm font-medium text-white"
          >
            <span className="grid h-5 w-5 place-items-center rounded-full bg-amber text-on-amber">
              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M3.5 8.5l3 3 6-7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            {message}
            {action && (
              <button type="button" onClick={action.run} className="ui pointer-events-auto -my-2 -mr-3 min-h-11 rounded-full px-3 font-semibold text-[#FCD34D] underline underline-offset-4 hover:text-white focus-visible:outline-white">
                {action.label}
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
