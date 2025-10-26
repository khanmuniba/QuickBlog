import React from 'react'
import { assets } from '../../assets/assets'
import { useAppContext } from '../../Context/AppContext'
import { toast } from 'react-toastify'



const CommentTableItem = ({ comment ,fetchComment}) => {
  const { blog, createdAt, _id, name, content, isApproved } = comment
  const blogDate = new Date(createdAt)
  const { axios } = useAppContext()

  const approveComment = async () => {
    try {
      const { data } = await axios.post('/api/admin/approve-comment', { id: _id })
      if (data.success) {
        toast.success(data.message)
        fetchComment()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const deleteComment = async () => {
    const confirmDelete = window.confirm('Are you sure you want to delete this comment?')
    if (!confirmDelete) return
    try {
      const { data } = await axios.post('/api/admin/delete-comment', { id: _id })
      if (data.success) {
        toast.success(data.message)
        fetchComment()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  return (
    <tr className="border-y border-gray-300">
      <td className="px-6 py-4">
        <b className="font-medium text-gray-600">Blog:</b> {blog?.title || 'N/A'}
        <br /><br />
        <b className="font-medium text-gray-600">Name:</b> {name}
        <br />
        <b className="font-medium text-gray-600">Comment:</b> {content}
      </td>

      <td className="px-6 py-4 max-sm:hidden">
        {blogDate.toLocaleDateString()}
      </td>

      <td className="px-6 py-4">
        <div className="inline-flex items-center gap-4">
          {!isApproved ? (
            <img
              onClick={approveComment}
              src={assets.tick_icon}
              alt="Approve"
              className="w-5 hover:scale-110 transition-all cursor-pointer"
            />
          ) : (
            <p className="text-xs border border-green-600 bg-green-100 text-green-600 rounded-full px-3 py-1">
              Approved
            </p>
          )}

          <img
            onClick={deleteComment}
            src={assets.bin_icon}
            alt="Delete"
            className="w-5 hover:scale-110 transition-all cursor-pointer"
          />
        </div>
      </td>
    </tr>
  )
}

export default CommentTableItem
