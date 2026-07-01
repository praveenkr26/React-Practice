import React from 'react'
import Array from './Topics/DataLoop/Array'
import Object from './Topics/DataLoop/Object'
import TrueFalse from './Topics/ConditionBased/TrueFalse'
import If_else from './Topics/ConditionBased/If-else'
import Ternary from './Topics/ConditionBased/Ternary'

const App = () => {


  let login = true;
  // let login = false;
  return (
    <div className='container'>
   {login?<><TrueFalse/>
    <Ternary/>
    <Array />
    <Object/>
    <If_else/>
    </>
    :
    <button>Log In</button>
    }
    </div>
  )
}

export default App