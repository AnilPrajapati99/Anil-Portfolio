import React, { useState } from 'react'
import Blogdata from '../Api/Blog.json'
import { useParams } from 'react-router-dom'
import Blogcompo from '../Components/Ui/ShiningText/Blogcompo'

const BlogDetail = () => {
    const params = useParams()
  console.log(params);
  
    const data = Blogdata.find((val)=>{
       return val.slug === params.id
    })
    if(!data){
        return (
            // <ErrorPage/>
            <h1>Not Found</h1>
        )
    }
  return (
    <div className='container'>
        <div className="projects-grid">
                <Blogcompo key={data.id} blog={data}/>
        </div>
    </div>
  )
}
export default BlogDetail
