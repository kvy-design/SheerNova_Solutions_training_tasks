import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Step1() {
  const navigate = useNavigate();
  const [name,setName] = useState(localStorage.getItem("name") || "");
  function handleNext(){
    localStorage.setItem('name',name)
    navigate('/onboarding/step-2')
  }


  return (
    <div>
    <h1>Step - 1</h1>
        <input value={name} onChange={(e) => setName(e.target.value)} className='border p-2 m-2'/>
        <br/>
        <button onClick={handleNext} className='bg-black text-white p-2 m-2'>Next</button>
    
    </div>
  )
}
