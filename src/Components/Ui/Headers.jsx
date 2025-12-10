import { Link, NavLink } from "react-router-dom"
import { IoCall } from "react-icons/io5";
import { IoMdMenu } from "react-icons/io";
import { useState } from "react";
export const Headers = ()=>{
    const [showMenu ,setMenu] = useState(false)
    
    return (
        <div className="nav-container">
                   <div className="container">
            <nav>
                <NavLink to='/'>
                <div className="logo">l</div>
                </NavLink>
                <div className="nav-page">
                    <ul>
                       <li><Link className="link" to={'/projects'} >Projects</Link></li>
                       <li><a href="#about" className="link">About</a></li>
                       <li><Link className="link" to="/blog" >Blog</Link></li>
                    </ul>
                    <div className="btn-left">
                        <div className="line"></div>
                       <button className="call">Contact</button>
                    </div>
                </div>
                <div className="left">
                <div className="theme">Theme</div>
                <button onClick={(e)=>{
                    e.stopPropagation()
                    setMenu(!showMenu)}}><IoMdMenu /></button>
                {showMenu ? <div className="ham-menu">
                    <ul>
                       <li><Link  to={'/projects'}>Projects</Link></li>
                       <li><a href="#about">About</a></li>
                       <li><Link  to="/blog" >Blog</Link></li>
                    </ul>
                    </div> : ''}
                </div>
            </nav>
       </div>
        </div>
    )
}