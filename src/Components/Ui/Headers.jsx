import { Link, NavLink } from "react-router-dom"

export const Headers = ()=>{
    return (
       <div className="container">
            <nav>
                <NavLink to='/'>
                <div className="logo">l</div>
                </NavLink>
                <div className="nav-page">
                    <ul>
                        <Link className="link" >Projects</Link>
                        <a href="#about" className="link">About</a>
                        <NavLink to="/blog" >Blog</NavLink>
                    </ul>
                </div>
                <div className="left">
                <div className="theme">Theme</div>
                <div className="ham-menu">=</div>
                </div>
            </nav>
       </div>
    )
}