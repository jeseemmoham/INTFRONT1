import React from 'react'
import ReactLogo from '../assets/react.svg'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header style={{ display: "flex", justifyContent: "space-between", border: "2px solid black" ,backgroundColor:"lightyellow"}}>
      <img src={ReactLogo} alt="logo" />

      <nav style={{ display: "flex", gap: "20px" }}>
        <Link to="/" style={{ textDecoration: "none", color: "black" }}>Home</Link>
        <Link to="/About" style={{ textDecoration: "none", color: "black" }}>About</Link>
        <Link to="/Signup" style={{ textDecoration: "none", color: "black" }}>Signup</Link>
        <Link to="/Pro" style={{ textDecoration: "none", color: "black" }}>Products</Link>
        <Link to="/signin" style={{ textDecoration: "none", color: "black" }}>Sigin</Link>
      </nav>
    </header>
  )
}

export default Header
