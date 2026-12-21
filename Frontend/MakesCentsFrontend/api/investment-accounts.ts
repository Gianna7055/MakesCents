import makesCentsAxios from "@/data/datasource";
import { CreateInvestmentAccountRequest } from "@/types/create-investment-account-request";
import { parse } from "./helpers";
import { CreateInvestmentAccountResponse } from "@/types/create-investment-account-response";
import { GetInvestmentAccountDTOModel } from "@/types/get-investment-account-dto-model";
import { GetInvestmentAccountDTOResponse } from "@/types/get-investment-account-dto-response";
import { UpdateInvestmentAccountRequest } from "@/types/update-investment-account-request";
import { BaseIdResponse } from "@/types/base-id-response";

// POST /api/investment-accounts
// TODO Needs to return account id and investment account id
export const createInvestmentAccount = async (
  request: CreateInvestmentAccountRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.post(
    `/api/investment-accounts`,
    request,
  );
  return parse<CreateInvestmentAccountResponse>(data).investmentAccountId;
};

// GET /api/investment-accounts/{investmentAccountId}
export const getInvestmentAccount = async (
  investmentAccountId: number,
): Promise<GetInvestmentAccountDTOModel> => {
  const { data } = await makesCentsAxios.get(
    `/api/investment-accounts/${investmentAccountId}`,
  );
  return parse<GetInvestmentAccountDTOResponse>(data).investmentAccount;
};

// PUT /api/investment-accounts/{investmentAccountId}
export const updateInvestmentAccount = async (
  investmentAccountId: number,
  request: UpdateInvestmentAccountRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.put(
    `/api/investment-accounts/${investmentAccountId}`,
    request,
  );
  return parse<BaseIdResponse>(data).id;
};
