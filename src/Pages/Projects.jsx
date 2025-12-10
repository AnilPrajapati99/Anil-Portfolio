import { useEffect } from "react";
import ProjectCom from "../Components/Ui/ProjectCom"
import projectData from '../Api/projects.json'
import { NavLink } from 'react-router-dom';
console.log(projectData[0].name);


export const Projects = ()=>{
    return(
        <div className="container">
            <section className="project-sec">
                <h1 className="project-h1">Projects</h1>
                <div className="projects-grid">
                    <ProjectCom projectData={projectData}/>
                </div>
            {projectData.length > 4?<NavLink to={`/Projects/${projectData[0].name}`}><button className="btn hey" style={{backgroundColor:"black",color:"white",marginBottom:"1rem"}} >Show all Projects</button></NavLink>:''}
            </section>
        </div>
    )
}