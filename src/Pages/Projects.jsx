import { useEffect } from "react";
import ProjectCom from "../Components/Ui/ProjectCom"
import { NavLink } from 'react-router-dom';

export const Projects = ()=>{
    return(
        <div className="container">
            <section className="project-sec">
                <h1 className="project-h1">Projects</h1>
                <div className="projects-grid">
                    <ProjectCom/>
                </div>
              <NavLink><button className="btn hey" style={{backgroundColor:"black",color:"white",marginBottom:"1rem"}} >Show all Projects</button></NavLink>
            </section>
        </div>
    )
}