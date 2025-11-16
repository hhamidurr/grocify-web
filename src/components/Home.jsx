import React from 'react'
import Category from './Category'
import Discount from './Discount'
import Hero from './Hero'
import Values from './Values'
import Process from './Process'
import Tastimonials from './Tastimonials'
import Products from './Products'


const Home = () => {
  return (
    <div>
      <Hero />
      <Category/>
      <Values /> 
      <Products />
      <Discount/>
      <Process />
      <Tastimonials />
    </div>
  )
}

export default Home
