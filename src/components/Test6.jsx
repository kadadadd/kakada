import { useEffect,useState } from "react";
function Test6(){
     const [text, setText] = useState(0);
    const [tex1, setText1]= useState(0);
      useEffect(() =>{
        console.log("clicked");
      },[text])
      return (
        <dev>
            <h1>{text}</h1>
            <button type="button" onClick={()=>setText(text+1)} className="btn btn-info">clixk</button>
            <h1>{tex1}</h1>
            <button type="button" onClick={()=>setText(text+1)} className="btn btn-info">clixk</button>
        </dev>
      )
}