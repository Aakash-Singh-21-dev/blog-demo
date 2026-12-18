import { Link } from 'react-router-dom'
import { formatDate } from '../utils/formatDate'
import FavouriteButton from './FavouriteButton'

function PostCard({ post }) {
  return (
    <article className="post-card">
      <div className="post-card-header">
        <h2>{post.title}</h2>
        <FavouriteButton post={post} />
      </div>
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