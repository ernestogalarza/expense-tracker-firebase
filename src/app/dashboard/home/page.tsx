"use client";
import { CardList, ModalExpense, TableList } from "@/expenses";
import { Expense } from "@/expenses/interfaces/expense";
import { useState,useEffect } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  addDoc,
  Timestamp,
} from "firebase/firestore";

export default function HomePage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedExpense, setSelectedExpense] = useState<Expense | undefined>();

  // Cargar gastos de Firebase
  const loadExpenses = async () => {
    const querySnapshot = await getDocs(collection(db, "expenses"));
    const data: Expense[] = querySnapshot.docs.map((doc) => {
      const d = doc.data();
      return {
        id: doc.id,
        description: d.description,
        amount: d.amount,
        category: d.category,
        date: d.date.toDate ? d.date.toDate() : new Date(d.date),
        createdAt: d.createdAt.toDate ? d.createdAt.toDate() : new Date(d.createdAt),
      };
    });
    setExpenses(data);
  };


  useEffect(() => {
    loadExpenses();
  }, []);

  const handleSaveExpense = async (expense: Expense) => {
    try {
      await addDoc(collection(db, "expenses"), {
        ...expense,
        createdAt: expense.createdAt,
      });
      loadExpenses();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteDoc(doc(db, "expenses", id));
    loadExpenses();
  };



  return (
    <div className="p-6">
      <button
        onClick={() => {
          setSelectedExpense(undefined);
          setModalOpen(true);
        }}
        className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Add Expense
      </button>


< TableList 
      expenses={expenses}
      setSelectedExpense={setSelectedExpense}
      setModalOpen={setModalOpen}
      handleDelete={handleDelete} />
     
    

      {modalOpen && (
        <ModalExpense
          initialData={selectedExpense}
          onClose={() => {
            setModalOpen(false);
            setSelectedExpense(undefined);
          }}
          onSave={handleSaveExpense}
        />
      )}
    </div>
  );
}


