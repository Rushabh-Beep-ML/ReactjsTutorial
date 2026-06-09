import React, { useState } from "react";
import "./Tracker.css";

const Tracker = ({ setExpense }) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("All");

  const formHandler = (event) => {
    event.preventDefault();

    const expense = {
      id: crypto.randomUUID(),
      title,
      amount,
      category,
    };

    setExpense((prevExpense) => [...prevExpense, expense]);

    // Clear form
    setTitle("");
    setAmount("");
    setCategory("All");
  };

  console.log({
    title,
    amount,
    category,
  })

  return (
    <div className="Main-Tracker-Section">
      <form onSubmit={formHandler}>
        <div className="title">
          <label>Title</label>
          <input
            type="text"
            placeholder="Title"
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        <div className="Amount">
          <label>Amount</label>
          <input
            type="number"
            placeholder="Amount"
            name="amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="Category">
          <label>Category</label>
          <select
            name="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Groceries">Groceries</option>
            <option value="Clothes">Clothes</option>
            <option value="Bills">Bills</option>
          </select>
        </div>

        <div className="Btn">
          <button type="submit">Add</button>
        </div>
      </form>
    </div>
  );
};

export default Tracker;