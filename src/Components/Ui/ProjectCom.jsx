import projectData from '../../Api/projects.json'
import { FiGithub } from "react-icons/fi";
import { FaArrowRightLong } from "react-icons/fa6";
import { BsBrowserChrome } from "react-icons/bs";
const ProjectCom = () => {
    
    
  return (
    <>
     {projectData.map((val)=>{
        console.log(val);

        const {id,name,overview,technologies,social,image} = val
        
        return (
         
              <div className="project-content" key={id}>
                        <div className="img">
                            <img src={image} alt="" />
                        </div>
                        <div className="text-content">
                           <div className='name-link'>
                                <h1>{name}</h1>
                                <div className="link">
                                    <FiGithub style={{fontSize:"2rem",cursor:"pointer"}}/>
                                    <BsBrowserChrome style={{fontSize:"2rem"}} />
                                </div>
                           </div>
                           <p>{overview}</p>
                           <p>Technologies</p>
                           <div className="tech">
                                {technologies.map((val,id)=>(
                                    <span style={{
                                      backgroundColor:val.color,
                                      color:val.color === "#66309A" ? "white" :"black",
                                    }} key={id}>{val.name}</span>
                                ))}
                           </div>
                           <div className="info">
                            <div className="left">
                                <div className="dot"></div>
                                <p>Done</p>
                            </div>
                            <div className="right"><p>More Details </p><FaArrowRightLong style={{fontSize:"17px",color:"#818181"}} /></div>
                           </div>
                        </div>
            </div>

           
            
        )
     })}
    </>
  )
}

export default ProjectCom
