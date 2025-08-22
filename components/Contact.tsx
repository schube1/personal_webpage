import { profile } from '@/data/profile'

export default function Contact() {
  return (
    <section className="section" id="contact" aria-labelledby="contact-title">
      <h2 id="contact-title" className="h2 mb-6">Contact</h2>
      <div className="card">
        <p className="p">Email me or connect on LinkedIn/GitHub.</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a className="btn btn-primary" href={`mailto:${profile.email}`}>Email</a>
          <a className="btn btn-ghost" href={profile.social.linkedin}>LinkedIn</a>
          <a className="btn btn-ghost" href={profile.social.github}>GitHub</a>
          {profile.resumeUrl && <a className="btn btn-ghost" href={profile.resumeUrl}>Resume (PDF)</a>}
        </div>
      </div>
    </section>
  )
} 