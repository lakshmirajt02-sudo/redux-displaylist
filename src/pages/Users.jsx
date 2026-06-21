import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { deleteUser } from '../slice/userSlice'

const Users = () => {
   const user =  useSelector((state)=>state.users.user)
   console.log(user);
   
   const dispatch = useDispatch()
   const handleDelete = (index)=>{
      const is_confirm =window.confirm ('Are you sure you want to delete this user')
      if(is_confirm){
         dispatch(deleteUser(index))
      }
      
   }
  return (
    <div className="users-page">
      <h1>Users List</h1>
      <div className="users-container">
         {user.map((item, i)=>(
            <div key = {i} className="user-card">
               <p><span>Name:</span> {item.name}</p>
               <p><span>Email:</span> {item.email}</p>
               <p><span>City:</span> {item.city}</p>
               <button onClick={()=>handleDelete(i)}>Delete</button>
               <hr />
            </div>
         ))}
      </div>
    </div>
  )
}

export default Users