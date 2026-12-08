import { useState } from 'react' // NAYA

const donors = [
  { id: 1, name: 'Ali Raza', group: 'O+', city: 'Lahore', available: true },
  { id: 2, name: 'Sara Khan', group: 'A-', city: 'Gujrat', available: false },
  { id: 3, name: 'Hamza Ahmed', group: 'B+', city: 'Kharian', available: true },
  { id: 4, name: 'Ayesha Noor', group: 'AB+', city: 'Lahore', available: true },
]

const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'] // NAYA

function SearchDonors() {
  const [selectedGroup, setSelectedGroup] = useState('')
  const [city, setCity] = useState('')
  const [selectedDonor, setSelectedDonor] = useState(null)

  const filteredDonors = donors.filter((d) => {
    const groupMatch = selectedGroup === '' || d.group === selectedGroup
    const cityMatch = d.city.toLowerCase().includes(city.toLowerCase())
    return groupMatch && cityMatch
  })

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Search donors</h2>

      <div className="mb-3">
        {bloodGroups.map((g) => (
          <button
            key={g}
            type="button"
            className={selectedGroup === g ? 'btn text-white rounded-pill me-2 mb-2' : 'btn rounded-pill me-2 mb-2'}
            style={selectedGroup === g ? { backgroundColor: "#A32D2D" } : { borderColor: "#A32D2D", color: "#A32D2D" }}
            onClick={() => setSelectedGroup(selectedGroup === g ? '' : g)}
          >
            {g}
          </button>
        ))}
      </div>

      <input
        type="text"
        className="form-control mb-4"
        style={{ maxWidth: 300 }}
        placeholder="Search by city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      {filteredDonors.length === 0 && (
        <div className="text-center text-muted py-5">
          <h5>No donors found</h5>
          <p>Try a different blood group or city.</p>
        </div>
      )}

      <div className="row g-4">
        {filteredDonors.map((d) => (
          <div className="col-md-6 col-lg-3" key={d.id}>
            <div className="card border-0 shadow-sm rounded-4 h-100">
              <div className="card-body p-4">
                <div
                  className="d-flex align-items-center justify-content-center rounded-circle fw-bold mb-3"
                  style={{ width: 52, height: 52, background: '#fbe0e0', color: '#A32D2D' }}
                >
                  {d.group}
                </div>
                <h5 className="fw-bold mb-1">{d.name}</h5>
                <p className="text-muted small mb-2">{d.city}</p>
                <span className={d.available ? 'badge bg-success mb-3' : 'badge bg-warning text-dark mb-3'}>
                  {d.available ? 'Available' : 'Busy'}
                </span>
                <button type="button"
                 className="btn request-contact-btn w-100"
                 onClick={() => setSelectedDonor(d)}
                 >
                  Request contact
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {selectedDonor && (
  <div
    className="modal d-block"
    style={{ background: 'rgba(0,0,0,0.5)' }}
  >
    <div className="modal-dialog modal-dialog-centered">
      <div className="modal-content rounded-4 border-0">
        <div className="modal-body text-center p-4">
          <h5 className="fw-bold mb-2">Request sent!</h5>
          <p className="text-muted">
            Your request has been sent to {selectedDonor.name} ({selectedDonor.group}, {selectedDonor.city}).
            The Blood Society will connect you shortly.
          </p>
          <button
            className="btn text-white"
            style={{ backgroundColor: '#A32D2D' }}
            onClick={() => setSelectedDonor(null)}
          >
            OK
          </button>
        </div>
      </div>
    </div>
  </div>
)}
    </div>
  )
}
export default SearchDonors