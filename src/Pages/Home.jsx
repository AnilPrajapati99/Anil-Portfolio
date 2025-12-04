import { useEffect } from "react"
import Blog2 from "../Components/Ui/Blog2"
import { Hero } from "../Components/Ui/Hero"
import About from "./About"
import Contact  from "./Contact"
// import BlogPage  from "./BlogPage"
import { Projects } from "./Projects"

export const Home =()=>{
    
    return(
        <>
            <Hero/>
            <Projects/>
            <About/>
            <Blog2/>
            <Contact/>
        </>
    )
}