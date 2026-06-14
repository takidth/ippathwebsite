import React from 'react'
import { motion } from 'framer-motion'

export const TestimonialsColumn = ({ className, testimonials, duration }) => {
  return (
    <div className={className} style={{ overflow: 'hidden' }}>
      <motion.div
        animate={{ translateY: '-50%' }}
        transition={{
          duration: duration || 10,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[...new Array(2).fill(0).map((_, index) => (
          <React.Fragment key={index}>
            {testimonials.map(({ text, initials, color, name, role }, i) => (
              <div
                className="p-6 rounded-2xl border border-white/[0.06] bg-white/[0.03] max-w-xs w-full"
                key={i}
              >
                <p className="text-sm text-slate-400 leading-relaxed">{text}</p>
                <div className="flex items-center gap-3 mt-5 pt-4 border-t border-white/[0.06]">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${color}`}
                  >
                    <span className="text-xs font-bold text-white">{initials}</span>
                  </div>
                  <div className="flex flex-col">
                    <div className="font-medium text-white text-sm leading-tight">{name}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{role}</div>
                  </div>
                </div>
              </div>
            ))}
          </React.Fragment>
        ))]}
      </motion.div>
    </div>
  )
}
