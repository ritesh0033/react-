import  react, { useState } from 'react'


function Header(){
    const [count, setCount] = useState(0)
    return(
        <div>
            <h1>My Task</h1>
        </div>
    )
}
export default Header   