import React from 'react'

function Card(props) {
  return (
    <>
    <div style={{border:"1px solid black"}}>
      <img src={props.image} alt="" style={{width:"400px",height:"400px", alignContent:"center"}} />
      <p>Movie:{props.movie}</p>
      <p>rating:{props.rating}</p>
      </div>
    </>
  )
}
export default Card
