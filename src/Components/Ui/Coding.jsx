import { FaReact } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
export const Coding =({code,to})=>{
    

    
    return (
        <span className="code">
            <div className="inner-div">
                <NavLink to={to} style={{textDecoration:"none",fontWeight:'bold',}} >
                    {/* <span className="code-img">{img}</span> */}
                    <p className="code-p">{code}</p>
                </NavLink>
            </div>
        </span>
    )
}