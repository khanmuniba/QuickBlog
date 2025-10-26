import React, { useEffect, useRef, useState, useCallback } from "react";
import { assets, blogCategories } from "../../assets/assets";
import Quill from "quill";
import "quill/dist/quill.snow.css";
import { useAppContext } from "../../Context/AppContext";
import { toast } from "react-toastify";
import { marked } from "marked";

const AddBlog = () => {
  const { axios } = useAppContext();
  const [isAdding, setIsAdding] = useState(false);
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(null);
  const [title, setTitle] = useState("");
  const [subTitle, setSubTitle] = useState("");
  const [category, setCategory] = useState("startup");
  const [isPublished, setIsPublished] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);
  const editorRef = useRef(null);
  const quillRef = useRef(null);

  // Initialize Quill once
  useEffect(() => {
    if (!editorRef.current || quillRef.current) return;

    quillRef.current = new Quill(editorRef.current, {
      theme: "snow",
      modules: {
        toolbar: [
          [{ header: [1, 2, 3, false] }],
          ["bold", "italic", "underline", "strike"],
          [{ list: "ordered" }, { list: "bullet" }],
          ["blockquote", "code-block"],
          ["link", "image"],
          [{ color: [] }, { background: [] }],
          ["clean"],
        ],
      },
    });

    return () => {
      quillRef.current = null; // cleanup on unmount
    };
  }, []);

  // Auto-preview image
  useEffect(() => {
    if (!image) {
      setImagePreview(null);
      return;
    }
    const previewURL = URL.createObjectURL(image);
    setImagePreview(previewURL);
    return () => URL.revokeObjectURL(previewURL);
  }, [image]);

  // ✅ Handle Blog Submission
  const onSubmitHandler = useCallback(
    async (e) => {
      e.preventDefault();
      if (!title.trim() || !subTitle.trim()) {
        return toast.error("Title and subtitle are required!");
      }

      setIsAdding(true);
      try {
        const blog = {
          title,
          subTitle,
          description: quillRef.current.root.innerHTML,
          category,
          isPublished,
        };

        const formData = new FormData();
        formData.append("blog", JSON.stringify(blog));
        formData.append("image", image);

        const { data } = await axios.post("/api/blog/add", formData);

        if (data.success) {
          toast.success("✅ Blog added successfully!");
          setTitle("");
          setSubTitle("");
          setCategory("startup");
          setIsPublished(false);
          setImage(null);
          quillRef.current.root.innerHTML = "";
        } else {
          toast.error(data.message || "Something went wrong!");
        }
      } catch (error) {
        console.error(error);
        toast.error(error.response?.data?.message || "Failed to add blog");
      } finally {
        setIsAdding(false);
      }
    },
    [title, subTitle, category, image, isPublished, axios]
  );

  // ✅ Handle AI Content Generation
  const generateContent = useCallback(async () => {
    if (!title.trim()) return toast.error("Please enter a blog title first!");
    if (loading) return;

    setLoading(true);
    try {
      const { data } = await axios.post("/api/blog/generate", { prompt: title });

      if (data.success) {
        const htmlContent = marked.parse(data.content);
        if (quillRef.current) quillRef.current.root.innerHTML = htmlContent;
        toast.success("✨ AI content generated!");
      } else {
        toast.error(data.message || "Failed to generate AI content");
      }
    } catch (error) {
      console.error("Error generating content:", error);
      toast.error(
        error.response?.data?.message ||
          "Gemini API overloaded — try again in a few seconds!"
      );
    } finally {
      setLoading(false);
    }
  }, [title, axios, loading]);

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex-1 bg-blue-50/50 text-gray-600 min-h-screen overflow-y-auto p-6"
    >
      <div className="bg-white w-full max-w-3xl mx-auto p-6 md:p-10 shadow rounded-lg relative transition-all duration-300">
        {/* Loading Overlay */}
        {(isAdding || loading) && (
          <div className="absolute inset-0 bg-white/70 backdrop-blur-sm flex items-center justify-center z-10 rounded-lg">
            <div className="w-8 h-8 border-4 border-t-transparent border-blue-500 rounded-full animate-spin"></div>
          </div>
        )}

        {/* Upload Thumbnail */}
        <p className="font-medium">Upload Thumbnail</p>
        <label htmlFor="image">
          <img
            src={imagePreview || assets.upload_area}
            alt="thumbnail"
            className="mt-2 h-20 w-20 rounded cursor-pointer object-cover border border-gray-200 hover:scale-105 transition-transform"
          />
          <input
            type="file"
            id="image"
            hidden
            required
            accept="image/*"
            onChange={(e) => setImage(e.target.files[0])}
          />
        </label>

        {/* Blog Title */}
        <p className="mt-4 font-medium">Blog Title</p>
        <input
          type="text"
          placeholder="Enter blog title"
          required
          className="w-full mt-2 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-300 outline-none"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        {/* Subtitle */}
        <p className="mt-4 font-medium">Subtitle</p>
        <input
          type="text"
          placeholder="Enter subtitle"
          className="w-full mt-2 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-300 outline-none"
          value={subTitle}
          onChange={(e) => setSubTitle(e.target.value)}
        />

        {/* Blog Description */}
        <p className="mt-4 mb-2 font-medium">Blog Description</p>
        <div className="max-w-lg relative">
          <div
            ref={editorRef}
            className="bg-white border border-gray-300 rounded-md 
                       [&_.ql-toolbar]:rounded-t-md 
                       [&_.ql-editor]:min-h-[350px] [&_.ql-editor]:max-h-[350px] [&_.ql-editor]:overflow-y-auto"
          ></div>

          <div className="flex justify-end mt-3">
            <button
              disabled={loading}
              type="button"
              onClick={generateContent}
              className="text-xs text-white bg-gradient-to-r from-indigo-500 to-blue-600 px-4 py-1.5 rounded hover:opacity-90 transition"
            >
              {loading ? "Generating..." : "Generate with AI ✨"}
            </button>
          </div>
        </div>

        {/* Category */}
        <p className="mt-4 font-medium">Category</p>
        <select
          onChange={(e) => setCategory(e.target.value)}
          value={category}
          className="mt-2 px-3 py-2 border border-gray-300 rounded outline-none focus:ring-2 focus:ring-blue-300"
        >
          <option value="">Select category</option>
          {blogCategories.map((item, index) => (
            <option key={index} value={item}>
              {item}
            </option>
          ))}
        </select>

        {/* Publish Checkbox */}
        <div className="flex items-center gap-2 mt-4">
          <input
            type="checkbox"
            id="publish"
            checked={isPublished}
            onChange={() => setIsPublished(!isPublished)}
          />
          <label htmlFor="publish" className="cursor-pointer">
            Publish immediately
          </label>
        </div>

        <button
          disabled={isAdding}
          type="submit"
          className="mt-8 w-40 h-10 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded shadow hover:opacity-90 transition"
        >
          {isAdding ? "Adding..." : "Add Blog"}
        </button>
      </div>
    </form>
  );
};

export default AddBlog;
