'use client'
import Link from 'next/link'
import { useEffect, useState } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <header className={`sticky top-0 z-50 backdrop-blur ${scrolled ? 'bg-white/70 dark:bg-gray-950/70 border-b border-gray-200/60 dark:border-gray-800/60' : ''}`}>
      <nav className="mx-auto max-w-5xl px-4 py-3 flex items-center justify-between">
        <Link href="#" className="font-semibold">VS</Link>
        <div className="hidden md:flex gap-6 text-sm">
          {['Projects','Experience','Skills','Education','Research'].map((name) => (
            <a key={name} href={`#${name.toLowerCase()}`} className="hover:underline underline-offset-4">{name}</a>
          ))}
        </div>
        <a href="#contact" className="btn btn-primary">Contact</a>
      </nav>
    </header>
  )
} 