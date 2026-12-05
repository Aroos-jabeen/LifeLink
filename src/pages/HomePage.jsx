import { Link } from 'react-router-dom'
const steps = [
  { title: '1. Register', text: 'Create a donor or requester account.' },
  { title: '2. Request', text: 'Post blood group, hospital and urgency.' },
  { title: '3. Get connected', text: 'Admin verifies and links you to a donor.' },
]

function HomePage() {
  return (
    <>
      <section className="bg-white text-center py-5">
        <div className="container py-4">
          <h1 className="display-5 fw-bold mb-3">
            Find a blood donor, when every minute counts
          </h1>
          <p className="text-muted mb-4">
            Verified student donors, connected by the Blood Society.
          </p>
          <Link to="/search" className="btn text-white btn-lg me-2" style={{backgroundColor:"#A32D2D"}}>Find a Donor</Link>
          <Link to="/Register" className="btn btn-lg request-contact-btn become-donor-btn">Become a Donor</Link>
        </div>
      </section>
      <section className="py-4 text-white" style={{ background: '#A32D2D' }}>
  <div className="container">
    <div className="row text-center">
      <div className="col-md-4">
        <h2 className="fw-bold">120+</h2>
        <p className="mb-0">Verified donors</p>
      </div>
      <div className="col-md-4">
        <h2 className="fw-bold">85</h2>
        <p className="mb-0">Cases handled</p>
      </div>
      <div className="col-md-4">
        <h2 className="fw-bold">8</h2>
        <p className="mb-0">Blood groups</p>
      </div>
    </div>
  </div>
</section>
<section className="py-5">
  <div className="container">
    <h2 className="text-center fw-bold mb-4">How it works</h2>
    <div className="row g-4">
      {steps.map((s) => (
        <div className="col-md-4" key={s.title}>
          <div className="card h-100 border-0 shadow-sm rounded-4">
            <div className="card-body p-4">
              <h5 className="fw-bold">{s.title}</h5>
              <p className="text-muted mb-0">{s.text}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>
    </>
  )
}
export default HomePage