import { useEffect, useState } from 'react'

function DataFetcher() {
  const [posts, setPosts] = useState<any[]>([])

  useEffect(() => {
    const controller = new AbortController()

    fetch('https://jsonplaceholder.typicode.com/posts', {
      signal: controller.signal,
    })
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch(() => {})

    return () => controller.abort()
  }, [])

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  )
}

export default DataFetcher