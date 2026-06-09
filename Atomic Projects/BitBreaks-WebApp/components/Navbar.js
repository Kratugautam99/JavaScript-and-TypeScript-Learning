"use client"
import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: "/", label: "Home", icon: "🏠" },
    { href: "/about", label: "About", icon: "📖" },
    { href: "/shorten", label: "Shorten", icon: "⚡" },
    { href: "/contact", label: "Contact", icon: "💬" },
  ]

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-xl border-b border-cyan-500/30 shadow-2xl' : 'bg-black/80 backdrop-blur-md border-b border-cyan-500/20'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            
            {/* Logo */}
            <Link href="/" className="group relative">
              <div className="flex items-center gap-2">
                <div className="relative">
                  <div className="absolute inset-0 bg-cyan-500 rounded-full blur-xl opacity-0 group-hover:opacity-50 transition-opacity"></div>
                  <span className="relative text-2xl font-black bg-gradient-to-r from-cyan-400 to-blue-600 bg-clip-text text-transparent">
                    B⚡B
                  </span>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                  BitBreaks
                </span>
              </div>
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-500 group-hover:w-full transition-all duration-300"></div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = pathname === link.href
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`relative px-4 py-2 rounded-lg transition-all duration-300 group ${
                      isActive 
                        ? 'text-cyan-400' 
                        : 'text-gray-300 hover:text-cyan-400'
                    }`}
                  >
                    <span className="flex items-center gap-1">
                      <span className="text-lg">{link.icon}</span>
                      <span className="font-medium">{link.label}</span>
                    </span>
                    {isActive && (
                      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-cyan-400 rounded-full"></div>
                    )}
                    <div className="absolute inset-0 bg-cyan-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </Link>
                )
              })}
            </div>

            {/* Action Buttons */}
            <div className="hidden md:flex items-center gap-3">
              <Link href="/shorten">
                <button className="relative overflow-hidden group px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-700 text-white font-semibold shadow-lg hover:shadow-cyan-500/25 transition-all duration-300">
                  <span className="relative z-10 flex items-center gap-1">
                    <span>⚡</span>
                    <span>Shorten Now</span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </button>
              </Link>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <button className="relative overflow-hidden group px-4 py-2 rounded-xl border border-cyan-500/50 text-cyan-400 font-semibold hover:bg-cyan-500/10 transition-all duration-300">
                  <span className="flex items-center gap-1">
                    <span>🐙</span>
                    <span>GitHub</span>
                  </span>
                </button>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden relative w-10 h-10 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 transition-colors"
            >
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className={`w-5 h-0.5 bg-cyan-400 transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-1.5' : '-translate-y-1.5'}`}></div>
                <div className={`w-5 h-0.5 bg-cyan-400 transition-all duration-300 my-1.5 ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></div>
                <div className={`w-5 h-0.5 bg-cyan-400 transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : 'translate-y-1.5'}`}></div>
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          mobileMenuOpen ? 'max-h-96 border-t border-cyan-500/20' : 'max-h-0'
        }`}>
          <div className="bg-black/95 backdrop-blur-xl px-4 py-4 space-y-2">
            {navLinks.map((link) => {
              const isActive = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    isActive 
                      ? 'bg-cyan-500/20 text-cyan-400' 
                      : 'text-gray-300 hover:bg-white/5 hover:text-cyan-400'
                  }`}
                >
                  <span className="text-xl">{link.icon}</span>
                  <span className="font-medium">{link.label}</span>
                </Link>
              )
            })}
            <div className="pt-4 flex flex-col gap-2">
              <Link href="/shorten" onClick={() => setMobileMenuOpen(false)}>
                <button className="w-full py-2.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-700 text-white font-semibold">
                  ⚡ Shorten Now
                </button>
              </Link>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <button className="w-full py-2.5 rounded-xl border border-cyan-500/50 text-cyan-400 font-semibold">
                  🐙 GitHub
                </button>
              </a>
            </div>
          </div>
        </div>
      </nav>
      {/* Spacer to prevent content hiding under fixed navbar */}
      <div className="h-16"></div>
    </>
  )
}

export default Navbar