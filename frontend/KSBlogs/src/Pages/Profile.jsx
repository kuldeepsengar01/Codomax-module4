import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {
User,
Mail,
Phone,
FileText,
LoaderCircle,
MoreVertical,
Pencil,
Trash2,
Save,
X,
Settings
} from 'lucide-react'

const Profile = () => {

const [user, setUser] = useState(null)
const [blogs, setBlogs] = useState([])

const [loading, setLoading] = useState(true)
const [error, setError] = useState('')
const [message, setMessage] = useState('')

// Menu States
const [profileMenu, setProfileMenu] = useState(false)
const [activeBlogMenu, setActiveBlogMenu] = useState(null)

// Edit States
const [editingBlog, setEditingBlog] = useState(null)
const [editProfile, setEditProfile] = useState(false)

const [blogForm, setBlogForm] = useState({
title: '',
content: ''
})

const [profileForm, setProfileForm] = useState({
name: '',
email: '',
mobile: ''
})

// ================= GET PROFILE =================

const getProfile = async () => {
try {

  const response = await axios.get(
    'http://localhost:3000/api/user/profile',
    {
      withCredentials: true
    }
  )

  const userData = response.data.user

  setUser(userData)

  setProfileForm({
    name: userData.name || '',
    email: userData.email || '',
    mobile: userData.mobile || ''
  })

  return userData

} catch (error) {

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

  console.log('BLOG ERROR:', error)

}

}

// ================= LOAD DATA =================

useEffect(() => {

const loadData = async () => {

  try {

    setLoading(true)

    const userData = await getProfile()

    if (userData) {
      await getUserBlogs(userData._id)
    }

  } finally {

    setLoading(false)

  }
}

loadData()

}, [])

// ================= BLOG EDIT =================

const handleEditBlog = (blog) => {
setEditingBlog(blog._id)

setBlogForm({
  title: blog.title,
  content: blog.content
})

setActiveBlogMenu(null)

}

// ================= UPDATE BLOG =================

const handleUpdateBlog = async (e) => {

e.preventDefault()

try {

  await axios.put(
    `http://localhost:3000/api/blog/update/${editingBlog}`,
    blogForm,
    {
      withCredentials: true
    }
  )

  setMessage('Blog Updated Successfully!')

  setEditingBlog(null)

  getUserBlogs(user._id)

} catch (error) {

  setError(
    error.response?.data?.message ||
    'Failed to update blog'
  )
}

}

// ================= DELETE BLOG =================

const handleDeleteBlog = async (blogId) => {

const confirmDelete = window.confirm(
  'Are you sure you want to delete this blog?'
)

if (!confirmDelete) return

try {

  await axios.delete(
    `http://localhost:3000/api/blog/delete/${blogId}`,
    {
      withCredentials: true
    }
  )

  setBlogs(
    blogs.filter((blog) => blog._id !== blogId)
  )

  setMessage('Blog Deleted Successfully!')

  setActiveBlogMenu(null)

} catch (error) {

  setError(
    error.response?.data?.message ||
    'Failed to delete blog'
  )
}

}

// ================= UPDATE PROFILE =================

const handleUpdateProfile = async (e) => {
e.preventDefault()

try {

  const response = await axios.put(
    'http://localhost:3000/api/user/update-profile',
    profileForm,
    {
      withCredentials: true
    }
  )

  setUser(response.data.user)

  setEditProfile(false)

  setMessage('Profile Updated Successfully!')

} catch (error) {

  setError(
    error.response?.data?.message ||
    'Failed to update profile'
  )
}

}

// ================= DELETE ACCOUNT =================

const handleDeleteAccount = async () => {

const confirmDelete = window.confirm(
  'Are you sure? Your account will be permanently deleted!'
)

if (!confirmDelete) return

try {

  await axios.delete(
    'http://localhost:3000/api/user/delete-profile',
    {
      withCredentials: true
    }
  )

  window.location.href = '/register'

} catch (error) {

  setError(
    error.response?.data?.message ||
    'Failed to delete account'
  )
}

}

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

return (

<div className='min-h-screen bg-black text-white px-4 py-10'>

  <div className='max-w-5xl mx-auto'>


    {/* MESSAGE */}

    {message && (

      <div className='mb-6 bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-3 rounded-xl'>

        {message}

      </div>

    )}


    {error && (

      <div className='mb-6 bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl'>

        {error}

      </div>

    )}


    {/* ================= PROFILE ================= */}

    <div className='relative bg-gray-950 border border-gray-800 rounded-2xl p-8'>


      {/* PROFILE MENU */}

      <div className='absolute top-5 right-5'>

        <button
          onClick={() => setProfileMenu(!profileMenu)}
          className='p-2 rounded-lg hover:bg-gray-800 transition'
        >

          <MoreVertical size={22} />

        </button>


        {profileMenu && (

          <div className='absolute right-0 top-11 w-48 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl overflow-hidden z-20'>

            <button
              onClick={() => {
                setEditProfile(true)
                setProfileMenu(false)
              }}
              className='w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-800 transition'
            >

              <Pencil size={17} className='text-blue-400' />

              Update Profile

            </button>


            <button
              onClick={handleDeleteAccount}
              className='w-full flex items-center gap-3 px-4 py-3 text-left text-red-400 hover:bg-red-500/10 transition'
            >

              <Trash2 size={17} />

              Delete Account

            </button>

          </div>

        )}

      </div>


      {/* PROFILE INFO */}

      <div className='flex flex-col md:flex-row items-center md:items-start gap-6'>

        <div className='w-24 h-24 rounded-full bg-blue-600/10 border border-blue-500/30 flex items-center justify-center'>

          <User size={45} className='text-blue-500' />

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


      {/* EDIT PROFILE FORM */}

      {editProfile ? (

        <form
          onSubmit={handleUpdateProfile}
          className='grid md:grid-cols-2 gap-4 mt-8 border-t border-gray-800 pt-6'
        >

          <input
            type='text'
            name='name'
            value={profileForm.name}
            onChange={(e) =>
              setProfileForm({
                ...profileForm,
                name: e.target.value
              })
            }
            placeholder='Name'
            className='bg-black border border-gray-800 rounded-lg px-4 py-3 outline-none focus:border-blue-500'
          />


          <input
            type='email'
            name='email'
            value={profileForm.email}
            onChange={(e) =>
              setProfileForm({
                ...profileForm,
                email: e.target.value
              })
            }
            placeholder='Email'
            className='bg-black border border-gray-800 rounded-lg px-4 py-3 outline-none focus:border-blue-500'
          />


          <input
            type='text'
            name='mobile'
            value={profileForm.mobile}
            onChange={(e) =>
              setProfileForm({
                ...profileForm,
                mobile: e.target.value
              })
            }
            placeholder='Mobile'
            className='bg-black border border-gray-800 rounded-lg px-4 py-3 outline-none focus:border-blue-500'
          />


          <div className='flex gap-3'>

            <button
              type='submit'
              className='flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-lg'
            >

              <Save size={18} />

              Save Changes

            </button>


            <button
              type='button'
              onClick={() => setEditProfile(false)}
              className='flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-5 py-3 rounded-lg'
            >

              <X size={18} />

              Cancel

            </button>

          </div>

        </form>

      ) : (

        <div className='grid md:grid-cols-2 gap-4 mt-8'>

          {/* EMAIL */}

          <div className='bg-black border border-gray-800 rounded-xl p-4 flex items-center gap-4'>

            <Mail size={22} className='text-blue-500' />

            <div>

              <p className='text-sm text-gray-500'>
                Email
              </p>

              <p className='text-gray-200'>
                {user?.email}
              </p>

            </div>

          </div>


          {/* MOBILE */}

          <div className='bg-black border border-gray-800 rounded-xl p-4 flex items-center gap-4'>

            <Phone size={22} className='text-blue-500' />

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

      )}

    </div>


    {/* ================= MY BLOGS ================= */}

    <div className='mt-10'>

      <div className='flex items-center gap-3 mb-6'>

        <FileText size={25} className='text-blue-500' />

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
              className='relative bg-gray-950 border border-gray-800 rounded-xl p-6'
            >


              {/* BLOG MENU */}

              <div className='absolute top-4 right-4'>

                <button
                  onClick={() =>
                    setActiveBlogMenu(
                      activeBlogMenu === blog._id
                        ? null
                        : blog._id
                    )
                  }
                  className='p-2 rounded-lg hover:bg-gray-800 transition'
                >

                  <MoreVertical size={20} />

                </button>


                {activeBlogMenu === blog._id && (

                  <div className='absolute right-0 top-10 w-44 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl overflow-hidden z-20'>

                    <button
                      onClick={() => handleEditBlog(blog)}
                      className='w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-800 transition'
                    >

                      <Pencil size={16} className='text-blue-400' />

                      Update Blog

                    </button>


                    <button
                      onClick={() => handleDeleteBlog(blog._id)}
                      className='w-full flex items-center gap-3 px-4 py-3 text-left text-red-400 hover:bg-red-500/10 transition'
                    >

                      <Trash2 size={16} />

                      Delete Blog

                    </button>

                  </div>

                )}

              </div>


              {/* BLOG EDIT FORM */}

              {editingBlog === blog._id ? (

                <form
                  onSubmit={handleUpdateBlog}
                  className='space-y-4'
                >

                  <input
                    type='text'
                    value={blogForm.title}
                    onChange={(e) =>
                      setBlogForm({
                        ...blogForm,
                        title: e.target.value
                      })
                    }
                    className='w-full bg-black border border-gray-800 rounded-lg px-4 py-3 outline-none focus:border-blue-500'
                  />


                  <textarea
                    rows='6'
                    value={blogForm.content}
                    onChange={(e) =>
                      setBlogForm({
                        ...blogForm,
                        content: e.target.value
                      })
                    }
                    className='w-full bg-black border border-gray-800 rounded-lg px-4 py-3 outline-none focus:border-blue-500 resize-none'
                  />


                  <div className='flex gap-3'>

                    <button
                      type='submit'
                      className='flex items-center gap-2 bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg'
                    >

                      <Save size={17} />

                      Save

                    </button>


                    <button
                      type='button'
                      onClick={() => setEditingBlog(null)}
                      className='flex items-center gap-2 bg-gray-800 hover:bg-gray-700 px-4 py-2 rounded-lg'
                    >

                      <X size={17} />

                      Cancel

                    </button>

                  </div>

                </form>

              ) : (

                <>

                  <h3 className='text-xl font-semibold pr-10'>
                    {blog.title}
                  </h3>


                  <p className='text-gray-400 mt-3 leading-relaxed'>
                    {blog.content}
                  </p>

                </>

              )}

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
