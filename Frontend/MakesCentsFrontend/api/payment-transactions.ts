import makesCentsAxios from "@/data/datasource";
import { CreatePaymentTransactionRequest } from "@/types/create-payment-transaction-request";
import { parse } from "./helpers";
import { CreatePaymentTransactionResponse } from "@/types/create-payment-transaction-response";
import { GetPaymentTransactionDTOModel } from "@/types/get-payment-transaction-dto-model";
import { GetPaymentTransactionResponse } from "@/types/get-payment-transaction-response";
import { UpdatePaymentTransactionRequest } from "@/types/update-payment-transaction-request";
import { UpdatePaymentTransactionResponse } from "@/types/update-payment-transaction-response";

// POST /api/payment-transactions
// TODO Needs to return transaction id and payment transaction id
export const createPaymentTransaction = async (request: CreatePaymentTransactionRequest): Promise<number> => {
    const {data} = await makesCentsAxios.post(`/api/payment-transactions`, request);
    return parse<CreatePaymentTransactionResponse>(data).paymentTransactionId;
};

// GET /api/payment-transactions/{paymentTransactionId}
export const getPaymentTransaction = async (paymentTransactionId: number): Promise<GetPaymentTransactionDTOModel> => {
    const {data} = await makesCentsAxios.get(`/api/payment-transaction/${paymentTransactionId}`);
    return parse<GetPaymentTransactionResponse>(data).paymentTransaction;
}

// PUT /api/payment-transactions/{paymentTransactionId}
// Returns a list of the transaction split ids
export const updatePaymentTransaction = async (paymentTransactionId: number, request: UpdatePaymentTransactionRequest): Promise<number[]> => {
    const {data} = await makesCentsAxios.put(`/api/payment-transaction/${paymentTransactionId}`, request);
    return parse<UpdatePaymentTransactionResponse>(data).transactionSplitIds;
}