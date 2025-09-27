const express = require("express");
const cors = require("cors");
const  { rateLimit } = require('express-rate-limit')

const app = express();

app.use(cors());
app.use(express.json());

const limiter = rateLimit({
	windowMs: 1 * 1 * 5000, // 15 minutes
	limit: 5, 
	standardHeaders: 'draft-8', // draft-6: `RateLimit-*` headers; draft-7 & draft-8: combined `RateLimit` header
	legacyHeaders: false, // Disable the `X-RateLimit-*` headers.
	ipv6Subnet: 56, // Set to 60 or 64 to be less aggressive, or 52 or 48 to be more aggressive
	// store: ... , // Redis, Memcached, etc. See below.
})
app.use(limiter);

app.get("/", (req, res) => {
    res.send("Welcome to backend");
});

let STATIC_TOKEN = "123";

const authenticate = (req, res, next) => {
    req.body.token == STATIC_TOKEN ? next() : res.json({
        message: "Authentication failed"
    })
}

let id = 1;

const posts = [
    {
        title: "Tarun Verma",
        content: "Post 1",
        liked: false,
        id: id,
    },
];

app.get("/posts", (req, res) => {
    res.json(posts);
});

app.post("/posts", authenticate, (req, res) => {
    const { title, content } = req.body;
    if(!title || !content) {
        return res.status(400).json({
            message: "Title and content are required",
        });
    }
    let newPost = {
        title,
        content,
        id: ++id,
        liked: false
    };
    posts.push(newPost);
    res.json({
        message: "Post created successfully",
        data: newPost
    });
});

app.post("/like", (req, res) => {
    const {id} = req.body;
    let post = posts.find((item) => item.id == id);
    let isLiked = post.liked;
    post.liked = !post.liked;
    res.json({
        message: isLiked ? "Post unliked succesfully" : "Post liked successfully"
    })
})

app.listen(8000, () => {
    console.log("Server is running on port 8000");
});