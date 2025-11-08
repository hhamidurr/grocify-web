import React from 'react'
import Navbar from '../Navbar/navbar'
import Hero from '../Hero/Hero'
import Category from '../category/catagory'
import Values from '../Values/Values'
import Products from '../Products/Products'
import Discount from '../Discount/Discount'
import Process from '../Process/Process'
import Tastimonials from '../Tastimonials/Tastimonials'
import Footer from '../Footer/Footer'


const Home = () => {
  return (
    <div>
      <Hero />
      <Category/>
      <Values /> 
      <Products />
      <Discount/>
      <Process />
      <Tastimonials/>
    </div>
  )
}

export default Home
