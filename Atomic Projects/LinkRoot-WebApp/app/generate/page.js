"use client"
import React, { useState } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useSearchParams } from 'next/navigation';

const Generate = () => {
  const searchParams = useSearchParams()
  const [links, setLinks] = useState([{ link: "", linktext: "" }])
  const [handle, sethandle] = useState(searchParams.get('handle') || "")
  const [pic, setpic] = useState("")
  const [desc, setdesc] = useState("")

  const handleChange = (index, link, linktext) => {
    setLinks((initialLinks) => {
      return initialLinks.map((item, i) => {
        if (i === index) {
          return { link, linktext }
        }
        return item
      })
    })
  }

  const addLink = () => {
    setLinks([...links, { link: "", linktext: "" }])
  }

  const submitLinks = async () => {
    const response = await fetch("/api/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ links, handle, pic, desc })
    })
    const result = await response.json()
    if (result.success) {
      toast.success(result.message)
      setLinks([{ link: "", linktext: "" }])
      setpic("")
      setdesc("")
    } else {
      toast.error(result.message)
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 py-12 px-4">
      <ToastContainer theme="dark" />
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-purple-400 mb-8">Create Your LinkRoot</h1>
        
        <div className="bg-gray-800 rounded-2xl p-6 mb-6">
          <h2 className="text-xl font-semibold text-white mb-4">Step 1: Claim your Handle</h2>
          <input
            value={handle}
            onChange={(e) => sethandle(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            type="text"
            placeholder="Choose a handle"
          />
        </div>

        <div className="bg-gray-800 rounded-2xl p-6 mb-6">
          <h2 className="text-xl font-semibold text-white mb-4">Step 2: Add Links</h2>
          {links.map((item, index) => (
            <div key={index} className="flex gap-3 mb-3">
              <input
                value={item.linktext}
                onChange={(e) => handleChange(index, item.link, e.target.value)}
                className="flex-1 px-4 py-2 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                type="text"
                placeholder="Button text (e.g., Instagram)"
              />
              <input
                value={item.link}
                onChange={(e) => handleChange(index, e.target.value, item.linktext)}
                className="flex-1 px-4 py-2 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
                type="text"
                placeholder="URL (e.g., https://instagram.com/...)"
              />
            </div>
          ))}
          <button
            onClick={addLink}
            className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg text-white transition"
          >
            + Add Another Link
          </button>
        </div>

        <div className="bg-gray-800 rounded-2xl p-6 mb-6">
          <h2 className="text-xl font-semibold text-white mb-4">Step 3: Profile Picture & Description</h2>
          <input
            value={pic}
            onChange={(e) => setpic(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-purple-500 mb-3"
            type="text"
            placeholder="Profile picture URL"
          />
          <textarea
            value={desc}
            onChange={(e) => setdesc(e.target.value)}
            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="Short description about yourself"
            rows="3"
          />
        </div>

        <button
          disabled={!pic || !handle || !links[0]?.linktext}
          onClick={submitLinks}
          className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-600 disabled:to-gray-600 text-white font-bold py-3 rounded-xl transition"
        >
          Create Your LinkRoot →
        </button>
      </div>
    </div>
  )
}

export default Generate