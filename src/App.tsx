import { style } from "@react-spectrum/s2/style" with {type:'macro'};
import NavBar from "./components/NavBar/NavBar";
import bgimage from "./assets/background_images/children.jpg"
import "./App.css"
export default function App(){
  return (
    <main>
      <NavBar></NavBar>
      <section className={` ${style({height:{default:'calc(100vh - 70px)',md:'calc(100vh - 84px)'}})}`} style={{backgroundImage:`url(${bgimage})`,backgroundSize:"cover",backgroundRepeat:"no-repeat",backgroundPosition:"center"}}>
        
      </section>
    </main>
  )
}