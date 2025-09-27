import React from 'react'
import { Expense } from '../interfaces/expense';
import { groupExpensesByCategories, groupExpensesByMonth } from '@/utils/expenseUtils';
import { BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, Legend, ResponsiveContainer } from "recharts";


const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#C71585", "#8A2BE2"];

interface Props {
  expenses: Expense[];
}


export const Charts = ({ expenses }: Props) => {
  const categoryData =  groupExpensesByCategories(expenses);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
      {/* Bar Chart */}
      <div className="p-4 border rounded-xl shadow bg-white">
        <h2 className="text-lg font-semibold mb-4">Expenses by Category (Bar)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={categoryData}>
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="total" fill="#8884d8" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Pie Chart */}
      <div className="p-4 border rounded-xl shadow bg-white">
        <h2 className="text-lg font-semibold mb-4">Expenses by Category (Pie)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={categoryData}
              dataKey="total"
              nameKey="category"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {categoryData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}