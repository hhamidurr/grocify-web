import React from 'react'
import Categorypage from '../CategoryPage/Categorypage'
import bgImage  from '../../assets/dairy-banner.jpg'

const Dairy = () => {
  return (
    <div>
      <Categorypage title='Dairy & Eggs' bgImage={bgImage} categories={['Dairy']}/>
    </div>
  )
}

export default Dairy
