import React, { useState,useRef } from 'react';
import styles from './register.module.css';
import axios from 'axios';
function Register() {
  
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const name=useRef(null);
  const password=useRef(null);
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Form submitted');
    
    if (!name.current.value || !password.current.value) {
      setError('Please fill in all fields');
      return;
    }

    if (password.current.value.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);
    const formData = {
      name: name.current.value,
      password: password.current.value,
    };

    
    try {
      console.log('starting registration request');
      const response = await axios.post('http://localhost:5000/register', formData);
      console.log('Registration successful:', response.data);
      setError('Registration successful! You can now log in.');
      
      
      
    } catch (err) {
      setError('sorry')
      setLoading(false);
    }
    finally{
      name.current.value = '';
      password.current.value = '';
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.registerBox}>
        <h1 className={styles.logo}>Ziskir</h1>
        <p className={styles.subtitle}>Create a new account</p>
        
        <form onSubmit={handleSubmit} className={styles.form}>
          {error && <div className={styles.error}>{error}</div>}
          
          <input
            type="text"
            name="name"
            placeholder="Full name"
            ref={name}
            className={styles.input}
          />
          
          <input
            type="password"
            name="password"
            placeholder="Password"
            ref={password}
            className={styles.input}
          />
          
          <button 
            type="submit" 
            className={styles.registerBtn}
            disabled={loading}
          >
            {loading ? 'Creating Account...' : 'Sign Up'}
          </button>
        </form>
        
        <div className={styles.divider}></div>
        
        <div className={styles.loginLink}>
          Already have an account? <a href="/">Log In</a>
        </div>
      </div>
    </div>
  );
}

export default Register;