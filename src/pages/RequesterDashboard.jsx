import { Link } from 'react-router-dom'

const requests = [
  { id: 1, group: 'O-', hospital: 'Services Hospital', urgency: 'Critical', status: 'Pending' },
  { id: 2, group: 'A+', hospital: 'Jinnah Hospital', urgency: 'Urgent', status: 'Verified' },
  { id: 3, group: 'B+', hospital: 'DHQ Hospital', urgency: 'Normal', status: 'Completed' },
]

function RequesterDashboard() {
  return (
    <div className="container py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold mb-0">My requests</h2>
        <Link to="/request" className="btn text-white" style={{ backgroundColor: '#A32D2D' }}>
          + New request
        </Link>
      </div>

      {requests.length === 0 && (
        <p className="text-muted">You have no requests yet.</p>
      )}

      <div className="card border-0 shadow-sm rounded-4">
        <div className="card-body p-4">
          <div className="table-responsive">
            <table className="table align-middle mb-0">
              <thead>
                <tr>
                  <th>Blood group</th>
                  <th>Hospital</th>
                  <th>Urgency</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((r) => (
                  <tr key={r.id}>
                    <td>{r.group}</td>
                    <td>{r.hospital}</td>
                    <td>
                      <span className={
                        r.urgency === 'Critical' ? 'badge bg-danger'
                        : r.urgency === 'Urgent' ? 'badge bg-warning text-dark'
                        : 'badge bg-secondary'
                      }>
                        {r.urgency}
                      </span>
                    </td>
                    <td>
                      <span className={
                        r.status === 'Pending' ? 'badge bg-warning text-dark'
                        : r.status === 'Verified' ? 'badge bg-primary'
                        : 'badge bg-success'
                      }>
                        {r.status}
                      </span>
                    </td>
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
export default RequesterDashboard