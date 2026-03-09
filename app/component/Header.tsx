import Link from 'next/link'
import React from 'react'

function Header() {
  return (
    <header className='fixed top-0 z-40 bg-white  h-17 w-full shadow-[0_0_40px_6px_rgba(0,0,0,0.2)] pb-1 pt-1'>
        <div className='w-310 m-auto flex justify-between  items-center h-full'>
            {/* Logo */}
            <div className='flex'>
                <h1 className='text-blue-600 font-bold text-3xl '>DigitalPro</h1>
                <p className='bg-blue-100 text-blue-500 text-sm h-5 rounded-lg mt-1 px-2 '>Metting Aggery</p>
            </div>
            {/* Nav Link */}
            <div className='flex font-medium gap-8 text-md '>
                <Link href={'/Home'} className='hover:text-blue-600'>Home</Link>
                <Link href={'/Service'} className='hover:text-blue-600'>Service</Link>
                <Link href={'/Our Work'} className='hover:text-blue-600'>Our Work</Link>
                <Link href={'/Our Team'} className='hover:text-blue-600'>Our Team</Link>
                <Link  href={'/Contact Us'} className='hover:text-blue-600'>Contact Us</Link>
            </div>
            {/* Button */}
            <div>
                    <button className='w-40 h-10 hover:shadow-2xl p-1 rounded-md bg-blue-600 text-white cursor-pointer'>Get a Consaultion</button>
            </div>
        </div>
    </header>
  )
}

export default Header