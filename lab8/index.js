const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use((req, res, next) => {
  res.header("Access-Control-Allow-Origin", "*");
  res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

app.use(express.static(path.join(__dirname, "public")));

let posts = [
  {
    id: 1,
    title: "Welcome to Mini-Twitter",
    content: "Backend running on Node.js & Express with in-memory storage.",
    comments: [
      { id: 1, content: "First comment on the feed!" }
    ]
  }
];
let nextPostId = 2;

app.get("/posts", (req, res) => {
  res.json(posts);
});

app.post("/posts", (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required" });
  }

  const newPost = {
    id: nextPostId++,
    title,
    content,
    comments: []
  };

  posts.push(newPost);
  res.status(201).json(newPost);
});

app.put("/posts/:id", (req, res) => {
  const post = posts.find((p) => String(p.id) === req.params.id);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  if (req.body.title !== undefined) post.title = req.body.title;
  if (req.body.content !== undefined) post.content = req.body.content;

  res.json(post);
});

app.delete("/posts/:id", (req, res) => {
  const index = posts.findIndex((p) => String(p.id) === req.params.id);
  if (index === -1) {
    return res.status(404).json({ message: "Post not found" });
  }

  posts.splice(index, 1);
  res.status(200).json({ message: "Post deleted successfully" });
});

app.get("/posts/:id/comments", (req, res) => {
  const post = posts.find((p) => String(p.id) === req.params.id);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json(post.comments);
});

app.post("/posts/:id/comments", (req, res) => {
  const post = posts.find((p) => String(p.id) === req.params.id);
  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  const commentText = req.body.content || req.body.text;
  if (!commentText) {
    return res.status(400).json({ message: "Comment content is required" });
  }

  const nextCommentId = post.comments.length > 0
    ? Math.max(...post.comments.map((c) => c.id)) + 1
    : 1;

  const newComment = {
    id: nextCommentId,
    content: commentText
  };

  post.comments.push(newComment);
  res.status(201).json(newComment);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
