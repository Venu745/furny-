
import React, { useEffect, useState } from 'react'
import { useAppContext } from '../../context/AppContext'
import axios from 'axios';
import toast from 'react-hot-toast';
import { useNavigate } from "react-router-dom";

const AdminLogin = () => {
      
    const {isAdmin , setIsAdmin,  axios} = useAppContext()
    const [email, setEmail] =useState('');
    const [password, setPassword] = useState('')
    const navigate = useNavigate();

    const onSubmitHandler = async(event) => {
       try{
           event.preventDefault();
           const {data} = await axios.post('/api/admin/login', {email, password})
           if(data.success){
            setIsAdmin(true)
            navigate('/admin')
           }else{
            toast.error(data.message)
           }
       }catch(error){
            toast.error(error.message)
       }
    }


     useEffect(() => {
         if(isAdmin){
            navigate('/admin')
         }
     },[isAdmin])
  return !isAdmin && (
    <form onSubmit={onSubmitHandler}
     className='min-h-screen flex items-center text-sm text-gray-600'
    >
          <div className='flex flex-col gap-5 m-auto items-start p-8 py-12 min-w-80 sm:min-w-88 rounded-lg shadow-xl border border-gray-200'>
               <p className='text-2xl font-medium m-auto'> 
                  <span className='text-black'>
                    Admin </span>
                  Login
               </p>
                <div className='w-full'>
                     <p>Email</p>
                     <input onChange={(e) => setEmail(e.target.value)} value={email} 
                       className='border border-gray-200 rounded w-full p-2 mt-1 outline-gray-900'
                     type="email"  placeholder='enter your email'/>
                </div>
                <div className='w-full'>
                     <p>Password</p>
                     <input  onChange={(e) => setPassword(e.target.value)} value={password} 
                       className='border border-gray-200 rounded w-full p-2 mt-1 outline-gray-900'
                     type="password" placeholder='enter your password' />
                </div>
                <button  className='bg-gray-800 text-white w-full py-2 rounded-md cursor-pointer'
                >Login</button>
          </div>
    </form>
  )
}

export default AdminLogin
