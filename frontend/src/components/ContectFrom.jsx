import React, { useState } from 'react'
import axios from 'axios'

const ContectFrom = ({contects , setcontects}) => {

    const [name , setname] = useState('')
    const [company , setcompany] = useState('')
    const [email , setemail] = useState('')
    const [number , setnumber] = useState('')
    const [status , setstatus] = useState("Interested")

    const handleSubmit = async(e)=>{
        e.preventDefault()
        try {
            const res = await axios.post('http://localhost:5000/contects' , 
                { name , company , email , number , status } )
            setcontects([res.data , ...contects])

            setname('')
            setcompany('')
            setemail('')
            setnumber('')
            setstatus("Interested")

        } catch (error) {
            console.log(error)
        }
    }

  return (
    <>
        <form onSubmit={handleSubmit} className='space-y-6' autoComplete='off'>
            <input type="text" placeholder='Name' 
                className='bg-[#EFF4FF] p-3 rounded w-full text-[#0c002b] outline-0' 
                value={name} 
                onChange={(e)=>setname(e.target.value)}
                required
            />

            <input type="text" placeholder='Company name' 
                className='bg-[#EFF4FF] p-3 rounded w-full text-[#0c002b] outline-0' 
                value={company} 
                onChange={(e)=>setcompany(e.target.value)} 
                required
            />

            <input type="text" placeholder='Email' 
                className='bg-[#EFF4FF] p-3 rounded w-full text-[#0c002b] outline-0' 
                value={email} 
                onChange={(e)=>setemail(e.target.value)} 
                required
            />
            
            <input type="text" placeholder='Number' 
                className='bg-[#EFF4FF] p-3 rounded w-full text-[#0c002b] outline-0' 
                value={number} 
                onChange={(e)=>setnumber(e.target.value)} 
                required
            />

            <select name="" id="" 
                className='bg-[#EFF4FF] p-3 rounded w-full text-[#0c002b] outline-0 cursor-pointer' 
                value={status} onChange={(e)=>setstatus(e.target.value)}>
                <option value="Interested">Interested</option>
                <option value="Folloe-Up">Folloe-Up</option>
                <option value="Closed">Closed</option>
            </select>

            <button type='submit' 
                className='text-white py-3 px-4 rounded bg-[#00277a] cursor-pointer hover:bg-[#001a52] transition w-full mt-10'>
                Submit
            </button>
        </form>
    </>
  )
}

export default ContectFrom