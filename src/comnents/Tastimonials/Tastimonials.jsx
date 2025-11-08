import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import Heading from '../Heading/Heading'
import { IoIosArrowBack, IoIosArrowForward } from 'react-icons/io'
import 'swiper/css';
import 'swiper/css/navigation';
import { FaStar } from 'react-icons/fa';

const Tastimonials = () => {
    return (
        <section>
            <div className='max-w-[1520px] px-10 mx-auto py-20'>
                <Heading highlight='Customers' heading='Saying' />

                <div className='px-5 flex justify-end gap-x-3 my-10'>
                    <button className='custom-prev text-2xl rounded-lg text-zinc-800 bg-zinc-100 w-11 h-11 flex justify-center items-center hover:bg-linear-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer'>
                        <IoIosArrowBack />
                    </button>
                    <button className='custom-next text-2xl rounded-lg text-zinc-800 bg-zinc-100 w-11 h-11 flex justify-center items-center hover:bg-linear-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer'>
                        <IoIosArrowForward />
                    </button>
                </div>
                <Swiper navigation={{
                    nextEl: ".custom-next",
                    prevEl: ".custom-prev"
                }}
                    loop={true}
                    breakpoints={{
                        640: { slidesPerView: 1, spaceBetween: 20 },
                        768: { slidesPerView: 2, spaceBetween: 20 },
                        1024: { slidesPerView: 3, spaceBetween: 20 }
                    }}
                    modules={[Navigation]} className="mySwiper">
                    {
                        raview.map(item => {
                            return (
                                <SwiperSlide className='bg-zinc-100 rounded-xl p-8'>
                                    <div className='flex flex-wrap gap-5 items-center'>
                                        <div className='w-16 h-16 rounded-full bg-red-500 outline-2 outline-orange-500 outline-offset-4 overflow-hidden'>
                                            <img src={item.image} className='w-full h-full' />
                                        </div>
                                        <div>
                                            <h5 className='text-xl font-bold'>{item.name}</h5>
                                            <p className='text-zinc-600'>{item.profession}</p>
                                            <span className='flex text-yellow-400 mt-3 text-xl gap-1'>
                                                {Array.from({ length: item.rating }, (_, index) => (
                                                    <FaStar key={index} />
                                                ))}
                                            </span>

                                        </div>

                                        <div className='mt-10 min-h-[15vh]'>
                                            <p className='text-zinc-600'>{item.para}</p>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            )
                        })
                    }
                </Swiper>
            </div>
        </section>
    )
}

export default Tastimonials


const raview = [
    {
        id: 1,
        name: 'Emily Johnson',
        profession: 'Food Blogger',
        rating: 3,
        para: 'FreshBacket is my go-to store for all grocery needs. Their produce is always  delivery is super fast. I love the user-friendly interface and variety of organic options!',
        image: 'src/assets/customer1.jpg',
    },
    {
        id: 2,
        name: 'David Smith',
        profession: 'Chef',
        rating: 4,
        para: 'As a chef, quality ingredients are evrething. FreshBasket consistently delivers the best vegetables, herbs, and pantry staples. Highly recommended!',
        image: 'src/assets/customer2.jpg',
    },
    {
        id: 3,
        name: 'Alya Zahra',
        profession: 'Model',
        rating: 3,
        para: 'Shopping online with FresBasket has saved me so mauch time. I trast them for my family weekly grocer-always fresh, affordable, and reliable.',
        image: 'src/assets/customer3.jpg',
    },
    {
        id: 4,
        name: 'Carlos Mendes',
        profession: 'Fitness Coach',
        rating: 5,
        para: 'I appreciate the selection of healthy foods and clean-lavel products. FreshBasket has been a great partner in my wellness journey',
        image: 'src/assets/customer4.jpg',
    },
    {
        id: 5,
        name: 'Natcha phongchai',
        profession: 'Nutritionist',
        rating: 3,
        para: 'FreshBasket offers high-quality groceries at reasonable prices. their organic section is impresive, and their customer service is top-notch',
        image: 'src/assets/customer5.jpg',
    },
]