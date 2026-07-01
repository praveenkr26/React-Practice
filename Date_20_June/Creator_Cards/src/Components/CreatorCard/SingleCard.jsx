import React from 'react'
import './CardModules.css'
import verify from './verify.png'

const SingleCard = ({data}) => {

  console.log(data.image)
  return (
  <div className="card">
  <div className="imageBox">
    <img
      src={data.image}
    />
  </div>

  <div className="content">
    <h2>
      {data.name} <span><img src={verify} alt="" /></span>
    </h2>

    <p>
      I'm a Brand Designer who focuses on clarity & emotional connection.
    </p>

    <div className="stats">
      <div>
        <h3>⭐ {data.rating}</h3>
        <span>Rating</span>
      </div>

      <div>
        <h3>{data.earn}</h3>
        <span>Earned</span>
      </div>

      <div>
        <h3>{data.rate}</h3>
        <span>Rate</span>
      </div>
    </div>

    <button>
      <i className="ri-mail-line"></i>
      Get In Touch
    </button>
  </div>
</div>
  )
}

export default SingleCard