import axios from 'axios';
import React from 'react' ;
import { useState } from 'react';

function TransactionForm({fetchTransaction}) {

    const [formData, setFormData] = useState({
        title:"",
        amount:"",
        type:"",
        category:""
    });
    
    const handleChange =(e)=>{
        setFormData({
            ...formData , 
            [e.target.name] : e.target.value ,
        });
    }

    const handleSubmit =async (e) =>{
        e.preventDefault() ;
        try{
            await axios.post(
                "https://mern-expensive-tracker.onrender.com/api/transactions" ,formData 
            );

            setFormData({
                title:"",
                amount:"",
                type:"Income",
                category:"",
            });
            fetchTransaction();
        }catch(err){
            console.log(err);
        }

    }
  return (
    <div className='bg-white p-6 rounded-2xl shadow-lg '>
        <h2 className='text-2xl font-bold mb-4'>
            Add Transaction
        </h2>
        <form onSubmit={handleSubmit} className='space-y-4'>
            <input 
                type="text"
                name="title"
                placeholder="Title"
                value={formData.title}
                onChange={handleChange}
                className='w-full border p-3 rounded-lg'
            />
            <input 
                type ="text"
                name="amount"
                placeholder='Amount'
                value={formData.amount}
                onChange={handleChange}
                className="W-full border p-3 rounded-lg"
            />
            <select 
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full border p-3 rounded-lg"
            >
                <option>Income</option>
                <option>Expensive</option>
            </select>
            <input 
                type='text'
                name='category'
                placeholder='Category'
                value={formData.category}
                onChange={handleChange}
                className='w-full border p-3 rounded-lg'
            />
            <button className='bg-blue-600 text-white px-5 py-5 rounded-lg w-full'>
                Add
            </button>
        </form>
    </div>
  );
}

export default TransactionForm ;