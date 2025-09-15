import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import PasswordGenerator from './pages/PasswordGenerator'
import PrivacyAbout from './pages/PrivacyAbout'

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<PasswordGenerator />} />
          <Route path="/privacy-about" element={<PrivacyAbout />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App