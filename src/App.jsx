import { useState, useEffect  } from "react";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Dashboard from "./pages/Dashboard";


function App(){

  const [expenses, setExpenses] = useState(() => {
    try {
        const savedExpenses = localStorage.getItem("expenses");

        return savedExpenses ? JSON.parse(savedExpenses) : [];
    } catch (error) {
        console.log("Error loading expenses:", error);
        return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  const [editingExpense, setEditingExpense] = useState(null);

  function addExpense(newExpense){
    setExpenses([...expenses,newExpense]);
  }

  function deleteExpense(id) {
    setExpenses(expenses.filter(expense => expense.id !== id));
  } 

  function updateExpense(id, updatedExpense) {
    setExpenses(expenses.map(expense => expense.id === id? updatedExpense : expense))
  }
  function startEditing(expense) {
    setEditingExpense(expense)
    
  }
  function finishEditing() {
    setEditingExpense(null);
  }
  function deleteAllExpenses() {
    const confirmDelete = window.confirm("Are you sure you want to delete all expenses?");

    if (confirmDelete) {
        setExpenses([]);
    }
  }

  return (
  <div className="container">
    <h1 className="main-heading">Expense Tracker</h1>
    <p className="subtitle">Manage your daily expenses</p>
    <ExpenseForm onAddExpense={addExpense} onUpdateExpense={updateExpense} editingExpense={editingExpense} onFinishEditing={finishEditing} />
    <ExpenseList expenses={expenses} onDeleteExpense={deleteExpense} onEditExpense={startEditing} onDeleteAllExpenses={deleteAllExpenses} />
    <Dashboard expenses={expenses} />
  </div>
  );

}

export default App;


