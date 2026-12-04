
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        <p className="text-sm font-semibold tracking-[0.25em] text-violet-400 mb-3">
          PROFESSIONAL EXPERIENCE
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Internships & Practical Experience
        </h2>

        <p className="text-gray-400 mb-14 max-w-2xl">
          My internship experiences and the practical skills I developed
          while working on real-world projects.
        </p>

        <div className="space-y-8">
          {experience.map((item, index) => (
            <div
              key={index}
              className="rounded-2xl border border-violet-500/20 bg-[#100e1d] p-6 md:p-8 hover:border-violet-400/60 transition-all duration-300"
            >
              <div className="flex flex-wrap justify-between gap-3 mb-4">
                <span className="text-violet-400 font-semibold">
                  {item.period}
                </span>
              </div>

              <h3 className="text-xl md:text-2xl font-bold text-white">
                {item.role}
              </h3>

              <p className="text-violet-300 mt-2 mb-4">
                {item.company}
              </p>

              <p className="text-gray-400 leading-relaxed mb-5">
                {item.detail}
              </p>

              {item.highlights && (
                <ul className="space-y-2 mb-5">
                  {item.highlights.map((point, i) => (
                    <li key={i} className="text-gray-400 text-sm flex gap-2">
                      <span className="text-violet-400">▹</span>
                      {point}
                    </li>
                  ))}
                </ul>
              )}

              {item.technologies && (
                <div className="flex flex-wrap gap-2 mt-4">
                  {item.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full text-xs bg-violet-500/10 text-violet-300 border border-violet-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
