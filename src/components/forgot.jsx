import React from 'react'
import { useState, useRef, useEffect } from 'react'
import styles from './forgot.module.css'
import axios from 'axios'

function ForgotPassword() {
    const name = useRef(null);
    
    const sendResetRequest = () => {
        console.log("Reset Password Request Sent");
        console.log(name.current.value);
        
        const resetData = {
            email: name.current.value
        }
        
        const response = axios.post("http://localhost:5000/reset-password", resetData);
        console.log(response);
    }
   
    return (
        <div className={styles.forgot_password_box}>
            <h2>Find Your Account</h2>
           
            
            <label htmlFor="name">Name</label><br />
            <input 
                type="text" 
                id='name' 
                placeholder='Enter your name' 
                ref={name}
            />

            <div className={styles.reset_btn} onClick={sendResetRequest}>
                Search
            </div>
            
            <div className={styles.divider}></div>
            
            <div className={styles.back_to_login}>
                <a href="/login">Back to Login</a>
            </div>
        </div>
    )
}

export default ForgotPassword