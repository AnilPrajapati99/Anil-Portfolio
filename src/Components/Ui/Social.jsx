import React from 'react'
import { FaLinkedin } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { FaInstagram } from "react-icons/fa6";
import { BsGithub } from "react-icons/bs";
import { NavLink } from 'react-router-dom';
// import { div, h1 } from 'framer-motion/client';

const Social = ({social}) => {
    const icons = {
        FaLinkedin,
        FaXTwitter,
        BsGithub,
        FaInstagram,
    }
  return (
    <div className="social">
         <h2 className='social-h1'>Social</h2>
         {social.map((val,id)=>{
            const {logo,link,color}=val
            const IconCom = icons[logo];
            
            return (
                <div className='links' key={id}>
                    
                        <NavLink to={link} style={{color:"gray",display:"block",}}>
                             {IconCom && <IconCom className="hover"  style={{fontSize:"2.5rem","--hover":color}} />}
                        </NavLink>
                    
                </div>
            )
         })}             
   </div>
  )
}

export default Social
