import { useState, useEffect } from 'react'
import { getPosts } from '../services/api'
import PostCard from '../components/PostCard'

function Home() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    getPosts().then((data) => {
      if (data.success) {
        setPosts(data.posts)
      } else {
        setError(data.message)
      }
      setLoading(false)
    })
  }, [])

  return (
    <div className="container">
      <h1>Latest Posts</h1>

      {loading && <p className="status">Loading posts...</p>}
      {error && <div className="error-box">{error}</div>}
      {!loading && !error && posts.length === 0 && (
        <p className="status">No posts yet.</p>
      )}

      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}

export default Home