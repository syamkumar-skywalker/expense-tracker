import { useState, useEffect } from "react";

function ExpenseForm( {onAddExpense, onUpdateExpense, editingExpense, onFinishEditing }){

    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");

    useEffect(() => {
      if (editingExpense !== null) {
          setTitle(editingExpense.title);
          setAmount(editingExpense.amount);
          setCategory(editingExpense.category);
      }
    }, [editingExpense]);
    
    function handleSubmit(e){
        e.preventDefault();
        if(title.trim() === ""){
            alert("Please enter a title");
            return;
        }
        if(Number(amount) <=0 || Number.isNaN(Number(amount)) || amount ===""){
            alert("Please enter a valid amount");
            return;
        }
        if(category === ""){
          alert("Please select a category");
          return;
        }
        if (editingExpense === null) {
          onAddExpense({
              title,
              amount: Number(amount),
              category,
              date: new Date().toISOString().split("T")[0],
              id: Date.now()
          });
        } else {
          onUpdateExpense(editingExpense.id, {
              id: editingExpense.id,
              title,
              amount: Number(amount),
              category,
              date: editingExpense.date
          });

          onFinishEditing();
        }
        setTitle("");
        setAmount("");
        setCategory("");
    }


    return (
      <form onSubmit ={handleSubmit}>
        <h1>{editingExpense ? "Edit Expense" : "Add Expense"}</h1>
        <input id="title" type="text" placeholder="Title" value = {title} onChange = {(e) => setTitle(e.target.value)} />
        <input id="amount" type="number" placeholder="Amount" value = {amount} onChange = {(e) => setAmount(e.target.value)} />
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Transport">Transport</option>
          <option value="Shopping">Shopping</option>
          <option value="Entertainment">Entertainment</option>
          <option value="Other">Other</option>
        </select>
        <button type ="submit"> {editingExpense ? "Update Expense" : "Add Expense"} </button>
      </form>
    );
  }
  
  export default ExpenseForm;