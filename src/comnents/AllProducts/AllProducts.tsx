import React from 'react'
import Categorypage from '../CategoryPage/Categorypage'
const AllProduct = () => {
  return (
    <div>
      <Categorypage title='All Products' bgImage={"src/assets/banner-all.jpg"} categories={['All'] as never[]}/>
    </div>
  )
}

export default AllProduct