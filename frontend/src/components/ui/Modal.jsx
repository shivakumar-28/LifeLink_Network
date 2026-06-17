import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/utils/cn'

export function Modal({ open, onClose, children, className, panelClassName }) {
  if (!open) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-[200] flex items-center justify-center p-3 sm:p-4 bg-black/40 backdrop-blur-[2px]"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className={cn(
          'relative w-[750px] h-auto bg-white rounded-[28px] shadow-2xl overflow-hidden',
          'ring-1 ring-black/[0.04]',
          panelClassName
          )}
        >
          <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-red-400 via-red-500 to-pink-500 shadow-[0_2px_12px_rgba(239,68,68,0.35)]" />
          <div className={cn('p-8', className)}>{children}</div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
