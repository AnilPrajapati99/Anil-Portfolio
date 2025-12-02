import { FaReact } from "react-icons/fa6";
import { NavLink } from "react-router-dom";
export const Coding =({code,img,to})=>{
    console.log(to);
    

    
    return (
        <span className="code">
            <div className="inner-div">
                <NavLink to={to} style={{textDecoration:"none",display:"flex",gap:"10px",color:"black",fontWeight:"bold"}} >
                    <span className="code-img">{img}</span>
                    <p className="code-p">{code}</p>
                </NavLink>
            </div>
        </span>
    )
}