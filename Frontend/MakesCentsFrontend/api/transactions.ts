import makesCentsAxios from "@/data/datasource";
import { SummaryTransactionDTOModel } from "@/types/summary-transaction-dto-model";
import { parse } from "./helpers";
import { GetAllTransactionsDTOResponse } from "@/types/get-all-transactions-dto-response";
import { BaseResponse } from "@/types/base-response";

// GET /api/transactions/budget-month/{budgetMonthId}
export const getAllTransactions = async (
  budgetMonthId: number,
): Promise<SummaryTransactionDTOModel[]> => {
  const { data } = await makesCentsAxios.get(
    `/api/transactions/budget-month/${budgetMonthId}`,
  );
  return parse<GetAllTransactionsDTOResponse>(data).transactions;
};

// DELETE /api/transactions/{transactionId}
export const softDeleteTransaction = async (
  transactionId: number,
): Promise<boolean> => {
  const { data } = await makesCentsAxios.delete(
    `/api/transactions/${transactionId}`,
  );
  return parse<BaseResponse>(data).httpStatus === 200;
};

// PATCH /api/transactions/{transactionId}/restore
export const restoreTransaction = async (
  transactionId: number,
): Promise<boolean> => {
  const { data } = await makesCentsAxios.patch(
    `/api/transactions/${transactionId}/restore`,
  );
  return parse<BaseResponse>(data).httpStatus === 200;
};

// DELETE /api/transactions/{transactionId}/permanent
export const hardDeleteTransaction = async (
  transactionId: number,
): Promise<boolean> => {
  const { data } = await makesCentsAxios.delete(
    `/api/transactions/${transactionId}/permanent`,
  );
  return parse<BaseResponse>(data).httpStatus === 200;
};
