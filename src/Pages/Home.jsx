import { Hero } from "../Components/Ui/Hero"
import About from "./About"
import { Projects } from "./Projects"

export const Home =()=>{
    return(
        <>
            <Hero/>
            <Projects/>
            <About/>
        </>
    )
}