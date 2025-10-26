import express from 'express'
import { addBlog, addComment, deleteBlogById, generateContent, getAllBlog, getBlogById, getBlogComment, togglePublish } from '../Controller/BlogController.js';
import upload from '../Middlewares/multer.js';
import auth from '../Middlewares/auth.js'
const blogRouter=express.Router();

blogRouter.post("/add",upload.single('image'),auth,addBlog)
blogRouter.get("/all",getAllBlog)
blogRouter.get("/:blogId",getBlogById)
blogRouter.post("/delete",auth,deleteBlogById)
blogRouter.post("/toggle-publish",auth,togglePublish)

blogRouter.post("/add-comment",addComment)
blogRouter.post("/comments",getBlogComment)

blogRouter.post('/generate',auth,generateContent)
export default blogRouter