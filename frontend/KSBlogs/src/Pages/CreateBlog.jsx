import React, { useState } from 'react'
import axios from 'axios'
import { FileText, Send, ArrowLeft } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const CreateBlog = () => {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    content: ''
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // Handle Input
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Create Blog
  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      setLoading(true)
      setError('')
      setSuccess('')

      const response = await axios.post(
        'http://localhost:3000/api/blog/create-blog',
        formData,
        {
          withCredentials: true
        }
      )

      console.log(response.data)

      setSuccess('Blog Created Successfully!')

      // Clear form
      setFormData({
        title: '',
        content: ''
      })

      // Home page par redirect
      setTimeout(() => {
        navigate('/')
      }, 800)

    } catch (error) {

      console.log('CREATE BLOG ERROR:', error)

      setError(
        error.response?.data?.message ||
        'Failed to create blog'
      )

    } finally {
      setLoading(false)
    }
  }


  return (
    <div className='min-h-screen bg-black text-white px-4 py-10'>

      <div className='max-w-3xl mx-auto'>

        {/* Back Button */}

        <button
          onClick={() => navigate('/')}
          className='flex items-center gap-2 text-gray-400 hover:text-white transition mb-8'
        >
          <ArrowLeft size={18} />
          Back to Home
        </button>


        {/* Card */}

        <div className='bg-gray-950 border border-gray-800 rounded-2xl p-6 md:p-8 shadow-xl'>

          {/* Heading */}

          <div className='flex items-center gap-3 mb-8'>

            <div className='p-3 bg-blue-600/10 rounded-full'>
              <FileText
                size={28}
                className='text-blue-500'
              />
            </div>

            <div>

              <h1 className='text-3xl font-bold'>
                Create Blog
              </h1>

              <p className='text-gray-400 mt-1'>
                Share your thoughts with the world
              </p>

            </div>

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
            className='space-y-6'
          >

            {/* Title */}

            <div>

              <label className='block text-sm text-gray-300 mb-2'>
                Blog Title
              </label>

              <input
                type='text'
                name='title'
                value={formData.title}
                onChange={handleChange}
                placeholder='Enter your blog title'
                required
                className='w-full bg-black border border-gray-800 rounded-lg px-4 py-3 outline-none focus:border-blue-500 transition'
              />

            </div>


            {/* Content */}

            <div>

              <label className='block text-sm text-gray-300 mb-2'>
                Blog Content
              </label>

              <textarea
                name='content'
                value={formData.content}
                onChange={handleChange}
                placeholder='Write your blog here...'
                required
                rows='10'
                className='w-full bg-black border border-gray-800 rounded-lg px-4 py-3 outline-none focus:border-blue-500 transition resize-none'
              />

            </div>


            {/* Submit */}

            <button
              type='submit'
              disabled={loading}
              className='w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-900 py-3 rounded-lg font-semibold transition'
            >

              <Send size={19} />

              {loading
                ? 'Publishing...'
                : 'Publish Blog'
              }

            </button>

          </form>

        </div>

      </div>

    </div>
  )
}

export default CreateBlog;