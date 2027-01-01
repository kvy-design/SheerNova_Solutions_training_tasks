import React, { lazy, Suspense, useState } from 'react'
const User = lazy(() => import('./User'))

export default function LazyLoading()
{
    const [load, setLoad] = useState(false)
  return (
    <div className='border'>
      <h1>Lazy Loading</h1>
      {load &&<Suspense fallback={<h3>Loading..</h3>}><User/></Suspense>}
        <button className='bg-black text-white p-3 m-2 rounded-sm' onClick={()=>setLoad(!load)}>Load</button>
    </div>
  )
}
