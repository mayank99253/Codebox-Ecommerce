import React, { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { RouterProvider } from 'react-router-dom'
import { router } from './app.route'
import { useSelector } from 'react-redux'
import { useAuth } from './feature/auth/hook/useAuth'
import PageLoader from './components/loaders/PageLoader'

const App = () => {

  const { user, loading } = useSelector((state) => state.auth)
  const { handleGetUser } = useAuth()

  useEffect(() => {
    if (!user) {
      handleGetUser()
    }
  }, [handleGetUser]);

  if (loading) return <PageLoader message='Please wait for a while.....' />
  
  return (
    <main>
      <RouterProvider router={router(user)} />
      <Toaster />
    </main>
  )
}

export default App