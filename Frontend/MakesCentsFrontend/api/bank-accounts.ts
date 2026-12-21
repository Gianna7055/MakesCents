import makesCentsAxios from "@/data/datasource";
import { CreateBankAccountRequest } from "@/types/create-bank-account-request";
import { parse } from "./helpers";
import { BaseIdResponse } from "@/types/base-id-response";
import { GetBankAccountDTOResponse } from "@/types/get-bank-account-dto-response";
import { GetBankAccountDTOModel } from "@/types/get-bank-account-dto-model";
import { UpdateBankAccountRequest } from "@/types/update-bank-account-request";
import { CreateBankAccountResponse } from "@/types/create-bank-account-response";

// POST /api/bank-accounts
// Returns the new bankAccountId
// TODO Needs to return account id and bank account id
export const createBankAccount = async (
  request: CreateBankAccountRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.post("/api/bank-accounts", request);
  return parse<CreateBankAccountResponse>(data).bankAccountId;
};

// GET /api/bank-accounts/{bankAccountId}
export const getBankAccount = async (
  bankAccountId: number,
): Promise<GetBankAccountDTOModel> => {
  const { data } = await makesCentsAxios.get(
    `/api/bank-accounts/${bankAccountId}`,
  );
  return parse<GetBankAccountDTOResponse>(data).bankAccount;
};

// PUT /api/bank-accounts/{bankAccountId}
// Returns the updated bankAccountId
export const updateBankAccount = async (
  bankAccountId: number,
  request: UpdateBankAccountRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.put(
    `/api/bank-accounts/${bankAccountId}`,
    request,
  );
  return parse<BaseIdResponse>(data).id;
};
