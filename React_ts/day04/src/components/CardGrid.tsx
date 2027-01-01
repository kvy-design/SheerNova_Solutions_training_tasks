import { useEffect, useState } from 'react'

function CardGrid() {
  const [posts, setPosts] = useState<any[]>([])

  useEffect(() => {
    fetch('https://dummyjson.com/products?limit=8')
      .then((res) => res.json())
      .then((data) => setPosts(data.products))
  }, [])

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4">
      {posts.map((photo) => (
        <div key={photo.id} className="group border p-4 hover:bg-gray-100">
          <img src={photo.thumbnail} width={150} height={150} alt={photo.title} />
          <h3 className="font-bold">{photo.title}</h3>
          <span className="hidden group-hover:block">Read more</span>
        </div>
      ))}
    </div>
  )
}

export default CardGrid