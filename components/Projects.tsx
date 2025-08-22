import { profile } from '@/data/profile'

export default function Projects() {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <h2 id="projects-title" className="h2 mb-6">Projects</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {profile.projects.map((p) => (
          <article key={p.title} className="card">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-lg">{p.title}</h3>
              <div className="flex gap-2">
                {p.links.demo && <a className="tag" href={p.links.demo}>Demo</a>}
                {p.links.repo && <a className="tag" href={p.links.repo}>Code</a>}
                {p.links.writeup && <a className="tag" href={p.links.writeup}>Write‑up</a>}
              </div>
            </div>
            <p className="p mt-2">{p.tagline}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.stack.map(s => <span key={s} className="tag">{s}</span>)}
            </div>
            <ul className="mt-3 list-disc pl-6 space-y-1 text-sm">
              {p.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  )
} 