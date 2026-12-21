import makesCentsAxios from "@/data/datasource";
import { SummaryAccountDTOModel } from "@/types/summary-account-dto-model";
import { parse } from "./helpers";
import { GetAllAccountsResponse } from "@/types/get-all-accounts-response";
import { BaseResponse } from "@/types/base-response";

// GET /api/accounts/budget/{id}
export const getAllAccounts = async (
  budgetId: number,
): Promise<SummaryAccountDTOModel[]> => {
  const { data } = await makesCentsAxios.get(
    `/api/accounts/budget/${budgetId}`,
  );
  return parse<GetAllAccountsResponse>(data).accounts;
};

// DELETE /api/accounts/{accountId}
// Returns a status result
export const deleteAccount = async (accountId: number): Promise<boolean> => {
  const { data } = await makesCentsAxios.delete(`/api/accounts/${accountId}`);
  return parse<BaseResponse>(data).httpStatus == 200;
};
