
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import Dashboard from './pages/Dashboard'
import AuthInitializer from "./components/auth/AuthInitializer";

function App() {


  return (
    <>
    <AuthInitializer />
    <Routes>
    <Route path='/login' element={<Login />} />
    <Route path='/register' element={<Register />} />
    <Route path='/dashboard' element={<Dashboard />} />
    </Routes>
    </>
  )
}

export default App
