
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
            <div className="summary">

                <div>
                    <h3>Total Income</h3>
                    <h2>Rs. {totalIncome}</h2>
                </div>

                <div>
                    <h3>Total Expense</h3>
                    <h2>Rs. {totalExpense}</h2>
                </div>

                <div>
                    <h3>Balance</h3>
                    <h2>Rs. {balance}</h2>
                </div>

            </div>
            <form onSubmit={addTransaction}>
                <div className="form-group">
                    <label htmlFor="title">Title</label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="amount">Amount</label>
                    <input
                        type="number"
                        id="amount"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="type">Type</label>
                    <select
                        id="type"
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                    >
                        <option value="income">Income</option>
                        <option value="expense">Expense</option>
                    </select>
                </div>
                <button type="submit">Add Transaction</button>
            </form>
        </div>
    )
}

