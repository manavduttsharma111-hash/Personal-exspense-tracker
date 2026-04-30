import { useState, useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

const AddTransaction = () => {
  const [text, setText] = useState("");
  const [amount, setAmount] = useState("");
  const { dispatch } = useContext(ExpenseContext);

const handleSubmit = (e) => {
  e.preventDefault();

  if (!text || !amount) return; // prevent empty

  const newTransaction = {
    id: Date.now(),
    text,
    amount: +amount,
  };

  dispatch({ type: "ADD", payload: newTransaction });

  setText("");
  setAmount("");
};

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter description"
        value={text}
        onChange={(e) => setText(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Enter amount (+income, -expense)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />
      <button type="submit">Add</button>
    </form>
  );
};

export default AddTransaction;