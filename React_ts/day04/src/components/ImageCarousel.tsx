import { useEffect, useRef, useState } from 'react'

const images = [
  'https://picsum.photos/id/10/400/200',
  'https://picsum.photos/id/20/400/200',
  'https://picsum.photos/id/30/400/200',
]

function ImageCarousel() {
  const [index, setIndex] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % images.length)
    }, 3000)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [index])

  return (
    <div>
      <img src={images[index]} alt={`Slide ${index + 1}`} />
      <div>
        <button onClick={() => setIndex((index - 1 + images.length) % images.length)}>Prev</button>
        <button onClick={() => setIndex((index + 1) % images.length)}>Next</button>
      </div>
    </div>
  )
}

export default ImageCarousel