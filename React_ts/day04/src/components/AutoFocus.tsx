import React, { useEffect, useRef } from 'react'

export default function AutoFocus() {
    const inputRef = useRef<HTMLInputElement>(null);
    useEffect(()=>{
        inputRef.current?.focus;
    },[])
    function handleClear(){
        inputRef.current!.value = ''
        inputRef.current?.focus();

    }
  return (
    <div>
    <h1 className="flex justify-center text-xl mb-4">2.Create an AutoFocus Search</h1>
      <input className='border p-1.5 rounded-md mx-3' ref={inputRef} placeholder='searching' />
      <button onClick={handleClear} className='bg-black text-white mx-2 p-1.5 rounded-sm'>Clear</button>
    </div>
  )
}
