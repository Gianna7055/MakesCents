import makesCentsAxios from "@/data/datasource";
import { CreateDebtAccountRequest } from "@/types/create-debt-account-request";
import { parse } from "./helpers";
import { BaseIdResponse } from "@/types/base-id-response";
import { GetDebtAccountDTOModel } from "@/types/get-debt-account-dto-model";
import { GetDebtAccountDTOResponse } from "@/types/get-debt-account-dto-response";
import { UpdateDebtAccountRequest } from "@/types/update-debt-account-request";
import { CreateDebtAccountResponse } from "@/types/create-debt-account-response";

// POST /api/debt-accounts
// TODO Needs to return account id and debt account id
export const createDebtAccount = async (
  request: CreateDebtAccountRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.post(`/api/debt-accounts`, request);
  return parse<CreateDebtAccountResponse>(data).debtAccountId;
};

// GET /api/debt-accounts/{debtAccountId}
export const getDebtAccount = async (
  debtAccountId: number,
): Promise<GetDebtAccountDTOModel> => {
  const { data } = await makesCentsAxios.get(
    `/api/debt-accounts/${debtAccountId}`,
  );
  return parse<GetDebtAccountDTOResponse>(data).debtAccount;
};

// PUT /api/debt-accounts/{debtAccountId}
export const updateDebtAccount = async (
  debtAccountId: number,
  request: UpdateDebtAccountRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.put(
    `/api/debt-accounts/${debtAccountId}`,
    request,
  );
  return parse<BaseIdResponse>(data).id;
};
