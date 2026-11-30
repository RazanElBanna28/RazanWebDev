# CSE343 Web Development — Lab 8: Mini-Twitter REST API

A RESTful backend built with **Node.js** and **Express.js** implementing CRUD operations for posts and comments using in-memory JavaScript arrays and objects, integrated with a Vanilla HTML/CSS/JS frontend via `fetch()` and `async/await`.

## Project Structure

```text
cse343-lab8-mini-twitter/
├── index.js          # Express server & REST API endpoints
├── package.json      # Project metadata & dependencies
├── README.md         # Project setup & API documentation
└── public/
    ├── index.html    # Frontend UI
    ├── style.css     # Styling
    ├── api.js        # Fetch API wrapper functions
    └── app.js        # DOM manipulation & event handlers
```

## How to Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the server:
   ```bash
   node index.js
   ```
3. Open your browser at `http://localhost:3000`.

---

## API Documentation

**Base URL:** `http://localhost:3000`  
**Content-Type:** `application/json`

### Endpoints Overview

| Method | Endpoint | Description | Success Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/posts` | Retrieve all posts | `200 OK` |
| `GET` | `/posts/:id` | Retrieve a single post by ID | `200 OK` |
| `POST` | `/posts` | Create a new post | `201 Created` |
| `PUT` | `/posts/:id` | Update an existing post by ID | `200 OK` |
| `DELETE` | `/posts/:id` | Delete a post by ID | `200 OK` |
| `GET` | `/posts/:id/comments` | Retrieve all comments for a post | `200 OK` |
| `POST` | `/posts/:id/comments` | Add a new comment to a post | `201 Created` |

---

### 1. Get All Posts
* **Endpoint:** `GET /posts`
* **Response (`200 OK`):**
  ```json
  [
    {
      "id": 1,
      "title": "Welcome to Mini-Twitter",
      "content": "Backend running on Node.js & Express with in-memory storage.",
      "comments": [
        { "id": 1, "content": "First comment on the feed!" }
      ]
    }
  ]
  ```

### 2. Get Post by ID
* **Endpoint:** `GET /posts/:id`
* **Path Parameters:** `id` (number) — ID of the post.
* **Response (`200 OK`):** Returns the matching post object.
* **Error Response (`404 Not Found`):**
  ```json
  { "message": "Post not found" }
  ```

### 3. Create a Post
* **Endpoint:** `POST /posts`
* **Request Body:**
  ```json
  {
    "title": "Post Title",
    "content": "Post content goes here"
  }
  ```
* **Response (`201 Created`):**
  ```json
  {
    "id": 2,
    "title": "Post Title",
    "content": "Post content goes here",
    "comments": []
  }
  ```
* **Error Response (`400 Bad Request`):**
  ```json
  { "message": "Title and content are required" }
  ```

### 4. Update a Post
* **Endpoint:** `PUT /posts/:id`
* **Path Parameters:** `id` (number) — ID of the post to update.
* **Request Body:**
  ```json
  {
    "title": "Updated Title",
    "content": "Updated Content"
  }
  ```
* **Response (`200 OK`):** Returns the updated post object.
* **Error Response (`404 Not Found`):**
  ```json
  { "message": "Post not found" }
  ```

### 5. Delete a Post
* **Endpoint:** `DELETE /posts/:id`
* **Path Parameters:** `id` (number) — ID of the post to delete.
* **Response (`200 OK`):**
  ```json
  { "message": "Post deleted successfully" }
  ```
* **Error Response (`404 Not Found`):**
  ```json
  { "message": "Post not found" }
  ```

### 6. Get Post Comments
* **Endpoint:** `GET /posts/:id/comments`
* **Path Parameters:** `id` (number) — ID of the post.
* **Response (`200 OK`):**
  ```json
  [
    { "id": 1, "content": "First comment on the feed!" }
  ]
  ```

### 7. Add a Comment to a Post
* **Endpoint:** `POST /posts/:id/comments`
* **Path Parameters:** `id` (number) — ID of the post.
* **Request Body:**
  ```json
  {
    "content": "Nice post!"
  }
  ```
* **Response (`201 Created`):**
  ```json
  {
    "id": 2,
    "content": "Nice post!"
  }
  ```