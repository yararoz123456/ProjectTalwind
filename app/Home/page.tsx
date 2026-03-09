import React from 'react'
import Mainsection from '../component/Mainsection'
import OurService from '../component/ourservice'
import ThreeSection from '../component/threesection'
import OurTeam from '../component/ourteam'
import LimitSection from '../component/limitSection'
import Footer from '../component/Footer'

function Home() {
  return (
    <div className='mt-20'>
      <Mainsection />
      <OurService />
      <ThreeSection />
      <OurTeam />
      <LimitSection />
      <Footer />
    </div>
  )
}

export default Home