import 'dotenv/config'
import express from 'express'
import cors from 'cors'
import { env_var } from './config/dotenv.config.ts'

const app = express()
app.use(cors())

app.get("/", (req, res) => {
    res.json({message:"Server is running"})
})

app.listen(env_var.PORT, () => {
    console.log("Your server is running on port", env_var.PORT)
})