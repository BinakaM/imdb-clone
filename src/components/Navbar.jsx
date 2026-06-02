import React from 'react'
import Logo from '../assets/MovieLogo.png'
import {Link} from 'react-router'


 const Navbar = () => {
  return (
    <div className='flex border space-x-8 items-center pl-3 py-4'>

        <img className='w-[70px]' src={Logo} alt=""/>
         <Link to='/' className='text-blue-400 text-xl font-bold'>Movies</Link>
        <Link to='/watchlist' className='text-blue-400 font-bold text-xl'>Watchlist</Link>
    </div>
  )
}

export default Navbar
