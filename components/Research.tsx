import { profile } from '@/data/profile'

export default function Research() {
  return (
    <section className="section" id="research" aria-labelledby="research-title">
      <h2 id="research-title" className="h2 mb-6">Research</h2>
      <div className="grid md:grid-cols-2 gap-4">
        {profile.research.map((r) => (
          <article key={r.title} className="card">
            <div className="font-semibold">{r.title}</div>
            <p className="p mt-2">{r.summary}</p>
            <div className="mt-3 flex gap-2">
              {r.links.paper && <a className="tag" href={r.links.paper}>Paper</a>}
              {r.links.repo && <a className="tag" href={r.links.repo}>Code</a>}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
} 