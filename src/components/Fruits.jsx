import React from 'react'


import Categorypage from './Categorypage'

const Fruits = () => {
  return (
    <div>
      <Categorypage title='Fruits & Veggies' bgImage={"src/assets/fruits-banner.jpg"} categories={['Fruits', 'Vegetables']}/>
    </div>
  )
}

export default Fruits
