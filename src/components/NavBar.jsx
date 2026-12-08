import { NavLink } from 'react-router-dom'

function NavBar() {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm sticky-top">
      <div className="container">

        <NavLink
          to="/"
          className="navbar-brand fw-bold d-flex align-items-center gap-2"
          style={{ color: '#A32D2D' }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="#A32D2D">
            <path d="M12 2C12 2 5 10.2 5 15a7 7 0 0 0 14 0C19 10.2 12 2 12 2z" />
          </svg>
          LifeLink
        </NavLink>

        {/* NAYA: hamburger button (sirf mobile par dikhta hai) */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navMenu">
          <div className="ms-auto d-flex flex-column flex-lg-row align-items-lg-center gap-2 gap-lg-3 mt-3 mt-lg-0">
            <NavLink to="/" className="nav-link-ll">Home</NavLink>
            <NavLink to="/LoginPage" className="nav-link-ll">Login</NavLink>
            <NavLink to="/Register" className="nav-link-ll">Register</NavLink>
            <NavLink to="/request" className="btn text-white" style={{ backgroundColor: '#A32D2D' }}>
              Request Blood
            </NavLink>
          </div>
        </div>

      </div>
    </nav>
  )
}
export default NavBar