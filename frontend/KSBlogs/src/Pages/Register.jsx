
import React, { useState } from 'react'
import axios from 'axios'
import {
  User,
  Mail,
  Lock,
  UserPlus,
  Phone
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const Register = () => {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: ''
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      setLoading(true)
      setError('')
      setSuccess('')

      const response = await axios.post(
        'http://localhost:3000/api/user/register',
        formData
      )


      setSuccess('Registration successful!')

      setTimeout(() => {
        navigate('/login')
      }, 800)

    } catch (error) {

      console.log('REGISTER ERROR:', error)

      setError(
        error.response?.data?.message ||
        'Registration failed'
      )

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen bg-black text-white flex items-center justify-center px-4 py-10'>

      <div className='w-full max-w-md bg-gray-950 border border-gray-800 rounded-2xl p-8 shadow-xl'>

        {/* Heading */}

        <div className='text-center mb-8'>

          <div className='flex justify-center mb-4'>

            <div className='p-3 bg-blue-600/10 rounded-full'>

              <UserPlus
                size={30}
                className='text-blue-500'
              />

            </div>

          </div>

          <h1 className='text-3xl font-bold'>
            Create Account
          </h1>

          <p className='text-gray-400 mt-2'>
            Join K.S Blogs today
          </p>

        </div>


        {/* Error */}

        {error && (
          <div className='bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg mb-5'>
            {error}
          </div>
        )}


        {/* Success */}

        {success && (
          <div className='bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-lg mb-5'>
            {success}
          </div>
        )}


        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className='space-y-5'
        >

          {/* Name */}

          <div>

            <label className='block text-sm text-gray-300 mb-2'>
              Name
            </label>

            <div className='relative'>

              <User
                size={19}
                className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-500'
              />

              <input
                type='text'
                name='name'
                value={formData.name}
                onChange={handleChange}
                placeholder='Enter your name'
                required
                className='w-full bg-black border border-gray-800 rounded-lg py-3 pl-10 pr-4 outline-none focus:border-blue-500 transition'
              />

            </div>

          </div>


          {/* Email */}

          <div>

            <label className='block text-sm text-gray-300 mb-2'>
              Email
            </label>

            <div className='relative'>

              <Mail
                size={19}
                className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-500'
              />

              <input
                type='email'
                name='email'
                value={formData.email}
                onChange={handleChange}
                placeholder='Enter your email'
                required
                className='w-full bg-black border border-gray-800 rounded-lg py-3 pl-10 pr-4 outline-none focus:border-blue-500 transition'
              />

            </div>

          </div>


          {/* Mobile */}

          <div>

            <label className='block text-sm text-gray-300 mb-2'>
              Mobile
            </label>

            <div className='relative'>

              <Phone
                size={19}
                className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-500'
              />

              <input
                type='tel'
                name='mobile'
                value={formData.mobile}
                onChange={handleChange}
                placeholder='Enter your mobile number'
                required
                maxLength='10'
                className='w-full bg-black border border-gray-800 rounded-lg py-3 pl-10 pr-4 outline-none focus:border-blue-500 transition'
              />

            </div>

          </div>


          {/* Password */}

          <div>

            <label className='block text-sm text-gray-300 mb-2'>
              Password
            </label>

            <div className='relative'>

              <Lock
                size={19}
                className='absolute left-3 top-1/2 -translate-y-1/2 text-gray-500'
              />

              <input
                type='password'
                name='password'
                value={formData.password}
                onChange={handleChange}
                placeholder='Create a password'
                required
                className='w-full bg-black border border-gray-800 rounded-lg py-3 pl-10 pr-4 outline-none focus:border-blue-500 transition'
              />

            </div>

          </div>


          {/* Button */}

          <button
            type='submit'
            disabled={loading}
            className='w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-900 py-3 rounded-lg font-semibold transition'
          >
            {loading ? 'Creating Account...' : 'Register'}
          </button>

        </form>


        {/* Login */}

        <p className='text-center text-gray-400 mt-6'>

          Already have an account?{' '}

          <Link
            to='/login'
            className='text-blue-500 hover:text-blue-400'
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  )
}

export default Register

