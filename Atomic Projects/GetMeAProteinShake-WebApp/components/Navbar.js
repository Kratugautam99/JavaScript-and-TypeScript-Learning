"use client";
import React, { useState, useEffect, useRef } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const { data: session } = useSession();
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const pathname = usePathname();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-black/80 backdrop-blur-md border-b border-orange-500/20 text-white flex justify-between items-center px-4 md:px-8 h-16 sticky top-0 z-50">
      {/* Logo */}
      <Link
        className="logo font-bold text-lg flex justify-center items-center gap-2 group"
        href="/"
      >
        <div className="relative">
          <img
            className="invertImg w-10 h-10 transition-transform group-hover:scale-110"
            src="tea.gif"
            width={40}
            alt="Logo"
          />
          <div className="absolute inset-0 bg-orange-500 rounded-full blur-xl opacity-0 group-hover:opacity-30 transition-opacity"></div>
        </div>
        <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
          Get Me a Protein Shake!
        </span>
      </Link>

      {/* Right section */}
      <div className="relative flex justify-center items-center gap-4">
        {session ? (
          <>
            {/* Account button */}
            <button
              onClick={() => setShowDropdown(!showDropdown)}
              aria-expanded={showDropdown}
              className="text-white bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 focus:ring-4 focus:outline-none focus:ring-orange-300 font-medium rounded-xl text-sm px-5 py-2.5 text-center inline-flex items-center transition-all shadow-lg"
              type="button"
            >
              {session.user.image && (
                <img
                  src={session.user.image}
                  alt="Profile"
                  className="w-6 h-6 rounded-full mr-2"
                />
              )}
              Account
              <svg
                className="w-2.5 h-2.5 ms-3"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 10 6"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m1 1 4 4 4-4"
                />
              </svg>
            </button>

            {/* Dropdown */}
            <div
              ref={dropdownRef}
              id="dropdown"
              className={`z-10 ${
                showDropdown ? "" : "hidden"
              } absolute right-0 top-12 bg-gray-900 border border-gray-700 rounded-xl shadow-xl w-48 overflow-hidden`}
            >
              <ul className="py-2 text-sm text-gray-300">
                <li>
                  <Link
                    href="/dashboard"
                    className={`block px-4 py-2 transition-colors ${
                      pathname === "/dashboard"
                        ? "bg-orange-500/20 text-orange-400"
                        : "hover:bg-orange-500/20 hover:text-orange-400"
                    }`}
                  >
                    📊 Dashboard
                  </Link>
                </li>
                <li>
                  <Link
                    href={`/${session.user.name}`}
                    className={`block px-4 py-2 transition-colors ${
                      pathname === `/${session.user.name}`
                        ? "bg-orange-500/20 text-orange-400"
                        : "hover:bg-orange-500/20 hover:text-orange-400"
                    }`}
                  >
                    📄 Your Page
                  </Link>
                </li>
                <li className="border-t border-gray-800 mt-1 pt-1">
                  <button
                    onClick={() => signOut()}
                    className="w-full text-left block px-4 py-2 hover:bg-red-500/20 hover:text-red-400 transition-colors"
                  >
                    🚪 Sign out
                  </button>
                </li>
              </ul>
            </div>
          </>
        ) : (
          <Link href="/login">
            <button className="text-white bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 focus:ring-4 focus:outline-none focus:ring-orange-300 font-medium rounded-xl text-sm px-6 py-2.5 text-center transition-all shadow-lg transform hover:scale-105">
              🔐 Login
            </button>
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
