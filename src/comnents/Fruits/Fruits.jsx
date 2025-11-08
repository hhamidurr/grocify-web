import React from 'react'
import Categorypage from '../CategoryPage/Categorypage'
import bgImage  from '../../assets/fruits-banner.jpg'

const Fruits = () => {
  return (
    <div>
      <Categorypage title='Fruits & Veggies' bgImage={bgImage} categories={['Fruits', 'Vegetables']}/>
    </div>
  )
}

export default Fruits
