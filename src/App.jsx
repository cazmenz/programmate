import '@/styles/global.css'

import Register from '@/pages/Register.jsx'
import Login from '@/pages/Login.jsx'
import Header from '@/components/Header.jsx'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabaseClient.js'

function App() {
  async function handleLogout() {
    const { error } = await supabase.auth.signOut()

    if (error) {
        console.error('Logout failed:', error.message)
        return
    }

    setUser(null)
  }

  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ?? null)
      setLoading(false)
    })
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null)
      setLoading(false)
    })

    return () => {
      subscription?.unsubscribe()
    }
  }, [])

  if (loading) {
    return <p>Loading...</p>
  }

  if (user === null) {
    return (
      <>
        <Header version={"hero"} />

        <Register />

        <Login />
      </>
    )
  } else {
    return (
      <>
        <Header version={"hero"} />
        <h2>Welcome, {user.email}!</h2>
        <button className='btn-secondary' onClick={handleLogout}>
            Logout
        </button>
      </>
    )
  }
}

export default App