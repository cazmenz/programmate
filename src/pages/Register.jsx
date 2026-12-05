
import { useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

function Register() {
    const [username, setUsername] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [age, setAge] = useState('')
    const [message, setMessage] = useState('')
    const [messageType, setMessageType] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleRegister(e) {
        e.preventDefault()

        setLoading(true)
        setMessage('')
        setMessageType('')

        try {
            const { data: available, error: usernameError } =
                await supabase.rpc('is_username_available', {
                p_username: username.trim()
                })

            if (usernameError) throw usernameError

            if (!available) {
                setMessage('This username is already taken. Please choose another.')
                setMessageType('error')
                return
            }

            const { data, error } = await supabase.auth.signUp({
                email: email.trim(),
                password,
                options: {
                    data: {
                        username: username.trim(),
                        age: Number(age)
                    }
                }
            })

            if (error) {
                const errorMessage = error.message.toLowerCase()

                if (
                    errorMessage.includes('already registered') ||
                    errorMessage.includes('already exists') ||
                    errorMessage.includes('email_exists')
                ) {
                    setMessage('An account with this email already exists. Please log in instead.')
                    setMessageType('error')
                    return
                }

                throw error
            }

            if (data.user?.identities?.length === 0) {
                setMessage('An account with this email already exists. Please log in instead.')
                setMessageType('error')
                return
            }

            setMessage('Registration successful! Check your email to verify your account.')
            setMessageType('success')

            setUsername('')
            setEmail('')
            setPassword('')
            setAge('')

        } catch (error) {
            console.error('Registration error:', error)

            setMessage(error.message || 'Something went wrong. Please try again.')
            setMessageType('error')

        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='card-login'>
            <h2>CREATE ACCOUNT</h2>

            <form className='login-container' onSubmit={handleRegister}>
                <div className='form-row'>
                    <label>Username</label>
                    <input
                        type="text"
                        placeholder="Choose a username"
                        value={username}
                        onChange={e => setUsername(e.target.value)}
                        required
                    />
                </div>

                <div className='form-row'>
                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        required
                    />
                </div>

                <div className='form-row'>
                    <label>Age</label>
                    <input
                        type="number"
                        placeholder="Enter your age"
                        value={age}
                        onChange={e => setAge(e.target.value)}
                        min="13"
                        required
                    />
                </div>

                <div className='form-row'>
                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Create a password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        minLength={8}
                        required
                    />
                </div>

                <button className='btn-primary' type="submit" disabled={loading}>
                    {loading ? 'Creating account...' : 'Register'}
                </button>
            </form>

            {message && (
                <p
                    role="alert"
                    style={{
                        color: messageType === 'error' ? '#dc2626' : '#16a34a'
                    }}
                >
                {message}
                </p>
            )}
        </div>
    )
}

export default Register