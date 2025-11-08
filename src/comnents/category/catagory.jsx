import React from 'react'
import Heading from '../Heading/Heading';
import { Link } from 'react-router-dom';


const Category = () => {

    const renderCards = category.map(card => {
        return (
            // card
            <div className='flex-1 basis-[300px]' key={card.id}>
                <div className='w-full min-h-[30vh] relative -mb-10'>
                    <img src={card.image} className='absolute bottom-0'/>
                </div>

                {/* card content */}
                <div className='bg-zinc-100 pt-17 p-8 rounded-lg md:box-border'>
                    <h3 className='text-zinc-800 text -3xl font-bold'>{card.title}</h3>
                    <p className='text-zinc-600 mt-3 mb-9 min-h-[15vh]'>{card.description}</p>
                    <Link className='bg-linear-to-b from-orange-400 to-orange-500 text-white md:text-lg text-md px-8 py-3 rounded-lg
                     hover:scale-105 hover:to-orange-600 transition-all duration-300 cursor-pointer' to={card.path} >See All</Link>
                </div>
            </div>
        )
    })
  return (
    <section>
      <div className='max-w-[1520px] mx-auto px-10 py-20 '>
        <Heading highlight="Shop" heading="by Category"/>

        {/* category cards */}
        <div className='flex gap-10 flex-wrap md:mt-15 mt-10'>
            {renderCards}
        </div>
      </div>
    </section>
  )
}

export default Category;


const category = [
    {
        id: 1,
        title: "Fruits & Veggies",
        description: "Fresh, organic produce sourced daily from local farms. Explore a wide range of seasonal fruits and crisp vegetables.",
        image: "src/assets/fruits-and-veggies .png",
        path: '/fruits'

    },
    {
        id: 2,
        title: "Dairy & Eggs",
        description: "Whoiesome dairy products and free-range eggs.From  creamy milk and yogurt to artisagal cheeses.",
        image: "src/assets/dairy-and-eggs.png",
        path: '/dairy'
    },
    {
        id: 3,
        title: "Meat & SeaFood",
        description: "High-quality, responsibly sourced meat and seafood . Choose from fresh cuts, marinaged options, and more.",
        image: "src/assets/meat-and-seafood .png",
        path: '/seafood'
    }
]