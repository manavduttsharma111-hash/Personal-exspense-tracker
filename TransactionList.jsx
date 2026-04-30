import { useContext, useState} from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import "../App.css";

const TransactionList = () => {
  const { state, dispatch } = useContext(ExpenseContext);
  const [search, setSearch] = useState("");

  return (
    <div>
      {/* 🔍 Search Input */}
      <input
        className="search-input"
        type="text"
        placeholder="🔍 Search transactions..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* 📋 Transaction List */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {state
          .filter((item) =>
            item.text.toLowerCase().includes(search.toLowerCase())
          )
          .map((item) => (
            <li key={item.id} className="transaction">
              
              {/* Left side */}
              <span>
                {item.text} -{" "}
                <span className={item.amount >= 0 ? "income" : "expense"}>
                  ₹{item.amount}
                </span>
              </span>

              {/* Delete button */}
              <button
                className="delete-btn"
                onClick={() =>
                  dispatch({ type: "DELETE", payload: item.id })
                }
              >
                ❌
              </button>

            </li>
          ))}
      </ul>
    </div>
  );
};

export default TransactionList;