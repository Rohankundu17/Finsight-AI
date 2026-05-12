import ExpenseChart from "../components/ExpenseChart"
import { useState, useEffect } from "react"
import DashboardCard from "../components/DashboardCard"

function Dashboard() {

  const [expenses, setExpenses] = useState(0)
  const [expenseList, setExpenseList] = useState([])

  const [amount, setAmount] = useState("")
  const [category, setCategory] = useState("")

  useEffect(() => {
    fetchExpenses()
  }, [])

  async function fetchExpenses() {

    const response = await fetch(
      "http://127.0.0.1:8000/expenses"
    )

    const data = await response.json()

    setExpenses(data.total_expenses)
    setExpenseList(data.all_expenses)
  }

  async function addExpense() {

    const expenseData = {
  amount: Number(amount),
  category: category
}

    await fetch(
      "http://127.0.0.1:8000/add-expense",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify(expenseData)
      }
    )

    fetchExpenses()

    setAmount("")
    setCategory("")
  }
  async function deleteExpense(id) {

  await fetch(
    `http://127.0.0.1:8000/delete-expense/${id}`,
    {
      method: "DELETE"
    }
  )

  fetchExpenses()
}

  return (
    <div className="min-h-screen bg-zinc-950 text-white p-10">

      <h1 className="text-4xl font-bold">
        FinSight AI Dashboard
      </h1>

      <p className="text-zinc-400 mt-3">
        Welcome to your AI Financial Intelligence System
      </p>

      <div className="flex gap-4 mt-8">

        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="bg-zinc-900 p-3 rounded-xl"
        />

        <input
          type="text"
          placeholder="Enter Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="bg-zinc-900 p-3 rounded-xl"
        />

        <button
          onClick={addExpense}
          className="bg-white text-black px-6 rounded-xl"
        >
          Add Expense
        </button>

      </div>

      <div className="grid grid-cols-4 gap-6 mt-10">

        <DashboardCard
          title="Total Expenses"
          amount={`₹${expenses}`}
        />

        <DashboardCard
          title="Total Savings"
          amount="₹12,000"
        />

        <DashboardCard
          title="Monthly Budget"
          amount="₹40,000"
        />

        <DashboardCard
          title="AI Financial Score"
          amount="92%"
        />

      </div>
      <div className="mt-12">

  <h2 className="text-2xl font-bold mb-6">
    Expense History
  </h2>

  <div className="mt-12">
  <ExpenseChart data={expenseList} />
</div>

  <div className="space-y-4">

    {expenseList.map((expense, index) => (

      <div
        key={index}
        className="bg-zinc-900 p-4 rounded-xl flex justify-between items-center"
      >

        <div>
          <p className="font-semibold">
            {expense.category}
          </p>

          <p className="text-zinc-400">
            ₹{expense.amount}
          </p>
        </div>

        <button
          onClick={() => deleteExpense(expense.id)}
          className="bg-red-500 px-4 py-2 rounded-lg"
        >
          Delete
        </button>

      </div>

    ))}

  </div>

</div>

    </div>
  )
}

export default Dashboard