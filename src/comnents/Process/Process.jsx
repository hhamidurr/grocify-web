import React from 'react'
import Heading from '../Heading/Heading';
import { TbCircleNumber1Filled, TbCircleNumber2Filled, TbCircleNumber3Filled, TbCircleNumber4Filled } from "react-icons/tb";
import { PiFactory, PiPlantLight } from "react-icons/pi";
import { SlBadge } from 'react-icons/sl';
import { BsTruck } from 'react-icons/bs';

const Process = () => {

    const renderSteps = steps.map(item => {
        return(
            <div key={item.id} className={`flex-1 basis-[300px] ${item.id % 2 === 0 ? 'md:-mt-100' : ''}`}>
                <span className='flex justify-center items-center mx-auto w-18 h-18 text-8xl text-white outline-[3px] bg-zinc-800 outline-zinc-800 outline-offset-7 outline-dashed rounded-full'>{item.numder}</span>

                <div className='flex items-center gap-x-5 mt-10'>
                    <span className='flex justify-center items-center text-3xl bg-linear-to-b from-orange-400 to-orange-500 text-white w-15 h-15 rounded-full'>{item.icon}</span>

                    <div className='flex-1'>
                        <h4 className='text-zinc-800 text-2xl font-bold'>{item.title}</h4>
                        <p className='text-zinc-600 mt-2'>{item.para}</p>
                    </div>
                </div>
            </div>
        )
    })
  return (
    <section>
      <div className='max-w-[1520px] mx-auto px-10 py-20'>
        <div className='w-fit mr-auto'>
            <Heading highlight='Our' heading='Process'/>
        </div>
        <div className='flex flex-wrap gap-y-17 justify-center items-center md:mt-20 mt-10 md:pt-50'>
            {renderSteps}
        </div>
      </div>
    </section>
  )
}

export default Process;

const steps = [
    {
        id: 1,
        numder: <TbCircleNumber1Filled />,
        title: 'Sourcing',
        para: 'It is a long established fact that a reader',
        icon: <PiPlantLight />
    },
    {
        id: 2,
        numder: <TbCircleNumber2Filled />,
        title: 'Manufacturing',
        para: 'It is a long established fact that a reader',
        icon: <PiFactory />
    },
    {
        id: 3,
        numder: <TbCircleNumber3Filled />,
        title: 'Quality Control',
        para: 'It is a long established fact that a reader',
        icon: <SlBadge />
    },
    {
        id: 4,
        numder: <TbCircleNumber4Filled />,
        title: 'Logistics',
        para: 'It is a long established fact that a reader',
        icon: <BsTruck />
    },
]