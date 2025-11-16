import React from 'react'
import Categorypage from './Categorypage'


const AllProducts = () => {
  return (
    <div>
      <Categorypage title='All Products' bgImage={"src/assets/banner-all.jpg"} categories={['All']}/>
    </div>
  )
}

export default AllProducts