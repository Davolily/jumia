import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import MensShop from './pages/MensShop'
import WomensShop from './pages/WomensShop'
import ElectronicsShop from './pages/ElectronicsShop'
import HomeLivingShop from './pages/HomeLivingShop'
import SalesShop from './pages/SalesShop'

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/men" element={<MensShop />} />
          <Route path="/women" element={<WomensShop />} />
          <Route path="/electronics" element={<ElectronicsShop />} />
          <Route path="/home-living" element={<HomeLivingShop />} />
          <Route path="/sale" element={<SalesShop />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
