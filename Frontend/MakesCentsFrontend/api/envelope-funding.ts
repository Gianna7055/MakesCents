import makesCentsAxios from "@/data/datasource";
import { SetEnvelopeFundingQueueRequest } from "@/types/set-envelope-funding-queue-request";
import { parse } from "./helpers";
import { BaseIdResponse } from "@/types/base-id-response";
import { GetEnvelopeFundingQueueResponse } from "@/types/get-envelope-funding-queue-response";
import { GetEnvelopeFundingDTOModel } from "@/types/get-envelope-funding-dto-model";
import { BaseResponse } from "@/types/base-response";

// PUT /api/envelope-funding/budget-month/{budgetMonthId}
export const setEnvelopeFundingQueue = async (budgetMonthId: number, request: SetEnvelopeFundingQueueRequest): Promise<GetEnvelopeFundingDTOModel[]> => {
    const {data} = await makesCentsAxios.put(`/api/envelope-funding/budget-month/${budgetMonthId}`, request);
    return parse<GetEnvelopeFundingQueueResponse>(data).fundingQueue;
}

// GET /api/envelope-funding/budget-month/{budgetMonthId}
export const getEnvelopeFundingQueue = async (budgetMonthId: number): Promise<GetEnvelopeFundingDTOModel[]> => {
    const {data} = await makesCentsAxios.get(`/api/envelope-funding/budget-month/${budgetMonthId}`);
    return parse<GetEnvelopeFundingQueueResponse>(data).fundingQueue;
}

// DELETE /api/envelope-funding/{envelopeFundingId}
export const deleteEnvelopeFunding = async (envelopeFundingId: number): Promise<boolean> => {
    const {data} = await makesCentsAxios.delete(`/api/envelope-funding/${envelopeFundingId}`);
    return parse<BaseResponse>(data).httpStatus === 200;
}

