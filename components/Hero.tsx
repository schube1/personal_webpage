import Image from 'next/image'
import { profile } from '@/data/profile'

export default function Hero() {
  return (
    <section className="section" id="home">
      <div className="grid md:grid-cols-[0.8fr,1.2fr] gap-8 items-center">
        <div className="justify-self-center">
          <Image src="/avatar.png" alt="Headshot" width={240} height={240} className="rounded-2xl border border-gray-200 dark:border-gray-800 object-cover" />
        </div>
        <div>
          <h1 className="h1">{profile.name}</h1>
          <p className="p mt-3">{profile.title}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {profile.tags.map((t) => (
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
          <div className="mt-6 flex gap-3">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            {profile.resumeUrl && <a href={profile.resumeUrl} className="btn btn-ghost">Download Resume</a>}
          </div>
        </div>
      </div>
    </section>
  )
} 