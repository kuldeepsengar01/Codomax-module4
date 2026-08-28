import React, { useState } from 'react'
import axios from 'axios'
import { Mail, Lock, LogIn } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: '',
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
        'http://localhost:3000/api/user/login',
        formData,
        {
          withCredentials: true
        }
      )

      setSuccess('Login successful!')

      // Home page par bhejo
      setTimeout(() => {
        navigate('/')
      }, 500)

    } catch (error) {

      console.log('LOGIN ERROR:', error)

      setError(
        error.response?.data?.message ||
        'Login failed'
      )

    } finally {
      setLoading(false)
    }
  }


  return (
    <div className='min-h-screen bg-black text-white flex items-center justify-center px-4'>

      <div className='w-full max-w-md bg-gray-950 border border-gray-800 rounded-2xl p-8 shadow-xl'>

        {/* Heading */}

        <div className='text-center mb-8'>

          <div className='flex justify-center mb-4'>
            <div className='p-3 bg-blue-600/10 rounded-full'>
              <LogIn
                size={30}
                className='text-blue-500'
              />
            </div>
          </div>

          <h1 className='text-3xl font-bold'>
            Welcome Back
          </h1>

          <p className='text-gray-400 mt-2'>
            Login to your K.S Blogs account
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
                placeholder='Enter your password'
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
            {loading ? 'Logging in...' : 'Login'}
          </button>

        </form>


        {/* Register */}

        <p className='text-center text-gray-400 mt-6'>

          Don't have an account?{' '}

          <Link
            to='/register'
            className='text-blue-500 hover:text-blue-400'
          >
            Register
          </Link>

        </p>

      </div>

    </div>
  )
}

export default Login