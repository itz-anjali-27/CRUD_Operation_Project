import React, { use } from 'react';
import { Link } from 'react-router-dom';
import './User.css';
import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react';
import toast from 'react-hot-toast';


function User() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get("http://localhost:8000/api/user/getAll");
                console.log(response.data);
                setUsers(response.data.users);
            }
            catch (err) {
                console.log(err);
            }
        }
        fetchData();
    }, [])

    const deleteUser = async (id) => {
        try {
            await axios.delete(`http://localhost:8000/api/user/delete/${id}`);      
            setUsers(users.filter(user => user._id !== id));
            toast.success("User deleted successfully");
        }
        catch (err) {
            console.log(err);
        }
    }
    return (
        <div className='userTable'>
            <Link to="/add" className='addButton'>
                Add User
            </Link>
            <table border={1} cellPadding={0} cellSpacing={0}>
                <thead>
                    <tr>
                        <th>S.No</th>
                        <th>fname</th>
                        <th>lname</th>
                        <th>Email</th>
                        <th>Action</th>

                    </tr>
                </thead>
                <tbody>
                    {
                        users.map((user, index) => (
                            <tr key={user._id}>
                                <td>{index + 1}</td>
                                <td>{user.fname}</td>
                                <td>{user.lname}</td>
                                <td>{user.email}</td>
                                <td>
                                    <button className='actionBtn' onClick={()=>deleteUser(user._id)}>Delete</button>
                                    <Link to={`/update/${user._id}`} className='actionBtn2'>
                                        Edit
                                    </Link>
                                </td>
                            </tr>))
                    }
                </tbody>
            </table>

        </div>
    );
}

export default User;
