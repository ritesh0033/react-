
import { useState } from "react";


function App() {

    const [transactions, setTransactions] = useState([]);
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState("income");

    // Add Transaction
    function addTransaction(e) {
        e.preventDefault();

        if (title === "" || amount === "") {
            alert("Please fill all the fields");
            return;
        }

        const newTransaction = {
            id: Date.now(),
            title: title,
            amount: Number(amount),
            type: type
        };

        setTransactions([...transactions, newTransaction]);

        setTitle("");
        setAmount("");
        setType("income");
    }

    // Delete Transaction
    function deleteTransaction(id) {
        const updatedTransactions = transactions.filter(
            (item) => item.id !== id
        );

        setTransactions(updatedTransactions);
    }

    // Calculate Total Income
    const totalIncome = transactions
        .filter((item) => item.type === "income")
        .reduce((total, item) => total + item.amount, 0);

    // Calculate Total Expense
    const totalExpense = transactions
        .filter((item) => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0);

    // Calculate Balance
    const balance = totalIncome - totalExpense;

    return (
        <div className="container">
            <h1>Expense Tracker</h1>
            <p>Total Income: ${totalIncome.toFixed(2)}</p>
            <p>Total Expense: ${totalExpense.toFixed(2)}</p>
            <p>Balance: ${balance.toFixed(2)}</p>
        </div>
    )
}

20000
100.02
19800.022