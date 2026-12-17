"use client"

import { useEffect, useRef } from "react"
import { motion, useAnimation, useInView } from "framer-motion"

import { styles } from "../styles"
import { SectionWrapper } from "../hoc"
import { fadeIn } from "../utils/motion"
import { profilepic } from "../assets"

const HIGHLIGHTS = [
  {
    icon: "👨‍💻",
    title: "Engenharia de Software",
    text: "Mais de 3 anos de experiência em desenvolvimento de software e tecnologias de nuvem.",
  },
  {
    icon: "🎓",
    title: "Formação técnica",
    text: "Técnico Médio concluído no Instituto de Telecomunicações (Itel).",
  },
  {
    icon: "🛠",
    title: "Software confiável",
    text: "Construção de software confiável e escalável que faz a diferença.",
  },
  {
    icon: "🔧",
    title: "Automação",
    text: "Automatizo fluxos, otimizo sistemas e transformo desafios complexos em resultados reais.",
  },
]

const STATS = [
  { value: "3+", label: "Anos de experiência" },
  { value: "10+", label: "Projetos entregues" },
  { value: "20+", label: "Tecnologias" },
]

const SOCIALS = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/mario_fernandes07?igsh=MWplMTI0anczcHRveQ==",
    gradient: "from-blue-500 to-purple-500",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
    gradient: "from-blue-400 to-blue-600",
  },
  {
    label: "GitHub",
    href: "https://github.com/Mario3902",
    gradient: "from-gray-600 to-gray-800",
  },
]

const About = () => {
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { once: true, amount: 0.2 })
  const mainControls = useAnimation()

  useEffect(() => {
    if (isInView) {
      mainControls.start("visible")
    }
  }, [isInView, mainControls])

  return (
    <div ref={sectionRef} className="pt-[60px] md:pt-0 overflow-hidden">
      <motion.div
        initial="hidden"
        animate={mainControls}
        variants={{
          hidden: { opacity: 0, y: -20 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
        }}
      >
        <p className={styles.sectionSubText}>Introdução</p>
      </motion.div>

      <motion.div
        initial="hidden"
        animate={mainControls}
        variants={{
          hidden: { opacity: 0, y: -20 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
        }}
      >
        <h2 className={styles.sectionHeadText}>Visão Geral.</h2>
      </motion.div>

      <div className="mt-12 flex flex-col lg:flex-row items-center lg:items-stretch gap-8 lg:gap-10">
        <motion.div
          variants={fadeIn("right", "spring", 0.4, 0.75)}
          className="w-full lg:w-[360px] shrink-0 flex flex-col items-center"
        >
          <div className="relative w-full max-w-[340px]">
            <div
              aria-hidden="true"
              className="absolute -inset-5 rounded-[38px] bg-[#915eff]/25 blur-3xl"
            />
            <div className="relative rounded-[32px] border border-white/10 bg-tertiary p-2 shadow-card">
              <div className="relative overflow-hidden rounded-[24px] bg-[#0b0a1f]">
                <img
                  src={profilepic || "/placeholder.svg"}
                  alt="Mário Fernandes"
                  className="h-[380px] w-full object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050816] via-[#050816]/70 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4">
                  <div>
                    <p className="text-white font-semibold text-lg leading-tight">
                      Mário Fernandes
                    </p>
                    <p className="text-secondary text-xs mt-1">Software Engineer</p>
                  </div>
                  <span
                    className="mb-1 flex h-3 w-3 shrink-0 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]"
                    title="Disponível para novos projetos"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 justify-center">
            {SOCIALS.map((social) => (
              <motion.button
                key={social.label}
                type="button"
                className={`px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r ${social.gradient} rounded-xl border border-white/10 shadow-[0_5px_0_0_rgba(0,0,0,0.45)] transition-all duration-100 ease-in-out hover:shadow-[0_3px_0_0_rgba(0,0,0,0.45)] hover:translate-y-[2px] active:translate-y-1 active:shadow-none select-none`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => window.open(social.href, "_blank")}
              >
                {social.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={fadeIn("left", "spring", 0.5, 0.75)}
          className="w-full flex-1 min-w-0"
        >
          <div className="h-full rounded-3xl border border-white/10 bg-tertiary/70 p-6 sm:p-8 shadow-card">
            <div className="flex flex-wrap gap-2 mb-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                Disponível para colaborar
              </span>
              <span className="inline-flex items-center rounded-full border border-[#915eff]/25 bg-[#915eff]/10 px-3 py-1 text-xs font-medium text-[#cbb8ff]">
                Cloud & Automação
              </span>
            </div>

            <p className="text-secondary text-[16px] sm:text-[17px] leading-relaxed">
              Sou um{" "}
              <span className="text-white font-semibold">Software Engineer</span>{" "}
              com mais de 3 anos de experiência em desenvolvimento de software e
              tecnologias de nuvem. Gosto de transformar problemas complexos em
              soluções simples, confiáveis e escaláveis.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-white/10 bg-primary/60 p-4 transition-all duration-300 hover:border-[#915eff]/40 hover:bg-[#100d25]"
                >
                  <div className="flex items-start gap-3">
                    <span className="text-xl leading-none mt-0.5 transition-transform duration-300 group-hover:scale-110">
                      {item.icon}
                    </span>
                    <div>
                      <h3 className="text-white text-sm font-semibold">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-secondary text-[13px] leading-relaxed">
                        {item.text}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-5 flex items-center gap-2 text-sm text-secondary">
              <span aria-hidden="true">💡</span>
              Sempre curioso e aprendendo constantemente.
            </p>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-tertiary/70 px-3 py-4 text-center"
              >
                <p className="text-2xl sm:text-3xl font-black bg-gradient-to-r from-[#915eff] to-[#00bfff] bg-clip-text text-transparent">
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] sm:text-xs text-secondary leading-tight">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default SectionWrapper(About, "about")
