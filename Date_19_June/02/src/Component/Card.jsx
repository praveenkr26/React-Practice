import React from 'react'

 let Cards = {
  backgroundColor:'#f6f6f6',
  width:"350px",
  height:"450px",
  border:"1px solid black",
  padding:'15px',
  margin:'15px',
  display:'flex',
  flexDirection:'column',
  justifyContent:'start',
  gap:'5px',
  flex:1,
 }


 
const Card = (prop) => {
  console.log(prop.img)
  return (
    <div style={Cards}>
      <img src={prop.img} />
      <h1>{prop.name}</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing dolor doloribus possimus obcaecati. Fugit?</p>
      <a href="#">Know More</a>
    </div>
  )
}

export default Card