import fs from 'fs';
import imagekit from '../Configs/Imagekit.js';
import Blog from '../Models/Blog.js';
import Comment from '../Models/Comment.js';
import main from '../Configs/Gemini.js';

// ======================== ADD BLOG ========================
export const addBlog = async (req, res) => {
  try {
    const { title, subTitle, description, category, isPublished } = JSON.parse(req.body.blog);
    const imageFile = req.file;

    if (!title || !description || !category || !imageFile) {
      return res.json({ success: false, message: "Missing required fields" });
    }

    const fileBuffer = fs.readFileSync(imageFile.path);

    const response = await imagekit.upload({
      file: fileBuffer,
      fileName: imageFile.originalname,
      folder: '/blogs',
    });

    const optimizedImageURL = imagekit.url({
      path: response.filePath,
      transformation: [
        { quality: 'auto' },
        { format: 'webp' },
        { width: '1280' },
      ],
    });

    const image = optimizedImageURL;

    await Blog.create({
      title,
      subTitle,
      description,
      category,
      image,
      isPublished,
    });

    res.json({ success: true, message: "Blog added successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ======================== GET ALL BLOGS ========================
export const getAllBlog = async (req, res) => {
  try {
    const blogs = await Blog.find({ isPublished: true }).sort({ createdAt: -1 });
    res.json({ success: true, blogs });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ======================== GET BLOG BY ID ========================
export const getBlogById = async (req, res) => {
  try {
    const { blogId } = req.params;
    const blog = await Blog.findById(blogId);
    if (!blog) {
      return res.json({ success: false, message: "Blog not found" });
    }
    res.json({ success: true, blog });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ======================== DELETE BLOG ========================
export const deleteBlogById = async (req, res) => {
  try {
    const { id } = req.body;
    await Blog.findByIdAndDelete(id); // ✅ Fixed method name

    // Delete all comments for this blog
    await Comment.deleteMany({ blog: id });

    res.json({ success: true, message: "Blog deleted successfully" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ======================== TOGGLE PUBLISH ========================
export const togglePublish = async (req, res) => {
  try {
    const { id } = req.body;
    const blog = await Blog.findById(id);
    if (!blog) return res.json({ success: false, message: "Blog not found" });

    blog.isPublished = !blog.isPublished;
    await blog.save();

    res.json({ success: true, message: "Blog status updated!" });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};

// ======================== ADD COMMENT ========================
export const addComment = async (req, res) => {
  try {
    const { blog, name, content } = req.body;

    // ✅ Validate required fields
    if (!blog || !name || !content) {
      return res.status(400).json({
        success: false,
        message: "Missing required comment details",
      });
    }

    // ✅ Create a new comment document
    await Comment.create({
      blog,
      name,
      content,
    });

    return res.status(200).json({
      success: true,
      message: "Comment added successfully and is pending review",
    });
  } catch (error) {
    console.error("Error adding comment:", error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};


// ======================== GET BLOG COMMENTS ========================
export const getBlogComment = async (req, res) => {
  try {
    const { blogId } = req.body;
    const comments = await Comment.find({ blog: blogId, isApproved: true })
      .sort({ createdAt: -1 });

    res.json({ success: true, comments });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
};


// to generate content with AI
export const generateContent = async (req, res) => {
  try {
    const { prompt } = req.body;

    // Call your Gemini function and store the result
    const content = await main(
      prompt + " Generate a blog content for this topic in simple text format."
    );

    res.json({ success: true, content });
  } catch (error) {
    console.error("Error generating content:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};
