import { Expense } from "../interfaces/expense";

interface Props {
    expenses: Expense[];
    setSelectedExpense: (expense: Expense | undefined) => void;
    setModalOpen: (open: boolean) => void;
    handleDelete: (id: string) => void;
}

export const CardList = ({expenses,setSelectedExpense,setModalOpen,handleDelete }: Props) => {
  return (
    <ul className="mt-6 space-y-2">
        { expenses.map((exp) => (
          <li
            key={exp.id}
            className="flex justify-between items-center border p-3 rounded"
          >
            <div>
              <p>
                <strong>{exp.description}</strong> - ${exp.amount}
              </p>
              <p className="text-sm text-gray-600">
                Categories: {exp.category && exp.category.length>0?  exp.category.join(",") :  ""}
              </p>
              <p className="text-xs text-gray-500">
                {new Date(exp.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div className="space-x-2">
              <button
                onClick={() => {
                  setSelectedExpense(exp);
                  setModalOpen(true);
                }}
                className="px-3 py-1 bg-yellow-400 rounded hover:bg-yellow-500 text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(exp.id)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
  )
}
