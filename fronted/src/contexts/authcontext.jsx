import { Children, createContext, useContext } from "react";
import axios, { HttpStatusCode } from "axios";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export const AuthContext=createContext({});

const client = axios.create({
    baseURL:"http://localhost:8000/user"
});

export const AuthProvider=({children})=>{
    const authContext = useContext(AuthContext);

    const [userData,setuserData] = useState(authContext);

    const handleRegister = async(name,username,password)=>{
        try{
            let request= await client.post("/register",{
                name:name,
                username:username,
                password:password
            });
            if(request.status === HttpStatusCode.Created){
                return request.data.message;
            }
        }catch(err){
            throw err;
        }
    }

    const handlelogin = async(username,password)=>{
        try{
            let request = await client.post("/login",{
                username:username,
                password:password
            });

            if(request.status === HttpStatusCode.Ok){
                localStorage.setItem("token",request.data.token);
            }
        }catch(err){
            throw err;
        }
    }

    const router =useNavigate();

    const data={
        userData,setuserData,handleRegister,handlelogin
    }

    return (
        <AuthContext.Provider value={data}>
            {children}
        </AuthContext.Provider>
    )
}