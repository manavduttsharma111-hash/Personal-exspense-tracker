import { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";

const Balance = () => {
  const { state } = useContext(ExpenseContext);

  const total = state.reduce((acc, item) => acc + item.amount, 0);

  return <h2>Balance: ₹{total}</h2>;
};

export default Balance;