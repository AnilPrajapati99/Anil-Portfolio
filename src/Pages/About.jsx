import React, { useEffect, useRef, useState } from 'react'
import about from '../Api/About.json'
import { FiSend } from "react-icons/fi";
import Rotate from '../Components/Ui/Rotate';
import Social from '../Components/Ui/Social';
import ShinyText from '../Components/Ui/ShiningText/ShinyText';

const About = () => {
const {title,description,image,skills,infoCards,whatIDo,social} = about.about
const {label,value} = infoCards[0]

  return (
    <div className='container'>
        <div className="about" id='about'>
            <h1><span>About</span><br /> Me</h1>
                <div className="about-content">
                    <div className="left">
                      <div className="left-containt">
                        <span>{title}</span>
                        <h1 className='name'>Anil Prajapati</h1>
                        <p className='desc'>{description}</p>
                          
                          <div className="skill-role">
                            <div className="skill">
                            <h2 className='h2'>Skill</h2>
                           <div className="skill-content">
                             {skills.map((val,id)=>{
                              return (
                                <div className='skill2' key={id}>
                                  <img src={val} alt='logo'></img>
                                </div>
                              )
                            })}
                           </div>
                           
                          </div>
                          <div className="role">
                              <h2 className='h2'>{label}</h2>
                                <h2 className='shiny'><ShinyText>{value}</ShinyText></h2>
                          </div>
                          </div>
                          
                          <div className="Work">
                              <h2 className='h2'>What i do</h2>

                              <Rotate whatIDo={whatIDo}/>
                          </div>
                          <Social social={social}/>
                          <button className='btn about-btn'><FiSend style={{verticalAlign:"middle",fontSize:"1.8rem"}}/> Get in touch</button>
                      </div>
                    </div>
                    <div className="right">
                      <div className="right-containt">
                        <img src={image} alt="" />
                      </div>
                    </div>
                </div>
        </div>
    </div>
  )
}

export default About
