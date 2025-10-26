import express from 'express'

import { adminLogin, approveCommentById, deleteCommentById, getAllBlogAdmin, getAllComments, getDashboard } from '../Controller/AdminController.js'
import auth from '../Middlewares/auth.js'
const adminRouter=express.Router()

adminRouter.post('/login',adminLogin)
adminRouter.get('/comments',auth,getAllComments)
adminRouter.get('/blogs',auth,getAllBlogAdmin)
adminRouter.post('/delete-comment',auth,deleteCommentById)
adminRouter.post('/approve-comment',auth,approveCommentById)
adminRouter.get('/dashboard',getDashboard)

export default adminRouter