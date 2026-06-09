"use client"
import React, { useEffect, useState } from 'react'
import Script from 'next/script'
import { useSession } from 'next-auth/react'
import { fetchuser, fetchpayments, initiate } from '@/actions/useractions'
import { useSearchParams } from 'next/navigation'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Bounce } from 'react-toastify';
import { useRouter } from 'next/navigation'

const PaymentPage = ({ username }) => {
    const [paymentform, setPaymentform] = useState({name: "", message: "", amount: ""})
    const [currentUser, setcurrentUser] = useState({})
    const [payments, setPayments] = useState([])
    const searchParams = useSearchParams()
    const router = useRouter()

    useEffect(() => {
        getData()
    }, [])

    useEffect(() => {
        if(searchParams.get("paymentdone") == "true"){
            toast('💪 Thanks for your support! Your protein shake is fueling a creator!', {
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
        router.push(`/${username}`)
    }, [])
    
    const handleChange = (e) => {
        setPaymentform({ ...paymentform, [e.target.name]: e.target.value })
    }

    const getData = async () => {
        let u = await fetchuser(username)
        setcurrentUser(u)
        let dbpayments = await fetchpayments(username)
        setPayments(dbpayments) 
    }

    const pay = async (amount) => {
        let a = await initiate(amount, username, paymentform)
        let orderId = a.id
        var options = {
            "key": currentUser.razorpayid,
            "amount": amount,
            "currency": "INR",
            "name": "Get Me A Protein Shake",
            "description": "Fuel a creator's journey!",
            "image": "https://example.com/your_logo",
            "order_id": orderId,
            "callback_url": `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
            "prefill": {
                "name": paymentform.name || "Supporter",
                "email": "supporter@example.com",
                "contact": "9000090000"
            },
            "notes": {
                "address": "Supporting Creators"
            },
            "theme": {
                "color": "#f97316"
            }
        }
        var rzp1 = new Razorpay(options);
        rzp1.open();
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
                theme="dark" />
            <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>

            {/* Background */}
            <div className="absolute inset-0 -z-10 h-full w-full bg-[#0a0a0a] bg-[radial-gradient(#ffffff33_1px,#00091d_1px)] bg-[size:20px_20px]"></div>

            <div className='cover w-full relative'>
                <img className='object-cover w-full h-48 md:h-[350px] shadow-lg' src={currentUser.coverpic} alt="cover" />
                <div className='absolute -bottom-16 left-1/2 transform -translate-x-1/2 border-4 border-orange-500 overflow-hidden rounded-full w-32 h-32 bg-gradient-to-br from-orange-500/20 to-red-500/20'>
                    <img className='rounded-full object-cover w-32 h-32' width={128} height={128} src={currentUser.profilepic} alt="profile" />
                </div>
            </div>
            
            <div className="info flex justify-center items-center mt-24 mb-16 flex-col gap-3">
                <div className='font-bold text-2xl bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent'>
                    @{username}
                </div>
                <div className='text-gray-400 text-center px-4'>
                    Help {username} stay energized and creative — buy them a protein shake! 💪
                </div>
                <div className='bg-orange-500/20 px-4 py-2 rounded-full text-sm'>
                    🎯 {payments.length} Supports • ₹{payments.reduce((a, b) => a + b.amount, 0)} Raised
                </div>

                <div className="payment flex gap-6 w-[90%] max-w-6xl mt-8 flex-col md:flex-row">
                    {/* Supporters List */}
                    <div className="supporters w-full md:w-1/2 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                        <h2 className='text-2xl font-bold mb-6 flex items-center gap-2 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent'>
                            <span>🏆</span> Top Supporters
                        </h2>
                        <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                            {payments.length == 0 && (
                                <div className="text-center py-8 text-gray-500">
                                    <span className="text-4xl block mb-2">🥤</span>
                                    No supports yet. Be the first!
                                </div>
                            )}
                            {payments.map((p, i) => {
                                return (
                                    <div key={i} className='flex items-center gap-3 p-3 bg-white/5 rounded-xl hover:bg-white/10 transition-all'>
                                        <div className="w-10 h-10 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full flex items-center justify-center">
                                            <span className="text-lg">💪</span>
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-semibold text-white">{p.name}</p>
                                            <p className="text-sm text-gray-400">"{p.message}"</p>
                                        </div>
                                        <div className="text-right">
                                            <span className="font-bold text-orange-400">₹{p.amount}</span>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Make Payment Card */}
                    <div className="makePayment w-full md:w-1/2 bg-white/5 backdrop-blur-lg rounded-2xl border border-white/10 p-6">
                        <h2 className='text-2xl font-bold mb-6 flex items-center gap-2 bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent'>
                            <span>💝</span> Buy a Protein Shake
                        </h2>
                        <div className='flex flex-col gap-4'>
                            <input 
                                onChange={handleChange} 
                                value={paymentform.name} 
                                name='name' 
                                type="text" 
                                className='w-full p-3 rounded-xl bg-black/50 border border-white/20 text-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all' 
                                placeholder='👤 Your Name' 
                            />
                            <input 
                                onChange={handleChange} 
                                value={paymentform.message} 
                                name='message' 
                                type="text" 
                                className='w-full p-3 rounded-xl bg-black/50 border border-white/20 text-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all' 
                                placeholder='💬 Your Message (optional)' 
                            />
                            <input 
                                onChange={handleChange} 
                                value={paymentform.amount} 
                                name="amount" 
                                type="number" 
                                className='w-full p-3 rounded-xl bg-black/50 border border-white/20 text-white focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all' 
                                placeholder='💰 Amount (₹)' 
                            />

                            <button 
                                onClick={() => pay(Number.parseInt(paymentform.amount) * 100)} 
                                type="button" 
                                className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-semibold py-3 rounded-xl transition-all transform hover:scale-[1.02] shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                                disabled={paymentform.name?.length < 3 || paymentform.message?.length < 4 || paymentform.amount?.length < 1}>
                                💪 Support Now
                            </button>
                        </div>
                        
                        {/* Quick Amount Buttons */}
                        <div className='grid grid-cols-3 gap-3 mt-6'>
                            <button className='bg-white/10 hover:bg-orange-500/30 border border-white/20 rounded-xl py-2 transition-all font-medium' onClick={() => pay(1000)}>₹10</button>
                            <button className='bg-white/10 hover:bg-orange-500/30 border border-white/20 rounded-xl py-2 transition-all font-medium' onClick={() => pay(2000)}>₹20</button>
                            <button className='bg-white/10 hover:bg-orange-500/30 border border-white/20 rounded-xl py-2 transition-all font-medium' onClick={() => pay(5000)}>₹50</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PaymentPage