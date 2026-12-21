import { useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { digitsOnly } from '../utils.js'

export default function Login() {
  const { user, login } = useAuth()
  const from = useLocation().state?.from || '/'
  const [email, setEmail] = useState('')
  const [mobile, setMobile] = useState('')
  const [code, setCode] = useState('')
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')

  if (user) return <Navigate to={from} replace />

  const submit = (e) => {
    e.preventDefault()
    setError('')
    if (!code) {
      if (!/^\S+@\S+\.\S+$/.test(email)) return setError('Enter a valid email.')
      if (!/^[6-9]\d{9}$/.test(mobile)) return setError('Enter a valid 10-digit number.')
      return setCode(String(Math.floor(1000 + Math.random() * 9000)))
    }
    if (otp !== code) return setError('Wrong code. Try again.')
    login({ name: email.split('@')[0], mobile })
  }

  return (
    <div className="auth">
      <form className="form summary" onSubmit={submit} noValidate>
        <h1>🛡️ {code ? 'Verification Code' : 'OTP Verification'}</h1>
        {!code ? (
          <>
            <input type="email" placeholder="you@example.com" aria-label="Email"
              value={email} onChange={(e) => setEmail(e.target.value)} />
            <input inputMode="numeric" placeholder="10-digit phone number" aria-label="Phone"
              value={mobile} onChange={(e) => setMobile(digitsOnly(e.target.value, 10))} />
          </>
        ) : (
          <>
            <p className="muted">Demo only, no email is sent. Your code is <b>{code}</b></p>
            <input inputMode="numeric" placeholder="4-digit code" aria-label="Code" autoFocus
              value={otp} onChange={(e) => setOtp(digitsOnly(e.target.value, 4))} />
          </>
        )}
        {error && <small className="error" role="alert">{error}</small>}
        <button className="btn wide">{code ? 'Confirm' : 'Continue'}</button>
      </form>
    </div>
  )
}