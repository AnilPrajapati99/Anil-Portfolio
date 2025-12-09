import React, { useState } from 'react'
import Blogdata from '../Api/Blog.json'
import { useNavigate, useParams } from 'react-router-dom'
import Blogcompo from '../Components/Ui/ShiningText/Blogcompo'
import { Blogpost } from '../Components/Ui/Blogpost/Blogpost'

const BlogDetail = () => {
    const navigate = useNavigate()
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
      <button onClick={()=>navigate('/blog')} className='btn'>Back</button>
                <Blogpost blog={data}/>
    </div>
  )
}
export default BlogDetail
