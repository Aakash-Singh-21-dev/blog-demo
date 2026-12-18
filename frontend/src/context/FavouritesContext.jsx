import { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from './AuthContext'
import Message from '../components/Message'
import { getFavourites, toggleFavourite as apiToggleFavourite } from '../services/api'

const FavouritesContext = createContext(null)

export function FavouritesProvider({ children }) {
  const { user, logout } = useAuth()
  const userId = user ? user.id : null

  // The favourites we loaded, and whose they are
  const [data, setData] = useState({ userId: null, posts: [] })
  const [toast, setToast] = useState(null)

  // Load the favourites whenever someone logs in
  useEffect(() => {
    if (userId === null) return
    getFavourites().then((res) => {
      setData({ userId, posts: res.success ? res.posts : [] })
    })
  }, [userId])

  // Only use the loaded list if it belongs to the person who is logged in now
  const ready = userId !== null && data.userId === userId
  const favourites = ready ? data.posts : []

  function isFavourite(postId) {
    return favourites.some((p) => p.id === postId)
  }

  function showToast(type, text) {
    setToast({ id: Date.now(), type, text })
  }

  async function toggleFavourite(post) {
    const res = await apiToggleFavourite(post.id)

    if (!res.success) {
      if (res.login_required) await logout()
      showToast('error', res.login_required ? 'Please log in again' : res.message)
      return
    }

    const summary = {
      id: post.id,
      title: post.title,
      excerpt: post.excerpt,
      author: post.author,
      created_at: post.created_at,
    }

    setData((prev) => {
      const others = prev.posts.filter((p) => p.id !== post.id)
      return { userId, posts: res.favourited ? [summary, ...others] : others }
    })

    showToast(
      res.favourited ? 'success' : 'info',
      res.favourited ? 'Blog added to favourites' : 'Blog removed from favourites'
    )
  }

  return (
    <FavouritesContext.Provider value={{ favourites, ready, isFavourite, toggleFavourite }}>
      {children}
      {toast && (
        <div className="toast">
          <Message key={toast.id} type={toast.type} onClose={() => setToast(null)}>
            {toast.text}
          </Message>
        </div>
      )}
    </FavouritesContext.Provider>
  )
}

export function useFavourites() {
  return useContext(FavouritesContext)
}