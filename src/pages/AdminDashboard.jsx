import { useState } from "react";
import { Link } from "react-router-dom";

const stats = [
  { id: 1, label: 'Total donors', value: 120 },
  { id: 2, label: 'Open cases', value: 9 },
  { id: 3, label: 'Pending', value: 4 },
  { id: 4, label: 'Completed', value: 76 },
]

const menu = ['Dashboard', 'Donors', 'Cases', 'Reports']
const initialCases = [
  { id: 1, patient: 'Bilal', group: 'O-', urgency: 'Critical', status: 'Pending' },
  { id: 2, patient: 'Hina', group: 'A+', urgency: 'Urgent', status: 'Pending' },
  { id: 3, patient: 'Usman', group: 'B+', urgency: 'Normal', status: 'Verified' },
  { id: 4, patient: 'Zara', group: 'AB+', urgency: 'Normal', status: 'Completed' },
]

function AdminDashboard() {
    const [cases, setCases] = useState(initialCases)

const verifyCase = (id) => {
  setCases(
    cases.map((c) => (c.id === id ? { ...c, status: 'Verified' } : c))
  )
}
  return (
    <div className="d-flex">

      <div className="bg-white p-4 shadow-sm" style={{ width: 220, minHeight: '80vh' }}>
        {menu.map((m) => (
          <p
            key={m}
            className="mb-3"
            style={{ color: m === 'Dashboard' ? '#A32D2D' : '#333', fontWeight: m === 'Dashboard' ? 600 : 400 }}
          >
            {m}
          </p>
        ))}
      </div>

      <div className="flex-grow-1 p-4">
        <h2 className="fw-bold mb-4">Admin dashboard</h2>

        <div className="row g-4 mb-4">
          {stats.map((s) => (
            <div className="col-6 col-lg-3" key={s.id}>
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body p-4">
                  <p className="text-muted mb-1">{s.label}</p>
                  <h2 className="fw-bold mb-0">{s.value}</h2>
                </div>
              </div>
            </div>
          ))}
        </div>

<div className="card border-0 shadow-sm rounded-4">
  <div className="card-body p-4">
    <h5 className="fw-bold mb-3">Cases to verify</h5>
    <div className="table-responsive">
      <table className="table align-middle mb-0">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Group</th>
            <th>Urgency</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cases.map((c) => (
            <tr key={c.id}>
              <td>{c.patient}</td>
              <td>{c.group}</td>
              <td>
                <span className={
                  c.urgency === 'Critical' ? 'badge bg-danger'
                  : c.urgency === 'Urgent' ? 'badge bg-warning text-dark'
                  : 'badge bg-secondary'
                }>
                  {c.urgency}
                </span>
              </td>
              <td>
                <span className={
                  c.status === 'Pending' ? 'badge bg-warning text-dark'
                  : c.status === 'Verified' ? 'badge bg-primary'
                  : 'badge bg-success'
                }>
                  {c.status}
                </span>
              </td>
              <td>
                {c.status === 'Pending' && (
                  <button className="btn btn-sm btn-ll" onClick={() => verifyCase(c.id)}>
                    Verify
                  </button>
                )}
                {c.status === 'Verified' && (
                  <Link to="/search" className="btn btn-sm" style={{borderColor:"#A32D2D" , color:"#A32D2D"}}>
                    Find donor
                  </Link>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</div>      </div>
    </div>
  )
}
export default AdminDashboard