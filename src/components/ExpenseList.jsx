import { useState } from "react";


function ExpenseList({ expenses, onDeleteExpense, onEditExpense, onDeleteAllExpenses  }) {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [sortOrder, setSortOrder] = useState("default");
    const [selectedDate, setSelectedDate] = useState("");
    const filteredExpenses = expenses.filter(expense =>
        expense.title.toLowerCase().includes(searchTerm.toLowerCase()) &&
        (selectedCategory === "All" || expense.category === selectedCategory) &&
        (selectedDate === "" || expense.date === selectedDate)    
    
    );
    const sortedExpenses = [...filteredExpenses];

    if (sortOrder === "low-high"){
    sortedExpenses.sort((a, b) => a.amount - b.amount);
    } 
    else if (sortOrder === "high-low"){
    sortedExpenses.sort((a, b) => b.amount - a.amount);
    }
    else if (sortOrder === "newest") {
        sortedExpenses.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
    else if (sortOrder === "oldest") {
        sortedExpenses.sort((a, b) => new Date(a.date) - new Date(b.date));
    }
    return (
        <>
            <h1>Expenses</h1>
            <input className="search-input" type="text" placeholder= "Search expenses.." value={searchTerm} onChange ={(e) => setSearchTerm(e.target.value)} />
            <select className="filter-select" value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)}>
                <option value="All">All Categories</option>
                <option value="Food">Food</option>
                <option value="Transport">Transport</option>
                <option value="Shopping">Shopping</option>
                <option value="Entertainment">Entertainment</option>
                <option value="Other">Other</option>

            </select>
            <select className="filter-select" value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                <option value="default">Default Order</option>
                <option value="low-high">Amount: Low to High</option>
                <option value="high-low">Amount: High to Low</option>
                <option value="newest">Date: Newest First</option>
                <option value="oldest">Date: Oldest First</option>
            </select>
            <input className="date-filter" type="date" value={selectedDate} onChange={(e) => setSelectedDate(e.target.value)} />
             {/*{expenses.length === 0 ? (
                 <p>No expenses added yet. Start by adding your first expense!</p>) : filteredExpenses.length === 0 ? (
                 <p>No matching expenses found. Try changing your search or filters.</p>) : null
            } */}
            {expenses.length === 0 ? (
                    <p className="empty-message">No expenses added yet. Start by adding your first expense!</p>
                ) : filteredExpenses.length === 0 ? (
                    <p className="empty-message">No matching expenses found. Try changing your search or filters.</p>
                ) : null}
            <ul>
                {/* {sortedExpenses.map((expense, index) => (<li key ={expense.id}> {expense.title} - {expense.amount} - {expense.category} - {expense.date} <button onClick={() => onDeleteExpense(expense.id)}> Delete </button> <button onClick={() => onEditExpense(expense)}>Edit</button></li>))} */}
                {sortedExpenses.map((expense, index) => (
                    <li className="expense-item" key={expense.id}>
                        <div className="expense-details">
                            <h3>{expense.title}</h3>
                            <p>{expense.category} | {expense.date}</p>
                         </div>

                        <div className="expense-actions">
                            <strong>₹{expense.amount}</strong>
                            <button onClick={() => onEditExpense(expense)}>Edit</button>
                            <button onClick={() => onDeleteExpense(expense.id)}>Delete</button>
                        </div>
                      </li>
            ))}
            </ul>
            <button className="delete-all-btn" onClick={onDeleteAllExpenses}> Delete all Expenses </button>
        </>
    );
}

export default ExpenseList;