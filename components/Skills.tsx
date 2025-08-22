import { profile } from '@/data/profile'

export default function Skills() {
  const s = profile.skills
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <h2 id="skills-title" className="h2 mb-6">Skills</h2>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="card"><div className="font-semibold">Languages</div><div className="mt-2 flex flex-wrap gap-2">{s.languages.map(x=> <span key={x} className="tag">{x}</span>)}</div></div>
        <div className="card"><div className="font-semibold">Frameworks</div><div className="mt-2 flex flex-wrap gap-2">{s.frameworks.map(x=> <span key={x} className="tag">{x}</span>)}</div></div>
        <div className="card"><div className="font-semibold">ML/Tools</div><div className="mt-2 flex flex-wrap gap-2">{[...s.ml, ...s.tools].map(x=> <span key={x} className="tag">{x}</span>)}</div></div>
      </div>
    </section>
  )
} 