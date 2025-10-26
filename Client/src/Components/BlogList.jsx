import React, { useState } from 'react'
import { blog_data, blogCategories } from '../assets/assets'
import { motion } from "motion/react"
import BlogCard from './BlogCard'
import { useAppContext } from '../Context/AppContext'

const BlogList = () => {
  const [menu, setMenu] = useState("All")
  const {blogs,input}=useAppContext()
  
  const filteredBlog=()=>{
    if(input===''){
      return blogs
    }
    return blogs.filter((blog)=>blog.title.toLowerCase().includes(input.toLowerCase())||blog.category.toLowerCase().includes(input.toLowerCase()))
  }
  return (
    <div className='m-10'>
      {/* Category Tabs */}
      <div className="flex justify-center gap-4 sm:gap-8 my-10 relative flex-wrap">
        {blogCategories.map((item) => (
          <div key={item} className="relative">
            <button
              onClick={() => setMenu(item)}
              className={`relative cursor-pointer px-4 py-1 rounded-full transition 
                ${menu === item ? "text-white" : "text-gray-500"}`}
            >
              {item}
              {menu === item && (
                <motion.div
                  layoutId="underline"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="absolute inset-0 bg-primary rounded-full z-[-1]"
                />
              )}
            </button>
          </div>
        ))}
      </div>

      {/* Blog Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 my-10 gap-6 justify-center ">
  {filteredBlog()
    .filter((blog) => (menu === "All" ? true : blog.category === menu))
    .map((blog, index) => (
      <BlogCard key={index} blog={blog} />
    ))}
</div>

    </div>
  )
}

export default BlogList
