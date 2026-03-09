import { LocateIcon, Mail, MapIcon, Phone } from 'lucide-react'
import React from 'react'

function ContactInfo() {
    return (
        <div>
            <h1 className='text-3xl font-bold text-white'>Contact Information</h1>
            {/* Icon */}
            <div className='mt-7'>
                {/* 1 */}
                <div className='flex gap-4 mt-4 items-center'>
                    <LocateIcon width={50} height={50} className='text-blue-800/90 bg-blue-950/80 p-2 rounded-lg' />
                    <div className='flex flex-col gap-1'>
                        <p className='text-gray-500'>Address</p>
                        <p className='text-white font-bold'>Cairo, Egypt</p>
                    </div>
                </div>
                {/* 2 */}
                <div className='flex gap-4 mt-4 items-center'>
                    <Phone width={50} height={50} className='text-blue-800/90 bg-blue-950/80 p-2 rounded-lg' />
                    <div className='flex flex-col gap-1'>
                        <p className='text-gray-500'>
                            Phone</p>
                        <p className='text-white font-bold'>+963 0980 129 678</p>
                    </div>
                </div>
                {/* 3 */}
                <div className='flex gap-4 items-center mt-4'>
                    <Mail width={50} height={50} className='text-blue-800/90 bg-blue-950/80 p-2 rounded-lg' />
                    <div className='flex flex-col gap-1'>
                        <p className='text-gray-500'>
                            Emai</p>
                        <p className='text-white font-bold'>info@digitalpro.com</p>
                    </div>
                </div>
            </div>
            {/* Back Map */}
            <div className='mt-7 w-full bg-linear-to-r from-blue-800/70 to-violet-900 flex justify-center gap-2 items-center h-40 rounded-xl'>
                <MapIcon width={40} height={40} className='text-white/50'/>
                <p className='text-gray-400'>Site Map</p>
            </div>
        </div>
    )
}

export default ContactInfo