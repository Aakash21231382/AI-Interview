

import "dotenv/config"
import express from "express"
import connectDb from "./config/connectDb.js"
import cookieParser from "cookie-parser"
import cors from "cors"
import authRouter from "./routes/auth.route.js"
import userRouter from "./routes/user.route.js"
import interviewRouter from "./routes/interview.route.js"
import paymentRouter from "./routes/payment.route.js"
const app = express()
const allowedOrigins = [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://ai-aakash-interview.netlify.app",
    process.env.CLIENT_URL ? process.env.CLIENT_URL.replace(/\/$/, "") : null
].filter(Boolean)

app.use(cors({
    origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        const cleanOrigin = origin.replace(/\/$/, "");
        if (allowedOrigins.includes(cleanOrigin) || cleanOrigin.endsWith(".netlify.app")) {
            return callback(null, true);
        }
        return callback(null, false);
    },
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))

app.get("/", (req, res) => {
    return res.json({ message: "AI Interview Server is running perfectly!" })
})

app.use(express.json())
app.use(cookieParser())

app.use("/api/auth", authRouter)
app.use("/api/user", userRouter)

app.use("/api/interview" , interviewRouter)
app.use("/api/payment", paymentRouter)
const PORT = process.env.PORT || 8000

app.listen(PORT, ()=>{
    console.log(`Server running on port ${PORT}`)
    connectDb()
})