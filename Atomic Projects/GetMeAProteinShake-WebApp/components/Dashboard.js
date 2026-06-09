"use client"
import React, { useEffect, useState } from 'react'
import { useSession, signIn, signOut } from "next-auth/react"
import { useRouter } from 'next/navigation'
import { fetchuser, updateProfile } from '@/actions/useractions'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Bounce } from 'react-toastify';

const Dashboard = () => {
    const { data: session, update } = useSession()
    const router = useRouter()
    const [form, setform] = useState({})

    useEffect(() => {
        console.log(session)

        if (!session) {
            router.push('/login')
        }
        else {
            getData()
        }
    }, [])

    const getData = async () => {
        let u = await fetchuser(session.user.name)
        setform(u)
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        let a = await updateProfile(e, session.user.name)
        toast('💪 Profile Updated Successfully!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            transition: Bounce,
        });
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
            />
            <div className='min-h-screen py-8 px-4'>
                {/* Background Gradient */}
                <div className="absolute inset-0 -z-10 h-full w-full bg-[#0a0a0a] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]"></div>
                
                <div className="container mx-auto max-w-4xl">
                    {/* Header Section */}
                    <div className="text-center mb-10">
                        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl shadow-lg mb-4">
                            <span className="text-3xl">💪</span>
                        </div>
                        <h1 className='text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent mb-2'>
                            Welcome to Your Dashboard
                        </h1>
                        <p className='text-gray-400'>Manage your profile and track your progress</p>
                    </div>

                    {/* Profile Form Card */}
                    <div className="bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6 md:p-8 shadow-2xl">
                        <form action={handleSubmit} className="space-y-5">
                            {/* Name Field */}
                            <div>
                                <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-300 flex items-center gap-2">
                                    <span>👤</span> Full Name
                                </label>
                                <input 
                                    value={form.name ? form.name : ""} 
                                    onChange={handleChange} 
                                    type="text" 
                                    name='name' 
                                    id="name" 
                                    className="block w-full p-3 text-white bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all outline-none"
                                    placeholder="Enter your full name"
                                />
                            </div>

                            {/* Email Field */}
                            <div>
                                <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-300 flex items-center gap-2">
                                    <span>📧</span> Email Address
                                </label>
                                <input 
                                    value={form.email ? form.email : ""} 
                                    onChange={handleChange} 
                                    type="email" 
                                    name='email' 
                                    id="email" 
                                    className="block w-full p-3 text-white bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all outline-none"
                                    placeholder="your@email.com"
                                />
                            </div>

                            {/* Username Field */}
                            <div>
                                <label htmlFor="username" className="block mb-2 text-sm font-medium text-gray-300 flex items-center gap-2">
                                    <span>🔗</span> Username
                                </label>
                                <input 
                                    value={form.username ? form.username : ""} 
                                    onChange={handleChange} 
                                    type="text" 
                                    name='username' 
                                    id="username" 
                                    className="block w-full p-3 text-white bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all outline-none"
                                    placeholder="@username"
                                />
                            </div>

                            {/* Profile Picture Field */}
                            <div>
                                <label htmlFor="profilepic" className="block mb-2 text-sm font-medium text-gray-300 flex items-center gap-2">
                                    <span>🖼️</span> Profile Picture URL
                                </label>
                                <input 
                                    value={form.profilepic ? form.profilepic : ""} 
                                    onChange={handleChange} 
                                    type="text" 
                                    name='profilepic' 
                                    id="profilepic" 
                                    className="block w-full p-3 text-white bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all outline-none"
                                    placeholder="https://example.com/avatar.jpg"
                                />
                            </div>

                            {/* Cover Picture Field */}
                            <div>
                                <label htmlFor="coverpic" className="block mb-2 text-sm font-medium text-gray-300 flex items-center gap-2">
                                    <span>🎨</span> Cover Picture URL
                                </label>
                                <input 
                                    value={form.coverpic ? form.coverpic : ""} 
                                    onChange={handleChange} 
                                    type="text" 
                                    name='coverpic' 
                                    id="coverpic" 
                                    className="block w-full p-3 text-white bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all outline-none"
                                    placeholder="https://example.com/cover.jpg"
                                />
                            </div>

                            {/* Razorpay ID Field */}
                            <div>
                                <label htmlFor="razorpayid" className="block mb-2 text-sm font-medium text-gray-300 flex items-center gap-2">
                                    <span>🏦</span> Razorpay Key ID
                                </label>
                                <input 
                                    value={form.razorpayid ? form.razorpayid : ""} 
                                    onChange={handleChange} 
                                    type="text" 
                                    name='razorpayid' 
                                    id="razorpayid" 
                                    className="block w-full p-3 text-white bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all outline-none"
                                    placeholder="rzp_test_xxxxxxxx"
                                />
                            </div>

                            {/* Razorpay Secret Field */}
                            <div>
                                <label htmlFor="razorpaysecret" className="block mb-2 text-sm font-medium text-gray-300 flex items-center gap-2">
                                    <span>🔐</span> Razorpay Key Secret
                                </label>
                                <input 
                                    value={form.razorpaysecret ? form.razorpaysecret : ""} 
                                    onChange={handleChange} 
                                    type="password" 
                                    name='razorpaysecret' 
                                    id="razorpaysecret" 
                                    className="block w-full p-3 text-white bg-white/10 border border-white/20 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all outline-none"
                                    placeholder="••••••••••••••••"
                                />
                            </div>

                            {/* Submit Button */}
                            <div className="pt-4">
                                <button 
                                    type="submit" 
                                    className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-semibold py-3 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg flex items-center justify-center gap-2"
                                >
                                    <span>💾</span> Save Changes
                                </button>
                            </div>
                        </form>
                    </div>

                    {/* Quick Stats Card */}
                    <div className="mt-8 bg-gradient-to-r from-orange-500/10 to-red-500/10 rounded-2xl p-6 border border-orange-500/20 text-center">
                        <p className="text-gray-400 text-sm">💡 Pro Tip: Complete your profile to start receiving support from your fans!</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Dashboard