import { motion } from 'framer-motion'
import { ArrowUpRight, Award, Code2, ExternalLink, Github, GraduationCap, Mail, MapPin, Medal, MessageCircle, Sparkles, Trophy, FileDown, BadgeCheck } from 'lucide-react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import SectionHeading from './components/SectionHeading'
import {
  achievements,
  education,
  experience,
  profile,
  projects,
  skillGroups,
  certifications
} from './data/portfolio'
import Education from './components/Education'
import Experience from './components/Experience'

const fadeUp = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }
const iconMap = { trophy: Trophy, award: Award, medal: Medal, code: Code2 }

function About() {
  return <section id="about" className="section-wrap py-24">
    <SectionHeading eyebrow="A little about me" title="Curiosity drives what I build." description="I’m a B.Tech student specializing in Computer Science and AI & ML, interested in building useful applications with emerging technologies."/>
    <div className="grid gap-6 lg:grid-cols-[1.2fr_.8fr]">
      <div className="glass rounded-3xl p-7 sm:p-9"><p className="leading-8 text-zinc-300">My interests sit at the intersection of <span className="text-violet-300">artificial intelligence, machine learning, and product development.</span> I enjoy taking a problem from an early idea to a working prototype — experimenting with models, building interfaces, connecting APIs, and deploying applications.</p><p className="mt-5 leading-8 text-zinc-400">Through internships, hackathons, and independent projects, I’m continuously strengthening my technical foundation and learning how to build technology that solves real problems.</p><div className="mt-8 flex flex-wrap gap-2"><span className="rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1.5 text-xs text-violet-200">Problem solving</span><span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-xs text-blue-200">Product building</span><span className="rounded-full border border-fuchsia-400/20 bg-fuchsia-400/10 px-3 py-1.5 text-xs text-fuchsia-200">Continuous learning</span></div></div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1"><div className="glass rounded-3xl p-6"><GraduationCap className="mb-4 text-violet-300"/><p className="text-xs uppercase tracking-widest text-zinc-500">Education</p><h3 className="mt-2 font-display text-lg font-semibold text-white">B.Tech CSE — AI & ML</h3><p className="mt-1 text-sm text-zinc-400">Vignan Institute of Technology and Science</p></div><div className="glass rounded-3xl p-6"><MapPin className="mb-4 text-blue-300"/><p className="text-xs uppercase tracking-widest text-zinc-500">Location</p><h3 className="mt-2 font-display text-lg font-semibold text-white">Andhra Pradesh, India</h3><p className="mt-1 text-sm text-zinc-400">Open to opportunities and collaboration</p></div></div>
    </div>
  </section>
}

function Skills() {
  return <section id="skills" className="border-y border-white/[0.05] bg-[#0c0a16] py-24"><div className="section-wrap"><SectionHeading eyebrow="My toolkit" title="Skills & technologies" description="Tools and technologies I’ve been learning and using across projects."/><div className="grid gap-4 sm:grid-cols-2">{skillGroups.map((group, i) => <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .08 }} key={group.title} className="glass rounded-3xl p-6"><div className="mb-5 flex items-center gap-3"><div className="rounded-xl bg-violet-400/10 p-2.5 text-violet-300"><Code2 size={19}/></div><h3 className="font-display text-lg font-semibold text-white">{group.title}</h3></div><div className="flex flex-wrap gap-2">{group.skills.map(skill => <span key={skill} className="rounded-lg border border-white/[0.08] bg-white/[0.035] px-3 py-2 text-sm text-zinc-300">{skill}</span>)}</div></motion.div>)}</div></div></section>
}

function Projects() {
  return <section id="projects" className="section-wrap py-24"><SectionHeading eyebrow="Selected work" title="Projects I’ve brought to life." description="A selection of applications and experiments that reflect my interest in AI, real-world problem solving, and product development."/><div className="grid gap-5 md:grid-cols-2">{projects.map((project, i) => <motion.article key={project.number} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: (i % 2) * .1 }} className="project-card glass flex flex-col rounded-3xl p-6 sm:p-7"><div className="mb-7 flex items-center justify-between"><span className="font-display text-sm font-semibold tracking-widest text-violet-300/70">PROJECT / {project.number}</span><div className="rounded-xl border border-white/10 p-2 text-zinc-400"><Sparkles size={17}/></div></div><p className="text-xs font-semibold uppercase tracking-wider text-blue-300">{project.category}</p><h3 className="font-display mt-2 text-2xl font-bold text-white">{project.name}</h3><p className="mt-4 flex-1 leading-7 text-zinc-400">{project.description}</p><div className="mt-6 flex flex-wrap gap-2">{project.tags.map(tag => <span key={tag} className="rounded-md bg-white/[0.05] px-2.5 py-1.5 text-[11px] text-zinc-400">{tag}</span>)}</div><div className="mt-7 flex gap-4 border-t border-white/[0.07] pt-5">{project.live && <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition hover:text-white">Live project <ExternalLink size={15}/></a>}{project.github && <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-400 transition hover:text-white"><Github size={15}/> Source code</a>}</div></motion.article>)}</div></section>
}


function Achievements() {
  return <section id="achievements" className="section-wrap py-24"><SectionHeading eyebrow="Milestones" title="Achievements & hackathons" description="A few milestones from competitions, coding challenges, and project showcases."/><div className="grid gap-4 sm:grid-cols-2">{achievements.map((item, i) => { const Icon = iconMap[item.icon] || Award; return <motion.div key={item.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} transition={{ delay: i * .08 }} className="glass rounded-3xl p-6"><div className="mb-5 inline-flex rounded-2xl bg-violet-400/10 p-3 text-violet-300"><Icon size={22}/></div><h3 className="font-display text-lg font-semibold text-white">{item.title}</h3><p className="mt-2 text-sm leading-6 text-zinc-400">{item.detail}</p></motion.div> })}</div></section>
}



function Certifications() {
  return (
    <section
      id="certifications"
      className="border-y border-white/[0.05] bg-[#0c0a16] py-24"
    >
      <div className="section-wrap">

        <SectionHeading
          eyebrow="Continuous learning"
          title="Certifications & credentials"
          description="Courses, technical training, and internship credentials that reflect my commitment to continuous learning."
        />

        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
            <BadgeCheck size={23} />
          </div>
          <div>
            <p className="font-semibold text-white">
              Learning never stops.
            </p>
            <p className="text-sm text-zinc-500">
              Technical knowledge through continuous practice.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {certifications.map((cert, index) => (
            <motion.article
              key={cert.name}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: (index % 3) * 0.08 }}
              className="glass group rounded-3xl p-6 transition duration-300 hover:-translate-y-2 hover:border-violet-400/30"
            >

              <div className="mb-6 flex items-center justify-between">
                <div className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
                  <Award size={23} />
                </div>

                <span className="rounded-full border border-violet-400/20 bg-violet-400/5 px-3 py-1 text-xs text-violet-300">
                  {cert.category}
                </span>
              </div>

              <h3 className="font-display text-lg font-semibold text-white">
                {cert.name}
              </h3>

              <p className="mt-3 text-sm text-blue-300">
                {cert.issuer}
              </p>

              <div className="mt-5 border-t border-white/[0.07] pt-4">

                <p className="text-xs text-zinc-500">
                  Completion date
                </p>

                <p className="mt-1 text-sm text-zinc-300">
                  {cert.date || 'Date not added'}
                </p>

              </div>

              {cert.credentialUrl ? (
                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-violet-300 hover:text-white"
                >
                  View certificate
                  <ExternalLink size={15} />
                </a>
              ) : (
                <p className="mt-5 text-xs text-zinc-600">
                  Certificate link not added yet
                </p>
              )}

            </motion.article>
          ))}

        </div>
      </div>
    </section>
  )
}

function Contact() {
  const emailReady = !profile.email.startsWith('YOUR_')
  return <section id="contact" className="relative overflow-hidden py-24"><div className="orb absolute -left-40 top-10 h-80 w-80 rounded-full bg-violet-700/20"/><div className="section-wrap relative"><div className="glass glow mx-auto max-w-4xl rounded-[2rem] p-8 text-center sm:p-14"><p className="section-kicker">Have an idea?</p><h2 className="font-display mt-4 text-4xl font-bold text-white sm:text-5xl">Let’s build something <span className="gradient-text">meaningful.</span></h2><p className="mx-auto mt-5 max-w-xl leading-7 text-zinc-400">I’m interested in AI/ML opportunities, internships, collaborative projects, and conversations about technology. Feel free to reach out.</p><div className="mt-9 flex flex-wrap justify-center gap-3">{emailReady ? <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-violet-400"><Mail size={17}/> Email me</a> : <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/5 px-5 py-3 text-sm text-amber-200"><Mail size={16}/> Add your email in portfolio.js</span>}<a href={profile.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3.5 text-sm font-semibold text-zinc-200 transition hover:bg-white/5"><MessageCircle size={17}/> LinkedIn</a></div><div className="mt-8 flex items-center justify-center gap-5 text-zinc-500"><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white"><Github size={20}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white"><ArrowUpRight size={20}/></a></div></div></div></section>
}

function Footer() {
  return <footer className="border-t border-white/[0.06] py-7"><div className="section-wrap flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left"><a href="#home" className="font-display text-xl font-bold text-white">PL<span className="text-violet-400">.</span></a><p className="text-xs text-zinc-600">© {new Date().getFullYear()} Puja Lokku. Designed & built with curiosity.</p><a href="#home" className="text-xs text-zinc-500 transition hover:text-violet-300">Back to top ↑</a></div></footer>
}

export default function App() {
  return <div className="min-h-screen overflow-hidden bg-[#080711] text-zinc-100"><Navbar/><main><Hero/><About/><Education/><Skills/><Projects/><Experience/><Achievements/><Certifications/><Contact/></main><Footer/></div>
}
