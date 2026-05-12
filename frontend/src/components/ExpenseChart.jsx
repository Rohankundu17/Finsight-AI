import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts"

function ExpenseChart({ data }) {

  return (
    <div className="bg-zinc-900 p-6 rounded-2xl">

      <h2 className="text-2xl font-bold mb-6 text-white">
        Expense Analytics
      </h2>

      <PieChart width={400} height={300}>

        <Pie
          data={data}
          dataKey="amount"
          nameKey="category"
          outerRadius={100}
          label
        >

          {data.map((entry, index) => (

            <Cell
              key={index}
              fill={[
                "#3B82F6",
                "#10B981",
                "#F59E0B",
                "#EF4444",
                "#8B5CF6"
              ][index % 5]}
            />

          ))}

        </Pie>

        <Tooltip />

        <Legend />

      </PieChart>

    </div>
  )
}

export default ExpenseChart