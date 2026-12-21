import makesCentsAxios from "@/data/datasource";
import { CreateTransferTransactionRequest } from "@/types/create-transfer-transaction-request";
import { parse } from "./helpers";
import { CreateTransferTransactionResponse } from "@/types/create-transfer-transaction-response";
import { GetTransferTransactionDTOModel } from "@/types/get-transfer-transaction-dto-model";
import { GetTransferTransactionDTOResponse } from "@/types/get-transfer-transaction-dto-response";
import { UpdateTransferTransactionRequest } from "@/types/update-transfer-transaction-request";
import { BaseIdResponse } from "@/types/base-id-response";

// POST /api/transfer-transactions
// TODO Needs to return transaction id and payment transaction id
export const createTransferTransaction = async (
  request: CreateTransferTransactionRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.post(
    `/api/transfer-transaction`,
    request,
  );
  return parse<CreateTransferTransactionResponse>(data).transferTransactionId;
};

// GET /api/transfer-transactions/{transferTransactionId}
export const getTransferTransaction = async (
  transferTransactionId: number,
): Promise<GetTransferTransactionDTOModel> => {
  const { data } = await makesCentsAxios.get(
    `/api/transfer-transactions/${transferTransactionId}`,
  );
  return parse<GetTransferTransactionDTOResponse>(data).transferTransaction;
};

// PUT /api/transfer-transaction/{transferTransactionId}
export const updateTransferTransaction = async (
  transferTransactionId: number,
  request: UpdateTransferTransactionRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.put(
    `/api/transfer-transaction/${transferTransactionId}`,
    request,
  );
  return parse<BaseIdResponse>(data).id;
};
