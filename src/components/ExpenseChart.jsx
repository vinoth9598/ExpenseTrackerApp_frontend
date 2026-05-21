import {
   PieChart,
   Pie,
   Cell,
   Tooltip,
   Legend,
} from "recharts";

function ExpenseChart({ transactions }) {

   const income = transactions
      .filter((item) => item.type === "Income")
      .reduce((acc, item) => acc + item.amount, 0);

   const expense = transactions
      .filter((item) => item.type === "Expensive")
      .reduce((acc, item) => acc + item.amount, 0);

   const data = [
      {
         name: "Income",
         value: income,
      },
      {
         name: "Expense",
         value: expense,
      },
   ];

   const COLORS = ["#22c55e", "#ef4444"];

   return (
      <div className="bg-white p-6 rounded-2xl shadow-lg flex justify-center">

         <PieChart width={350} height={300}>

            <Pie
               data={data}
               cx="50%"
               cy="50%"
               outerRadius={100}
               dataKey="value"
               label
            >
               {
                  data.map((entry, index) => (
                     <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                     />
                  ))
               }
            </Pie>

            <Tooltip />
            <Legend />

         </PieChart>

      </div>
   );
}

export default ExpenseChart;