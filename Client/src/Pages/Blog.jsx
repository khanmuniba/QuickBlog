import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Moment from "moment";
import { useAppContext } from "../Context/AppContext";
import { assets } from "../assets/assets";
import Loader from "../Components/Loader";
import { toast } from "react-toastify";

const Blog = () => {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [comments, setComments] = useState([]);
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const { axios } = useAppContext();

  // ✅ Fetch single blog
  const fetchBlogData = async () => {
    try {
      const { data } = await axios.get(`/api/blog/${id}`);
      if (data.success) setData(data.blog);
      else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ✅ Fetch comments
  const fetchComments = async () => {
    try {
      const { data } = await axios.post("/api/blog/comments", { blogId: id });
      if (data.success) {
        setComments(data.comments);
      } else {
        toast.error(data.message || "Failed to fetch comments");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  // ✅ Add comment
  const addComment = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post("/api/blog/add-comment", {
        blog: id,
        name,
        content,
      });
      if (data.success) {
        toast.success(data.message);
        setName("");
        setContent("");
        fetchComments(); // refresh comments
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  useEffect(() => {
    fetchBlogData();
    fetchComments();
  }, []);

  if (!data) return <Loader />;

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Decorative Background */}
      <img
        src={assets.gradientBackground}
        alt="gradient"
        className="absolute top-0 left-0 w-full h-72 object-cover opacity-30 -z-10"
      />

      {/* Blog Header */}
      <header className="text-center  text-gray-700">
        <p className="text-primary font-medium mb-2 pt-4 ">
          Published on {Moment(data.createdAt).format("MMMM Do YYYY")}
        </p>
        <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 max-w-3xl mx-auto leading-tight">
          {data.title}
        </h1>
        <h2 className="mt-4 text-lg sm:text-xl text-gray-500 font-medium max-w-2xl mx-auto">
          {data.subTitle}
        </h2>
        <div className="mt-6">
          <span className="inline-block py-1.5 px-5 rounded-full border text-sm border-primary/40 bg-primary/10 text-primary font-medium shadow-sm">
            Michael Brown
          </span>
        </div>
      </header>

      {/* Blog Content */}
      <section className="mx-5 md:mx-auto max-w-5xl my-12 bg-white shadow-md rounded-3xl overflow-hidden">
        {/* Blog Image */}
<img
  src={data.image}
  alt={data.title}
  className="w-[500px] mx-auto max-h-[500px] object-cover rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02]"
/>


        {/* Blog Text */}
        <div
          className="prose prose-blue lg:prose-lg px-6 sm:px-12 py-10 text-gray-700 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: data.description }}
        ></div>
      </section>

      {/* Comments Section */}
      <section className="max-w-4xl mx-5 md:mx-auto mt-16 mb-20">
        <h3 className="text-2xl font-semibold mb-6 text-gray-800">
          Comments ({comments.length})
        </h3>

        <div className="flex flex-col gap-5">
          {comments.length === 0 ? (
            <p className="text-gray-500 text-sm">No comments yet. Be the first!</p>
          ) : (
            comments.map((item, index) => (
              <div
                key={index}
                className="bg-white border border-gray-200 shadow-sm rounded-xl p-5 relative hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3 mb-2">
                  <img src={assets.user_icon} alt="" className="w-7" />
                  <p className="font-medium text-gray-800">{item.name}</p>
                  <span className="text-xs text-gray-400 ml-auto">
                    {Moment(item.createdAt).fromNow()}
                  </span>
                </div>
                <p className="text-sm text-gray-600 ml-10 leading-snug">
                  {item.content}
                </p>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Add Comment Section */}
      <section className="max-w-4xl mx-5 md:mx-auto mb-24">
        <h3 className="text-2xl font-semibold mb-6 text-gray-800">
          Add Your Comment
        </h3>
        <form
          onSubmit={addComment}
          className="bg-white border border-gray-200 shadow-sm rounded-2xl p-6 flex flex-col gap-4"
        >
          <input
            onChange={(e) => setName(e.target.value)}
            value={name}
            type="text"
            placeholder="Your Name"
            required
            className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-blue-400"
          />
          <textarea
            onChange={(e) => setContent(e.target.value)}
            value={content}
            placeholder="Write your comment..."
            required
            className="w-full p-3 border border-gray-300 rounded-lg outline-none h-40 focus:ring-2 focus:ring-blue-400 resize-none"
          ></textarea>
          <button
            type="submit"
            className="self-start bg-gradient-to-r from-blue-500 to-blue-700 text-white px-6 py-2.5 rounded-lg font-medium hover:opacity-90 transition"
          >
            Submit Comment
          </button>
        </form>
      </section>

      {/* Share Section */}
      <section className="max-w-4xl mx-5 md:mx-auto text-center mb-24">
        <h3 className="text-2xl font-semibold mb-4 text-gray-800">
          Share this article
        </h3>
        <p className="text-gray-500 mb-6">
          Spread the word on your favorite social media platforms!
        </p>
        <div className="flex justify-center gap-5">
          <img
            src={assets.facebook_icon}
            width={45}
            alt="Facebook"
            className="hover:scale-110 transition"
          />
          <img
            src={assets.twitter_icon}
            width={45}
            alt="Twitter"
            className="hover:scale-110 transition"
          />
          <img
            src={assets.googleplus_icon}
            width={45}
            alt="Google+"
            className="hover:scale-110 transition"
          />
        </div>
      </section>
    </div>
  );
};

export default Blog;
