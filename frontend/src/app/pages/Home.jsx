import React from 'react'
import { useAuth } from '../feature/auth/hook/useAuth'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useSeller } from '../feature/seller/hook/useSeller'
import { useEffect } from 'react'

const Home = () => {
  const { handleLogout } = useAuth()
  const {user} = useSelector((s)=> s.auth)
  const {seller} = useSelector((s)=> s.seller)
  const {handleGetSeller} = useSeller()
  useEffect(()=>{
    if(!seller) {handleGetSeller()}
  },handleGetSeller)
  return (
    <div>Home
      <button onClick={handleLogout} className='h-10 w-15 bg-blue-400'>
        logout
      </button>
      <Link to= {user?.emailVerified ? '/seller-register' : '/become-seller' } className='h-10 w-15 bg-green-400'>CLick me </Link>
      {seller &&  <Link to= '/dashboard' className='h-10 w-15 bg-blue-400'>DashBoard</Link>}
    </div>
  )
}

export default Home