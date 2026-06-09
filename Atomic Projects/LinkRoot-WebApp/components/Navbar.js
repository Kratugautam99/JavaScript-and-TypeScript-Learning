"use client"
import React from 'react'
import Link from 'next/link'
import { usePathname } from "next/navigation";

const Navbar = () => {
    const pathname = usePathname()
    const showNavbar = ["/", "/generate"].includes(pathname)

    return (
        <>
            {showNavbar && (
                <nav className='bg-gray-700 text-white flex justify-between items-center px-8 py-4'>
                    <Link href="/" className="text-2xl font-bold">
                        LinkRoot
                    </Link>
                    <div className='flex gap-4'>
                        <Link href="/login">
                            <button className="bg-purple-500 px-4 py-2 rounded-lg hover:bg-purple-600 transition">Login</button>
                        </Link>
                        <Link href="/signup">
                            <button className="bg-purple-900 px-4 py-2 rounded-lg hover:bg-purple-800 transition">Sign Up</button>
                        </Link>
                    </div>
                </nav>
            )}
        </>
    )
}

export default Navbar