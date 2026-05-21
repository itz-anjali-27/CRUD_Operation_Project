import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Add.css';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

function Add() {
    const navigate=useNavigate();
    const users={
        fname:"",
        lname:"",
        email:"",
        password:""
    }

    const [user,setUser]=useState(users);

    const inputHandler=(e)=>{
        const {name,value}=e.target;
        setUser({...user,[name]:value})
    }

    const submitForm=async(e)=>{
        e.preventDefault();
            console.log(user);
            await axios.post("http://localhost:8000/api/user/create",user)
            .then(res=>toast.success("User added successfully"),
            navigate("/")
        )
            .catch(err=>toast.error("Error adding user")); 


    }

  return (
    <div className='addUser'>
    <Link to="/" className='backButton'>
        Back to User List
    </Link>
    <h3>Add New User</h3>
    <form className='addUserForm' onSubmit={submitForm}>
        <div className='inputGroup'>
        <label htmlFor="fname">First Name:</label>
        <input type="text" id="fname" name="fname" required  placeholder='Enter first name' value={user.fname} onChange={inputHandler}/>     
        </div>

        <div className='inputGroup'>
        <label htmlFor="lname">Last Name:</label>
        <input type="text" id="lname" name="lname" required placeholder='Enter last name' value={user.lname} onChange={inputHandler}/>     
        </div>

        <div className='inputGroup'>
        <label htmlFor="email">Email:</label>
        <input type="email" id="email" name="email" required placeholder='Enter email' value={user.email} onChange={inputHandler}/>     
        </div>

        <div className='inputGroup'>
        <label htmlFor="password">Password:</label>
        <input type="password" id="password" name="password" required placeholder='Enter password' value={user.password} onChange={inputHandler}    />     
        </div>

        <button type="submit" className='inputGroup'>Add user</button>
    </form>
      
    </div>
  );
}

export default Add;
