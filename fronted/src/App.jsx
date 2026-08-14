import { useState } from 'react'
import './App.css'
import {Route, BrowserRouter,Routes} from 'react-router-dom'
import LandingPage from './pages/landing'
import Authentication from './pages/authentication'
import { AuthProvider } from './contexts/authcontext'

function App() {
  return (
    <>
    
    <BrowserRouter>
        <AuthProvider>
      <Routes>
        <Route path='/' element={<LandingPage/>}/>
        <Route path='/auth' element={<Authentication/>}/>
      </Routes>
      </AuthProvider>
    </BrowserRouter>
    
    </>
  )
}

export default App
