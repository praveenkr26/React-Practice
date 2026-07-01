import React from 'react'

const If_else = () => {

  let age = 10;
  let user = '';
  if(age>0){
    user = `You Age: ${age}  - so you are Baby 🙋‍♂️`
  }else if(age>18){
     user = `You Age: ${age} - so You Can Drive 🚓`
  }else if(age>60){
     user =`You Age: ${age} - so stay at home uncle🧓`
  }else if(age>100){
    user = `You Age: ${age} - so 😂😂😂 Are you kiding bro!`
  }else{
        user = `You Age: ${age} - so You Entered valid age`
  }

  return (
    <>
    <h1>If Else loop:</h1>
    <h2>check user can drive or not</h2>
      <mark>{user}</mark>
    </>
  )
}

export default If_else