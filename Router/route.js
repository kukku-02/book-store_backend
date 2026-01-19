const express=require('express')
const userController=require('../Controller/userController')
const bookController=require('../Controller/bookController')
const jwtMiddleware = require('../middleware/jwtMiddleware')
const multerConfig=require('../middleware/multerMiddleware')
const adminjwtMiddleware=require('../middleware/adminjwtMiddleware')
const route=express.Router()

route.post('/api/register',userController.userRegister)
route.post('/api/login',userController.userLogin)
route.post('/api/google-login',userController.GoogleLogin)

// admin side get book and user
route.get('/api/viewUsers',adminjwtMiddleware,userController.viewUsers)
 route.get('/api/getAllBooks',adminjwtMiddleware,bookController.getAllBooks)
route.put('/api/updateAdmin',adminjwtMiddleware,multerConfig.single('profile'),userController.adminUpdate)
route.get('/api/getAdmin',adminjwtMiddleware,userController.getAdmin)

route.post('/api/addBook',jwtMiddleware,multerConfig.array('UploadedImages',3),bookController.addBook)
// route.get('/api/getAllBooks',jwtMiddleware,bookController.getAllBooks)
route.get('/api/getAllBooksByUser',jwtMiddleware,bookController.getAllBooks)
route.get('/api/getHomeBooks',bookController.getHomeBooks)
route.get('/api/getViewBooks/:id',jwtMiddleware,bookController.getViewBooks)
// update user
route.put('/api/updateUser',jwtMiddleware,multerConfig.single('profile'),userController.userUpdate)
route.get('/api/getUser',jwtMiddleware,userController.getUser)
// route.get('/api/getAllViewBooks',bookController.getAllViewBooks)

route.put('/api/makePayment',jwtMiddleware,bookController.buyBook)
module.exports=route