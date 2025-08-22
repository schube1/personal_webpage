import { profile } from '@/data/profile'

export default function Highlights() {
  return (
    <section className="section" aria-labelledby="highlights">
      <h2 id="highlights" className="h2 mb-6">Highlights</h2>
      <div className="grid md:grid-cols-3 gap-4">
        {profile.highlights.map((h) => (
          <div key={h.title} className="card">
            <div className="font-semibold">{h.title}</div>
            <p className="p mt-2">{h.detail}</p>
          </div>
        ))}
      </div>
    </section>
  )
} 