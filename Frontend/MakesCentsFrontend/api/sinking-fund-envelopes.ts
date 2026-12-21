import makesCentsAxios from "@/data/datasource";
import { CreateSinkingFundEnvelopeRequest } from "@/types/create-sinking-fund-envelope-request";
import { parse } from "./helpers";
import { BaseIdResponse } from "@/types/base-id-response";
import { GetSinkingFundEnvelopeDTOModel } from "@/types/get-sinking-fund-envelope-dto-model";
import { GetSinkingFundEnvelopeDTOResponse } from "@/types/get-sinking-fund-envelope-dto-response";
import { UpdateSinkingFundEnvelopeRequest } from "@/types/update-sinking-fund-envelope-request";
import { GetSinkingFundDependentsResponse } from "@/types/get-sinking-fund-dependents-response";
import { RolloverEnvelopeDependentModel } from "@/types/rollover-envelope-dependent-model";
import { BaseResponse } from "@/types/base-response";

// POST /api/sinking-fund-envelopes
export const createSinkingFund = async (
  request: CreateSinkingFundEnvelopeRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.post(
    `/api/sinking-fund-envelopes`,
    request,
  );
  return parse<BaseIdResponse>(data).id;
};

// GET /api/sinking-fund-envelopes/{sinkingFundEnvelopeId}
export const getSinkingFundEnvelope = async (
  sinkingFundEnvelopeId: number,
): Promise<GetSinkingFundEnvelopeDTOModel> => {
  const { data } = await makesCentsAxios.get(
    `/api/sinking-fund-envelopes/${sinkingFundEnvelopeId}`,
  );
  return parse<GetSinkingFundEnvelopeDTOResponse>(data).sinkingFundEnvelopeDTO;
};

// PUT /api/sinking-fund-envelopes/{sinkingFundEnvelopeId}
export const updateSinkingFundEnvelope = async (
  sinkingFundEnvelopeId: number,
  request: UpdateSinkingFundEnvelopeRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.put(
    `/api/sinking-fund-envelopes/${sinkingFundEnvelopeId}`,
    request,
  );
  return parse<BaseIdResponse>(data).id;
};

// GET /api/sinking-fund-envelopes/{sinkingFundEnvelopeId}/rollover-dependents
export const getRolloverDependents = async (
  sinkingFundEnvelopeId: number,
): Promise<RolloverEnvelopeDependentModel[]> => {
  const { data } = await makesCentsAxios.get(
    `/api/sinking-fund-envelopes/${sinkingFundEnvelopeId}/rollover-dependents`,
  );
  return parse<GetSinkingFundDependentsResponse>(data).rolloverEnvelopes;
};

// DELETE /api/sinking-fund-envelopes/{sinkingFundEnvelopeId}
export const deleteSinkingFundEnvelope = async (
  sinkingFundEnvelopeId: number,
): Promise<boolean> => {
  const { data } = await makesCentsAxios.delete(`/api/sinking-fund-envelopes`);
  return parse<BaseResponse>(data).httpStatus === 200;
};
