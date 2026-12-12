import {useState} from 'react';

//expense TrackerApp.jsx

function App() {
    const[transactions, setTransactions] = useState([]);
    const[title, setTitle] = useState('');
    const[amount, setAmount] = useState('');
    const[amountType, setAmountType] = useState('income');
    

    //add transactions amount
    function addTransaction(e){
        e.preventDefault();
        if(title === '' || amount === ''){
            alert('Please enter title and amount');
            return;
        }
        const newTransaction = {
            id: Date.now(),
            title: title,
            amount: parseFloat(amount),
            type: amountType
        };
        setTransactions([...transactions, newTransaction]);
        setTitle('');
        setAmount('');

        //delete transaction by id
        const deleteTransaction = (id) => {
            const updatedTransactions = transactions.filter(transaction => transaction.id !== id);
            setTransactions(updatedTransactions);
        }
        //total  income amount
        const totalIncome = transactions
        .filter((item) => item.type === "income")
        .reduce((total, item) => total + item.amount, 0);

    }
    //total expense amount
    const totalExpense = transactions
    .filter((item) => item.type === "expense")
    .reduce((total, item) => total + item.amount, 0);

    //TO CLACULATE TOTAL BALANCE
    const totalBalance = totalIncome - totalExpense;
}

    //delete transaction by id

    //total income amount
    //total expense amount