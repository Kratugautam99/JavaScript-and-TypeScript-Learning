"use client"
import Link from 'next/link'
import React, { useState } from 'react'

const Shorten = () => {
    const [url, seturl] = useState("")
    const [shorturl, setshorturl] = useState("")
    const [generated, setGenerated] = useState("")
    const [loading, setLoading] = useState(false)

    const generate = async () => {
        if (!url || !shorturl) {
            alert('Please fill in both fields!')
            return
        }

        setLoading(true)
        
        try {
            const response = await fetch("/api/generate", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    url: url,
                    shorturl: shorturl
                }),
            })

            const result = await response.json()

            if (response.ok) {
                setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
                seturl("")   
                setshorturl("")
                alert(result.message || 'URL shortened successfully!')
            } else {
                alert(result.message || result.error || 'Something went wrong!')
            }
        } catch (error) {
            console.error("Error:", error)
            alert('Failed to shorten URL. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    const copyToClipboard = () => {
        navigator.clipboard.writeText(generated)
        alert('Copied to clipboard!')
    }

    return (
        <div className="min-h-screen py-16 px-4">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl shadow-lg mb-4">
                        <span className="text-3xl">⚡</span>
                    </div>
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mb-3">
                        Shorten Your URL
                    </h1>
                    <p className="text-gray-400">Paste your long URL and get a short, shareable link instantly</p>
                </div>

                <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-cyan-500/20 p-6 md:p-8 shadow-2xl">
                    <div className="space-y-5">
                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-300 flex items-center gap-2">
                                <span>🔗</span> Long URL
                            </label>
                            <input 
                                type="text"
                                value={url}
                                className="w-full px-4 py-3 bg-black/50 border border-gray-700 rounded-xl focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 outline-none transition-all text-white placeholder-gray-500"
                                placeholder="https://example.com/your-very-long-url"
                                onChange={e => seturl(e.target.value)} 
                            />
                        </div>

                        <div>
                            <label className="block mb-2 text-sm font-medium text-gray-300 flex items-center gap-2">
                                <span>⚡</span> Custom Short Code
                            </label>
                            <div className="flex items-center gap-2 bg-black/50 border border-gray-700 rounded-xl focus-within:border-cyan-500 focus-within:ring-2 focus-within:ring-cyan-500/20 transition-all">
                                <span className="pl-4 text-gray-500 text-sm">{process.env.NEXT_PUBLIC_HOST}/</span>
                                <input 
                                    type="text"
                                    value={shorturl}
                                    className="flex-1 px-0 py-3 bg-transparent outline-none text-white placeholder-gray-500"
                                    placeholder="custom-name"
                                    onChange={e => setshorturl(e.target.value)} 
                                />
                            </div>
                            <p className="text-xs text-gray-500 mt-1">Use letters, numbers, and hyphens only</p>
                        </div>

                        <button 
                            onClick={generate} 
                            disabled={loading}
                            className="relative w-full group overflow-hidden px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-700 text-white font-bold shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                {loading ? (
                                    <>
                                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        <span>Generating...</span>
                                    </>
                                ) : (
                                    <>
                                        <span>⚡</span>
                                        <span>Generate Short URL</span>
                                    </>
                                )}
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        </button>
                    </div>
                </div>

                {generated && (
                    <div className="mt-8 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-2xl border border-cyan-500/30 p-6">
                        <div className="flex items-center justify-between flex-wrap gap-4">
                            <div className="flex-1 min-w-0">
                                <p className="text-sm text-cyan-400 mb-1">✨ Your shortened URL is ready!</p>
                                <code className="text-white font-mono text-lg break-all">
                                    <Link target="_blank" href={generated} className="hover:text-cyan-400 transition-colors">
                                        {generated}
                                    </Link>
                                </code>
                            </div>
                            <button 
                                onClick={copyToClipboard}
                                className="px-5 py-2 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 text-cyan-400 font-medium transition-all hover:scale-105"
                            >
                                📋 Copy
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Shorten