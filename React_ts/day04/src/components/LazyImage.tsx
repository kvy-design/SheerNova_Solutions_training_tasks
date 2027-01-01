import { useEffect, useRef, useState } from 'react'

function LazyImage() {
  const ref = useRef<HTMLImageElement>(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setShow(true)
    })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div>
      <div style={{ height: 1000 }}>Scroll down</div>
      <img
        ref={ref}
        src={show ? 'https://images.unsplash.com/photo-1506744038136-46273834b3fb' : undefined}
        width={400}
        height={200}
        alt="lazy"
      />
    </div>
  )
}

export default LazyImage