import { useContext, useState, useEffect } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import AddTransaction from "../components/AddTransaction";
import TransactionList from "../components/TransactionList";
import "../App.css";

const Home = () => {
  const { state } = useContext(ExpenseContext);

  // Dark mode (saved in localStorage)
  const [darkMode, setDarkMode] = useState(
    JSON.parse(localStorage.getItem("darkMode")) || false
  );

  useEffect(() => {
    localStorage.setItem("darkMode", JSON.stringify(darkMode));
  }, [darkMode]);

  
  const income = state
    .filter((t) => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const expense = state
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const balance = income + expense;

  return (
    <div className={darkMode ? "dark" : ""}>
      
    
      <div className="navbar">
        <h2>💰 Expense Tracker</h2>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "☀️" : "🌙"}
        </button>
      </div>

      <div className="container">
          <div className="grid grid-3">
          
          <div className="card summary">
            <h2>Balance</h2>
            <p className="balance">₹{balance}</p>
          </div>

          <div className="card summary">
            <h2>Income</h2>
            <p className="income">₹{income}</p>
          </div>

          <div className="card summary">
            <h2>Expense</h2>
            <p className="expense">₹{Math.abs(expense)}</p>
          </div>

        </div>

       
        <div className="grid grid-2" style={{ marginTop: "20px" }}>
          
         
          <div className="card">
            <h3>Add Transaction</h3>
            <AddTransaction />
          </div>

          
          <div className="card">
            <h3>Transactions</h3>
            <TransactionList />
          </div>

        </div>

      </div>
    </div>
  );
};

export default Home;