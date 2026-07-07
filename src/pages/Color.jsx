import { useState } from "react"
import TodayColorLogo from "../components/TodayColorLogo"
import LogoSquare from "../components/LogoSquare";
import './styles/Color.css'

function Color() {
    

    return(
        <div className="Color">
            <TodayColorLogo/>
            <LogoSquare/>
        </div>
    )
}
export default Color;