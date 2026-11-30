function Dashboard({expenses}){

const totalAmount = expenses.reduce((total,expense) => total + expense.amount,0 );
const expenseCount = expenses.length;
const averageExpense = expenseCount === 0 ? 0 : totalAmount / expenseCount;
const highestExpense = expenses.length === 0 ? 0 : Math.max(...expenses.map(expense => expense.amount));
const categoryTotals = expenses.reduce((totals, expense) => {
    totals[expense.category] = (totals[expense.category] || 0) + expense.amount;
    return totals;
}, {});
return(
<>
   {/* <h1> Total </h1>
    <h1> Total Amount : {totalAmount} </h1>
    <h2> Number of Expenses: {expenseCount}</h2>
    <h2>Average Expense: {averageExpense.toFixed(2)}</h2>
    <h2>Highest Expense: {highestExpense}</h2>
    <h2>Category-wise Expenditure</h2>
    <ul>
    {Object.entries(categoryTotals).map(([category, amount]) => (
        <li key={category}>
            {category}: {amount}
        </li>
    ))}
    </ul> */}
    <div className="dashboard">
        <h1>Dashboard</h1>

        <div className="dashboard-cards">
            <div className="dashboard-card">
                <h3>Total Amount</h3>
                <h2>₹{totalAmount.toFixed(2)}</h2>
            </div>

            <div className="dashboard-card">
                <h3>Number of Expenses</h3>
                <h2>{expenseCount}</h2>
            </div>

            <div className="dashboard-card">
                <h3>Average Expense</h3>
                <h2>₹{averageExpense.toFixed(2)}</h2>
            </div>

            <div className="dashboard-card">
                <h3>Highest Expense</h3>
                <h2>₹{highestExpense.toFixed(2)}</h2>
            </div>
        </div>

        <div className="category-dashboard">
            <h2>Category-wise Expenditure</h2>
            <ul>
                {Object.entries(categoryTotals).map(([category, amount]) => (
                    <li key={category}>
                        {category}: ₹{amount.toFixed(2)}
                    </li>
                ))}
            </ul>
        </div>
    </div>
</>
);
}

export default Dashboard;