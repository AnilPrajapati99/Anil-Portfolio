import { div } from 'framer-motion/client';
import React from 'react'
import { FaArrowRightLong } from 'react-icons/fa6'
import { NavLink } from 'react-router-dom';

const Blogcompo = ({blog}) => {
    const {id,title,img,readTime,slug,description,tags} = blog
    console.log(blog);
    
  return (

 <div className="project-content">
                      <div className="img">
                      <img src={img} alt="" />
                      </div>
                      <div className="text-content">
                      <div className='name-link'>
                          <h1>{title}</h1>
                      </div>
                      <p>{description}</p>
                      <p>Tags</p>
                      <div className="tech">
                          {tags && tags.map((val,id)=>(
                              <span style={{fontWeight:"bold"}} key={id}>{val}</span>    
                          ))}
                      </div>
                      <div className="info">
                      <div className="left">
                          <div className="dot"></div>
                          <p>Done</p>
                      </div>
                      <NavLink className="right" to={`/blog/${slug}`}><p>Read More</p><FaArrowRightLong style={{fontSize:"17px",color:"#818181"}} /></NavLink>
                      </div>
                      </div>
</div>
  )
}

export default Blogcompo
