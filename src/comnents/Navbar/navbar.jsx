import React, { useEffect, useState } from 'react'
import { FaHeart } from "react-icons/fa6";
import { HiMiniShoppingBag } from "react-icons/hi2";
import { IoSearch } from "react-icons/io5";
import { FiMenu } from "react-icons/fi";
import { TbMenu3 } from "react-icons/tb";
import { Link } from 'react-router-dom';
const Navbar = () => {

    const [showMenu, setShowMenu] = useState(false)
    
    const toggleMenu = () => {

        setShowMenu(!showMenu)
    }

    const [isScrolled, setScrolled] = useState(false);
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10)
        }
        window.addEventListener('scroll', handleScroll)
    })
  return (
    <header className={`bg-white fixed top-0 right-0 left-0 z-50 ${isScrolled ? 'shadow-lg' : null}`}>
        <nav className='max-w-[1520px] mx-auto px-10 md:h-[14vh] h-[12vh] flex justify-between items-center'>
            {/* logo */}
            <Link className='text-3xl font-semibold' to="/">Gr<span className='text-orange-500 uppercase'>o</span>cify</Link>
            {/* Desktop Menu */}
             <ul className='md:flex items-center gap-x-15 hidden'> 
                <li>
                    <a href="#" className='font-semibold tracking-wider text-orange-500'>Home</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>About Us</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Process</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Coutact Us</a>
                </li>
             </ul>
             {/* Nab Action */}
             <div className='flex items-center gap-x-5'>
                <div className='md:flex p-1 border-2 border-orange-500 rounded-full hidden'>
                    <input type="text" name="text" id="text" placeholder='Search....' autoComplete='off'
                    className='flex-1 h-[5vh] outline-none'/>
                    <button className='bg-linear-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl'>
                        <IoSearch />
                    </button>
                </div>
                <a className='text-zinc-800 text-2xl' href="#"><FaHeart /></a>
                <a className='text-zinc-800 text-2xl' href="#"><HiMiniShoppingBag /></a>
                {/* Hamdurgar */}
                <a href="#" className='test-zinc-800 text-3xl md:hidden' onClick={toggleMenu}>
                    {showMenu ? <TbMenu3 /> : <FiMenu />}
                </a>
             </div>
             {/* mobile menu */}
             <ul className={`flex flex-col gap-y-12 shadow-xl bg-orange-400/15 backdrop-blur-lg rounded-xl p-10 items-center gap-x-15 md:hidden absolute top-30 -left-full transform -translate-x-1/2 transition-all duration-500 ${showMenu ? 'left-1/2' : ""}`}> 
                <li>
                    <a href="#" className='font-semibold tracking-wider text-orange-500'>Home</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>About Us</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Process</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Coutact Us</a>
                </li>
                 <li className='flex p-1 border-2 border-orange-500 rounded-full md:hidden'>
                    <input type="text" name="text" id="text" placeholder='Search....' autoComplete='off'
                    className='flex-1 h-[5vh] outline-none'/>
                    <button className='bg-linear-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex justify-center items-center rounded-full text-xl'>
                        <IoSearch />
                    </button>
                </li>
             </ul>
        </nav>
    </header>
  )
}

export default Navbar
