"use client"
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter()
  const [text, setText] = useState("")
  
  const createTree = () => { 
    router.push(`/generate?handle=${text}`)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-700 to-purple-900">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center text-white">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Everything you are.
            <br />
            In one simple link.
          </h1>
          <p className="text-xl text-purple-200 mb-8 max-w-2xl mx-auto">
            Join 50+ people using LinkRoot for their link in bio. One link to share everything you create.
          </p>
          <div className="flex gap-4 justify-center">
            <input 
              value={text} 
              onChange={(e) => setText(e.target.value)} 
              className="px-6 py-3 rounded-xl w-64 focus:outline-none text-gray-900"
              type="text" 
              placeholder="Enter your handle" 
            />
            <button 
              onClick={createTree} 
              className="bg-pink-500 hover:bg-pink-600 px-8 py-3 rounded-xl font-semibold transition"
            >
              Claim your LinkRoot →
            </button>
          </div>
        </div>
        
        <div className="flex justify-center mt-16">
          <img src="/home.png" alt="LinkRoot preview" className="max-w-full h-auto rounded-2xl shadow-2xl" />
        </div>
      </div>
    </main>
  );
}