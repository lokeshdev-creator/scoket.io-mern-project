import { useState } from 'react'
import './App.css'
import {Route, BrowserRouter,Routes} from 'react-router-dom'
import LandingPage from './pages/landing'
function App() {
  return (
    <>
    <BrowserRouter>
      <Routes>
        {/* <Route path='/home' element=/> */}
        <Route path='/' element={<LandingPage/>}/>
      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
