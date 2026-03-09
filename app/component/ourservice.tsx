import React from 'react'
import ZigzagUpIcon from './icon/iconmstkem'
import RightAngleMinimal from './icon/iconZawea'
import { CheckIcon } from '@heroicons/react/24/solid'
import { Code2, Facebook } from 'lucide-react'
function OurService() {
    return (
        <div className='w-300 m-auto h-150'>
            {/* content */}
            <div className='text-center'>
                <h1 className='text-4xl font-bold'>Our Integrated Services</h1>
                <p className='text-gray-500 mt-3 text-xl'>We offer a comprehensive range of digital solutions to grow your business.</p>
                <p className='w-30 h-1 bg-blue-700 m-auto mt-4'></p>
            </div>
            <div className='mt-16 w-full grid grid-cols-[repeat(auto-fill,380px)] gap-x-6 *:border *:border-gray-300 *:h-90 *:rounded-lg *:transition-all'>
                {/* 1 */}
                <div className='p-6 hover:border-blue-500 hover:shadow-2xl group'>
                    {/* icon */}
                    <div className='ps-3'>
                        <div className='relative group-hover:bg-blue-500 bg-green-300/30 h-15 w-14 flex justify-center items-center rounded-md'>
                            <ZigzagUpIcon width="30" className='absolute bottom-5 left-4 -rotate-20 text-blue-800 group-hover:text-white' />
                            <RightAngleMinimal width="60" height="40" className="absolute text-blue-800 group-hover:text-white" />
                        </div >
                        <div className='mt-8'>
                            <h1 className='font-bold text-2xl'>Search Engine Optimization</h1>
                            <p className='text-gray-600 mt-2'>We ensure your website appears on the first pages of search engines and increases qualified visitors</p>
                        </div>
                        <div className='mt-4 flex flex-col gap-2'>
                            <div className='flex gap-2'>
                                <CheckIcon width={20} hanging={20} className='text-green-500' />
                                <p className='text-gray-600'>Keyword Analysis</p>
                            </div>
                            <div className='flex gap-2'>
                                <CheckIcon width={20} hanging={20} className='text-green-500' />
                                <p className='text-gray-600'>Content Optimization</p>
                            </div>
                            <div className='flex gap-2'>
                                <CheckIcon width={20} hanging={20} className='text-green-500' />
                                <p className='text-gray-600'>Link Building</p>
                            </div>
                        </div>
                    </div>
                </div>
                {/* 2 */}
                <div className='p-6 hover:border-violet-400 hover:shadow-2xl group'>
                    {/* icon */}
                    <div className='ps-3'>
                        <div className='relative bg-violet-500/40 group-hover:bg-violet-600 h-15 w-14 flex justify-center items-center rounded-md'>
                            <div className='bg-violet-500 group-hover:bg-white rounded-full'><Facebook width={20} height={20} className='text-white group-hover:text-violet-500 p-1 w-8 h-8 ' /></div>
                        </div >
                        <div className='mt-8'>
                            <h1 className='font-bold text-2xl'>Social Media Marketing</h1>
                            <p className='text-gray-600 mt-2'>We manage your advertising campaigns on Facebook and Instagram with high professionalism</p>
                        </div>
                        <div className='mt-4 flex flex-col gap-2'>
                            <div className='flex gap-2'>
                                <CheckIcon width={20} hanging={20} className='text-green-500' />
                                <p className='text-gray-600'>
                                    Precise Targeting</p>
                            </div>
                            <div className='flex gap-2'>
                                <CheckIcon width={20} hanging={20} className='text-green-500' />
                                <p className='text-gray-600'>Results Analysis</p>
                            </div>
                            <div className='flex gap-2'>
                                <CheckIcon width={20} hanging={20} className='text-green-500' />
                                <p className='text-gray-600'>Campaign Optimization</p>
                            </div>
                        </div>
                    </div>
                </div>
                {/* 3 */}
                <div className='p-6 hover:border-green-500 hover:shadow-2xl group'>
                    {/* icon */}
                    
                        <div className='relative group-hover:bg-green-500 group-hover:text-white bg-green-500/20 h-15 w-14 flex justify-center items-center rounded-md'>
                            <Code2 width={40} height={40} className='text-green-500 group-hover:text-white' />
                        </div >
                        <div className='mt-8'>
                            <h1 className='font-bold text-2xl'>Website Design & Development</h1>
                            <p className='text-gray-600 mt-2'>We design professional websites that are compatible with all devices.</p>
                        </div>
                        <div className='mt-4 flex flex-col gap-2'>
                            <div className='flex gap-2'>
                                <CheckIcon width={20} hanging={20} className='text-green-500' />
                                <p className='text-gray-600'>Responsive Design</p>
                            </div>
                            <div className='flex gap-2'>
                                <CheckIcon width={20} hanging={20} className='text-green-500' />
                                <p className='text-gray-600'>High Speed</p>
                            </div>
                            <div className='flex gap-2 '>
                                <CheckIcon width={20} hanging={20} className='text-green-500' />
                                <p className='text-gray-600'>
                                    Easy Management</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        
    )
}

export default OurService