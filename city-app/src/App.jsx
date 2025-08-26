import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import CityInfo from './components/CityInfo';
import FamousPlace from './components/FamousPlace';
import OtherPlaces from './components/OtherPlaces';
import Gallery from './components/Gallery';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <div className='app'>
          <h1>Discover Kyiv</h1>
          <nav className='navbar'>
            <Link to="/info">About City</Link>
            <Link to="/famous">Famous Place</Link>
            <Link to="/other">Other Places</Link>
            <Link to="/gallery">Gallery</Link>
          </nav>
          <Routes>
            <Route path='/info' element={<CityInfo/>}/>
            <Route path='/famous' element={<FamousPlace/>}/>
            <Route path='/other' element={<OtherPlaces/>}/>
            <Route path='/gallery' element={<Gallery/>}/>
          </Routes>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App
