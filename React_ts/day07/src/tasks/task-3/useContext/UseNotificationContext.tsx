import React, { useContext } from 'react'
import { useNotificationContext } from '../context/NotificationContext'

export default function UseNotificationContext() {
    const {notifications , addNotification , dissmissNotification} = useNotificationContext();
    console.log(notifications)
    
  return (
    <div className='border-4 border-green-700 p-4 mt-5'>
        <p className='text-left mb-3'>task-3</p>
        <button className='px-3 py-2 text-white bg-green-700 rounded-sm mr-3' onClick={() => addNotification('task added successfully', 'success')}>Add</button>
        <button className='px-3 py-2 text-white bg-red-700 rounded-sm' onClick={() => dissmissNotification(notifications[0].id)}>dissmiss</button>
      {
        notifications.map((notification) => {
            return <div>
                <p key={notification.id}>{notification.message}</p>
                <br/>
            </div>
        })
      }
    </div>
  )
}
