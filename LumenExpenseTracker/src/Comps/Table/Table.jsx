import React, { useState } from "react";
import './Table.css';
const ExpenseTable = ({expenses}) => {
  const [category, setCategory] = useState("All");

//   const expenses = [
//     { id: crypto.randomUUID(), title: "Milk & Bread", category: "Groceries", amount: 450 },
//     { id: crypto.randomUUID(), title: "T-Shirt", category: "Clothes", amount: 1200 },
//     { id: crypto.randomUUID(), title: "Electricity Bill", category: "Bills", amount: 2300 },
//     { id: crypto.randomUUID(), title: "Rice Bag", category: "Groceries", amount: 900 },
//     { id: crypto.randomUUID(), title: "Jeans", category: "Clothes", amount: 1800 },
//     { id:crypto.randomUUID(), title:"total", category:"", amount:"" }
    
//   ];

  const filteredExpenses =
    category === "All"
      ? expenses
      : expenses.filter((item) => item.category === category);

  return (
    <div className="p-5">
      <table
        border="1"
        cellPadding="10"
        style={{
          width: "100%",
          borderCollapse: "collapse", 
          textAlign: "center",
        }}
      >
        <thead>
          <tr>
            <th>Title</th>

            <th>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                style={{ padding: "5px" }}
              >
                <option value="All">All</option>
                <option value="Groceries">Groceries</option>
                <option value="Clothes">Clothes</option>
                <option value="Bills">Bills</option>
              </select>
            </th>

            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
          {filteredExpenses.map((item) => (
            <tr key={item.id}>
              <td>{item.title}</td>
              <td>{item.category}</td>
              <td>₹ {item.amount}</td>
              
            </tr>
          ))}

          {filteredExpenses.length === 0 && (
            <tr>
              <td colSpan="3">No Data Found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default ExpenseTable;