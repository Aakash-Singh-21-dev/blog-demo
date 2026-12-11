import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPost } from '../services/api'
import { formatDate } from '../utils/formatDate'

function PostDetail() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getPost(id).then((data) => {
      if (data.success) {
        setPost(data.post)
      } else {
        setError(data.message)
      }
      setLoading(false)
    })
  }, [id])

  return (
    <div className="container">
      <Link to="/" className="back-link">← Back to all posts</Link>

      {loading && <p className="status">Loading...</p>}
      {error && <div className="error-box">{error}</div>}

      {post && (
        <article className="post-full">
          <h1>{post.title}</h1>
          <p className="post-meta">
            By {post.author} · {formatDate(post.created_at)}
          </p>
          <div className="post-content">{post.content}</div>
        </article>
      )}
    </div>
  )
}

export default PostDetail