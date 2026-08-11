import react from "react"
import '../App.css' 
import { Link } from "react-router-dom"
export default function LandingPage(){
    return(
        <div className="landingPageContainer">
            <nav>
                <div className="navHeader">
                    <h2>BAt CHit</h2>
                </div>
                <div className="navlist">
                    <p>Join as Guest</p>
                    <p>Register</p>
                    <div role="button">Login</div>
                </div>
            </nav>

            <div className="landingmaincontainer">
                <div className="context">
                    <h1><span style={{color:"green"}}>Connect</span> with your loved Ones</h1>
                    <p>meet's and family gathering by BatChit On One click</p>
                    <div role="button">
                        <Link to={"/home"}>Get Started</Link>
                    </div>
                </div>
                <div className="videoimage">
                    <img src="/landingpageimage.webp"/>
                </div>
            </div>
            </div>
    )
}