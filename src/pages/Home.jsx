import React, { useState } from 'react'
import "../App.css"
import { useDispatch } from 'react-redux'
import { setUsers } from '../slice/userSlice'
import { setFruits } from '../slice/fruitSlice'
import { useNavigate } from 'react-router-dom'

const Home = () => {
   const [formData, setFormData] = useState({
      name: '',
      email:'',
      city:''
   })

   const [inputData, setInputData] = useState({
      name: '',
      color: '',
      price : ''
   })

   const navigate =  useNavigate()
   const dispatch = useDispatch()
   const handleChange=(e)=>{
      const {name, value} = e.target;
      setFormData({...formData , [name] : value})
   }
   // console.log(formData);

   const handleSubmit = (e) => {
   e.preventDefault();

   if (!formData.name.trim()) {
      alert("Name is required");
      return;
   }
   if (!formData.email.trim()) {
      alert("Email is required");
      return;
   }
   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   if (!emailRegex.test(formData.email)) {
      alert("Enter a valid email");
      return;
   }
   if (!formData.city.trim()) {
      alert("City is required");
      return;
   }

   dispatch(setUsers(formData));
   alert("User created");
   setFormData({
      name: "",
      email: "",
      city: ""
   });

   setTimeout(() => {
      navigate("/users");
   }, 1000);
   };

   const handleinputData = (e)=>{
      const {name, value} = e.target
      setInputData({...inputData , [name] : value})
   }
   // console.log(inputData);

   const handleFruitSubmit = (e) => {
   e.preventDefault();

   if (!inputData.name.trim()) {
      alert("Fruit name is required");
      return;
   }
   if (!inputData.color.trim()) {
      alert("Color is required");
      return;
   }
   if (!inputData.price) {
      alert("Price is required");
      return;
   }
   if (Number(inputData.price) <= 0) {
      alert("Price must be greater than 0");
      return;
   }

   dispatch(setFruits(inputData));
   alert("Fruit created");

   setInputData({
      name: "",
      color: "",
      price: ""
   });
   setTimeout(()=>{
      navigate("/fruit");
   }, 1000);
   };
  
   
  return (
    <div>
      <div className='container'>
         <div>
            <h1>Create user</h1>
            <form onSubmit={handleSubmit}>
            {/* name  */}
               <label htmlFor="">Name : </label>
               <input 
                  type="text" 
                  placeholder="Enter your name"
                  name='name'
                  value={formData.name}
                  onChange={handleChange}
               /><br /><br />
            {/* email  */}
               <label htmlFor="">Email : </label>
               <input 
                  type="email"
                  placeholder="Enter your email"
                  name='email'
                  value={formData.email}
                  onChange={handleChange}
               /><br /><br />
            {/* city */}
               <label htmlFor="">City : </label>
               <input 
                  type="text"
                  placeholder="Enter your city"
                  name='city'
                  value={formData.city}
                  onChange={handleChange} 
                  /><br /><br />

               {/* submit  */}
               <button type="submit">Submit</button>
            </form>
         </div>
         <div>
      {/* fruit form  */}
      <h1>Create fruit</h1>
      <form onSubmit= {handleFruitSubmit}>
         {/* name  */}
         <label htmlFor="">Fruit Name : </label> 
         <input 
            type="text"
            placeholder='Enter the fruit name' 
            name = 'name'
            value = {inputData.name}
            onChange = {handleinputData}/> 
            <br /><br />
         {/* color  */}
         <label htmlFor="">Color: </label> 
         <input 
            type="text"
            placeholder='Enter color' 
            name = 'color'
            value = {inputData.color}
            onChange = {handleinputData}/> 
            
     <br /><br />
         {/* price  */}
         <label htmlFor="">Price : </label> 
         <input 
            type="number"
            placeholder='Enter the price' 
            name = 'price'
            value = {inputData.price}
            onChange = {handleinputData}/>
            <br /><br />

            <button type='submit'>Submit</button>
      </form>
      </div>
      </div>
      
    </div>
  )
}

export default Home