// // in these projects todays we are going to build the counter app using react js and we are going to use the useState hook to manage the state of the counter.
import React, { useState } from "react";
import "./App.css";

function App(){
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  const decrement = () => {
    setCount(count - 1);
  };


  return (
    <div className="App">
      <h1 >Counter App</h1>
      <h2>{count}</h2>
      <button onClick={increment} id =>Add Value</button>
      <button onClick={decrement}>Remove Value</button>
    </div>
  )
}
export default App;