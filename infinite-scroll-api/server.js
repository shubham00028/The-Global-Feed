import express from "express";
import mongoose, { mongo } from "mongoose";
import cors from 'cors'
import dotenv from 'dotenv'

dotenv.config()

const app = express()
app.use(cors())

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('Database Connected'))
    .catch(err => console.log(err))

const postSchema = new mongoose.Schema({
    title: String,
    content: String,
    postNumber: Number,
    imageUrl: String,
})

const Post = mongoose.model('Post', postSchema)

app.get('/api/posts', async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 15

        const skip = ( page - 1 ) * limit

        const posts = await Post.find()
            .sort({ postNumber: 1})
            .skip(skip)
            .limit(limit)

        const totalPosts = await Post.countDocuments()
        const hasMore = skip + posts.length < totalPosts

        res.status(200).json({
            currentPage: page,
            hasMore: hasMore,
            data: posts
        })
    } catch (error) {
        res.status(500).json({ error: 'Server Error' })
    }
})

const PORT = process.env.PORT || 4000
app.listen(PORT, () => {
    console.log(`Pagination Engine running on port ${PORT}`)
})