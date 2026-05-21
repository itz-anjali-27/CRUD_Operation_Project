import React, { use } from 'react';
import { Link } from 'react-router-dom';
import '../addUSer/Add.css';
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import { useParams } from 'react-router-dom';

function Update() {
    const {id}=useParams();
    const navigate=useNavigate();
    const users={
        fname:"",
        lname:"",
        email:"",
    }
    const [user,setUser]=useState(users);

     const inputHandler=(e)=>{
        const {name,value}=e.target;
        setUser({...user,[name]:value})
    }  
    useEffect(()=>{
        const fetchData=async()=>{
            try{    
                const response=await axios.get(`http://localhost:8000/api/user/getOne/${id}`);
                console.log(response.data);
                setUser(response.data);
            }
            catch(err){
                console.log(err);
            }
        }
        fetchData();
    },[id])   
    
    const handleSubmit=async(e)=>{
        e.preventDefault();
        console.log(user);  

        await axios.put(`http://localhost:8000/api/user/update/${id}`,user)
        .then(res=>toast.success("User updated successfully"),
        navigate("/")
    )
        .catch(err=>toast.error("Error updating user")); 
    }       



  return (
    <div className='addUser'>
    <Link to="/" className='backButton'>
        Back to User List
    </Link>
    <h3>Update User</h3>
    <form className='addUserForm' onSubmit={handleSubmit}>
        <div className='inputGroup'>
        <label htmlFor="fname">First Name:</label>
        <input type="text" value={user.fname} onChange={inputHandler} id="fname" name="fname" required  placeholder='Enter first name'/>     
        </div>

        <div className='inputGroup'>
        <label htmlFor="lname">Last Name:</label>
        <input type="text" value={user.lname} onChange={inputHandler} id="lname" name="lname" required placeholder='Enter last name'/>     
        </div>

        <div className='inputGroup'>
        <label htmlFor="email">Email:</label>
        <input type="email" value={user.email} onChange={inputHandler} id="email" name="email" required placeholder='Enter email'/>     
        </div>


        <button type="submit" className='inputGroup'>Update user</button>
    </form>
      
    </div>
  );
}

export default Update;
