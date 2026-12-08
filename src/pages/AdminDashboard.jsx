import { useState } from 'react'
import { Link } from 'react-router-dom'

const menu = ['Dashboard', 'Donors', 'Cases', 'Reports']

const initialCases = [
  { id: 1, patient: 'Bilal', group: 'O-', urgency: 'Critical', status: 'Pending' },
  { id: 2, patient: 'Hina', group: 'A+', urgency: 'Urgent', status: 'Pending' },
  { id: 3, patient: 'Usman', group: 'B+', urgency: 'Normal', status: 'Verified' },
  { id: 4, patient: 'Zara', group: 'AB+', urgency: 'Normal', status: 'Completed' },
]

const initialDonors = [
  { id: 1, name: 'Ali Raza', group: 'O+', city: 'Lahore', verified: true },
  { id: 2, name: 'Sara Khan', group: 'A-', city: 'Gujrat', verified: false },
  { id: 3, name: 'Hamza Ahmed', group: 'B+', city: 'Kharian', verified: true },
  { id: 4, name: 'Ayesha Noor', group: 'AB+', city: 'Lahore', verified: false },
]

function AdminDashboard() {
  const [cases, setCases] = useState(initialCases)
  const [donors, setDonors] = useState(initialDonors)  
  const [activeTab, setActiveTab] = useState('Dashboard') 

  const verifyCase = (id) => {
    setCases(cases.map((c) => (c.id === id ? { ...c, status: 'Verified' } : c)))
  }

  const verifyDonor = (id) => {
    setDonors(donors.map((d) => (d.id === id ? { ...d, verified: true } : d)))
  }

  const stats = [
    { id: 1, label: 'Total donors', value: donors.length },
    { id: 2, label: 'Open cases', value: cases.filter((c) => c.status !== 'Completed').length },
    { id: 3, label: 'Pending', value: cases.filter((c) => c.status === 'Pending').length },
    { id: 4, label: 'Completed', value: cases.filter((c) => c.status === 'Completed').length },
  ]

  const renderCasesTable = (list) => (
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
          {list.map((c) => (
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
                  <Link to="/search" className="btn btn-sm" style={{ borderColor: '#A32D2D', color: '#A32D2D' }}>
                    Find donor
                  </Link>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )

  const pendingCases = cases.filter((c) => c.status === 'Pending')

  return (
    <div className="d-md-flex">

      <div className="bg-white p-3 shadow-sm" style={{ minWidth: 220 }}>
        {menu.map((m) => (
          <button
            key={m}
            className="btn d-inline-block d-md-block text-start w-md-100 mb-md-2"
            style={{
              color: activeTab === m ? '#A32D2D' : '#333',
              fontWeight: activeTab === m ? 600 : 400,
            }}
            onClick={() => setActiveTab(m)}
          >
            {m}
          </button>
        ))}
      </div>

      <div className="flex-grow-1 p-4">
        <h2 className="fw-bold mb-4">{activeTab}</h2>

        {activeTab === 'Dashboard' && (
          <>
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
                {pendingCases.length === 0
                  ? <p className="text-muted mb-0">No pending cases. All caught up!</p>
                  : renderCasesTable(pendingCases)}
              </div>
            </div>
          </>
        )}

        {activeTab === 'Donors' && (
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <div className="table-responsive">
                <table className="table align-middle mb-0">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Group</th>
                      <th>City</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {donors.map((d) => (
                      <tr key={d.id}>
                        <td>{d.name}</td>
                        <td>{d.group}</td>
                        <td>{d.city}</td>
                        <td>
                          <span className={d.verified ? 'badge bg-primary' : 'badge bg-warning text-dark'}>
                            {d.verified ? 'Verified' : 'Pending'}
                          </span>
                        </td>
                        <td>
                          {!d.verified && (
                            <button className="btn btn-sm btn-ll" onClick={() => verifyDonor(d.id)}>
                              Verify
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'Cases' && (
          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              {renderCasesTable(cases)}
            </div>
          </div>
        )}

        {activeTab === 'Reports' && (
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-3">Cases by urgency</h5>
                  <p>Critical: <strong>{cases.filter((c) => c.urgency === 'Critical').length}</strong></p>
                  <p>Urgent: <strong>{cases.filter((c) => c.urgency === 'Urgent').length}</strong></p>
                  <p className="mb-0">Normal: <strong>{cases.filter((c) => c.urgency === 'Normal').length}</strong></p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body p-4">
                  <h5 className="fw-bold mb-3">Donors summary</h5>
                  <p>Verified: <strong>{donors.filter((d) => d.verified).length}</strong></p>
                  <p className="mb-0">Waiting for verification: <strong>{donors.filter((d) => !d.verified).length}</strong></p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
export default AdminDashboard