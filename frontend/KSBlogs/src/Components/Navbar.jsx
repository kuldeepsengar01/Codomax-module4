import React, { useState } from 'react'
import { Menu, X, Home, User, Plus ,LogOut } from 'lucide-react'
import { Link } from 'react-router-dom'

const Navbar = () => {

  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className='w-full bg-black text-white border-b border-gray-800'>

      {/* Navbar Top */}
      <div className='max-w-7xl mx-auto px-6 py-4 flex items-center justify-between'>

        {/* Logo */}
        <Link
          to='/'
          className='text-2xl font-bold'
        >
          <span className='text-blue-500'>K.S</span>Blogs
        </Link>


        {/* Desktop Menu */}
        <div className='hidden md:flex items-center gap-8'>

          <Link
            to='/'
            className='flex items-center gap-2 hover:text-blue-400 transition'
          >
            <Home size={18} />
            Home
          </Link>


          <Link
            to='/create-blog'
            className='flex items-center gap-2 hover:text-blue-400 transition'
          >
            <Plus size={18} />
            Create Blogs
          </Link>


          <Link
            to='/profile'
            className='flex items-center gap-2 hover:text-blue-400 transition'
          >
            <User size={18} />
            Profile
          </Link>

          <Link
            to='/login'
            className='flex items-center gap-2 hover:text-blue-400 transition'
          >
            <LogOut size={18} />
            Log-Out
          </Link>

        </div>


        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className='md:hidden p-2 rounded-lg hover:bg-gray-800 transition'
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

      </div>


      {/* Mobile Menu */}
      {isOpen && (
        <div className='md:hidden border-t border-gray-800 px-6 pb-5'>

          <div className='flex flex-col gap-2 pt-4'>

            <Link
              to='/'
              onClick={() => setIsOpen(false)}
              className='flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition'
            >
              <Home size={20} />
              Home
            </Link>


            <Link
              to='/create-blog'
              onClick={() => setIsOpen(false)}
              className='flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition'
            >
              <Plus size={20} />
              Create Blogs
            </Link>


            <Link
              to='/profile'
              onClick={() => setIsOpen(false)}
              className='flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition'
            >
              <User size={20} />
              Profile
            </Link>

            <Link
              to='/login'
              onClick={() => setIsOpen(false)}
              className='flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition'
            >
              <LogOut size={20} />
              Log-Out
            </Link>

          </div>

        </div>
      )}

    </nav>
  )
}

export default Navbar



