import React, { useState } from 'react';
import { assets } from '../../assets/assets';
import { useAppContext } from '../../Context/AppContext';
import { toast } from 'react-toastify';

const BlogTableItem = ({ blog, fetchBlogs, index }) => {
  const { axios } = useAppContext(); // ✅ only keep axios
  const [isPublished, setIsPublished] = useState(blog.isPublished);

  // 🧾 Delete Blog
  const deleteBlog = async () => {
    const confirmed = window.confirm('Are you sure you want to delete this blog?');
    if (!confirmed) return;

    try {
      const { data } = await axios.post('/api/blog/delete', { id: blog._id });
      if (data.success) {
        toast.success(data.message);
        await fetchBlogs();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // 🔄 Toggle Publish Status
  const togglePublish = async () => {
    try {
      const { data } = await axios.post('/api/blog/toggle-publish', { id: blog._id });
      if (data.success) {
        setIsPublished(prev => !prev);
        toast.success(data.message);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // ✅ Show blog date or current date
  const blogDate = blog.createdAt ? new Date(blog.createdAt) : new Date();
  const formattedDate = blogDate.toDateString(); // Example: "Sun Oct 19 2025"

  return (
    <tr className="border-y border-gray-300">
      <td className="px-2 py-4 font-medium">{index}</td>
      <td className="px-2 py-4">{blog.title}</td>
      <td className="px-2 py-4 max-sm:hidden">{formattedDate}</td>

      <td className="px-2 py-4 max-sm:hidden">
        <p className={isPublished ? 'text-green-600' : 'text-orange-700'}>
          {isPublished ? 'Published' : 'Unpublished'}
        </p>
      </td>

      <td className="px-2 py-4 flex text-xs gap-3">
        <button
          onClick={togglePublish}
          className={`border px-2 py-0.5 mt-1 rounded cursor-pointer transition-all ${
            isPublished
              ? 'bg-orange-100 hover:bg-orange-200'
              : 'bg-green-100 hover:bg-green-200'
          }`}
        >
          {isPublished ? 'Unpublish' : 'Publish'}
        </button>

        <img
          onClick={deleteBlog}
          src={assets.cross_icon}
          className="w-8 hover:scale-110 transition-all cursor-pointer"
          alt="delete"
        />
      </td>
    </tr>
  );
};

export default BlogTableItem;
