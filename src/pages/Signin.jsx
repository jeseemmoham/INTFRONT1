import React, { useState } from 'react'

function Sigin() {
  const [email, setemail] = useState('')
  const [password, setpassword] = useState('')

  async function handlesubmit(e) {
    e.preventDefault()

    let data = { email, password }

    let res = await fetch('https://intback-t5vc.onrender.com/signin', {
      method: 'POST',
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    })

    let result = await res.json()

    if (result.token) {
      localStorage.setItem("token", result.token)   // 🔐 STORE TOKEN
      alert("Login successful")
    } else {
      alert(result.msg)
    }
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h2>Sign In</h2>

      <form onSubmit={handlesubmit}>
        <div>
          <label>Email</label><br />
          <input
            type="text"
            value={email}
            onChange={(e) => setemail(e.target.value)}
          />
        </div>

        <div>
          <label>Password</label><br />
          <input
            type="password"
            value={password}
            onChange={(e) => setpassword(e.target.value)}
          />
        </div><br />

        <button type="submit" style={{ backgroundColor: "lightgreen" }}>
          Login
        </button>
      </form>
    </div>
  )
}

export default Sigin
