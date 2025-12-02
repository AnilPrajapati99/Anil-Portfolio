import React, { useEffect, useRef, useState } from 'react'
import about from '../Api/About.json'
import Rotate from '../Components/Ui/Rotate';

const About = () => {
const {title,description,image,skills,infoCards,whatIDo} = about.about
const {label,value} = infoCards[0]

// console.log(whatIDo[num]);




  return (
    <div className='container'>
        <div className="about">
            <h1>About Me</h1>
                <div className="about-content">
                    <div className="left">
                      <div className="left-containt">
                        <span>{title}</span>
                        <h1 className='name'>Anil Prajapati</h1>
                        <h1>{description}</h1>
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
                                <p>{value}</p>
                          </div>
                          <div className="Work">
                              <h2 className='h2'>What i do</h2>

                              <Rotate whatIDo={whatIDo}/>
                          </div>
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
