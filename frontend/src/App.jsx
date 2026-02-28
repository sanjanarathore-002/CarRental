import React from 'react'
import Home from './Pages/Home'
import Cars from './Pages/Cars'
import Contact from './Pages/Contanct.jsx'
import { Route, Routes } from 'react-router-dom'
import Page from './Pages/Page.jsx'

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Page />} />
      <Route path="/home" element={<Home />} />
      <Route path="/cars" element={<Cars />} />
      <Route path="/contact" element={<Contact />} />
    </Routes>
  )
}

export default App