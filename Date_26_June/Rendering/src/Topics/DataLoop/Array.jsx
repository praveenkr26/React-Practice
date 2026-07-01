import React from 'react'

const Array = () => {
  
  const list = ['Praveen','Suraj','Gautam','Golu']

  return (
    <>
    <h1>Loop on <span>Array</span></h1>
   <ul>
   {list.map((name)=>{
    return <li>{name} </li>
   })}
    </ul>
    <hr />
    </>
  )
}

export default Array