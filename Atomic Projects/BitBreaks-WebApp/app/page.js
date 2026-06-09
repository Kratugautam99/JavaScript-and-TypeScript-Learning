"use client"
import Image from "next/image";
import localFont from "next/font/local";
import Link from "next/link";
import { useState, useEffect } from "react";

const poppins = localFont({
  src: "./fonts/Poppins-ExtraBold.ttf",
  variable: "--font-poppins",
  weight: "100 900",
});

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="relative overflow-hidden">
      {/* Animated gradient orbs */}
      <div 
        className="fixed w-96 h-96 bg-cyan-500 rounded-full filter blur-[100px] opacity-20 pointer-events-none transition-all duration-500"
        style={{ left: mousePosition.x - 192, top: mousePosition.y - 192 }}
      ></div>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-6 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 w-fit mx-auto lg:mx-0">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span>
              <span className="text-xs font-mono text-cyan-400 tracking-wider">#1 URL SHORTENER</span>
            </div>

            {/* Heading */}
            <h1 className={`${poppins.className} text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight`}>
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Lightning Fast
              </span>
              <br />
              <span className="text-white">URL Shortener</span>
            </h1>

            {/* Description */}
            <p className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0">
              BitBreaks transforms long, ugly links into sleek, shareable URLs instantly. 
              No tracking, no login required — just pure, fast shortening at the speed of light.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-2 text-gray-300">
                <span className="text-cyan-400 text-xl">⚡</span>
                <span className="text-sm">Instant Generation</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <span className="text-cyan-400 text-xl">🔒</span>
                <span className="text-sm">No Tracking</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <span className="text-cyan-400 text-xl">🌐</span>
                <span className="text-sm">Universal Access</span>
              </div>
              <div className="flex items-center gap-2 text-gray-300">
                <span className="text-cyan-400 text-xl">💯</span>
                <span className="text-sm">100% Free</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-6 justify-center lg:justify-start">
              <Link href="/shorten">
                <button className="group relative px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-700 text-white font-bold shadow-xl hover:shadow-cyan-500/50 transition-all duration-300 transform hover:-translate-y-0.5 w-full sm:w-auto">
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    <span>⚡</span>
                    <span>Shorten URL Now</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </button>
              </Link>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                <button className="px-8 py-3 rounded-xl border border-cyan-500/50 text-cyan-400 font-bold hover:bg-cyan-500/10 transition-all duration-300 w-full sm:w-auto">
                  <span className="flex items-center justify-center gap-2">
                    <span>🐙</span>
                    <span>View on GitHub</span>
                  </span>
                </button>
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8 justify-center lg:justify-start">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">1M+</div>
                <div className="text-xs text-gray-500">Links Shortened</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">99.9%</div>
                <div className="text-xs text-gray-500">Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">Instant</div>
                <div className="text-xs text-gray-500">Processing</div>
              </div>
            </div>
          </div>

          {/* Right Content - Animated Illustration */}
          <div className="relative lg:block hidden">
            <div className="relative">
              {/* Glowing orb effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full filter blur-[60px] opacity-30 animate-pulse"></div>
              
              {/* Main card */}
              <div className="relative bg-black/50 backdrop-blur-xl rounded-2xl border border-cyan-500/30 p-8 shadow-2xl">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center gap-3 p-4 bg-white/5 rounded-xl">
                    <div className="w-12 h-12 bg-cyan-500/20 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">🔗</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-400 text-sm">Your long URL</p>
                      <p className="text-white font-mono text-sm truncate">https://example.com/very/long/url...</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-cyan-500/20 flex items-center justify-center">
                      <span className="text-cyan-400">→</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-xl border border-cyan-500/30">
                    <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center">
                      <span className="text-2xl">⚡</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-cyan-400 text-sm">Your short URL</p>
                      <p className="text-white font-mono text-sm">bitbreaks.vercel.app/abc123</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
                      <span className="text-black">📋</span>
                    </div>
                  </div>

                  <div className="absolute -z-10 inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl blur-xl opacity-20"></div>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -top-10 -right-10 w-20 h-20 bg-cyan-500/20 rounded-full filter blur-2xl animate-pulse"></div>
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-500/20 rounded-full filter blur-2xl animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}