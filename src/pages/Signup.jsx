import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useState } from 'react';
import '../styles/signup.css'
export const Signup = () => {
  const [data,setdata] = useState({
    name :"",
    phone :"",
    email:"",
    password:"",
    company:"",
    agency:"",

  })
  const navigate = useNavigate();
 const handlerbutton = async(e)=>{
  e.preventDefault();
   
 try{
  const response = await fetch("http://localhost:5001/users",{
  method:"POST",//sending data
  headers:{
    "Content-Type":"application/json"
  },
  body:JSON.stringify(data)
 }) 
 
 const result = await response.json();
 console.log(result)
 localStorage.setItem("user", JSON.stringify(result));
  navigate('/profile')
}catch(error){
  console.log("error:",error);
}

 }



  return (
    <div className='signup-container'>
      <form className='signup-form' onSubmit={handlerbutton}>
<div>
          <label htmlFor='name'>name *</label>
        <input type="text"  id='name' value={data.name}  placeholder='enter name' onChange={(e)=>setdata({...data, name: e.target.value})} required/> 
</div>
<div>
            <label htmlFor="phone">phone</label>
        <input type="text" id='phone' value={data.phone} placeholder='phone number' maxLength={10} onChange={(e)=>setdata({...data,phone:e.target.value})} required/>
</div>
<div>
            <label htmlFor="email">email</label>
        <input type="email"  id = 'email'value={data.email} placeholder='enter email' onChange={(e)=>setdata({...data,email:e.target.value})} required />
</div>
<div>
        <label htmlFor="password">password</label>
        <input type="text" id='password' value={data.password}  placeholder='password' onChange={(e)=>setdata({...data,password:e.target.value})}  required/> 
</div>
<div>
            <label htmlFor="company">company</label>
        <input type="text" id='company' value={data.company}  placeholder='company name' onChange={(e)=>setdata({...data,company:e.target.value})}  required/> 
</div>
       <label htmlFor="">are you agency ?</label><br />
       <label>
        <input type="radio" name="agency" value="yes"  checked ={data.agency === "yes"}  onChange={(e)=>setdata({...data,agency:e.target.value})}/> Yes
        </label>  
        <label >

           <input type="radio" name="agency" value="No" checked = {data.agency === "No"} onChange={(e)=>setdata({...data,agency:e.target.value})} /> No
        </label>
  
       <button className='submit-btn' type='submit'>Create Account</button>

      </form>

    </div>
  )
}
