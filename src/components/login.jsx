import React from 'react'
import { useState,useRef,useEffect } from 'react'
import styles from './login.module.css'
import axios from 'axios'
function Login() {
    const name=useRef(null);
    const password=useRef(null);
    const [success,setSuccess]=useState('');
    const [error,setError]=useState('');
    const sendLoginData=async ()=>{
        console.log("Login Data Sent");
        console.log(name.current.value,password.current.value);
        const loginData={
            name:name.current.value,
            password:password.current.value
        }
        try{
            const response=await axios.post("http://localhost:5000/login",loginData);
            console.log(response);
            setSuccess(response.data.message);
            window.localStorage.setItem('token',response.data.token);
            window.location.href="/post";


        }
        catch(err){
            console.log(err);
        }
        

    }
   
  return (
    <div className={styles.login_box}>
        <h2>Login</h2>
        <div>
            {success ? <p>{success}</p>:<p>{error}</p>}
        </div>
        <label htmlFor="name">Name</label><br />
        <input type="text" id='name' placeholder='Enter Name' ref={name}/>

        <label htmlFor="password">Password</label><br />
        <input type="password" id='password' placeholder='Enter Password' ref={password}/>
        <div className={styles.extraWork}>
            <div className={styles.forgotPass}><a href="/resetPassword">forgot password?</a></div>
            <div className={styles.regster}><a href="/register">Create Account</a></div>

        </div>
        <div className={styles.login_btn} onClick={sendLoginData}>
            Login
        </div>
        
    </div>

  )
}

export default Login