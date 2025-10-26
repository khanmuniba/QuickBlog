import React, { useRef } from 'react'
import { assets } from '../assets/assets'
import { useAppContext } from '../Context/AppContext'

const Header = () => {
  const {setInput,input}=useAppContext()
  const inputRef=useRef()

  const onSubmitHandler = (e) => {
  e.preventDefault();
  const searchValue = inputRef.current.value.trim();
  if (searchValue) {
    setInput(searchValue);
    inputRef.current.value = ""; // clear search box after submitting
  }
};

  return (
    <div className="mx-8 sm:mx-16 xl:mx-24 relative">
      <div className="text-center mt-20 mb-8">
        {/* Top badge */}
        <div className="inline-flex items-center justify-center gap-4 px-6 py-1.5 mb-4 border border-primary/40 bg-primary/10 rounded-full text-sm text-primary">
          <p>New: AI feature Integrated</p>
          <img src={assets.star_icon} alt="star icon" />
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-6xl font-semibold sm:leading-[4rem] text-gray-700">
          Your Own <span className="text-primary">Blogging</span> <br /> Platform
        </h1>

        {/* Paragraph */}
        <p className="my-6 sm:my-8 max-w-2xl mx-auto max-sm:text-xs text-gray-500">
          This is your space to think out loud, to share what matters, and to write without filters. Whether it's one word or a thousand, your story starts right here.
        </p>

        {/* Search Form */}
        <form onSubmit={onSubmitHandler} className="flex justify-between max-w-lg w-full mx-auto border border-gray-300 bg-white rounded overflow-hidden max-sm:scale-75">
          <input ref={inputRef}
            type="text"
            placeholder="Search for Blogs"
            required
            className="w-full pl-4 outline-none"
          />
          <button
            type="submit"
            className="bg-primary text-white px-8 py-2 m-1.5 rounded hover:scale-105 transition-all cursor-pointer"
          >
            Search
          </button>
        </form>
      </div>

      {/* Background Image */}
      <img
        src={assets.gradientBackground}
        alt="background gradient"
        className="absolute -top-16 z-[-1] opacity-50"
      />
    </div>
  )
}

export default Header
