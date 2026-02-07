
import React, { useState, useEffect } from "react";

const LocalStorage = () => {
    const [name,setName] = useState("");
    useEffect(()=>{
        const savedName = localStorage.getItem("userNmae");
        if (savedName){
            setName(savedName);
        }
    },[])
    useEffect(() => {
        if(name!== ""){
            localStorage.setItem("userName",name)
        }
    },[name])
  return (
    <div>
      <h2>Enter your name</h2>
      <input type='text' placeholder='Enter your name' 
      value = {name}
      onChange={(e) => setName(e.target.value)}/>
      <p>Saved name:{name}</p>
    </div>
  )
}

export default LocalStorage
