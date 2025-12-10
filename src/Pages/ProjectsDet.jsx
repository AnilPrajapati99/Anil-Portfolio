import React from 'react'
import ProjectData from '../Api/projects.json'
import { useNavigate, useParams } from 'react-router-dom'
import Projectdetcom from '../Components/Ui/projectdetCom/Projectdetcom'

const ProjectsDet = () => {
  const navigate = useNavigate()
    const params = useParams()

    const data = ProjectData.find((val)=>{
      return (val.name === params.name)
    })
    if(!data){
      return (
        <h1>data Not Found</h1>
      )
    }
  return (
    <div className='container'>
        <button onClick={()=>navigate('/projects')} className='btn'>Go Back</button>
        <Projectdetcom data={data}/>
    </div>
  )
}

export default ProjectsDet
