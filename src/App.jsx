import { Routes, Route } from "react-router-dom"
import Navbar from "./components/NavBar"  
import HomePage from "./pages/HomePage"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Footer from "./components/Footer"
import RequestBlood from "./pages/RequestBlood"
import SearchDonor from "./pages/SearchDonor"
import DonorDashboard from "./pages/DonorDashboard"
import AdminDashboard from "./pages/AdminDashboard"
import RequesterDashboard from "./pages/RequesterDashboard"
import NotFound from "./pages/NotFound"

function App(){
  return (
    <div className="app-shell">
    <Navbar/>
    <main className="app-content">
      <Routes>
        <Route path="/" element={<HomePage />}  />
        <Route path="/LoginPage" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/request" element={<RequestBlood/>} />
        <Route path="/search" element={<SearchDonor/>}/>
        <Route path="/donor" element={<DonorDashboard/>}/>
        <Route path="/admin" element={<AdminDashboard/>}/>
        <Route path="/requester" element={<RequesterDashboard/>}/>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
    <Footer/>
    </div>
  )
}

export default App