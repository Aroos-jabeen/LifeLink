import { useState } from 'react'
const history = [
  { id: 1, date: '12 Aug 2026', hospital: 'Services Hospital', status: 'Completed' },
  { id: 2, date: '03 Feb 2026', hospital: 'Jinnah Hospital', status: 'Completed' },
  { id: 3, date: '20 Sep 2025', hospital: 'DHQ Hospital', status: 'Completed' },
]

function DonorDashboard() {
  const [available, setAvailable] = useState(true)

  const lastDonation = '2026-12-01'
  const daysPassed = Math.floor(
    (new Date() - new Date(lastDonation)) / (1000 * 60 * 60 * 24)
  )

  const eligible = daysPassed >= 90
  const displayDate = new Date(lastDonation).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Welcome, Ali</h2>

      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <p className="text-muted mb-2">Availability</p>
              <span className={available ? 'badge bg-success mb-3' : 'badge bg-secondary mb-3'}>
                {available ? 'Available' : 'Not available'}
              </span>
              <div>
                <button
                  className="btn btn-sm request-contact-btn"
                  onClick={() => setAvailable(!available)}
                >
                  {available ? 'Mark as busy' : 'Mark as available'}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <p className="text-muted mb-2">Last Donation</p>
              <h5 className="fw-bold mb-0">{displayDate}</h5>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm rounded-4 h-100">
            <div className="card-body p-4">
              <p className="text-muted mb-2">Eligibility</p>
              <span className={eligible ? 'badge bg-success mb-2' : 'badge bg-warning text-dark mb-2'}>
                {eligible ? 'Eligible' : 'Not eligible yet'}
              </span>
              {!eligible && (
                <p className="small text-muted mb-0">
                  You can donate again in {90 - daysPassed} days
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="card border-0 shadow-sm rounded-4">
  <div className="card-body p-4">
    <h5 className="fw-bold mb-3">Donation history</h5>

    <div className="table-responsive">
      <table className="table align-middle mb-0">
        <thead>
          <tr>
            <th>Date</th>
            <th>Hospital</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {history.map((h) => (
            <tr key={h.id}>
              <td>{h.date}</td>
              <td>{h.hospital}</td>
              <td><span className="badge bg-success">{h.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</div>
    </div>
  )
}
export default DonorDashboard