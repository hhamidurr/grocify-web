import React from 'react'
import Button from '../Button/Button'
const Hero = () => {
  return (
    <section>
      <div className=' min-h-screen max-w-[1520px] mx-auto  px-10 flex md:flex-row flex-col items-center md:pt-16 pt-14'>
        <div>
            {/* Hero Content */}
            <span className='bg-orange-100 text-orange-500 text-lg px-5 py-2 rounded-full'>
                Export Best Quality....
            </span>
            <h1 className='md:text-7xl/20 text-5xl/14 font-bold mt-5'>
                Tasty Organec <span className='text-orange-500'>Fruits</span> & <span className='text-orange-500'>Veggies</span> In Your City
            </h1>
            <p className='text-zinc-600 md:text-lg text-md max-w-[530px] mt-5 mb-10'>
                Bred for a high content of beneficial substances. Our products are all fresh and healthy.
            </p>
            <Button Content="Shop Now" />
        </div>

        {/* Hero Image */}
        <div>
            <img src="src/assets/grocery .png" alt="Hero img" />
        </div>
      </div>
    </section>
  )
}

export default Hero
