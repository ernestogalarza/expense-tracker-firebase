'use client'
import React, { ChangeEvent, useState } from "react";
import { Expense } from "../interfaces/expense";
import { CategoryInput } from "./CategoryInput";

interface ModalProps {
  initialData?: Expense;
  onClose: () => void;
  onSave: (expense: Expense) => void;
}

export const ModalExpense = ({ initialData, onClose, onSave }: ModalProps) => {
  const [formData, setFormData] = useState<Expense>({
    id: initialData?.id || crypto.randomUUID(),
    description: initialData?.description || "",
    amount: initialData?.amount || 0,
    category: initialData?.category || [],
    date: initialData?.date || new Date(),
    createdAt: initialData?.createdAt || new Date(),
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : name === "date" ? new Date(value) : value,
    }));
  };

  const handleSubmit = () => {
    onSave(formData);
    onClose();
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black/50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
        <div className="flex justify-between items-center border-b pb-2 mb-4">
          <h2 className="text-lg font-semibold">{initialData ? "Edit Expense" : "Add Expense"}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">✕</button>
        </div>

        <div className="space-y-4">
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter description"
            className="w-full border rounded px-3 py-2"
          />
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="Enter amount"
            className="w-full border rounded px-3 py-2"
          />
          <CategoryInput formData={formData} setFormData={setFormData} />
          <input
            type="date"
            name="createdAt"
            value={formData.createdAt.toISOString().split("T")[0]}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
          />
        </div>

        <div className="flex justify-end space-x-3 mt-6">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300 text-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 text-white text-sm"
          >
            {initialData ? "Update" : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
}