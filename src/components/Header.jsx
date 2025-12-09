import React from 'react'
import ReactLogo from '../assets/react.svg'
function Header() {
  return (
    <>
      <header style={{display:"flex", justifyContent:"space-between",border:"2px solid black"}}>
        <img src={ReactLogo} alt="logo" />
      <nav style={{ display: "flex", gap: "20px" }}>
  <a href="#" style={{ textDecoration: "none" }}>Home</a>
  <a href="#" style={{ textDecoration: "none" }}>About</a>
  <a href="#" style={{ textDecoration: "none" }}>Movies</a>
  <a href="#" style={{ textDecoration: "none" }}>Contact</a>
</nav>


      </header>
    </>
  )
}

export default Header
