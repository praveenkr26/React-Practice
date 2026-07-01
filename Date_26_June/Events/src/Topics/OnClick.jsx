import React from 'react'

const OnClick = () => {
 function greet(name = 'Guest'){
   return alert(name)
 }

  return (
    <>
        <button onClick={greet}>click</button>
        <button onClick={()=>{greet("praveen")}}>click</button>
</>
  )
}

export default OnClick