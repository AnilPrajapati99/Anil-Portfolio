import React from 'react'
import '../Blogpost/Blogpost.css'
import BlogData from '../../../Api/Blog.json'
import { div, span } from 'framer-motion/client'
export const Blogpost = ({blog}) => {
console.log(blog);
  
  const {
    id,
    title,
    subtitle,
    img,
    img2,
    content = {},
    readTime,
    tags = [],
    date,
  } = blog || {};

  // safe destructure from content (content defaulted to {})
  const { takeaways = [], impact, finalThoughts, introduction } = content;

 console.log(takeaways);
 
 
  
  
  return (
   
        <div className="blogpost">
           <div className="blogcontent">
              <div className="img">
                  <img src="https://bsmedia.business-standard.com/_media/bs/img/article/2025-12/01/full/1764561805-6836.jpg?im=FitAndFill=(826,465)" alt="" />
                  img
              </div>
              <h1 className='title'>{title}</h1>

               <div className="tags">
                  {tags && tags.map((val,id)=>(
                    <span className='tag' key={id}>{val}</span>
                  ))}
                </div>

                <div className="date-time">
                  <div><span>Date : </span><p>{date}</p></div>
                  <div><span>ReadTime :</span> <p> {readTime}</p></div>
                </div>
               
              <hr className='hr' />
              {subtitle && <h2 className='subtitle'>{subtitle}</h2>}
                <hr className='hr' />
                {introduction &&
                 (<div className="title-text">
                <p className='intro'><b style={{fontSize:"3rem",color:"black"}}>Introduction :</b><br /> {content.introduction}</p>
                </div>)
                }
                 
                  <div className="point">
                   {Array.isArray(takeaways) &&  takeaways.length > 0 &&(
  <div>
    <h1>Takeaways :</h1>
    {takeaways.map((val, id) => (
      <div className="takeways" key={id}>
        <ol><li>{val.title}</li></ol>
        <p className='p-text'>{val.text}</p>
      </div>
    ))}
  </div>
)}
                 </div>
                 
                 {/* <div className="img">
                  <img src="https://bsmedia.business-standard.com/_media/bs/img/article/2025-12/01/full/1764561805-6836.jpg?im=FitAndFill=(826,465)" alt="" />
                  img
              </div> */}
              {impact && (
                <div className="impact">
                 <h1>Impact :</h1>
                 <p className='p-text'>{impact}</p>
              </div>
              )}
              {finalThoughts && (
                <div className="finalThoughts">
                 <h1 style={{textAlign:"center"}}>FinalThoughts :</h1>
                 <p className='p-text'>{finalThoughts}</p>
              </div>
              )}
           </div>
        </div>
   
  )
}


