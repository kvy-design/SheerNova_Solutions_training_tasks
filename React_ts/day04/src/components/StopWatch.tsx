import { useRef, useState } from 'react'

function StopWatch() {
  const [time, setTime] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const start = () => {
    if (intervalRef.current) return // prevents multiple intervals
    intervalRef.current = setInterval(() => setTime((t) => t + 1), 1000)
  }

  const stop = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    intervalRef.current = null
  }

  const reset = () => {
    stop()
    setTime(0)
  }

  return (
    <div>
        <h1 className="flex justify-center text-xl mb-4">5. stop watch</h1>

      <h2>{time}s</h2>
      <button className='bg-black text-white mx-2 p-1.5 rounded-sm' onClick={start}>Start</button>
      <button className='bg-black text-white mx-2 p-1.5 rounded-sm' onClick={stop}>Stop</button>
      <button className='bg-black text-white mx-2 p-1.5 rounded-sm' onClick={reset}>Reset</button>
    </div>
  )
}

export default StopWatch