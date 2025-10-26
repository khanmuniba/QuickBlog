import React from 'react';
import {useNavigate} from 'react-router-dom'
const BlogCard = ({ blog }) => {

    const{title,description,category,image,_id}=blog
  // remove HTML tags using regex
  const plainText = blog.description.replace(/<[^>]+>/g, "");
const navigate=useNavigate()
  return (
    <div onClick={()=>navigate(`/blog/${_id}`)}  className="blog-card w-full rounded-lg overflow-hidden shadow hover:shadow-primary/25 hover:scale-105 duration-300 cursor-pointer bg-white">
      {/* Blog Image */}
      <img src={image} alt={blog.title} className="w-full aspect-video object-cover" />
    <span className='ml-5 mt-4 px-3 py-1 inline-block bg-primary/20 rounded-full text-primary text-xs'>{category}</span>
      {/* Blog Content */}
      <div className="p-5">
        <h3 className="font-semibold text-lg text-gray-800 mt-3">{title}</h3>
        <p className="text-gray-600 text-sm mt-2">
          {plainText.slice(0, 80)}...
        </p>
      </div>
    </div>
  );
};

export default BlogCard;
