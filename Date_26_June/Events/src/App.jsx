import React from 'react'
import OnClick from './Topics/OnClick'
import OnChange from './Topics/OnChange'
import Counter from './Topics/Counter'

const App = () => {



  return (
    <div>
      <h1 className='title'>EVENTS </h1>

      <div className="onclick">
        <OnClick/>
      </div>
      <div className="onchange">
        <OnChange/>
      </div>
      <div className="counter">
        <Counter/>
      </div>

    </div>
  )
}

export default App