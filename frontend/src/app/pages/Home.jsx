import React from 'react'
import { useAuth } from '../feature/auth/hook/useAuth'

const Home = () => {
  const {handleLogout} = useAuth()
  return (
    <div>Home
      <button onClick={handleLogout} className='h-10 w-15 bg-blue-400'>
        logout
      </button>
    </div>
  )
}

export default Home