
import Blogdata from '../Api/Blog.json'
import Blogcompo from '../Components/Ui/ShiningText/Blogcompo'
export const Allblog = () => {
  return (
    <div className="container">
        <div className="projects-grid">
        { Blogdata.map((val)=><Blogcompo key={val.id} blog={val}/>)}
        </div>
    </div>
  )
}


