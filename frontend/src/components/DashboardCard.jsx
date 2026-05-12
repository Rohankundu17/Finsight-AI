function DashboardCard(props) {
  return (
    <div className="bg-zinc-900 p-6 rounded-2xl shadow-lg">
      <h2 className="text-zinc-400 text-lg">
        {props.title}
      </h2>

      <p className="text-3xl font-bold mt-2">
        {props.amount}
      </p>
    </div>
  )
}

export default DashboardCard