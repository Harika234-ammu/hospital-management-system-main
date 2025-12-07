import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const navigate = useNavigate();


  const handleReset =(e)=>{
    const {name, value} = e.target;
    if(name==='email'){
       setEmail(value);
    }else if(name==='newPassword'){
       setNewPassword(value)
    }
  }
  const handleSubmit = async (e) => {
    e.preventDefault();
    

    try{
      
    const res = await fetch('http://localhost:5000/forgot-password', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, newPassword })
    });

    const data = await res.json();
    

    if(res.ok){
      alert(data.message || 'Password updated successfully');
      setEmail('');
      setNewPassword('');
      navigate('/dashboard');
    }else{
      alert(data.message || 'Failed to update Password');
    }
  }catch(error){
    console.error('Error:', error);
      alert('Something went wrong. Please try again later.');
  }
  };

  return (
    <div className='resetPassword'>
      <h1>Reset Password</h1>
      <form onSubmit={handleSubmit}>
        <input className="bars" type="email" placeholder="Enter your email" name= "email" value={email} onChange={handleReset} input/> <br/>
        <input className="bars" type="password" placeholder="Enter new password" name="newPassword" value={newPassword} onChange={handleReset} input/> <br/>
        <button type="submit" onSubmit={handleReset}>Submit</button>
      </form>
    </div>
  );
};

export default ForgotPassword;
