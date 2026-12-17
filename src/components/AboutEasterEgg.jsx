"use client"

import { useCallback, useRef, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"

import { ParticleAgent } from "./ui/particle-agent"
import AboutUsPage30Demo from "./ui/about-us-page-30-demo"

const STEP = 0.025
const MOVE_COOLDOWN = 220

const AboutEasterEgg = () => {
  const [progress, setProgress] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const lastMove = useRef(0)

  const addProgress = useCallback(() => {
    if (revealed) return

    const now = performance.now()
    if (now - lastMove.current < MOVE_COOLDOWN) return
    lastMove.current = now

    setProgress((prev) => {
      const next = Math.min(1, prev + STEP)
      if (next >= 1) setRevealed(true)
      return next
    })
  }, [revealed])

  const percent = Math.round(progress * 100)

  const reveal = useCallback(() => {
    setProgress(1)
    setRevealed(true)
  }, [])

  return (
    <div id="beyond-code" className="relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <AnimatePresence mode="wait" initial={false}>
        {!revealed ? (
          <motion.div
            key="agent"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-black shadow-card"
          >
            <div
              role="button"
              tabIndex={0}
              onClick={reveal}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault()
                  reveal()
                }
              }}
              onPointerEnter={addProgress}
              onPointerMove={addProgress}
              aria-label="Agente de partículas. Move o cursor sobre ele ou clica para descobrir os bastidores."
              className="cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#915eff]"
            >
              <ParticleAgent state="idle" className="h-[360px] w-full sm:h-[460px]" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-4 pb-6 pt-16 text-center"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-white/60">
                Bastidores bloqueados
              </p>
              <p className="max-w-xs text-sm text-white/85">
                Move o cursor sobre o agente ou clica para saber mais.
              </p>

              <div
                role="progressbar"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={percent}
                aria-label="Progresso para desbloquear os bastidores"
                className="mt-1 w-full max-w-xs overflow-hidden rounded-full border border-white/10 bg-white/10"
              >
                <div
                  className="h-1.5 rounded-full bg-gradient-to-r from-[#915eff] to-[#00bfff] transition-[width] duration-200 ease-out"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <p className="text-[10px] font-medium tabular-nums uppercase tracking-[0.25em] text-white/50">
                {percent}%
              </p>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation()
                  reveal()
                }}
                className="pointer-events-auto mt-1 rounded-full bg-gradient-to-r from-[#915eff] to-[#00bfff] px-5 py-2 text-xs font-semibold tracking-wide text-white shadow-[0_8px_24px_-8px_rgba(145,94,255,0.9)] transition-transform duration-200 hover:scale-105 active:scale-95"
              >
                Clica para saber mais
              </button>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          >
            <AboutUsPage30Demo />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default AboutEasterEgg
