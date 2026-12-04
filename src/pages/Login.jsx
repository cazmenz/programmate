import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')

    async function handleLogin(e) {
        e.preventDefault()
        setMessage('')

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password
        })

        if (error) {
            setMessage(error.message)
        } else {
            window.location.href = '/dashboard'
        }
    }

    return (
        <div>
            <h1>Welcome back</h1>

            <form onSubmit={handleLogin}>
                <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                />

                <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                />

                <button type="submit">Log in</button>
            </form>

            {message && <p>{message}</p>}
        </div>
    )
}

export default Login