import React, { useState } from 'react'

function UseStateHook() {
    // usestate: it is a hook which is used to manges the state values.
    // const [state, setState] = usestate(initialValue)
    // setState is used to update the corresponding state
    const [text,setText] = useState("hello")
    const [num, setNum] = useState(0)
    const [output, setOutput] = useState()

    // setText("hi")
    function handleOutput(){
        // setOutput(text.toUpperCase())
        if(text%2==0){
            setOutput("even number")
        }
        else{
            setOutput("odd number")
        }
    }

  return (
    <div>
      <button onClick={() => setText("hi")}>click</button>  
      <button onClick={() => setNum(num+1)}>inc</button>
      <input type='text' onChange={(event) => setText(event.target.value)} ></input>
      <button onClick={handleOutput}>get output</button>
      <h1>{num}</h1>
      {text} --- {output}

      
    </div>
  )
}

export default UseStateHook
