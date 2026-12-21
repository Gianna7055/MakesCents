import makesCentsAxios from "@/data/datasource";
import { SummaryBudgetResponse } from "@/types/summary-budget-response";
import { isNotFound, parse } from "./helpers";
import { GetUserBudgetsResponse } from "@/types/get-user-budgets-response";
import { Month } from "@/types/month";
import { GetBudgetMonthDTOModel } from "@/types/get-budget-month-dto-model";
import { GetBudgetMonthResponse } from "@/types/get-budget-month-response";
import { getCurrentMonth } from "@/utils/dates";
import { CreateBudgetRequest } from "@/types/create-budget-request";
import { BaseIdResponse } from "@/types/base-id-response";
import { UpdateBudgetRequest } from "@/types/update-budget-request";
import { BaseResponse } from "@/types/base-response";
import { CreateBudgetMonthRequest } from "@/types/create-budget-month-request";
import { GetYearBudgetDTOModel } from "@/types/get-year-budget-dto-model";
import { GetYearBudgetsResponse } from "@/types/get-year-budgets-response";
import { UpdateBudgetMonthRequest } from "@/types/update-budget-month-request";

// POST /api/budgets
// Returns the new budgetId
export const createBudget = async (
  request: CreateBudgetRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.post("/api/budgets", request);
  return parse<BaseIdResponse>(data).id;
};

// PUT /api/budgets/{budgetId}
// Returns the updated budgetId
export const updateBudget = async (
  budgetId: number,
  request: UpdateBudgetRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.put(
    `/api/budgets/${budgetId}`,
    request,
  );
  return parse<BaseIdResponse>(data).id;
};

// DELETE /api/budgets/{budgetId}
// Returns a status result
export const deleteBudget = async (budgetId: number): Promise<boolean> => {
  const { data } = await makesCentsAxios.delete(`/api/budget/${budgetId}`);
  return parse<BaseResponse>(data).httpStatus === 200;
};

// GET /api/budgets
export const getUserBudgets = async (): Promise<SummaryBudgetResponse[]> => {
  const { data } = await makesCentsAxios.get("/api/budgets");
  return parse<GetUserBudgetsResponse>(data).budgets;
};

// POST /api/budgets/{budgetId}/months
export const createBudgetMonth = async (
  budgetId: number,
  request: CreateBudgetMonthRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.post(
    `/api/budgets/${budgetId}/months`,
    request,
  );
  return parse<BaseIdResponse>(data).id;
};

// GET /api/budgets/{budgetId}/months/year/{year}/month/{month} → null if not created yet
export const getBudgetMonth = async (
  budgetId: number,
  year: number,
  month: Month,
): Promise<GetBudgetMonthDTOModel | null> => {
  try {
    const { data } = await makesCentsAxios.get(
      `/api/budgets/${budgetId}/months/year/${year}/month/${month}`,
    );
    return parse<GetBudgetMonthResponse>(data).budget;
  } catch (error) {
    if (isNotFound(error)) return null;
    throw error;
  }
};

// GET /api/budgets/{budgetId}/all/year/{year}/month/{month}
// Get a years worth of budgets for the year leading up to the requested month and year
export const getYearBudgets = async (
  budgetId: number,
  year: number,
  month: Month,
): Promise<GetYearBudgetDTOModel[]> => {
  const { data } = await makesCentsAxios.get(
    `/api/budgets/${budgetId}/all/year/${year}/month/${month}`,
  );
  return parse<GetYearBudgetsResponse>(data).budgets;
};

// GET /api/budgets/months/{budgetMonthId}
// Mirrors GetBudgetMonth (int budgetMonthId) in backend
export const getBudgetMonthById = async (
  budgetMonthId: number,
): Promise<GetBudgetMonthDTOModel> => {
  const { data } = await makesCentsAxios.get(
    `/api/budgets/month/${budgetMonthId}`,
  );
  return parse<GetBudgetMonthResponse>(data).budget;
};

// PUT /api/budgets/months{budgetMonthId}
export const updateBudgetMonth = async (
  budgetMonthId: number,
  request: UpdateBudgetMonthRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.put(
    `/api/budgets/month/${budgetMonthId}`,
    request,
  );
  return parse<BaseIdResponse>(data).id;
};

// DELETE /api/budgets/month/{budgetMonthId}
export const deleteBudgetMonth = async (
  budgetMonthId: number,
): Promise<boolean> => {
  const { data } = await makesCentsAxios.delete(
    `/api/budgets/month/${budgetMonthId}`,
  );
  return parse<BaseResponse>(data).httpStatus === 200;
};

// Get this budget's current month ID, or 0 if it doesn't exist yet
export const getCurrentBudgetMonthId = async (
  budgetId: number,
): Promise<number> => {
  const month = await getBudgetMonth(
    budgetId,
    new Date().getFullYear(),
    getCurrentMonth(),
  );
  return month?.budgetMonthId ?? 0;
};
