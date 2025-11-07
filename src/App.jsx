import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import LandingPage from './components/LandingPage'
import QuotationForm from './components/QuotationForm'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/cotizacion" element={<QuotationForm />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>&copy; {new Date().getFullYear()} Construcciones Trujillo y Acabados S.A.S. - Todos los derechos reservados</p>
        </footer>
      </div>
    </Router>
  )
}

export default App
