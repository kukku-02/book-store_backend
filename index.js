require('dotenv').config() //it send content from env into process.env by default
const express=require("express")
const cors =require('cors')
require('./Config/db')

const route=require('./Router/route')
const appMiddleware = require('./middleware/appMiddleware')

const bookStoreServer=express()

bookStoreServer.use(cors())
bookStoreServer.use(express.json())
bookStoreServer.use(appMiddleware)
bookStoreServer.use(route)
bookStoreServer.use('/uploads',express.static('./uploads'))


const PORT=3000||process.env.PORT //process.env.PORT it get live port from env
bookStoreServer.get('/',(req,res)=>{
    res.send("welcome to book store server")
})
bookStoreServer.listen(PORT,()=>{
    console.log(`Book Store Server Running On Port ${PORT}`);
    
})