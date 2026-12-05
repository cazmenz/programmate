import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')

    async function handleLogin(e) {
        e.preventDefault()
        setMessage('')

        const { data, error } = await supabase.auth.signInWithPassword({
            email,
            password
        })

        if (error) {
            setMessage(error.message)
        } else {
            console.log('Logged in:', data.user)
            console.log('Session token:', data.session.access_token)
            window.location.href = '/dashboard'
        }
    }

    return (
        <div className='card-login'>
            <h2>LOGIN</h2>

            <form className='login-container' onSubmit={handleLogin}>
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

                <button className='btn-primary' type="submit">Log in</button>
            </form>

            {message && <p>{message}</p>}
        </div>
    )
}

export default Login