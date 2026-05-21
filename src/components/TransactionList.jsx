import axios from 'axios';
import React from 'react'

function TransactionList({ transactions, fetchTransaction }) {
    const deleteTransaction = async(id)=>{
        await axios.delete(
            `https://mern-expensive-tracker.onrender.com/api/transactions/${id}` 
        ) 
        fetchTransaction() ;
    } ;
  return (
    <div className="bg-white mt-6 p-6 rounded-2xl shadow-lg">
        <h2 className='text-2xl font-bold mb-4'>
            Transactions
        </h2>
        {
            transactions.map((item)=> (
                <div 
                    key={item._id}
                    className='flex justify-between items-center border-b py-3'
                >
                    <div>
                        <h3 className='font-semibold'>{item.title}</h3>
                        <p className='text-sm text-gray-500'>
                            {item.category}
                        </p>
                    </div>
                    <div className='flex items-center gap-4'>
                        <p className={item.type === "Income" ? "text-green-600" :"text-red-600"}>
                            ₹ {item.amount}
                        </p>
                        <button 
                            onClick={()=> deleteTransaction(item._id)}
                            className='bg-red-500 text-white px-3 py-1 rounded'
                        >
                            Delete
                        </button>
                    </div>
                </div>
            ))
        }
    </div>  
  )
}

export default TransactionList ;