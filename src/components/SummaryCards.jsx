import React from 'react'

function SummaryCards({transactions}) {
    const income = transactions 
        .filter((item) => item.type === "Income") 
        .reduce((acc,item)=> acc + item.amount, 0) ;

    const expense = transactions
        .filter((item)=> item.type === "Expensive")
        .reduce((acc,item) => acc + item.amount, 0) ;
    
    const balance = income - expense ;
    
  return (
    <div className='grid md:grid-cols-3 gap-5'>
        <div className='bg-white p-5 rounded-2xl shadow-lg'>
            <h3 className='text-gray-500'>Balance</h3>
            <p className='text-3xl font-bold '>₹ {balance}</p>
        </div>
        <div className='bg-green-100 p-5 rounded-2xl shadow-lg'>
            <h3 className='text-gray-500'>Income</h3>
            <p className='text-3xl font-bold text-green-600'>
                ₹ {income}
            </p>
        </div>
        <div className='bg-red-100 p-5 rounded-2xl shadow-lg'>
            <h3 className='text-gray-500'>Expense</h3>
            <p className='text-3xl font-bold text-red-600'>
                ₹ {expense}
            </p>
        </div>
    </div>
  )
}

export default SummaryCards ;