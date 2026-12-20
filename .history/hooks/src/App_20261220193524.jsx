/* hooks usereference is a hook that allows you to persist values across renders without causing a re-render when the value changes. It can be used to store a mutable value that does not trigger a re-render when updated. */
import {useRef } from "react";

function App(){
  const inputRef = useRef(null);

  const inputHandler = () => {
    console.log(inputRef);
    inputRef.current.focus();
    inputRef.current.style.color="green";
    inputRef.current.placeholder = "enter password"
    inputRef.current.value = "123"
    
  }
//conatct number display hune paryo
const inputHandler2 = () => {
  console.log(inputRef);
  inputRef.current.focus();
  inputRef.current.style.color="green";
  inputRef.current.placeholder = "enter contact number"
  inputRef.current.value = "1234567890"
}
const toggleHandler = ()=> {
  if(inputRef.current.type != "none"){
    inputRef.current.type = "none"
  }else{
    inputRef.current.type='inline'
  }
  
}



  return (
    <>
    <h1> useReference</h1>
    <button onClick={toggleHandler}>Toggle</button>
    <input type="text" placeholder="Enter your name" ref={inputRef} />
    <input type="text" placeholder="Enter your contact number" ref={inputRef} />
    <button onClick={inputHandler}>Focus on the field</button>
    <button onClick={inputHandler2}>Focus on the contact field</button>
    
    </>
  )

}
export default App;