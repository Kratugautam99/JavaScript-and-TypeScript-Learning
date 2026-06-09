import React from 'react'

const Footer = () => {
    return (
        <div className='bg-slate-900 text-white flex flex-col justify-center items-center w-full'>
            <div className="logo font-bold text-white text-2xl">
                <span className='text-blue-500'> &lt;</span>
                <span>Pass</span><span className='text-blue-500'>DOT/&gt;</span>
            </div>
            <div className='flex justify-center items-center'> Created with <img className='w-7 mx-2' src="icons/brain.png" alt="" /> by KratuZen </div>
        </div>
    )
}

export default Footer