import React from 'react'
import Categorypage from '../CategoryPage/Categorypage'
import bgImage  from '../../assets/seafood-banner.jpg'

const SeaFood = () => {
  return (
    <div>
      <Categorypage title='Meat & SeaFood' bgImage={bgImage} categories={['SeaFood','Meat']}/>
    </div>
  )
}

export default SeaFood
