const express = require('express')
const path =require('path')
const connectToDb = require('./config/db')



const dotenv = require('dotenv')
dotenv.config()
const server = express()

const contactRouter = require('./routes/contact.routes')
connectToDb()

server.use(express.json())
server.use(express.urlencoded({extended: true}))
server.use(express.static(path.join(__dirname, "public")))

server.use('/library', contactRouter)


const port = process.env.PORT 
server.listen(port,()=>{
    console.log(`server is running on the port ${port}`)
})