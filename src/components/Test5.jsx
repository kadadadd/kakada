import React, { useState } from 'react'

const Test5 = () => {
    const [text,setText] = useState("");
  return (
    <div>
          <h1>{text}</h1>
               <button type="button" onClick={()=> setText("ohh my god i love kkd")}>Click</button>
            <button type="button" onClick={()=> setText(" cambodia is beautifull")}>Click</button>
    </div>
  )
}

export default Test5