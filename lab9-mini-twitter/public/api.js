const BASE_URL = "http://localhost:3000";

async function fetchPosts() {
  const response = await fetch(`${BASE_URL}/posts`);
  if (!response.ok) throw new Error("Failed to fetch posts");
  return await response.json();
}

async function createPost(title, content) {
  const response = await fetch(`${BASE_URL}/posts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content })
  });
  if (!response.ok) throw new Error("Failed to create post");
  return await response.json();
}

async function updatePost(id, title, content) {
  const response = await fetch(`${BASE_URL}/posts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, content })
  });
  if (!response.ok) throw new Error("Failed to update post");
  return await response.json();
}

async function deletePost(id) {
  const response = await fetch(`${BASE_URL}/posts/${id}`, {
    method: "DELETE"
  });
  if (!response.ok) throw new Error("Failed to delete post");
  return await response.json();
}

async function fetchComments(postId) {
  const response = await fetch(`${BASE_URL}/posts/${postId}/comments`);
  if (!response.ok) throw new Error("Failed to fetch comments");
  return await response.json();
}

async function addComment(postId, content) {
  const response = await fetch(`${BASE_URL}/posts/${postId}/comments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content })
  });
  if (!response.ok) throw new Error("Failed to add comment");
  return await response.json();
}
