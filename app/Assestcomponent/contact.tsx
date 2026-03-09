import React from 'react'

function Contact() {
    return (
        <div className='bg-gray-600/30 rounded-3xl'>
            <div className='w-140 m-auto py-7'>
                <h1 className='text-white text-3xl'>Contact Us</h1>
                <input type='text' placeholder='Full Name' className='bg-gray-600/70 border-0   text-gray-300 w-full px-3 mt-7 h-15 rounded-lg  focus:outline-0 focus:border-5 focus:ring-0  focus:border-blue-800' />
                <input type='email' placeholder='Email Address' className='bg-gray-600/70 border-0  text-gray-300 w-full mt-7 px-3 h-15 rounded-lg focus:outline-0 focus:border-5  focus:border-blue-800' />
                <textarea cols={70} rows={5} className='bg-gray-600/70 text-gray-300 px-4 mt-7 border-0 rounded-lg py-2 focus:outline-0 focus:border-5  focus:border-blue-800' placeholder='Your Message...'></textarea>
                <button className='text-center w-full rounded-lg cursor-pointer bg-blue-600/80 hover:bg-blue-600 text-white h-14 py-2 mt-7 font-medium'>Send Message</button>
            </div>

        </div>
    )
}

export default Contact