import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import Tracker from './Comps/ExpenseTracker/Tracker'
import ExpenseTable from "./Comps/Table/Table";
import expenses from './Comps/ExpenseDummyData/ExpenseDummyData'

function App() {
const [Expense, setExpense] = useState(expenses)

  return (
    <>
      <div className="Header">
        <span>Expense Tracker</span>
      </div>

      <div className="Expense-Tracker-Section">
        <Tracker setExpense={setExpense}/>
      </div>

      <div className="Table">
        <ExpenseTable expenses={Expense}/>
      </div>
    </>
  );
}

export default App;
