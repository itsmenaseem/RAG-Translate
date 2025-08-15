const express = require("express")
const cookieParser = require("cookie-parser");
const cors = require("cors")
const {connctionToDB} = require("./config/db.config")
const documentRoutes = require("./routes/document.route")
const authRoute = require("./routes/auth.route")
const { errorMiddleware } = require("./middlewares/error.middleware")
const { authMiddleware } = require("./middlewares/auth.middleware")
const app = express()
require("dotenv").config()
app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin:process.env.FRONTEND_URL,
    credentials:true
}))
app.use(express.urlencoded())
app.get("/test",(req,res)=>{
    res.json({Hello:"World"})
})
app.use("/api/v1/document",authMiddleware,documentRoutes)
app.use("/api/v1/auth",authRoute)
app.use(errorMiddleware)

const PORT = 3000

app.listen(PORT,()=>{
    console.log(`server is listening on port ${PORT}`);
    connctionToDB()
})