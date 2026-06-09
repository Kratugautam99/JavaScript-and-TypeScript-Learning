import React from 'react'

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='bg-black/80 backdrop-blur-md border-t border-orange-500/20 text-white flex items-center justify-between px-8 py-4 flex-wrap gap-4'>
      <div className="flex items-center gap-2">
        <span className="text-2xl">💪</span>
        <p className='text-sm text-gray-400'>Fuel your creativity — one shake at a time</p>
      </div>
      <p className='text-sm text-gray-500'>Copyright &copy; {currentYear} Get Me A Protein Shake - All Rights Reserved!</p>
      <div className="flex gap-4">
        <a href="#" className="text-gray-500 hover:text-orange-400 transition-colors text-sm">Terms</a>
        <a href="#" className="text-gray-500 hover:text-orange-400 transition-colors text-sm">Privacy</a>
        <a href="#" className="text-gray-500 hover:text-orange-400 transition-colors text-sm">Contact</a>
      </div>
    </footer>
  )
}

export default Footer