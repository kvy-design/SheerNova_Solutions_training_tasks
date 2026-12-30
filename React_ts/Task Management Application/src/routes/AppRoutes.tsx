import React from 'react'
import { BrowserRouter , Routes , Route } from 'react-router-dom'
import Layout from '../components/Layout/Layout'
import Dashboard from '../pages/Dashboard/Dashboard'
import Tasks from '../pages/Tasks/Tasks'
import AddTask from '../pages/Tasks/AddTask'
import TaskDetails from '../pages/Tasks/TaskDetails'
import EditTask from '../pages/Tasks/EditTask'
import Settings from '../pages/Settings/Settings'
import NotFound from '../pages/not found/NotFound'
import KanbanBoard from '../pages/Kanban Board/KanbanBoard'

export default function AppRoutes() {
  return (
    <div>
      <BrowserRouter>
      <Routes>
         <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks">
            <Route index element={<Tasks />} />
            <Route path=":id" element={<TaskDetails />} />
            <Route path=":id/edit" element={<EditTask />} />
          </Route>
            <Route path="/new" element={<AddTask />} />
          <Route path='/board' element={<KanbanBoard/>}/>
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<NotFound />} />
        </Route>

      </Routes>
      </BrowserRouter>
    </div>
  )
}
