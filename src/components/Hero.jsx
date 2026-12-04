
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Github, Linkedin, Sparkles } from 'lucide-react'
import { profile } from '../data/portfolio'

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[780px] items-center overflow-hidden pt-24">
      <div className="grid-bg absolute inset-0" />
      <div className="orb absolute -left-40 top-28 h-80 w-80 rounded-full bg-violet-700/25" />
      <div className="orb absolute -right-32 top-52 h-96 w-96 rounded-full bg-blue-700/20" />

      <div className="section-wrap relative grid items-center gap-14 py-20 lg:grid-cols-[1.15fr_.85fr]">

        {/* LEFT: INTRODUCTION */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .7 }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[0.08] px-4 py-2 text-xs font-medium text-violet-200">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
            Open to learning, collaboration & opportunities
          </div>

          <p className="section-kicker mb-4">Hello, I’m</p>

          <h1 className="font-display text-5xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl xl:text-7xl">
            Puja <span className="gradient-text">Lokku.</span>
          </h1>

          <h2 className="font-display mt-5 text-2xl font-semibold text-zinc-200 sm:text-3xl">
            AI/ML Engineer <span className="text-violet-400">&</span> Developer
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-zinc-400">
            I enjoy turning ideas into practical technology. I build AI-powered
            applications, explore machine learning, and create solutions that
            aim to make a meaningful difference.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition hover:-translate-y-0.5 hover:bg-violet-400"
            >
              Explore my work <ArrowUpRight size={17} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-zinc-200 transition hover:border-violet-300/50 hover:bg-white/5"
            >
              Get in touch
            </a>
          </div>

          <div className="mt-9 flex items-center gap-5 text-zinc-500">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition hover:text-white">
              <Github size={20} />
            </a>

            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition hover:text-white">
              <Linkedin size={20} />
            </a>

            <span className="h-px w-12 bg-white/15" />
            <span className="text-xs tracking-wide">BASED IN INDIA</span>
          </div>
        </motion.div>

        {/* RIGHT: PROFILE PHOTO */}
        <motion.div
          initial={{ opacity: 0, scale: .92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: .8, delay: .15 }}
          className="relative mx-auto w-full max-w-[420px]"
        >
          <div className="orb absolute inset-8 rounded-full bg-violet-600/30" />

          <div className="glass glow relative rounded-[2rem] p-6 sm:p-8">

            <div className="mb-5 flex items-center justify-between">
              <span className="text-xs font-semibold tracking-[.2em] text-zinc-500">
                BUILD / LEARN / REPEAT
              </span>
              <Sparkles className="text-violet-300" size={19} />
            </div>

            
{/* Circular professional profile photograph */}
<div className="relative flex justify-center py-4">

  {/* Purple and blue glow */}
  <div className="absolute h-72 w-72 rounded-full
    bg-gradient-to-r from-violet-600 to-blue-500
    opacity-40 blur-3xl sm:h-80 sm:w-80" />

  {/* Outer gradient ring */}
  <div className="relative rounded-full bg-gradient-to-br
    from-violet-400 via-purple-500 to-blue-500
    p-[4px] shadow-2xl shadow-violet-500/30
    transition duration-500 hover:scale-105">

    {/* Circular photo */}
    <div className="h-64 w-64 overflow-hidden rounded-full
      border-4 border-[#17132a] sm:h-72 sm:w-72">

      <img
        src="/images/puja.jpg"
        alt="Puja Lokku - AI/ML Engineer"
        className="h-full w-full rounded-full object-cover"
        style={{
          objectPosition: 'center 65%',
          transform: 'scale(1.2)'
        }}
      />

    </div>
  </div>
</div>


            {/* Personal details */}
            <div className="mt-5 grid grid-cols-2 gap-3">

              <div className="rounded-2xl bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-bold text-white">8.9</p>
                <p className="mt-1 text-xs text-zinc-500">Current CGPA</p>
              </div>

              <div className="rounded-2xl bg-white/[0.04] p-4">
                <p className="font-display text-2xl font-bold text-white">2028</p>
                <p className="mt-1 text-xs text-zinc-500">Graduation target</p>
              </div>

            </div>

            <div className="mt-5 flex items-center gap-2 text-xs text-zinc-500">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              Curious mind. Practical builder.
            </div>

          </div>

          {/* Floating label */}
          <div className="absolute -bottom-5 -left-5 hidden items-center gap-2 rounded-2xl border border-white/10 bg-[#151126] px-4 py-3 shadow-xl sm:flex">
            <Sparkles size={16} className="text-blue-300" />
            <span className="text-xs text-zinc-300">
              Ideas into intelligent products
            </span>
          </div>

        </motion.div>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-zinc-600 transition hover:text-violet-300"
      >
        <ArrowDown size={19} />
      </a>
    </section>
  )
}
