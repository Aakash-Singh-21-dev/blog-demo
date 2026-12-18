import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useFavourites } from '../context/FavouritesContext'
import PostCard from '../components/PostCard'

function Favourites() {
  const { user, loading } = useAuth()
  const { favourites, ready } = useFavourites()

  if (loading) {
    return (
      <div className="container">
        <p className="status">Loading...</p>
      </div>
    )
  }

  // Only logged-in users can see this page
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: '/favourites', notice: 'Please log in to see your favourites.' }}
      />
    )
  }

  if (!ready) {
    return (
      <div className="container">
        <p className="status">Loading your favourites...</p>
      </div>
    )
  }

  if (favourites.length === 0) {
    return (
      <div className="container">
        <div className="empty-fav">
          <div className="empty-fav-art">
            <svg viewBox="0 0 200 200" aria-hidden="true">
              <circle className="ring" cx="100" cy="100" r="88" />
              <polygon
                className="star-shape"
                points="100,40 115.3,81 159,82.8 124.7,110 136.4,152.2 100,128 63.6,152.2 75.3,110 41,82.8 84.7,81"
              />
            </svg>
            <span className="sparkle s1">✦</span>
            <span className="sparkle s2">✦</span>
            <span className="sparkle s3">✦</span>
          </div>
          <h2>No blog added to favourites</h2>
          <p>Found something you like? Tap the star on any blog and it will show up here.</p>
          <Link to="/" className="browse-btn">Browse blogs</Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <h1>
        Your Favourites <span className="count-badge">{favourites.length}</span>
      </h1>
      {favourites.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  )
}

export default Favourites