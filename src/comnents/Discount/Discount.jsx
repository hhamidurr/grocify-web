import React from 'react'
import Button from '../Button/Button'

const Discount = () => {
  return (
    <section className='bg-zinc-100 bg-no-repeat bg-right bg-contain' style={{backgroundImage: `url("src/assets/fresh-fruits.png")`}}>
      <div className='md:bg-transparent bg-zinc-100 flex md:flex-row flex-col max-w-[1520px] mx-auto px-10 py-10'>
        <span className='md:text-9xl text-6xl text-orange-500 font-bold transform md:-rotate-90 md:self-center'>20%</span>
        <div className='max-w-[700px]'>
            <h3 className='md:text-7xl text-4xl text-zinc-800 font-bold'>First Order Discount!</h3>
            <p className='text-zinc-600 my-6'>Enjoy an exclusive first order discount on our grocery website! shop fresh essentials and save big on your first purchase. Fast delivery and quality guaranteed</p>
            <Button Content='Get a Discount'/>
        </div>
        
      </div>
    </section>
  )
}

export default Discount
