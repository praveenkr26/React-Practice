import React from 'react'
import { useState } from 'react'

const OnChange = () => {

  const [val,setVal] = useState('')
  console.log(val);
  
  function change(e){
    e.preventDefault()
    // console.log(e.target.value)
  }

  function submitForm(){
    console.log("form submited");
    
  }
  return (
    <div>
      <form action="/">
      <input type="text" value={val} onChange={(e)=>setVal(e.target.value)}/>
      <button onSubmit={submitForm}>submit</button>
      </form>

      <h1 className='val'>{val} </h1>
    </div>
  )
}

export default OnChange