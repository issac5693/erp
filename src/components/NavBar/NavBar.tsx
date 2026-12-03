import { style } from "@react-spectrum/s2/style" with {type:'macro'};
import logo from "../../assets/crocodile_logo.svg"
export default function NavBar(){
    return (
        <header className={style({height:{default:70,md:84}, backgroundColor:'white', paddingX:{default:16, md:24}, display:"flex",alignItems:"center"})}>
            <div className={style({display:"inline-flex", alignItems:"center", gap:8})}>
                <img src={logo} alt="" width="auto" height={18} />
                {/* <span className={style({font:"title-2xl"})}></span> */}
                {/* <span className={style({fontFamily:"sans",fontSize:"heading-2xs",fontWeight:"extra-bold",color:"black"})}>CrocodileERP</span> */}
            </div>
        </header>
    )
}