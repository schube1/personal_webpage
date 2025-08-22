import { profile } from '@/data/profile'

export default function Education() {
  const e = profile.education
  const hs = profile.highSchool
  return (
    <section className="section" id="education" aria-labelledby="education-title">
      <h2 id="education-title" className="h2 mb-6">Education</h2>
      <div className="space-y-4">
        <div className="card">
          <div className="font-semibold">{e.school}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">{e.degree} — {e.grad}</div>
          <div className="mt-2 text-sm">Minors: {e.minors.join(', ')}</div>
          <div className="mt-2 text-sm">Selected courses: {e.courses.join(', ')}</div>
        </div>
        <div className="card">
          <div className="font-semibold">{hs.school}</div>
          <div className="text-sm text-gray-500 dark:text-gray-400">High School — {hs.years}</div>
        </div>
      </div>
    </section>
  )
} 