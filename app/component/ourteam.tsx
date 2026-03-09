import { FaceFrownIcon } from '@heroicons/react/24/solid'
import { Facebook, Linkedin, PersonStanding, PersonStandingIcon, Twitter, UserCircle } from 'lucide-react'
import React from 'react'

function OurTeam() {
    return (
        <div className='h-160 w-300 m-auto'>
            <div className='text-center'>
                <h1 className='font-bold text-4xl'>Our Creative Team</h1>
                <p className='text-gray-500 mt-4 text-xl'>An elite group of the best digital marketing experts</p>
            </div>
            <div className='mt-10 w-full'>
                <div className='flex gap-x-8 *:w-80 *:h-110 *:shadow-[0_0_40px_6px_rgba(0,0,0,0.2)] *:bg-white *:rounded-3xl'>
                    {/* 1 */}
                    <div className='group hover:shadow-2xl'>
                        <div className='relative flex justify-center items-center h-60 bg-linear-to-r from-blue-500/60 to-violet-500/80  rounded-tl-3xl rounded-tr-3xl'>
                            <UserCircle width={90} height={90} className=' text-white rounded-full' />
                            <div className='group-hover:bg-blue-700/70 absolute w-full h-full bg-violet-400/10 rounded-tl-3xl rounded-tr-3xl flex justify-center items-center'>
                                <div className=' gap-8 hidden group-hover:flex pb-2'>
                                    <Facebook width={40} height={40} className='bg-white text-blue-400 rounded-full p-1 text-xsm cursor-pointer hover:bg-white/60' />
                                    <Twitter width={40} height={40} className='bg-white text-blue-400 rounded-full p-1 text-xsm cursor-pointer hover:bg-white/60' />
                                    <Linkedin width={40} height={40} className='bg-white text-blue-400 rounded-full p-2 cursor-pointer hover:bg-white/60' />
                                </div>
                            </div>
                        </div>
                        <div className='text-center w-full  pt-6'>
                            <h1 className='text-2xl font-bold mt-3'>Ahmed Mohamed</h1>
                            <p className='text-violet-400 mt-2'>Marketing Director</p>
                            <p className='text-gray-400 mt-9'>10 years of experience in digital marketing</p>
                        </div>
                    </div>
                    {/* 2 */}
                    <div className='group hover:shadow-2xl'>
                        <div className=' relative flex justify-center items-center h-60 bg-linear-to-r from-red-300 to-pink-600/40 rounded-tl-3xl rounded-tr-3xl'>
                            <UserCircle width={90} height={90} className=' text-white rounded-full group-hover:text-white/30' />
                            <div className='group-hover:bg-violet-700/50 absolute w-full h-full bg-violet-400/10 rounded-tl-3xl rounded-tr-3xl flex justify-center items-center'>
                                <div className='gap-8 hidden group-hover:flex pb-2'>
                                    <Facebook width={40} height={40} className='bg-white text-violet-400 rounded-full p-1 text-xsm cursor-pointer hover:bg-white/60' />
                                    <Twitter width={40} height={40} className='bg-white text-violet-400 rounded-full p-1 text-xsm cursor-pointer hover:bg-white/60' />
                                    <Linkedin width={40} height={40} className='bg-white text-violet-400 rounded-full p-2 cursor-pointer hover:bg-white/60' />
                                </div>
                            </div>
                        </div>
                        <div className='text-center w-full pb-4 pt-6'>
                            <h1 className='text-2xl font-bold mt-3'>Sara Ahmed</h1>
                            <p className='text-pink-400 mt-2'>SEO Specialist</p>
                            <p className='text-gray-400 mt-9'>Specialized in search engine optimization</p>
                        </div>
                    </div>
                    {/* 3 */}
                    <div className='group hover:shadow-2xl'>
                        <div className='relative flex justify-center items-center h-60 bg-linear-to-r from-green-300 to-blue-300  rounded-tl-3xl rounded-tr-3xl'>
                            <UserCircle width={100} height={100} className=' text-white rounded-full' />
                            <div className='group-hover:bg-green-600/60 absolute w-full h-full bg-violet-400/10 rounded-tl-3xl rounded-tr-3xl flex justify-center items-center'>
                                <div className=' gap-8 hidden group-hover:flex pb-2'>
                                    <Facebook width={40} height={40} className='bg-white text-green-400 rounded-full p-1 text-xsm cursor-pointer hover:bg-white/60' />
                                    <Twitter width={40} height={40} className='bg-white text-green-400 rounded-full p-1 text-xsm cursor-pointer hover:bg-white/60' />
                                    <Linkedin width={40} height={40} className='bg-white text-green-400 rounded-full p-2 cursor-pointer hover:bg-white/60' />
                                </div>
                            </div>
                        </div>
                        <div className='text-center w-full pb-4 pt-6'>
                            <h1 className='text-2xl font-bold mt-3'>Mohamed Ali</h1>
                            <p className='text-blue-400 mt-2'>Web Developer</p>
                            <p className='text-gray-400 mt-9'>Expert in web development</p>
                        </div>
                    </div>
                    {/* 4 */}
                    <div className='group hover:shadow-2xl'>
                        <div className='relative flex justify-center items-center h-60 bg-linear-to-r from-yellow-500/80 to-orange-300 rounded-tl-3xl rounded-tr-3xl'>
                            <UserCircle width={90} height={90} className=' text-white rounded-full' />
                            <div className='group-hover:bg-orange-600/60 absolute w-full h-full bg-violet-400/10 rounded-tl-3xl rounded-tr-3xl flex justify-center items-center'>
                                <div className=' gap-8 hidden group-hover:flex pb-2'>
                                    <Facebook width={40} height={40} className='bg-white text-orange-400 rounded-full p-1 text-xsm cursor-pointer hover:bg-white/60' />
                                    <Twitter width={40} height={40} className='bg-white text-orange-400 rounded-full p-1 text-xsm cursor-pointer hover:bg-white/60' />
                                    <Linkedin width={40} height={40} className='bg-white text-orange-400 rounded-full p-2 cursor-pointer hover:bg-white/60' />
                                </div>
                            </div>
                        </div>
                        <div className='text-center w-full pb-4 pt-6'>
                            <h1 className='text-2xl font-bold mt-3'>Noura Khaled</h1>
                            <p className='text-orange-400 mt-2'>Graphic Designer</p>
                            <p className='text-gray-400 mt-9'>Specialized in visual identity design</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OurTeam