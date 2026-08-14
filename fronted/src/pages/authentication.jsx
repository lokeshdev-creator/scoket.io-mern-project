import React, { useContext, useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/authcontext";

export default function Authetication(){
    const [username,setusername]=useState("");
    const [password,setpassword]=useState("");
    const [Name,setName]=useState("");
    const [error,seterror]=useState("");
    const [messages,setmessages]=useState("");
    const [formstate,setformstate]=useState(0);

    const [open,setopen]=useState(false);

    const {handleRegister,handleLogin}=useContext(AuthContext);

    let handleAuth=async()=>{
        try{
            if(fromstate===0){
                let result = handleLogin(username,password);
            }
            if(formstate===1){
                let result = handleRegister(Name,username,password);
                console.log(result);
                setmessages(result);
                setopen(true);
            }
        }catch(err){
            let message = (err.response.data.message);
            seterror(message);
        }
    }
    


    return (
        <div className="login-container">
    <div className="login-box"> 

      <div className="logo">
       <h1>BHatchit</h1> 
      </div>

      <h2>ConnectNow</h2>
      <p>Sign in to join your video meetings</p>

      <form>
            {formstate===1?
               <div className="input-group">
          <label>Full Name</label>
          <input type="name" value={Name} placeholder="Enter your Name" required onChange={(e)=>{setName(e.target.value)}}/>
        </div> :<></>
        } 
        

        <div className="input-group">
          <label>Username</label>
          <input type="username" value={username} placeholder="Enter your username" required onChange={(e)=>{setusername(e.target.value)}}/>
        </div>

        <div className="input-group">
          <label>Password</label>
          <input type="password" value={password} placeholder="Enter your password" required  onChange={(e)=>{setpassword(e.target.value)}}/>
        </div>

        <div className="options">
                {formstate===0&&<a href="#">Forgot Password?</a>}
        </div>

         <div className="login">
            <button type="submit">{formstate===0?"Login":"Register"}</button>
        </div>

      </form>

      <div className="signup">
        {
            formstate===0?"Don't have an account?":"Do you have an account?"
        }
        {
            formstate===0?
            <a href="/auth" onClick={
            (e)=>{
                e.preventDefault();
                setformstate(1);
            }
        }>register now</a>:
        <a href="/auth" onClick={
            (e)=>{
                e.preventDefault();
                setformstate(0);
            }
        }>Login</a>
        }
        
      </div>
    </div>
  </div>
    )
}