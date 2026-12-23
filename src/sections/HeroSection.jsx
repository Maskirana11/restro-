import React from 'react'
import Animated from '../components/Animated'
import { Star } from 'lucide-react'
const avatars =[
    "/assets/user-1.jpeg",
    "/assets/user-2.jpeg",
    "/assets/user-3.jpeg",
    "/assets/user-4.jpeg",
]

const HeroSection = () => {
  return (
   <section className='flex flex-col items-center min-h-screen justify-center bg-[url("/assets/heroBanner.png")] bg-cover bg-center bg-no-repeat'>
     <Animated y={-20} delay={0.2}>
        <p className='text-orange-600'>
            WHERE FLAVOR MEETS ELEGANCE
        </p>
     </Animated>
     <Animated>
     <h1 className='text-5xl md:text-6xl font-medium text-center mt-5 max-w-3xl font-urbanist text-balance'>
        Crafted for unforgettable during moments
     </h1>
     </Animated>

     <Animated delay={0.2}>
        <p className='text-zinc-600 max-w-md text-center mt-3'>
            Experience carefully curated menus, fresh local 
            ingredients and impeccable service in a space made for every celebration.
        </p> 
     </Animated>
     <Animated>
        <a href="#booking-process" className='bg-orange-500 hover:bg-amber-600 text-white px-6 py-3 rounded-full block transition mt-5'>
    Book a Table
        </a>
     </Animated>
     <Animated className='flex items-center justify-center md:justify-start mt-9'>
        <div className='flex -space-x-3 pr-3'>
            {avatars.map((src,i)=>(
                <img key={i} src={src} alt="guest" className='size-10 border-2 border-slate-50 rounded-full hover:-translate-y-px transition' />
            ))}
        </div>
         <div>
            <div className='flex items-center gap-1 '>
                {[...Array(5)].map((_,i)=>(
                    <Star key={i} className='size-3.5 fill-orange-500 text-orange-500'  />
                ))}
            </div>
            <p className='text-zinc-800'>4.8/5 Rating - 10,000 reviews</p>
        </div>
     </Animated>
   </section>
  )
}

export default HeroSection
