import { Expense } from "@/expenses/interfaces/expense";

export function groupExpensesByMonth(expenses: Expense[]) {
  const grouped: Record<string, number> = {};

  expenses.forEach((exp) => {
    const month = new Date(exp.createdAt).toLocaleString("default", {
      month: "short",
      year: "numeric",
    });

    grouped[month] = (grouped[month] || 0) + exp.amount;
  });

  return Object.entries(grouped).map(([month, total]) => ({
    month,
    total,
  }));
}


export function groupExpensesByCategories(expenses: Expense[]) {
  const grouped: Record<string, number> = {};

  expenses.forEach((exp) => {
    exp.category.forEach((cat) => {
      grouped[cat] = (grouped[cat] || 0) + exp.amount;
    });
  });

  return Object.entries(grouped).map(([category, total]) => ({
    category,
    total,
  }));
}


export const chartType = [
  { code: "bar", name: "Bar Chart" },
  { code: "pie", name: "Pie Chart" },
];

export const timeFrames = [
  { code: "7", name: "Last 7 Days" },
  { code: "30", name: "Last 30 Days" },
  { code: "90", name: "Last 90 Days" },
  { code: "180", name: "Last 180 Days" },
  { code: "365", name: "Last 365 Days" },
];

export function filterExpensesByTimeFrame(expenses: Expense[], days: number) {
  const now = new Date();
  const pastDate = new Date(now);
  pastDate.setDate(now.getDate() - days);

  return expenses.filter((exp) => new Date(exp.createdAt) >= pastDate);
}