import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Expense, ExpensesContextType } from '/Users/ADM-DGIP/gastos-compartidos/types'; // importa tus tipos

// Tipamos el contexto
const ExpensesContext = createContext<ExpensesContextType | undefined>(undefined);

interface ExpensesProviderProps {
  children: ReactNode;
}

export const ExpensesProvider = ({ children }: ExpensesProviderProps) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  useEffect(() => {
    loadExpenses();
  }, []);

  const loadExpenses = async () => {
    const data = await AsyncStorage.getItem('expenses');
    if (data) setExpenses(JSON.parse(data));
  };

  const addExpense = async (expense: Expense) => {
    const newExpenses = [...expenses, expense];
    setExpenses(newExpenses);
    await AsyncStorage.setItem('expenses', JSON.stringify(newExpenses));
  };

  return (
    <ExpensesContext.Provider value={{ expenses, addExpense }}>
      {children}
    </ExpensesContext.Provider>
  );
};

// Hook tipado
export const useExpenses = (): ExpensesContextType => {
  const context = useContext(ExpensesContext);
  if (!context) {
    throw new Error('useExpenses must be used within an ExpensesProvider');
  }
  return context;
};
