import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']

function Register() {
  const [role, setRole] = useState('donor')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')       
  const [password, setPassword] = useState('') 
  const [bloodGroup, setBloodGroup] = useState('')
  const [city, setCity] = useState('')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate = useNavigate()

  const handlePhone = (e) => {
    let digits = e.target.value.replace(/\D/g, '')
    digits = digits.slice(0, 11)

    if (digits.length > 4) {
      digits = digits.slice(0, 4) + '-' + digits.slice(4)
    }

    setPhone(digits)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (name === '') {
      setError('Please enter your full name')
      return
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    if (bloodGroup === '') {
      setError('Please select your blood group')
      return
    }
    if (city === '') {
      setError('Please enter your city')
      return
    }
    if (phone.length !== 12) {
      setError('Enter a valid phone number (0300-1234567)')
      return
    }
    if (phone.startsWith('03') === false) {
      setError('Phone number should start with 03')
      return
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role, name, email, password, bloodGroup, city, phone }),
      })
      const data = await response.json()

      if (!response.ok) {
        setError(data.message)
        return
      }

      setError('')
      setSuccess('Account created successfully! Redirecting to login...')
      setTimeout(() => {
        navigate('/LoginPage')
      }, 1500)
    } catch {
      setError('Cannot connect to server. Is the backend running?')
    }
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card border-0 shadow-sm rounded-4 p-4">
            <h3 className="fw-bold mb-4">Register</h3>

            <div className="mb-3">
              <button
                type="button"
                className={role === 'donor' ? 'btn text-white me-2 ' : 'btn me-3'}
                style={role === 'donor' ? { backgroundColor: '#A32D2D' } : { borderColor: '#A32D2D', color: '#A32D2D' }}
                onClick={() => setRole('donor')}
              >
                Donor
              </button>
              <button
                type="button"
                className={role === 'requester' ? 'btn text-white' : 'btn me-3'}
                style={role === 'requester' ? { backgroundColor: '#A32D2D' } : { borderColor: '#A32D2D', color: '#A32D2D' }}
                onClick={() => setRole('requester')}
              >
                Requester
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Full name</label>
                <input
                  type="text"
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="abc@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Blood group</label>
                <select className="form-select" value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)}>
                  <option value="">Select blood group</option>
                  {bloodGroups.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">City</label>
                <input
                  type="text"
                  className="form-control"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Phone</label>
                <input
                  type="tel"
                  placeholder="0300-1234567"
                  maxLength={12}
                  minLength={12}
                  className="form-control"
                  value={phone}
                  onChange={handlePhone}
                />
              </div>

              {error && <p className="text-danger small">{error}</p>}
              {success && <div className="alert alert-success py-2">{success}</div>}

              <button type="submit" className="btn text-white w-100" style={{ backgroundColor: '#A32D2D' }}>
                Create account
              </button>
              <p className="text-center small mt-3 mb-0">Already registered? <Link to="/LoginPage" style={{ color: '#A32D2D' }}>Login</Link></p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Register