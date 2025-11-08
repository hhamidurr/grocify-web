import React from 'react'
import Banner from '../Banner/Banner'
import ProductList from '../ProductList/ProductList'
import Cards from '../Cards/Cards'

const Categorypage = ({title, bgImage, categories=[]}) => {

    let filteredItem = categories.includes('All')
    ? ProductList
    : ProductList.filter(item => categories.includes(item.category))

    const renderproduct = filteredItem.map(product => {
        return (
            <Cards key={product.id} image={product.image} name={product.name} price={product.price}/>
        )
    })
  return (
    <div>
        <Banner title={title} bgImage={bgImage}/>
        
        <div className='grid grid-cols-1 md:grid-cols-4 gap-9 py-20 max-w-[1520px] mx-auto px-10'>
            {renderproduct}
        </div>
    </div>
  )
}

export default Categorypage
