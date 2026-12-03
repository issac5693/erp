import { style } from "@react-spectrum/s2/style" with {type:'macro'};
import logo from "../../assets/croc.svg"
export default function NavBar(){
    return (
        <header className={style({height:{default:70,md:84}, backgroundColor:'white', paddingX:{default:16, md:24}, display:"flex",alignItems:"center"})}>
            <div className={style({display:"inline-flex", alignItems:"end", gap:4})}>
                <img src={logo} alt="" width="auto" height={32} style={{transform:"scaleX(-1)"}}/>
                {/* <span className={style({font:"title-2xl"})}></span> */}
                <span className={style({fontFamily:"sans",fontSize:"heading-sm",fontWeight:"extra-bold",color:"black"})}>CrocodileERP</span>
            </div>
        </header>
    )
}