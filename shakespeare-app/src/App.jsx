import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import './App.css'
import PoetInfo from './components/PoetInfo';
import FamousWorks from './components/FamousWorks';
import GlobeTheatre from './components/GlobeTheatre';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <div className="app">
          <h1>William Shakespeare</h1>
          <nav className="navbar">
            <Link to="/info">About Poet</Link>
            <Link to="/works">Famous Works</Link>
            <Link to="/globe">Globe Theatre</Link>
          </nav>

          <Routes>
            <Route path="/info" element={<PoetInfo />} />
            <Route path="/works" element={<FamousWorks />} />
            <Route path="/globe" element={<GlobeTheatre />} />
          </Routes>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App
