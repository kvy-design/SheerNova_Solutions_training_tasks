import React from 'react'
import { BrowserRouter , Routes , Route , NavLink } from 'react-router-dom'
import DashBoardLayout from './DashBoardLayout'

export default function NestedDashboard() {
function Settings(){
    return(
        <h1 className='text-x1 font-bold'>Settings</h1>
    )
}
function OverView(){
    return(
        <h1>Outlet renders the child route of Dashboard</h1>
    )
}

function Profile(){
    return(
        <h1>I am kavya</h1>
    )
}
  return (
    <div>
      
      <Routes>
        <Route path='/dashboard' element={<DashBoardLayout />}>
        <Route path='settings'  element={<Settings/>}/>
        <Route path='profile' element={<Profile/>}/>
        <Route path='overview' element={<OverView/>}/>
        </Route>
      </Routes>
    </div>
  )
}
