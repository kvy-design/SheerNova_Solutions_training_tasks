import { useEffect, useRef, useState } from 'react'

function ClickOutside() {
  const [open, setOpen] = useState(false)
  const boxRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }


    document.addEventListener('click', handleClick)

    return () => document.removeEventListener('click', handleClick)
  }, [])

  return (
    <div ref={boxRef}>
      <button className='border rounded bg-black text-white p-1.5' onClick={() => setOpen(!open)}>Toggle</button>
      {open && <div>Click outside to close me</div>}
    </div>
  )
}

export default ClickOutside