import React from 'react'
function About() {
  return (
    <div
  style={{
    minHeight: "100vh",
    padding: "40px",
    textAlign: "center",
    fontFamily: "Arial, sans-serif",
    lineHeight: "1.7",

    backgroundImage: `
      linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),
      url('https://comicbook.com/wp-content/uploads/sites/4/2025/06/Demon-Slayer-Movie-Zenitsu-Infinity-Castle.jpg?resize=300')
    `,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",

    color: "#fff"
  }}
>
      <h1 style={{ fontSize: "42px", marginBottom: "20px" }}>
        About AnimeVerse Store
      </h1>

      <p
        style={{
  maxWidth: "800px",
  margin: "0 auto 40px",
  fontSize: "20px",
   color: "#D4AF37",
  textShadow: "2px 2px 8px rgba(0,0,0,0.8)"
}}

      >
        Welcome to <b>AnimeVerse Store</b> – your one-stop destination for
        premium anime-inspired merchandise. We bring your favorite anime
        characters and worlds to life through high-quality products.
      </p>

      <h2 style={{ fontSize: "32px", marginBottom: "20px" }}>
        What We Sell
      </h2>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          fontSize: "20px",
          marginBottom: "40px"
        }}
      >
        <li>🗡️ Naruto Kunai & Ninja Accessories</li>
        <li>👘 Demon Slayer Dresses & Costumes</li>
        <li>🎒 Anime Themed Bags & Backpacks</li>
        <li>🧥 Hoodies, T-shirts & Streetwear</li>
        <li>🧸 Collectibles & Anime Gifts</li>
      </ul>

      <h2 style={{ fontSize: "32px", marginBottom: "20px" }}>
        Why Choose Us?
      </h2>

      <p style={{ fontSize: "20px", marginBottom: "40px" }}>
        ✔ High-quality materials <br />
        ✔ Affordable prices <br />
        ✔ 100% anime fan-made designs <br />
        ✔ Fast & secure delivery
      </p>

      <p
        style={{
          fontSize: "22px",
          fontWeight: "bold",
          color: "#111"
        }}
      >
        Wear your anime. Live your fandom.
      </p>
    </div>
  )
}

export default About
