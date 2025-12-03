import { Hero } from "../Components/Ui/Hero"
import About from "./About"
import { Contact } from "./Contact"
import { Projects } from "./Projects"

export const Home =()=>{
    return(
        <>
            <Hero/>
            <Projects/>
            <About/>
            {/* <Contact/> */}
        </>
    )
}