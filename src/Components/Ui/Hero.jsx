import { NavLink } from "react-router-dom"
import { Coding } from "./Coding"

export const Hero = ()=>{
                let img = <img className="gsap-img" src="./gsap.png" alt="" />
                let img2 = <img className="gsap-img" src="./React.png" alt="" />
                let img3 = <img className="gsap-img" src="./js.png" alt="" />

     const code = [
        {
        to:"https://react.dev/",
        img:img2,
        name:"React",
    },
        {
        to:"https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        img:img3,
        name:"JavaScript",
    },
        {
        to:"https://gsap.com/docs/v3/",
        img:img,
        name:"Gsap",
    }
]

    return (
        <div className="container">
           <div className="hero-center">
                <div className="hero-content">
                <div className="hero-img"></div>
                <div className="hero-text">
                   <h1> Hi, I'm Anil   <br /> <span>A Frontend Web Devloper</span> </h1>
                   <span className="hero-p">“I build high-performance, accessible web apps using <Coding code={code[0].name} img={code[0].img} to={code[0].to} /> and modern <Coding code={code[1].name}  img={code[1].img} to={code[1].to} /> — delivering immersive, <Coding code={code[2].name}  img={code[2].img} to={code[2].to}  />-powered interactions.”</span>
                </div>
                      <div className="cta">
                  <NavLink to='https://drive.google.com/file/d/1ormIiMVpWGAMOZ3FZVj_XrKPkEmPlPQj/view' target="_blank">
                        <button className="resume">
                            <img src="./resume.svg" alt="" />
                            <p>Resume / CV</p>
                        </button>
                </NavLink>
                  <NavLink>
                        <button className="hire">
                            {/* <img src="" alt="" /> */}
                            <p>Hire Me</p>
                        </button>
                </NavLink>
      </div>
                </div>

           </div>
        </div>
    )
}