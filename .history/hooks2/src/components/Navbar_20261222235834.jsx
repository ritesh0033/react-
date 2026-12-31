// usecallback is a hooks that alllows used to memoize a function so that it is not recreated on every render. 

import { memo } from "react"

// It is useful when passing functions as props to child components to prevent unnecessary re-renders.
 from {memo}
const Navbar = ({adjective, getadjective}) => {
    console.log("Navbar rendered")

  return (
    <div>
      <h1>I am renedered</h1>
    </div>
  )
}

export default Navbar