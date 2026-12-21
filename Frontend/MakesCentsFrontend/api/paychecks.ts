import makesCentsAxios from "@/data/datasource";
import { CreatePaycheckRequest } from "@/types/create-paycheck-request";
import { parse } from "./helpers";
import { BaseIdResponse } from "@/types/base-id-response";
import { SummaryPaycheckResponse } from "@/types/summary-paycheck-response";
import { GetAllPaychecksResponse } from "@/types/get-all-paychecks-response";
import { GetPaycheckDTOModel } from "@/types/get-paycheck-dto-model";
import { GetPaycheckResponse } from "@/types/get-paycheck-response";
import { UpdatePaycheckRequest } from "@/types/update-paycheck-request";
import { BaseResponse } from "@/types/base-response";

// POST /api/paychecks
export const createPaycheck = async (request: CreatePaycheckRequest): Promise<number> => {
    const {data} = await makesCentsAxios.post(`/api/paychecks`, request);
    return parse<BaseIdResponse>(data).id;
}

// GET /api/paychecks/budget/{budgetId}
export const getAllPaychecks = async (budgetId: number): Promise<SummaryPaycheckResponse[]> => {
    const {data} = await makesCentsAxios.get(`/api/paychecks/budget/${budgetId}`);
    return parse<GetAllPaychecksResponse>(data).paychecks;
}

// GET /api/paychecks/{paycheckId}
export const getPaycheck = async (paycheckId: number): Promise<GetPaycheckDTOModel> => {
    const {data} = await makesCentsAxios.get(`/api/paychecks/${paycheckId}`);
    return parse<GetPaycheckResponse>(data).paycheck;
}

// PUT /api/paychecks/{paycheckId}
export const updatePaycheck = async (paycheckId: number, request: UpdatePaycheckRequest): Promise<number> => {
    const {data} = await makesCentsAxios.put(`/api/paychecks/${paycheckId}`, request);
    return parse<BaseIdResponse>(data).id;
}

// DELETE /api/paychecks/{paycheckId}
export const deletePaycheck = async (paycheckId: number): Promise<boolean> => {
    const {data} = await makesCentsAxios.delete(`/api/paychecks/${paycheckId}`);
    return parse<BaseResponse>(data).httpStatus === 200;
}