"use client";
import { Charts } from "@/expenses";
import { Expense } from "@/expenses/interfaces/expense";
import { useState,useEffect } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  getDocs,
  deleteDoc,
  doc,
  Timestamp,
} from "firebase/firestore";

export default function ChartPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  const loadExpenses = async () => {
      const querySnapshot = await getDocs(collection(db, "expenses"));
      const data: Expense[] = querySnapshot.docs.map((d) => ({
        id: d.id,
        description: d.data().description,
        amount: d.data().amount,
        category: d.data().category,
        date: (d.data().createdAt as Timestamp).toDate(),
        createdAt: (d.data().createdAt as Timestamp).toDate(),
      }));
      setExpenses(data);
    };
  
    useEffect(() => {
      loadExpenses();
    }, []);


  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <Charts expenses={expenses} />
    </div>
  );
}