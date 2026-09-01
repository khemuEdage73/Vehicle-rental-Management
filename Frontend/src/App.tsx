
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import Dashboard from './pages/Dashboard'
import AuthInitializer from "./components/auth/AuthInitializer";
import Vehicles from './pages/vehicles/Vehicles'
import CustomerLayout from './components/Layout/CustomerLayout'
import VehicleDetailsPage from './pages/vehicles/VehicleDetailsPage'


function App() {


  return (
    <>
    <AuthInitializer />
    <Routes>
    <Route path='/login' element={<Login />} />
    <Route path='/register' element={<Register />} />

   
    <Route element={<CustomerLayout />}>
    <Route path='/dashboard' element={<Dashboard />} />
    <Route path="/vehicles" element={<Vehicles />} />
    <Route path="/vehicles/:id" element={<VehicleDetailsPage />} />
    </Route>
    
    </Routes>
    </>
  )
}

export default App
