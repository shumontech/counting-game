import React, { useState } from 'react';
import "./App.css"

const App = () => {

  const [count,setCount]=useState("")
  const [result,setResult]=useState("")

  const handleData=()=>{
    const number = parseInt(count)

    if(isNaN(number)){
      setResult ('Please enter  a valid number')

    }
    else if(number > 200){
        setResult ('number is greater then 200')
    }
     else if(number<200){
        setResult ('number is less then 200')
    }
     else if(number==200){
        setResult ('🎉 congrates You hit the exact one ')
    }

  }

return (
  
  <div style={{padding: "20px"}}>
    <h2>Count Game (Target= 200)</h2>
    <input type="number"placeholder='text'value={count}
    onChange={(e)=>setCount(e.target.value)}/> <br />
    <button onClick={handleData} style={{margin: "10px"}}>ClickME for result</button>
    <h4>{result}</h4>
  </div>
    
  );
};

export default App;