import { useEffect, useRef, useState } from 'react'

function PreviousValue() {
  const [count, setCount] = useState(0)
  const prevRef = useRef(count)

  useEffect(() => {
    prevRef.current = count
  }, [count])

  return (
    <div>
      <h2>Changed from {prevRef.current} to {count}</h2>
      <button onClick={() => setCount(count + 1)}>+1</button>
      <button onClick={() => setCount(count - 1)}>-1</button>
    </div>
  )
}

export default PreviousValue