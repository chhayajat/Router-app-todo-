import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className='bg-indigo-500 py-2 px-12 flex items-center justify-between'>
          <a href="/"><h1 className='font-bold text-white'>Router App</h1></a>
          <ul className='flex space-x-8'>
            <li>
                <Link to="/Products">Products</Link>
            </li>
            <li>
                <Link to="/About">About</Link>
            </li>
            <li>
                <Link to="/Contact">Contact</Link>
            </li>
          </ul>
    </nav>
  )
}

export default Navbar