// contexts/budget-context.tsx
import React, { createContext, useContext, useEffect, useState } from "react";
import { storage } from "@/data/storage";
import { getCurrentBudgetMonthId } from "@/api/budgets";

type BudgetContextValue = {
  budgetId: number | null; // null = loading, 0 = none selected
  budgetMonthId: number | null; // null = loading, 0 = none selected
  selectBudget: (id: number) => Promise<void>;
  selectBudgetMonth: (id: number) => Promise<void>;
  clearBudget: () => Promise<void>;
};

const BudgetContext = createContext<BudgetContextValue | undefined>(undefined);

export function BudgetProvider({ children }: { children: React.ReactNode }) {
  const [budgetId, setBudgetId] = useState<number | null>(null);
  const [budgetMonthId, setBudgetMonthId] = useState<number | null>(null);

  // Load saved values once when the app starts
  useEffect(() => {
    const load = async () => {
      const [storedBudgetId, storedMonthId] = await Promise.all([
        storage.getBudgetId(),
        storage.getBudgetMonthId(),
      ]);
      setBudgetId(storedBudgetId || 0);
      setBudgetMonthId(storedMonthId || 0);
    };
    load();
  }, []);

  // New budget → defaults to its current month (0 if not created yet)
  const selectBudget = async (id: number) => {
    const monthId = await getCurrentBudgetMonthId(id);
    setBudgetId(id);
    setBudgetMonthId(monthId);
    await storage.saveBudgetId(id);
    await storage.saveBudgetMonthId(monthId);
  };

  // Browsing to another month of the same budget
  const selectBudgetMonth = async (id: number) => {
    setBudgetMonthId(id);
    await storage.saveBudgetMonthId(id);
  };

  // Logout / 401
  const clearBudget = async () => {
    setBudgetId(0);
    setBudgetMonthId(0);
    await storage.removeBudgetId();
    await storage.removeBudgetMonthId();
  };

  return (
    <BudgetContext.Provider
      value={{
        budgetId,
        budgetMonthId,
        selectBudget,
        selectBudgetMonth,
        clearBudget,
      }}
    >
      {children}
    </BudgetContext.Provider>
  );
}

// The hook screens use: const { budgetId, budgetMonthId } = useBudget();
export function useBudget() {
  const context = useContext(BudgetContext);
  if (!context) throw new Error("useBudget must be used inside BudgetProvider");
  return context;
}
