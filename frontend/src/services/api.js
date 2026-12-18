const BASE = '/api'

async function request(path, options = {}) {
  try {
    const response = await fetch(`${BASE}/${path}`, {
      headers: { 'Content-Type': 'application/json' },
      ...options,
    })
    return await response.json()
  } catch (error) {
    console.error('Request failed:', error)
    return { success: false, message: 'Cannot reach the server. Please try again.' }
  }
}

export function login(email, password) {
  return request('login.php', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
}

export function logout() {
  return request('logout.php', { method: 'POST' })
}

export function checkSession() {
  return request('check_session.php')
}

export function getPosts() {
  return request('get_posts.php')
}

export function getPost(id) {
  return request(`get_post.php?id=${id}`)
}

export function submitFeedback(name, message) {
  return request('submit_feedback.php', {
    method: 'POST',
    body: JSON.stringify({ name, message }),
  })
}

export function register(name, email, password) {
  return request('register.php', {
    method: 'POST',
    body: JSON.stringify({ name, email, password }),
  })
}

export function getFavourites() {
  return request('get_favourites.php')
}

export function toggleFavourite(postId) {
  return request('toggle_favourite.php', {
    method: 'POST',
    body: JSON.stringify({ post_id: postId }),
  })
}