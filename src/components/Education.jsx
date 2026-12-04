
import { education } from '../data/portfolio'

export default function Education() {
  return (
    <section id="education" className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        <p className="text-sm font-semibold tracking-[0.25em] text-violet-400 mb-3">
          MY ACADEMIC BACKGROUND
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
          Education & Academic Journey
        </h2>

        <p className="text-gray-400 mb-14 max-w-2xl">
          My academic journey, from building a strong foundation
          to exploring Artificial Intelligence and Machine Learning.
        </p>

        <div className="relative border-l border-violet-500/30 ml-3 space-y-8">

          {education.map((item, index) => (
            <div key={index} className="relative pl-8">

              <div className="absolute -left-[7px] top-6 w-3 h-3 rounded-full bg-violet-400 ring-4 ring-violet-500/10" />

              <div className="rounded-2xl border border-violet-500/20 bg-[#100e1d] p-6 md:p-8 hover:border-violet-400/60 transition-all duration-300">

                <div className="flex flex-wrap justify-between gap-3 mb-5">

                  <span className="text-violet-400 text-sm font-semibold">
                    {item.period}
                  </span>

                  <span className="text-xs px-3 py-1 rounded-full bg-violet-500/10 text-violet-300">
                    {item.status}
                  </span>

                </div>

                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">
                  {item.degree}
                </h3>

                <p className="text-violet-300 mb-2">
                  {item.specialization}
                </p>

                <p className="text-gray-400 mb-6">
                  {item.institution}
                </p>

                <div className="inline-flex items-center gap-2 rounded-xl bg-violet-500/10 border border-violet-400/20 px-4 py-3">
                  <span className="text-sm text-gray-400">
                    Academic Score
                  </span>
                  <span className="font-bold text-white">
                    {item.score}
                  </span>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}
