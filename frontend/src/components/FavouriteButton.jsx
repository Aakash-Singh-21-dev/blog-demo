import { useState } from 'react'
import { useFavourites } from '../context/FavouritesContext'

function FavouriteButton({ post }) {
  const { ready, isFavourite, toggleFavourite } = useFavourites()
  const [pulse, setPulse] = useState('')
  const [busy, setBusy] = useState(false)

  // Not logged in (or still loading): no star at all
  if (!ready) return null

  const active = isFavourite(post.id)

  async function handleClick() {
    if (busy) return
    setPulse(active ? 'remove' : 'add')
    setBusy(true)
    await toggleFavourite(post)
    setBusy(false)
  }

  return (
    <button
      type="button"
      className={`fav-btn ${active ? 'active' : ''} ${pulse}`}
      onClick={handleClick}
      onAnimationEnd={() => setPulse('')}
      disabled={busy}
      title={active ? 'Remove from favourites' : 'Add to favourites'}
      aria-label={active ? 'Remove from favourites' : 'Add to favourites'}
    >
      <svg viewBox="0 0 24 24">
        <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
      </svg>
    </button>
  )
}

export default FavouriteButton