import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {
  User,
  Mail,
  Phone,
  FileText,
  LoaderCircle
} from 'lucide-react'

const Profile = () => {

  const [user, setUser] = useState(null)
  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')


  // ================= GET PROFILE =================

  const getProfile = async () => {

    try {

      const response = await axios.get(
        'http://localhost:3000/api/user/profile',
        {
          withCredentials: true
        }
      )

      setUser(response.data.user)

    } catch (error) {

      console.log('PROFILE ERROR:', error)

      setError(
        error.response?.data?.message ||
        'Failed to fetch profile'
      )

    }
  }


  // ================= GET USER BLOGS =================

  const getUserBlogs = async (userId) => {

    try {

      const response = await axios.get(
        `http://localhost:3000/api/blog/user/${userId}`,
        {
          withCredentials: true
        }
      )

      setBlogs(response.data.blogs)

    } catch (error) {

      console.log('USER BLOGS ERROR:', error)

    }
  }


  useEffect(() => {

    const loadProfile = async () => {

      try {

        setLoading(true)

        const response = await axios.get(
          'http://localhost:3000/api/user/profile',
          {
            withCredentials: true
          }
        )

        const userData = response.data.user

        setUser(userData)

        // Get user's blogs
        getUserBlogs(userData._id)

      } catch (error) {

        console.log('PROFILE ERROR:', error)

        setError(
          error.response?.data?.message ||
          'Failed to fetch profile'
        )

      } finally {

        setLoading(false)

      }
    }

    loadProfile()

  }, [])


  // ================= LOADING =================

  if (loading) {

    return (
      <div className='min-h-screen bg-black text-white flex items-center justify-center'>

        <LoaderCircle
          size={35}
          className='animate-spin text-blue-500'
        />

      </div>
    )
  }


  // ================= ERROR =================

  if (error) {

    return (
      <div className='min-h-screen bg-black text-white flex items-center justify-center px-4'>

        <div className='bg-gray-950 border border-gray-800 rounded-2xl p-8 text-center'>

          <h2 className='text-xl font-semibold text-red-400'>
            {error}
          </h2>

        </div>

      </div>
    )
  }


  return (

    <div className='min-h-screen bg-black text-white px-4 py-10'>

      <div className='max-w-5xl mx-auto'>

        {/* PROFILE */}

        <div className='bg-gray-950 border border-gray-800 rounded-2xl p-8'>

          <div className='flex flex-col md:flex-row items-center md:items-start gap-6'>

            <div className='w-24 h-24 rounded-full bg-blue-600/10 border border-blue-500/30 flex items-center justify-center'>

              <User
                size={45}
                className='text-blue-500'
              />

            </div>


            <div className='text-center md:text-left'>

              <h1 className='text-3xl font-bold'>
                {user?.name}
              </h1>

              <p className='text-gray-400 mt-2'>
                Welcome to K.S Blogs
              </p>

            </div>

          </div>


          {/* USER DETAILS */}

          <div className='grid md:grid-cols-2 gap-4 mt-8'>

            <div className='bg-black border border-gray-800 rounded-xl p-4 flex items-center gap-4'>

              <Mail
                size={22}
                className='text-blue-500'
              />

              <div>

                <p className='text-sm text-gray-500'>
                  Email
                </p>

                <p className='text-gray-200'>
                  {user?.email}
                </p>

              </div>

            </div>


            <div className='bg-black border border-gray-800 rounded-xl p-4 flex items-center gap-4'>

              <Phone
                size={22}
                className='text-blue-500'
              />

              <div>

                <p className='text-sm text-gray-500'>
                  Mobile
                </p>

                <p className='text-gray-200'>
                  {user?.mobile}
                </p>

              </div>

            </div>

          </div>

        </div>


        {/* BLOGS */}

        <div className='mt-10'>

          <div className='flex items-center gap-3 mb-6'>

            <FileText
              size={25}
              className='text-blue-500'
            />

            <h2 className='text-2xl font-bold'>
              My Blogs
            </h2>

          </div>


          {blogs.length === 0 ? (

            <div className='bg-gray-950 border border-gray-800 rounded-xl p-8 text-center'>

              <p className='text-gray-400'>
                You haven't created any blogs yet.
              </p>

            </div>

          ) : (

            <div className='grid md:grid-cols-2 gap-5'>

              {blogs.map((blog) => (

                <div
                  key={blog._id}
                  className='bg-gray-950 border border-gray-800 rounded-xl p-6'
                >

                  <h3 className='text-xl font-semibold'>
                    {blog.title}
                  </h3>

                  <p className='text-gray-400 mt-3'>
                    {blog.content}
                  </p>

                </div>

              ))}

            </div>

          )}

        </div>

      </div>

    </div>
  )
}

export default Profile
