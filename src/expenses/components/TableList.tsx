import { Expense } from "../interfaces/expense";

import { IoTrash, IoPencilOutline } from 'react-icons/io5'
interface Props {
    expenses: Expense[];
    setSelectedExpense: (expense: Expense | undefined) => void;
    setModalOpen: (open: boolean) => void;
    handleDelete: (id: string) => void;
}
export const TableList =({
    expenses,
    setSelectedExpense,
    setModalOpen,
    handleDelete }: Props) => {
  return (
   <div className="m-5">
  {expenses.length === 0 ? (
    <p className="text-center text-gray-500 mt-6">No expenses found.</p>
  ) : (
    <>
      {/* Tabla en desktop */}
      <div className="hidden md:block overflow-hidden rounded-lg border border-gray-200 shadow-md">
        <table className="w-full border-collapse bg-white text-left text-sm text-gray-500">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-4 font-medium text-gray-900">Description</th>
              <th className="px-6 py-4 font-medium text-gray-900">Amount</th>
              <th className="px-6 py-4 font-medium text-gray-900">Categories</th>
              <th className="px-6 py-4 font-medium text-gray-900"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 border-t border-gray-100">
            {expenses.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4">{item.description}</td>
                <td className="px-6 py-4">$ {item.amount}</td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-2">
                    {item.category?.map((cat) => (
                      <span
                        key={cat}
                        className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-600"
                      >
                        {cat}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-end gap-4">
                    <button
                      onClick={() => {
                        setSelectedExpense(item);
                        setModalOpen(true);
                      }}
                      className="px-3 py-1 bg-yellow-400 rounded hover:bg-yellow-500 text-sm"
                    >
                      <IoPencilOutline size={16} />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
                    >
                      <IoTrash size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cards en mobile */}
      <div className="block md:hidden space-y-4">
        {expenses.map((item) => (
          <div
            key={item.id}
            className="rounded-lg border border-gray-200 shadow p-4 bg-white"
          >
            <p className="font-semibold text-gray-900">{item.description}</p>
            <p className="text-gray-600 text-sm mb-2">$ {item.amount}</p>
            <div className="flex flex-wrap gap-2 mb-3">
              {item.category?.map((cat) => (
                <span
                  key={cat}
                  className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2 py-1 text-xs font-semibold text-blue-600"
                >
                  {cat}
                </span>
              ))}
            </div>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => {
                  setSelectedExpense(item);
                  setModalOpen(true);
                }}
                className="px-3 py-1 bg-yellow-400 rounded hover:bg-yellow-500 text-sm"
              >
                <IoPencilOutline size={16} />
              </button>
              <button
                onClick={() => handleDelete(item.id)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
              >
                <IoTrash size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  )}
</div>
  )
}
