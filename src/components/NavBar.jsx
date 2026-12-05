import { NavLink } from "react-router-dom";

function NavBar(){
    return (
            <nav className="navbar bg-white shadow-sm">
  <div className="container">

    <a className="navbar-brand fw-bold" href="#" style={{ color: '#A32D2D' }}>
      LifeLink
    </a>

    <div>
       <NavLink to="/" className="nav-link-ll me-3">Home</NavLink>
       <NavLink to="/LoginPage" className="nav-link-ll me-3">Login</NavLink>
       <NavLink to="/Register" className="nav-link-ll me-3">Register</NavLink>
       <NavLink to="/request" className="btn text-white" style={{ backgroundColor: '#A32D2D' }}>
  Request Blood
</NavLink>
    </div>

  </div>
</nav>
    )

}
export default NavBar;