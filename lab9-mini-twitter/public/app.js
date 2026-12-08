const createPostForm = document.getElementById("create-post-form");
const postTitleInput = document.getElementById("post-title");
const postContentInput = document.getElementById("post-content");
const postsContainer = document.getElementById("posts-container");
const statusBadge = document.getElementById("server-status");
const refreshBtn = document.getElementById("refresh-btn");

let editingPostId = null;

function setStatus(online) {
  if (online) {
    statusBadge.textContent = "Server Online · localhost:3000";
    statusBadge.className = "status-badge online";
  } else {
    statusBadge.textContent = "Server Offline";
    statusBadge.className = "status-badge offline";
  }
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}

async function loadFeed() {
  try {
    const posts = await fetchPosts();
    setStatus(true);
    renderPosts(posts);
  } catch (err) {
    setStatus(false);
    postsContainer.innerHTML = `<div class="empty-state">Could not connect to server at http://localhost:3000. Make sure <code>node index.js</code> is running.</div>`;
  }
}

function renderPosts(posts) {
  if (!posts.length) {
    postsContainer.innerHTML = `<div class="empty-state">No posts yet. Publish the first post above!</div>`;
    return;
  }

  postsContainer.innerHTML = posts
    .slice()
    .reverse()
    .map((post) => {
      const isEditing = editingPostId === post.id;
      const commentsHtml = (post.comments || [])
        .map(
          (c) => `
          <div class="comment-item">
            <span class="comment-id">#${c.id}</span>
            <span class="comment-text">${escapeHtml(c.content)}</span>
          </div>`
        )
        .join("");

      return `
        <article class="post-card" data-id="${post.id}">
          <div class="post-header">
            <span class="post-id">Post #${post.id}</span>
            <div class="post-actions">
              <button class="btn btn-ghost" onclick="startEdit(${post.id})">Edit</button>
              <button class="btn btn-danger" onclick="handleDelete(${post.id})">Delete</button>
            </div>
          </div>

          ${
            isEditing
              ? `
            <div class="edit-box">
              <input type="text" id="edit-title-${post.id}" class="input" value="${escapeHtml(post.title)}" />
              <textarea id="edit-content-${post.id}" class="textarea" rows="3">${escapeHtml(post.content)}</textarea>
              <div class="edit-actions">
                <button class="btn btn-primary" onclick="saveEdit(${post.id})">Save</button>
                <button class="btn btn-ghost" onclick="cancelEdit()">Cancel</button>
              </div>
            </div>
          `
              : `
            <h3 class="post-title">${escapeHtml(post.title)}</h3>
            <p class="post-content">${escapeHtml(post.content)}</p>
          `
          }

          <div class="comments-section">
            <div class="comments-header">
              <span>Comments (${(post.comments || []).length})</span>
              <button class="btn-link" onclick="reloadComments(${post.id})">Reload Comments</button>
            </div>
            <div class="comments-list" id="comments-list-${post.id}">
              ${commentsHtml || `<p class="no-comments">No comments yet.</p>`}
            </div>
            <form class="comment-form" onsubmit="handleAddComment(event, ${post.id})">
              <input type="text" id="comment-input-${post.id}" class="input input-sm" placeholder="Write a comment..." required />
              <button type="submit" class="btn btn-secondary">Reply</button>
            </form>
          </div>
        </article>
      `;
    })
    .join("");
}

createPostForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const title = postTitleInput.value.trim();
  const content = postContentInput.value.trim();
  if (!title || !content) return;

  await createPost(title, content);
  postTitleInput.value = "";
  postContentInput.value = "";
  await loadFeed();
});

refreshBtn.addEventListener("click", loadFeed);

window.startEdit = function (id) {
  editingPostId = id;
  loadFeed();
};

window.cancelEdit = function () {
  editingPostId = null;
  loadFeed();
};

window.saveEdit = async function (id) {
  const title = document.getElementById(`edit-title-${id}`).value.trim();
  const content = document.getElementById(`edit-content-${id}`).value.trim();
  if (!title || !content) return;

  await updatePost(id, title, content);
  editingPostId = null;
  await loadFeed();
};

window.handleDelete = async function (id) {
  await deletePost(id);
  await loadFeed();
};

window.handleAddComment = async function (event, postId) {
  event.preventDefault();
  const input = document.getElementById(`comment-input-${postId}`);
  const content = input.value.trim();
  if (!content) return;

  await addComment(postId, content);
  input.value = "";
  await loadFeed();
};

window.reloadComments = async function (postId) {
  const comments = await fetchComments(postId);
  const container = document.getElementById(`comments-list-${postId}`);
  if (!comments.length) {
    container.innerHTML = `<p class="no-comments">No comments yet.</p>`;
    return;
  }
  container.innerHTML = comments
    .map(
      (c) => `
      <div class="comment-item">
        <span class="comment-id">#${c.id}</span>
        <span class="comment-text">${escapeHtml(c.content)}</span>
      </div>`
    )
    .join("");
};

loadFeed();
