import React from 'react'
import {useState} from 'react'
function Counter() {
   const [first,setFirst]=useState(0)
   const [name,setName]=useState("Mohamed")
   const [product,setProduct]=useState([])
   function handleCount(){
    setFirst(first=>first+1)
   }
function handle(){
    setName("Jeseem")
}
fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => setProduct(data));

  return (
    <>
      <button onClick={handleCount}  style={{marginTop:"10px",alignItems:"center"}}>count {first}</button>
      <p onMouseOver={handle}>{name}</p>
    </>
  )
}

export default Counter
