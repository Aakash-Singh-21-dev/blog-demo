import { Link } from 'react-router-dom'
import { formatDate } from '../utils/formatDate'

function PostCard({ post }) {
  return (
    <article className="post-card">
      <h2>{post.title}</h2>
      <p className="post-meta">
        By {post.author} · {formatDate(post.created_at)}
      </p>
      <p>{post.excerpt}</p>
      <Link to={`/post/${post.id}`} className="read-more">
        Read more →
      </Link>
    </article>
  )
}

export default PostCard