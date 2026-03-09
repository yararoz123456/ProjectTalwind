import React from 'react'

function ThreeSection() {
    return (
        <div className='h-100'>
            <div className='w-full h-60 bg-linear-to-r from-blue-600/80 to-violet-600 relative'>
                <div className='bg-white/10 h-30 w-30 rounded-br-full absolute'></div>
                <div className='flex w-280 m-auto justify-between items-center h-full'>
                    {/* 1 */}
                    <div className='flex flex-col gap-2 *:text-white'>
                        <p className='text-6xl font-bold'>+500</p>
                        <p className='text-gray-400 text-xl'>Client WorldWide</p>
                    </div>
                    {/* 2 */}
                    <div className='flex flex-col gap-2 *:text-white'>
                        <p className='text-6xl font-bold'>+1000</p>
                        <p className='text-gray-400 text-xl'>Projects Completed</p>
                    </div>
                    {/* 3 */}
                    <div className='flex flex-col gap-2 *:text-white'>
                        <p className='text-6xl font-bold'>+50</p>
                        <p className='text-gray-400 text-xl'>Marketing Experts</p>
                    </div>
                    {/* 4 */}
                    <div className='flex flex-col gap-2 *:text-white'>
                        <p className='text-6xl font-bold'>+50</p>
                        <p className='text-gray-400 text-xl'>Years of Experience</p>
                    </div>
                </div>
                <div className='bg-white/10 w-90 h-90 rounded-tl-full absolute left-250 top-10'></div>
            </div>
        </div>
    )
}

export default ThreeSection