import React, { useEffect } from 'react'
import { Toaster } from 'react-hot-toast'
import { RouterProvider } from 'react-router-dom'
import { router } from './app.route'
import { useSelector } from 'react-redux'
import { useAuth } from './feature/auth/hook/useAuth'
import PageLoader from './components/loaders/PageLoader'
import { useSeller } from './feature/seller/hook/useSeller'
import ForgetPasswordLoader from './components/loaders/ForgetPasswordLoader'

const App = () => {

  const { user, loading } = useSelector((state) => state.auth)
  const { handleGetSeller } = useSeller()
  const { seller } = useSelector((state) => state.seller)
  const { handleGetUser } = useAuth()

  useEffect(() => {
    if (!user) {
      handleGetUser()
    }
    if (!seller) { handleGetSeller() }
  }, [handleGetUser, handleGetSeller]);

  if (loading) return <ForgetPasswordLoader />


  return (
    <main>
      <RouterProvider router={router(user, seller)} />
      <Toaster />
    </main>
  )
}

export default App