import { useNavigate } from "react-router-dom"
import { useEffect } from "react";
export default function(){

    const navigate=useNavigate();
    useEffect(()=>{
        setTimeout(()=>navigate("/"),3000)
    },[])

    return (
        <h1>SomeThing went wrong</h1>
    )
}