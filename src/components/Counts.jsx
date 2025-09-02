import React from 'react'
function App(){
  const name="fruit";
  const fruit = ["Apple ", "banana", "mango", "cocount"];
  return(
     <div>
     <h1>{name}</h1>
     {
       fruit.map((item)=>(
        <h2>{item}</h2>
       ))
     }
     </div>
    )
}
export default App;