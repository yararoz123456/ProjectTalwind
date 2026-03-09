import React from 'react'
import Contact from '../Assestcomponent/contact'
import ContactInfo from '../Assestcomponent/contatinfo'

function LimitSection() {
    return (
        <div className='h-170 bg-linear-to-b from-black to-blue-950 flex '>
            <div className='w-310  m-auto h-full mt-15 flex gap-10'>
                <div className='w-160'>
                    <Contact />
                </div>
                <div className='w-135'>
                    <ContactInfo />
                </div>
            </div>
           
        </div>
    )
}

export default LimitSection