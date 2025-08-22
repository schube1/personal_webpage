import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Highlights from '@/components/Highlights'
import Projects from '@/components/Projects'
import Experience from '@/components/Experience'
import Skills from '@/components/Skills'
import Education from '@/components/Education'
import Research from '@/components/Research'
import Contact from '@/components/Contact'
import Footer from '@/components/Footer'

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Research />
        <Contact />
      </main>
      <Footer />
    </>
  )
} 