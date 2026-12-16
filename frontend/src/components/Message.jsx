import { useState, useEffect, useRef } from 'react'

function Message({ type, children, onClose, duration = 8000 }) {
  const [fading, setFading] = useState(false)
  const onCloseRef = useRef(onClose)

  // Always remember the latest onClose function
  useEffect(() => {
    onCloseRef.current = onClose
  })

  // Start the timers once, when the message first appears
  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), duration)
    const removeTimer = setTimeout(() => onCloseRef.current(), duration + 500)

    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(removeTimer)
    }
  }, [duration])

  return (
    <div className={`${type}-box ${fading ? 'fade-out' : ''}`}>
      {children}
    </div>
  )
}

export default Message