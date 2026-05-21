import React from 'react' ;
import TransactionForm from './components/TransactionForm';
import ExpenseChart from './components/ExpenseChart';
import TransactionList from './components/TransactionList';
import SummaryCards from './components/SummaryCards';
import { useEffect, useState } from 'react';
import axios from 'axios';


function App() {

  const [transactions, setTransactions] = useState([]) ;

  const fetchTransaction = async() => {
    const res = await axios.get("https://mern-expensive-tracker.onrender.com/api/transactions") ;
    setTransactions(res.data);
    console.log(res.data);
  } ;

  useEffect(()=>{
    fetchTransaction() ;
  },[]) ;
  return (
    <div className='min-h-screen bg-gray-100 p-6'>
        <h1 className='text-4xl font-bold text-center mb-8'>
          Expense Tracker
        </h1>
        <SummaryCards transactions={transactions}/>

        <div className="grid md:grid-cols-2 gap-6 mt-6">

          <TransactionForm fetchTransaction={fetchTransaction} />
          <ExpenseChart transactions = {transactions} />

        </div>

        <TransactionList 
          transactions = {transactions}
          fetchTransaction = {fetchTransaction} 
        />
    </div>
  )
}

export default App ;