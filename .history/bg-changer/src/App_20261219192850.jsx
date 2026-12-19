import React, { useState } from "react";

function App(){
  const [bgColor, setBgColor] = useState("white", "yellow", "blue", "green", "red");
  const [textColor, setTextColor] = useState("black", "white", "yellow", "blue", "green", "red");
  
  const handleBgColorChange = (event) => {
    setBgColor(event.target.value);
  };

  const handleTextColorChange = (event) => {
    setTextColor(event.target.value);
  };

  return (
}