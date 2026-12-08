import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <div className="container py-5 text-center">
      <h1 className="display-1 fw-bold" style={{ color: '#A32D2D' }}>404</h1>
      <h4 className="mb-3">Page not found</h4>
      <p className="text-muted mb-4">The page you are looking for does not exist.</p>
      <Link to="/" className="btn text-white" style={{ backgroundColor: '#A32D2D' }}>
        Go back home
      </Link>
    </div>
  )
}
export default NotFound