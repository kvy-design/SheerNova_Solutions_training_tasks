import { useEffect, useState } from 'react'

type User = {
  id: number
  name: string
  email: string
  phone: string
  website: string
}

function UserProfile() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users/1')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch')
        return res.json()
      })
      .then((data) => setUser(data))
      .catch(() => setError('Something went wrong. Please try again.'))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="p-4 max-w-sm animate-pulse">
        <div className="h-6 w-40 bg-gray-300 rounded mb-3"></div>
        <div className="h-4 w-56 bg-gray-300 rounded mb-2"></div>
        <div className="h-4 w-32 bg-gray-300 rounded mb-2"></div>
        <div className="h-4 w-48 bg-gray-300 rounded"></div>
      </div>
    )
  }

  if (error) return <p className="p-4 text-red-500">{error}</p>

  return (
    <div className="p-4 max-w-sm">
      <h2 className="text-xl font-bold">{user?.name}</h2>
      <p>{user?.email}</p>
      <p>{user?.phone}</p>
      <p>{user?.website}</p>
    </div>
  )
}

export default UserProfile