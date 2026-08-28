import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { User, BookOpen, ChevronDown, ChevronUp } from 'lucide-react'

const HomePage = () => {

  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [expandedBlog, setExpandedBlog] = useState(null)


  // ================= GET ALL BLOGS =================

  const getAllBlogs = async () => {

    try {

      setLoading(true)
      setError('')

      const response = await axios.get(
        'http://localhost:3000/api/blog/all-blogs'
      )

      setBlogs(response.data.blogs)

    } catch (error) {

      console.log('GET BLOGS ERROR:', error)

      setError(
        error.response?.data?.message ||
        'Failed to fetch blogs'
      )

    } finally {

      setLoading(false)

    }
  }


  useEffect(() => {
    getAllBlogs()
  }, [])


  // ================= READ MORE =================

  const toggleReadMore = (id) => {

    setExpandedBlog(
      expandedBlog === id ? null : id
    )

  }


  return (

    <div className='min-h-screen bg-black text-white px-6 py-10'>

      {/* ================= HERO ================= */}

      <div className='max-w-7xl mx-auto mb-12'>

        <h1 className='text-4xl md:text-5xl font-bold mb-4'>

          Welcome to{' '}

          <span className='text-blue-500'>
            K.S Blogs
          </span>

        </h1>

        <p className='text-gray-400 text-lg'>
          Discover interesting blogs and share your thoughts with the world.
        </p>

      </div>


      {/* ================= BLOG SECTION ================= */}

      <div className='max-w-7xl mx-auto'>

        <div className='flex items-center gap-3 mb-8'>

          <BookOpen
            className='text-blue-500'
            size={28}
          />

          <h2 className='text-3xl font-bold'>
            Latest Blogs
          </h2>

        </div>


        {/* ================= LOADING ================= */}

        {loading && (

          <div className='text-center py-20'>

            <p className='text-gray-400 text-lg'>
              Loading blogs...
            </p>

          </div>

        )}


        {/* ================= ERROR ================= */}

        {!loading && error && (

          <div className='text-center py-20'>

            <p className='text-red-400'>
              {error}
            </p>

            <button
              onClick={getAllBlogs}
              className='mt-4 px-5 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition'
            >
              Try Again
            </button>

          </div>

        )}


        {/* ================= NO BLOGS ================= */}

        {!loading && !error && blogs.length === 0 && (

          <div className='text-center py-20'>

            <p className='text-gray-400 text-lg'>
              No blogs available yet.
            </p>

          </div>

        )}


        {/* ================= BLOGS ================= */}

        {!loading && !error && blogs.length > 0 && (

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>

            {blogs.map((blog) => {

              const isExpanded = expandedBlog === blog._id

              const content = blog.content || ''

              // First 180 characters
              const shortContent = content.slice(0, 180)

              const isLong = content.length > 180


              return (

                <div
                  key={blog._id}
                  className='bg-gray-950 border border-gray-800 rounded-2xl p-6 hover:border-blue-500 transition duration-300'
                >

                  {/* ================= TITLE ================= */}

                  <h3 className='text-2xl font-semibold mb-3 line-clamp-2'>
                    {blog.title}
                  </h3>


                  {/* ================= CONTENT ================= */}

                  <p className='text-gray-400 leading-7 mb-4'>

                    {isExpanded || !isLong
                      ? content
                      : `${shortContent}...`
                    }

                  </p>


                  {/* ================= READ MORE ================= */}

                  {isLong && (

                    <button
                      onClick={() => toggleReadMore(blog._id)}
                      className='flex items-center gap-2 text-blue-500 hover:text-blue-400 font-medium mb-6 transition'
                    >

                      {isExpanded ? (
                        <>
                          Read Less
                          <ChevronUp size={18} />
                        </>
                      ) : (
                        <>
                          Read More
                          <ChevronDown size={18} />
                        </>
                      )}

                    </button>

                  )}


                  {/* ================= AUTHOR ================= */}

                  <div className='border-t border-gray-800 pt-4'>

                    <div className='flex items-center gap-2 text-gray-300'>

                      <User
                        size={17}
                        className='text-blue-500'
                      />

                      <span>
                        {blog.author?.name || 'Unknown Author'}
                      </span>

                    </div>


                    {/* EMAIL */}

                    {blog.author?.email && (

                      <p className='text-sm text-gray-500 mt-2 ml-6'>
                        {blog.author.email}
                      </p>

                    )}

                  </div>

                </div>

              )

            })}

          </div>

        )}

      </div>

    </div>

  )
}

export default HomePage

