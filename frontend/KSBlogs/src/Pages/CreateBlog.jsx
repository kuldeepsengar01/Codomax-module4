import React, { useState } from 'react'
import axios from 'axios'
import { FileText, Send, ArrowLeft, Loader2 } from 'lucide-react'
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

// ================= HANDLE INPUT =================

const handleChange = (e) => {
const { name, value } = e.target

setFormData((prev) => ({
  ...prev,
  [name]: value
}))

}

// ================= CREATE BLOG =================

const handleSubmit = async (e) => {


e.preventDefault()

// Validation
if (!formData.title.trim() || !formData.content.trim()) {
  setError('Title and Content are required')
  return
}

try {

  setLoading(true)
  setError('')
  setSuccess('')

  const response = await axios.post(
    'http://localhost:3000/api/blog/create-blog',
    {
      title: formData.title,
      content: formData.content
    },
    {
      withCredentials: true
    }
  )

  console.log('BLOG CREATED:', response.data)

  setSuccess('Blog Created Successfully! 🎉')

  // Clear Form
  setFormData({
    title: '',
    content: ''
  })

  // Redirect
  setTimeout(() => {
    navigate('/')
  }, 1000)

} catch (error) {

  console.log('CREATE BLOG ERROR:', error)

  setError(
    error.response?.data?.message ||
    'Failed to create blog. Please try again.'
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


    {/* Main Card */}

    <div className='bg-gray-950 border border-gray-800 rounded-2xl p-6 md:p-8 shadow-2xl'>

      {/* Heading */}

      <div className='flex items-center gap-4 mb-8'>

        <div className='p-3 bg-blue-500/10 rounded-xl border border-blue-500/20'>

          <FileText
            size={28}
            className='text-blue-500'
          />

        </div>


        <div>

          <h1 className='text-3xl font-bold'>
            Create New Blog
          </h1>

          <p className='text-gray-400 mt-1'>
            Share your thoughts with the world
          </p>

        </div>

      </div>


      {/* Error Message */}

      {error && (

        <div className='bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-lg mb-6'>

          {error}

        </div>

      )}


      {/* Success Message */}

      {success && (

        <div className='bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-lg mb-6'>

          {success}

        </div>

      )}


      {/* Form */}

      <form
        onSubmit={handleSubmit}
        className='space-y-6'
      >


        {/* Blog Title */}

        <div>

          <label className='block text-sm font-medium text-gray-300 mb-2'>

            Blog Title

          </label>


          <input
            type='text'
            name='title'
            value={formData.title}
            onChange={handleChange}
            placeholder='Enter an attractive blog title'
            required
            disabled={loading}
            className='
              w-full
              bg-black
              border
              border-gray-800
              rounded-xl
              px-4
              py-3
              outline-none
              text-white
              placeholder:text-gray-600
              focus:border-blue-500
              transition
              disabled:opacity-50
            '
          />

        </div>


        {/* Blog Content */}

        <div>

          <div className='flex justify-between items-center mb-2'>

            <label className='text-sm font-medium text-gray-300'>

              Blog Content

            </label>

            <span className='text-xs text-gray-500'>

              {formData.content.length} characters

            </span>

          </div>


          <textarea
            name='content'
            value={formData.content}
            onChange={handleChange}
            placeholder='Write your amazing blog here...'
            required
            disabled={loading}
            rows='12'
            className='
              w-full
              bg-black
              border
              border-gray-800
              rounded-xl
              px-4
              py-3
              outline-none
              text-white
              placeholder:text-gray-600
              focus:border-blue-500
              transition
              resize-none
              disabled:opacity-50
            '
          />

        </div>


        {/* Submit Button */}

        <button
          type='submit'
          disabled={loading}
          className='
            w-full
            flex
            items-center
            justify-center
            gap-2
            bg-blue-600
            hover:bg-blue-700
            disabled:bg-blue-900
            disabled:cursor-not-allowed
            py-3.5
            rounded-xl
            font-semibold
            transition
          '
        >

          {loading ? (

            <>
              <Loader2
                size={19}
                className='animate-spin'
              />

              Publishing...
            </>

          ) : (

            <>
              <Send size={19} />

              Publish Blog
            </>

          )}

        </button>


      </form>

    </div>

  </div>

</div>

)
}

export default CreateBlog
