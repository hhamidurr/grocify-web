import React from 'react'
import Heading from '../Heading/Heading'
import { FaHeart } from "react-icons/fa6";
import { FaLeaf } from "react-icons/fa6";
import { FaShieldAlt } from "react-icons/fa";
import { FaSeedling } from "react-icons/fa6";
const Values = () => {

    const leftValues = Value.slice(0, 2).map(item => {
        return(
            <div key={item.id} className='flex  md:flex-row-reverse items-center gap-7'>
                <div>
                    <span className='flex justify-center items-center text-3xl text-white/80 bg-linear-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full'>{item.icon}</span>
                </div>
                <div className='md:text-right'>
                    <h3 className='text-zinc-800 text-3xl font-semibold'>{item.title}</h3>
                    <p className='text-zinc-600 mt-2'>{item.para}</p>
                </div>
            </div>
        )
    })

     const rightValues = Value.slice(2).map(item => {
        return(
            <div key={item.id} className='flex items-center gap-7'>
                <div>
                    <span className='flex justify-center items-center text-3xl text-white/80 bg-linear-to-b from-orange-400 to-orange-500 w-15 h-15 rounded-full'>{item.icon}</span>
                </div>
                <div>
                    <h3 className='text-zinc-800 text-3xl  font-semibold'>{item.title}</h3>
                    <p className='text-zinc-600 mt-2'>{item.para}</p>
                </div>
            </div>
        )
    })

  return (
    <section>
        <div className='max-w-[1520px] mx-auto px-10 py-10'>
            <Heading highlight='Our' heading='Values'/>

            <div className='md:flex-row flex-col flex md:gap-5 gap-15 mt-15'>
                {/* Left Values */}
                <div className='md:min-h-100 flex gap-15 flex-col justify-between'>
                    {leftValues}
                </div>

                <div className='md:flex w-1/2 hidden'>
                    <img src="src/assets/basket-full-vegetables.png"/>
                </div>
                 
                {/* Right Values */}
                <div className='md:min-h-100 flex gap-15 flex-col justify-between'>
                    {rightValues}
                </div>
            </div>
        </div>
    </section>
  )
}

export default Values



const Value = [
    {
        id: 1,
        title: 'Trust',
        para: 'It is a long established fact that a reader will be distracted vy the readavle.',
        icon: <FaHeart />
    },
    {
        id: 2,
        title: 'Always Fresh',
        para: 'It is a long established fact that a reader will be distracted vy the readavle.',
        icon: <FaLeaf />
    },

    {
        id: 3,
        title: 'Food Safety',
        para: 'It is a long established fact that a reader will be distracted vy the readavle.',
        icon: <FaShieldAlt />
    },

    {
        id: 4,
        title: '100% Organic',
        para: 'It is a long established fact that a reader will be distracted vy the readavle.',
        icon: <FaSeedling />
    },
] 