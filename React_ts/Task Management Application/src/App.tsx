import { useState } from 'react'

import './App.css'
import AppRoutes from './routes/AppRoutes'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='dark:bg-slate-900 dark:text-white'>
     <AppRoutes/>
    </div>
  )
}

export default App
