import { Facebook, Instagram, Linkedin, Twitter } from 'lucide-react'
import React from 'react'

function Footer() {
    return (
        <div className='px-15 h-20  bg-linear-to-r from-blue-950 to-blue-950 border-t border-gray-600 flex justify-between items-center'>
            <div>
                <p className='text-gray-500'>© 2024 DigitalPro. All rights reserved</p>
            </div>
            <div className='*:text-gray-500 flex gap-5 *:cursor-pointer *:hover:text-white'>
                <Facebook  width={25} height={25}/>
                <Twitter width={25} height={25} />
                <Linkedin width={25} height={25}/>
                <Instagram width={25} height={25} />
            </div>
        </div>
    )
}

export default Footer