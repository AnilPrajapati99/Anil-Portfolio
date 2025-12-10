import './ProjectdetCom.css'
import { FiGithub } from 'react-icons/fi';
import { BsBrowserChrome } from 'react-icons/bs';
const Projectdetcom = ({data}) => {
    const {name,overview,image,social,technologies} = data
    console.log(technologies);
  return (
    <div className='project-det'>
      <div className="img">
        <img src={image} alt="" />
      </div>
      <div className="tech">
        {technologies.map((val,idx)=>{
            return (
                <span style={{backgroundColor:val.color,
                     color:val.color === "#66309A" ? "white" :"black",
                }}>{val.name}</span>
            )
        })}
      </div>
        <div className="name-link">
            <h1>{name}</h1>
            <div className="link">
                    <FiGithub style={{fontSize:"2rem",cursor:"pointer",color:"black"}}/>
                    <BsBrowserChrome style={{fontSize:"2rem",color:"black"}} />
            </div>
        </div>
        <p className='overview'>{overview}</p>
    </div>
  )
}

export default Projectdetcom
