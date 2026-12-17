"use client"

import { useRef, useState, useCallback, useEffect } from "react"
import { motion } from "framer-motion"
import { Toaster, toast } from "react-hot-toast"
import Confetti from "react-confetti"
import { CheckCircle2, Loader2, Mail, MessageCircle, MessageSquare, Phone, Send, User } from "lucide-react"

import { styles } from "../styles"
import { EarthCanvas } from "./canvas"
import { SectionWrapper } from "../hoc"
import { slideIn } from "../utils/motion"

const WHATSAPP_NUMBER = "244953277055"
const PHONE_DISPLAY = "+244 953 277 055"

const Contact = () => {
  const formRef = useRef()
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  })

  const [loading, setLoading] = useState(false)
  const [sent, setSent] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [windowDimension, setWindowDimension] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  const detectSize = () => {
    setWindowDimension({
      width: window.innerWidth,
      height: window.innerHeight,
    })
  }

  useEffect(() => {
    window.addEventListener("resize", detectSize)
    return () => {
      window.removeEventListener("resize", detectSize)
    }
  }, [])

  useEffect(() => {
    if (showConfetti) {
      document.body.style.overflowX = "hidden"
    } else {
      document.body.style.overflowX = ""
    }

    return () => {
      document.body.style.overflowX = ""
    }
  }, [showConfetti])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Preencha todos os campos antes de enviar. ⚠️", {
        duration: 3000,
        position: "bottom-right",
      })
      return
    }

    setLoading(true)

    const text = [
      "Olá Mário! 👋",
      "",
      `Nome: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      "",
      form.message.trim(),
    ].join("\n")

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
    window.open(url, "_blank", "noopener,noreferrer")

    setLoading(false)
    setSent(true)
    setShowConfetti(true)
    toast.success("Mensagem pronta! Confirme o envio no WhatsApp. ✅", {
      duration: 3500,
      position: "bottom-right",
    })
    setForm({ name: "", email: "", message: "" })

    setTimeout(() => {
      setSent(false)
      setShowConfetti(false)
    }, 5000)
  }

  const handleConfettiComplete = useCallback(() => {
    setShowConfetti(false)
  }, [])

  return (
    <div className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden no-select`}>
      <Toaster />
      {showConfetti && (
        <Confetti
          width={windowDimension.width}
          height={windowDimension.height}
          recycle={false}
          numberOfPieces={windowDimension.width > 768 ? 200 : 100}
          onConfettiComplete={handleConfettiComplete}
        />
      )}

      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.85] bg-tertiary/80 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.4)]"
      >
        <div className="flex flex-col gap-2">
          <p className="text-sm sm:text-[16px] text-secondary uppercase tracking-wider text-left">Contacto</p>
          <h3 className="text-white font-black text-[32px] sm:text-[42px] leading-tight">
            Vamos conversar.
          </h3>
          <p className="text-secondary text-sm sm:text-base max-w-md">
            Envie a sua mensagem diretamente para o meu WhatsApp. Respondo o mais rápido possível.
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-2xl border border-emerald-400/25 bg-emerald-400/10 px-4 py-3 transition-all duration-300 hover:border-emerald-400/50 hover:bg-emerald-400/15"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-300">
              <MessageCircle className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs uppercase tracking-wider text-emerald-300/80">
                WhatsApp
              </span>
              <span className="block truncate text-sm font-semibold text-white">
                Resposta rápida
              </span>
            </span>
          </a>

          <a
            href={`tel:+${WHATSAPP_NUMBER}`}
            className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-black-100/50 px-4 py-3 transition-all duration-300 hover:border-[#915eff]/40 hover:bg-black-100/70"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#915eff]/15 text-[#cbb8ff]">
              <Phone className="h-5 w-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-xs uppercase tracking-wider text-secondary">
                Telefone
              </span>
              <span className="block truncate text-sm font-semibold text-white">
                {PHONE_DISPLAY}
              </span>
            </span>
          </a>
        </div>

        <form ref={formRef} onSubmit={handleSubmit} className="mt-8 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex-1">
              <label className="flex flex-col">
                <span className="text-white font-medium mb-3 flex items-center gap-2 text-sm">
                  <User className="h-4 w-4 text-[#cbb8ff]" />
                  Nome
                </span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="O seu nome"
                  className="bg-black-100/50 backdrop-blur-sm py-3.5 px-5 placeholder:text-secondary/70 text-white rounded-xl outline-none border border-white/15 font-medium transition-all duration-300 focus:ring-2 focus:ring-[#915eff]/50 focus:border-[#915eff] focus:bg-black-100/70 hover:border-white/25"
                />
              </label>
            </div>
            <div className="flex-1">
              <label className="flex flex-col">
                <span className="text-white font-medium mb-3 flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-[#cbb8ff]" />
                  Email
                </span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="O seu email"
                  className="bg-black-100/50 backdrop-blur-sm py-3.5 px-5 placeholder:text-secondary/70 text-white rounded-xl outline-none border border-white/15 font-medium transition-all duration-300 focus:ring-2 focus:ring-[#915eff]/50 focus:border-[#915eff] focus:bg-black-100/70 hover:border-white/25"
                />
              </label>
            </div>
          </div>

          <label className="flex flex-col">
            <span className="text-white font-medium mb-3 flex items-center gap-2 text-sm">
              <MessageSquare className="h-4 w-4 text-[#cbb8ff]" />
              Mensagem
            </span>
            <textarea
              rows={6}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="Olá Mário, gostaria de conversar sobre uma oportunidade..."
              className="bg-black-100/50 backdrop-blur-sm py-3.5 px-5 placeholder:text-secondary/70 text-white rounded-xl outline-none border border-white/15 font-medium transition-all duration-300 focus:ring-2 focus:ring-[#915eff]/50 focus:border-[#915eff] focus:bg-black-100/70 hover:border-white/25 resize-none"
            />
          </label>

          <button
            type="submit"
            className="relative bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(16,185,129,0.35)] hover:shadow-[0_0_30px_rgba(16,185,129,0.55)] hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 overflow-hidden group"
            disabled={loading}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            {loading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : sent ? (
              <>
                <CheckCircle2 className="h-5 w-5" />
                <span>WhatsApp aberto</span>
              </>
            ) : (
              <>
                <span>Enviar via WhatsApp</span>
                <Send className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </>
            )}
          </button>

          <p className="text-[11px] sm:text-xs text-secondary/80 text-center -mt-1">
            A mensagem abre no WhatsApp para confirmação antes do envio.
          </p>
        </form>
      </motion.div>

      <motion.div variants={slideIn("right", "tween", 0.2, 1)} className="xl:flex-1 xl:h-auto md:h-[550px] h-[350px]">
        <EarthCanvas />
      </motion.div>
    </div>
  )
}

export default SectionWrapper(Contact, "contact")
