import React from 'react'

const TrueFalse = () => {

  let LogedIn = true;
  return (
        <>
        {LogedIn ?
        <h1 className='Logo'>Home Page</h1>
        : <button className='Logo'>Log out</button> }
        </>
  )
}

export default TrueFalse