import { useEffect, useRef, useState } from 'react'

function DebouncedSearch() {
  const [search, setSearch] = useState('')
  const [users, setUsers] = useState<any[]>([])
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setSearch(value)

    if (timerRef.current) clearTimeout(timerRef.current)

    timerRef.current = setTimeout(async () => {
      const res = await fetch('https://jsonplaceholder.typicode.com/users')
      const data = await res.json()
      setUsers(
        data.filter((u: any) => u.name.toLowerCase().includes(value.toLowerCase()))
      )
    }, 500)
  }

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  return (
    <div>
      <input value={search} onChange={handleChange} placeholder="Search user..." />
      {users.map((user) => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  )
}

export default DebouncedSearch