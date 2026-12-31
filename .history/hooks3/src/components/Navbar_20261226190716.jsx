
import { useMemo } from "react";

const Navbar = ({adjective, getadjective}) => {
    console.log("Navbar rendered");

    return (
        <>
        <h1>I am rendered {adjective}</h1>
        <button onClick={getadjective}>Change adjective</button>
        </>
    )
}
export default me(Navbar)