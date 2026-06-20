import React from 'react'
import Card from './Component/Card.jsx'
import './App.css'

const App = () => {
  return (
  <div>
    <Card name="Arjun Kumar" img='https://i.pinimg.com/736x/ac/d1/f2/acd1f25a8d3c6f7d5517189fc72f8c83.jpg'/>
    <Card name="Praveen Pandit" img='https://i.pinimg.com/736x/21/6f/b8/216fb84178f6eb2afa78aefcce5e0b91.jpg' />
    <Card name="Shiv Raj" img='https://i.pinimg.com/736x/86/67/ae/8667ae90b4a709ea99b6ebd40cb7b0f1.jpg' />
    <Card name="Jasin TnP" img="https://i.pinimg.com/736x/78/fb/c7/78fbc729b773a77ae24569dee44358a7.jpg" />
  </div>
  )
}

export default App