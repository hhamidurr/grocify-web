import React, { useState } from 'react'
import Heading from '../Heading/Heading'
import ProductList from '../ProductList/ProductList';
import Cards from '../Cards/Cards';
import Button from '../Button/Button';
import { Link } from 'react-router-dom';

const Products = () => {

    // Activ button

    const categories = ["All", "Fruits", "Vegetables", "Dairy", "SeaFood"];
    const [activeTab, setActiveTab] = useState('All');

    // Product filter

    let filteredItems = activeTab === 'All' ?
    ProductList : ProductList.filter(item => item.category === activeTab)

    const renderCards = filteredItems.slice(0, 8).map((product, index) => {
        return(
            <Cards key={product.id || index}  image={product.image} name={product.name} price={product.price}/>
        )
    })
    
    return (
        <section className=''>
            <div className='max-w-[1520px] mx-auto px-10 py-20'>
                <Heading highlight='Our' heading='Products' />

                {/* Tabs */}
                <div className='flex flex-wrap  gap-5 justify-center mt-10'>
                    {categories.map(category => {
                        return (
                            <button key={category}
                                className={` px-5 py-2 text-lg rounded-lg cursor-pointer 
                                ${activeTab === category ? 'bg-linear-to-b from-orange-400 to-orange-500' : 'bg-zinc-100'}`}
                                onClick={() => setActiveTab(category)}>
                                {category}
                            </button>
                        )
                    })}
                </div>

                {/* product Listing */}
                <div className='grid grid-cols-1 md:grid-cols-4 gap-9 mt-20'>
                    {renderCards}
                </div>

                <div className='w-fit mx-auto mt-10'>
                    <Link className='bg-linear-to-b from-orange-400 to-orange-500 text-white md:text-lg text-md px-8 py-3 rounded-lg
                     hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer' to='/allproducts' >View All</Link>
                </div>
            </div>
        </section>
    )
}

export default Products;

