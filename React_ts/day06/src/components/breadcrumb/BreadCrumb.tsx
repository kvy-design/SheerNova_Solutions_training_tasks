import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function BreadCrumb() {
    const location = useLocation();
    const pathname = location.pathname.split('/').filter((x)=>x)
    console.log(location)
    let breadCrumb = ''
  return (
    <div>
      <Link className='text-blue-600' to={'/'}>Home |</Link>
      {
        pathname.map((loc,index) => {
            breadCrumb +=`${loc}`
            const isLast = pathname.length ===( index + 1)
            return isLast ? <span key={index}>{loc}</span> : <Link key={index} className='text-blue-500' to={`/${breadCrumb}`}>{loc} |</Link>
        })
      }
      
    </div>
  )
}
