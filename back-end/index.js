const express = require("express")
const mongoose = require("mongoose")
const app = express()
const dotenv = require("dotenv")
const helmet = require("helmet")
const morgan = require("morgan")
const userRoute = require("./Routes/userRoute")
const authUser = require("./Routes/authUser")


dotenv.config()


mongoose.connect(process.env.DB_CONNNECTION)
.then(()=>{
    console.log("Connected to DB")
}).catch((error)=>{
    console.log("Connection Error",error)
})

app.use(express.json())
app.use(helmet())
app.use(morgan())

app.use("/api",authUser)
app.use("/api/auth",authUser)

app.listen(process.env.PORT,()=>{
    console.log(`Serverr Ruuunnnninnnng on ${process.env.PORT}`)
})