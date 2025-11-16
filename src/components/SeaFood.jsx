import React from 'react'


import Categorypage from './Categorypage'

const SeaFood = () => {
  return (
    <div>
      <Categorypage title='Meat & SeaFood' bgImage={"src/assets/seafood-banner.jpg"} categories={['SeaFood','Meat']}/>
    </div>
  )
}

export default SeaFood
