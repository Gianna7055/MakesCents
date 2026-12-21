import makesCentsAxios from "@/data/datasource";
import { CreateRolloverEnvelopeRequest } from "@/types/create-rollover-envelope-request";
import { parse } from "./helpers";
import { BaseIdResponse } from "@/types/base-id-response";
import { GetRolloverEnvelopeDTOModel } from "@/types/get-rollover-envelope-dto-model";
import { GetRolloverEnvelopeDTOResponse } from "@/types/get-rollover-envelope-dto-response";
import { UpdateRolloverEnvelopeRequest } from "@/types/update-rollover-envelope-request";
import { BaseResponse } from "@/types/base-response";

// POST /api/rollover-envelopes
export const createRolloverEnvelope = async (
  request: CreateRolloverEnvelopeRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.post(
    `/api/rollover-envelopes`,
    request,
  );
  return parse<BaseIdResponse>(data).id;
};

// GET /api/rollover-envelopes/{rolloverEnvelopId}/budget-month/{budgetMonthId}
export const getRolloverEnvelopeForMonth = async (
  rolloverEnvelopeId: number,
  budgetMonthId: number,
): Promise<GetRolloverEnvelopeDTOModel> => {
  const { data } = await makesCentsAxios.get(
    `/api/rollover-envelopes/${rolloverEnvelopeId}/budget-month/${budgetMonthId}`,
  );
  return parse<GetRolloverEnvelopeDTOResponse>(data).rolloverEnvelopeDTO;
};

// PUT /api/rollover-envelopes/{rolloverEnvelopeId}
export const updateRolloverEnvelope = async (
  rolloverEnvelopeId: number,
  request: UpdateRolloverEnvelopeRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.put(
    `/api/rollover-envelopes/${rolloverEnvelopeId}`,
    request,
  );
  return parse<BaseIdResponse>(data).id;
};

// DELETE /api/rollover-envelopes/{rolloverEnvelopeId}
export const deleteRolloverEnvelope = async (
  rolloverEnvelopeId: number,
): Promise<boolean> => {
  const { data } = await makesCentsAxios.delete(
    `/api/rollover-envelopes/${rolloverEnvelopeId}`,
  );
  return parse<BaseResponse>(data).httpStatus === 200;
};
