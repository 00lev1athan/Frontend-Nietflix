import { useRef } from "react";
import './login.css'
import introSound from "./assets/intro.mp3"
import logo from "./assets/favIconsvg.svg"

    function Login() {
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const UserRef = useRef(null);
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const PasswordRef = useRef(null);
        const test = useRef(null);
        
    return (
        <>
        
        <div><img className="logo" height={180} width={99} src={logo}></img><h1 className="Title" >БЛЯДЬФЛИКС</h1></div>
        <div className="login_Container">
        <h2 className="loginTitle">Login</h2>
        <div className="inputContainer">
               <label>Username:</label><input type="text" className="input" ref={UserRef}/>
         
            <label>Password:</label><input className="input" type="password" ref={PasswordRef}/>
        </div>
        <button className="submit_Button" onClick={handleLogin}>Log-in</button>


<audio id="introSoundPlayer" src={introSound} ref={test} autoPlay></audio>
  </div>
        
        
        </>
    )
}





function handleLogin() {
    console.log("works")
}
export default Login;