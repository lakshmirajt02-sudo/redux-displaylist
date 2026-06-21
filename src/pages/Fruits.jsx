import React from 'react'
import { useSelector , useDispatch} from 'react-redux'
import { deleteFruit } from '../slice/fruitSlice'

const Fruits = () => {
   const fruit = useSelector((state)=> state.fruits.fruit)
   const dispatch= useDispatch()

   const handleDelete=(index)=>{
      const isConfirm = window.confirm('Are you sure you want to dleete this fruit}')
      if(isConfirm){
         dispatch(deleteFruit(index))
      }
      
   }
  return (
    <div className="users-page">
      <h1>Fruit List</h1>
      <div className="users-container">
         {fruit.map((item, id)=>(
            <div key = {id} className="user-card">
               <p>Fruit Name : {item.name}</p>
               <p>Color :{item.color}</p>
               <p>Price : ${item.price}</p>
               <button onClick={()=>handleDelete(id)}>Delete</button>
             </div>
         ))}
      </div>

    </div>
  )
}

export default Fruits