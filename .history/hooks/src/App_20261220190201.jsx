/* hooks usereference is a hook that allows you to persist values across renders without causing a re-render when the value changes. It can be used to store a mutable value that does not trigger a re-render when updated. */
import {useRef } from "react";

function App(){
  



  return (
    <>
    <h1> useRefernce</h1>
    <input type="text" placeholder="Enter your name" /> 
    <input onclick={inout}>Focus on the field</input>
    </>
  )

}
export default App;