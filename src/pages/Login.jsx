import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
function Login() {
  const [Password,setPassWord] = useState('');
  const [email,setEmail]=useState('');
  const[error,setError]=useState('');
  const navigate=useNavigate();
 const handleSubmit=(e)=>{
  e.preventDefault()
  if(Password==''){
    setError("Please Enter Your PassWord")
    return
  }
  setError('')
  console.log("Login OK!",Password,email)
  navigate('/donor')

  //temporary admin email and password check
  if(Password==='admin' && email ==='admin@gmail.com'){
    navigate('/admin')
  }
  //temporary donor email and password check
  if(Password==='donor' && email ==='donor@gmail.com'){
    navigate('/donor')
  }
  //temporary requester email and password check
  if(Password==='requester' && email ==='requester@gmail.com'){
    navigate('/requester')
  }
 }
 
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card border-0 shadow-sm rounded-4 p-4">
            <h3 className="fw-bold mb-4">Login</h3>

            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                 type="email" 
                 className="form-control"
                 placeholder="abc@gmail.com" 
                 value={email}
                 onChange={(e)=>setEmail(e.target.value)}
                 />
              </div>

              <div className="mb-3">
                <label className="form-label">Password</label>
                <input type="password"
                 className="form-control"
                 value={Password}
                 onChange={(e)=>setPassWord(e.target.value)}
                 />
                {error && <p className="text-danger small">{error}</p>}
              </div>

              <button type="submit" className="btn text-white w-100" style={{backgroundColor:"#A32D2D"}}>Login</button>
              <p className="text-center small mt-3 mb-0">Don't have an account? <Link to="/Register" style={{ color: '#A32D2D' }}>Register</Link></p>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Login