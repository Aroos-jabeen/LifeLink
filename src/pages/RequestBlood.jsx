import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-']
const urgencyLevels = ['Normal', 'Urgent', 'Critical']

function RequestBlood() {
  const [bloodGroup, setBloodGroup] = useState('')
  const [units, setUnits] = useState('')
  const [hospital, setHospital] = useState('')
  const [city, setCity] = useState('')
  const [urgency, setUrgency] = useState('Normal')
  const [phone, setPhone] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const navigate=useNavigate();

  const handlePhoneChange = (e) => {
    let digits = e.target.value.replace(/\D/g, '')
    digits = digits.slice(0, 11)

    if (digits.length > 4) {
      digits = digits.slice(0, 4) + '-' + digits.slice(4)
    }

    setPhone(digits)
  }
  const handleUnitsChange=(e)=>{
    const value = e.target.value;
    if(value>0 && value <=10){
      setUnits(value)
    }else{
      setUnits('')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (bloodGroup === '') {
      setError('Please select your blood group')
      return
    }
    if (units === '') {
      setError('Please enter the number of units needed')
      return
    }
    if (hospital === '') {
      setError('Please enter the hospital name')
      return
    }
    if (city === '') {
      setError('Please enter the city')
      return
    }
    if (phone === '') {
      setError('Please enter your phone number')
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
    setError('')
    setSuccess('Request submitted successfully! Redirecting...')
    setTimeout(() => {
  navigate('/RequesterDashboard')
}, 2000)
  }

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card border-0 shadow-sm rounded-4 p-4">
            <h3 className="fw-bold mb-4">Request blood</h3>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Blood group</label>
                <select
                  className="form-select"
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                >
                  <option value="">Select blood group</option>
                  {bloodGroups.map((g) => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </select>
              </div>

              <div className="mb-3">
                <label className="form-label">Units needed</label>
                <input
                  type="number"
                  className="form-control"
                  value={units}
                  onChange={handleUnitsChange}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Hospital</label>
                <input
                  type="text"
                  className="form-control"
                  value={hospital}
                  onChange={(e) => setHospital(e.target.value)}
                />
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
                <label className="form-label d-block">Urgency</label>
                {urgencyLevels.map((level) => (
                  <button
                    key={level}
                    type="button"
                    className={urgency === level ? 'btn text-white me-2' : 'btn me-2'}
                    style={urgency === level ? { backgroundColor: '#A32D2D' } : {borderColor: '#A32D2D', color: '#A32D2D'}}
                    onClick={() => setUrgency(level)}
                  >
                    {level}
                  </button>
                ))}
              </div>

                  <div className="mb-3">
                <label className="form-label">Phone Number</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="0300-1234567"
                  maxLength={12}
                  minLength={12}
                  value={phone}
                  onChange={handlePhoneChange}
                />
              </div>
              {error && <p className="text-danger small">{error}</p>}
              {success && <div className="alert alert-success py-2">{success}</div>}
              <button type="submit" className="btn text-white w-100" style={{ backgroundColor: '#A32D2D' }}>Submit request</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
export default RequestBlood