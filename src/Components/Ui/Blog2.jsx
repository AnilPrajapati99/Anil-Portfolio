import { FaArrowRightLong } from 'react-icons/fa6'
import Blogdata from '../../Api/Blog.json'
import { h1 } from 'framer-motion/client'
import { NavLink } from 'react-router-dom'
import Blogcompo from './ShiningText/Blogcompo'
const Blog2 = () => {
  const preview = Blogdata.slice(0,2)
      return (
      <div className="container">
        <div className="blog">
        <div className="blogtext" style={{textAlign:"center"}}>
          <h1 >Over </h1>
         <span>Blog</span>
        </div>
        <div className="projects-grid">
              {preview.map((val)=><Blogcompo key={val.id} blog={val}/>)}
        </div>
        <NavLink to={'/blog'} className="blogbtn"><button className="btn " style={{backgroundColor:"black",color:"white",margin:"1rem auto ", display:"block", }} >Show all Blogs</button></NavLink>
      </div>
      </div>
      )
 }

export default Blog2
