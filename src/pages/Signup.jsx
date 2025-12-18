import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Signup() {
  const [username, setusername] = useState('')
  const [email, setemail] = useState('')
  const [password, setpassword] = useState('')

  const navigate = useNavigate()

  async function handlesubmit(e) {
    e.preventDefault()

    let data = { username, email, password }

    let finalres = await fetch('https://intback-t5vc.onrender.com/signup', {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    })

    let result = await finalres.json()
    alert(result.msg)

    if (finalres.ok) {
      setusername('')
      setemail('')
      setpassword('')
      navigate('/signin')
    }
  }

  return (
    <div
  style={{
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh"

    /* LIGHT SKIN COLOR BACKGROUND */
    
  }}
>

      {/* BOX START */}
     <div
  style={{
    width: "350px",
    padding: "30px",
    borderRadius: "12px",
    textAlign: "center",

    /* BACKGROUND IMAGE */
    backgroundImage:
      "url('https://static0.gamerantimages.com/wordpress/wp-content/uploads/2025/03/cha-hae-in-featured-image.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",

    /* OVERLAY EFFECT */
    backgroundColor: "rgba(0,0,0,0.6)",
    backgroundBlendMode: "overlay",

    boxShadow: "0 4px 15px rgba(0,0,0,0.5)",
    color: "gold",
    border: "1px solid gold"
  }}
>

        <h2>Registration Form</h2>

        <form onSubmit={handlesubmit}>
          <div>
            <label>Username</label><br />
            <input
              type="text"
              value={username}
              onChange={(e) => setusername(e.target.value)}
              required
              style={{ width: "80%", padding: "8px", marginTop: "5px" }}
            />
          </div>

          <div style={{ marginTop: "15px" }}>
            <label>Email</label><br />
            <input
              type="email"
              value={email}
              onChange={(e) => setemail(e.target.value)}
              required
              style={{ width: "80%", padding: "8px", marginTop: "5px" }}
            />
          </div>

          <div style={{ marginTop: "15px" }}>
            <label>Password</label><br />
            <input
              type="password"
              value={password}
              onChange={(e) => setpassword(e.target.value)}
              required
              style={{ width: "80%", padding: "8px", marginTop: "5px" }}
            />
          </div>

          <button
            style={{
              backgroundColor: "skyblue",
              marginTop: "20px",
              padding: "10px",
              width: "50%",
              border: "none",
              cursor: "pointer"
            }}
            type="submit"
          >
            Register
          </button>
        </form>

        <p style={{ marginTop: "15px" }}>
          Already have an account?{" "}
          <Link to="/signin" style={{ textDecoration: "none", color: "blue" }}>
            Sign in
          </Link>
        </p>
      </div>
      {/* BOX END */}
    </div>
  )
}

export default Signup
