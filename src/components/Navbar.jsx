import { useState } from 'react'
import { Menu, X, Github, Linkedin } from 'lucide-react'
import { profile } from '../data/portfolio'

const links = [
  ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'],
  ['Experience', '#experience'], ['Achievements', '#achievements'], ['Contact', '#contact'],['Experience', '#experience']
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-[#080711]/80 backdrop-blur-xl">
      <nav className="section-wrap flex h-[72px] items-center justify-between">
        <a href="#home" className="font-display text-2xl font-bold tracking-tight text-white">PL<span className="text-violet-400">.</span></a>
        <div className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => <a className="nav-link text-sm" href={href} key={label}>{label}</a>)}
        </div>
        <div className="hidden items-center gap-3 lg:flex">
          <a aria-label="GitHub" href={profile.github} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-2 text-zinc-400 transition hover:border-violet-400/50 hover:text-white"><Github size={17}/></a>
          <a aria-label="LinkedIn" href={profile.linkedin} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 p-2 text-zinc-400 transition hover:border-violet-400/50 hover:text-white"><Linkedin size={17}/></a>
          <a href="#contact" className="rounded-full bg-violet-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-400">Let’s talk</a>
        </div>
        <button className="text-zinc-200 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
      </nav>
      {open && <div className="border-t border-white/10 bg-[#0c0a17] px-6 py-5 lg:hidden">
        <div className="flex flex-col gap-4">{links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)} className="text-sm text-zinc-300">{label}</a>)}</div>
      </div>}
    </header>
  )
}
