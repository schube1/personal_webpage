import { profile } from '@/data/profile'

export default function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <h2 id="experience-title" className="h2 mb-6">Experience</h2>
      <div className="space-y-4">
        {profile.experience.map((e) => (
          <div key={e.role} className="card">
            <div className="flex items-center justify-between">
              <div className="font-semibold">{e.role}</div>
              <div className="text-sm text-gray-500 dark:text-gray-400">{e.org} · {e.dates}</div>
            </div>
            <ul className="mt-2 list-disc pl-6 space-y-1 text-sm">
              {e.bullets.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
} 