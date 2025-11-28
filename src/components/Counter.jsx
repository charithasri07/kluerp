import React from 'react'
import { useState } from 'react'
const Counter = () => {
    const[count,setCount]=useState(0);
  return (
    <div>
        <form action="">
           <fieldset style={{ width: "250px", padding: "20px", border: "2px solid #333", borderRadius: "8px" }}>
          <legend style={{ fontWeight: "bold", color: "aqua" }}>Counter</legend>
            <h1>{count}</h1>
            <input type="button" onClick={()=>setCount(count + 1)} value="ADD" style={{ backgroundColor: "green", color: "white" }} />&nbsp;
            <input type="button" onClick={()=>setCount(count - 1)} value="SUB" style={{ backgroundColor: "orange", color: "white" }}/>&nbsp;
            <input type="button" onClick={()=>setCount(0)} value="RESET" style={{ backgroundColor: "red", color: "white" }} /> &nbsp;
</fieldset>
        </form>

    </div>
  )
}

export default Counter;