import makesCentsAxios from "@/data/datasource";
import { CreateBudgetTemplateRequest } from "@/types/create-budget-template-request";
import { parse } from "./helpers";
import { BaseIdResponse } from "@/types/base-id-response";
import { GetBudgetTemplateDTOModel } from "@/types/get-budget-template-dto-model";
import { GetAllBudgetTemplatesResponse } from "@/types/get-all-budget-templates-response";
import { SummaryBudgetTemplateResponse } from "@/types/summary-budget-template-response";
import { GetBudgetTemplateResponse } from "@/types/get-budget-template-response";
import { UpdateBudgetTemplateRequest } from "@/types/update-budget-template-request";
import { BaseResponse } from "@/types/base-response";
import { SetBudgetTemplateEnvelopesRequest } from "@/types/set-budget-template-envelopes-request";
import { GetEnvelopeFundingQueueResponse } from "@/types/get-envelope-funding-queue-response";
import { GetEnvelopeFundingDTOModel } from "@/types/get-envelope-funding-dto-model";

// POST /api/budget-templates
export const createBudgetTemplate = async (
  request: CreateBudgetTemplateRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.post(`/api/budget-templates`, request);
  return parse<BaseIdResponse>(data).id;
};

// GET /api/budget-templates/budget/{budgetId}
export const getAllBudgetTemplates = async (
  budgetId: number,
): Promise<SummaryBudgetTemplateResponse[]> => {
  const { data } = await makesCentsAxios.get(
    `/api/budget-templates/budget/${budgetId}`,
  );
  return parse<GetAllBudgetTemplatesResponse>(data).templates;
};

// GET /api/budget-templates/{budgetTemplateId}
export const getBudgetTemplate = async (
  budgetTemplateId: number,
): Promise<GetBudgetTemplateDTOModel> => {
  const { data } = await makesCentsAxios.get(
    `/api/budget-templates/${budgetTemplateId}`,
  );
  return parse<GetBudgetTemplateResponse>(data).template;
};

// PUT /api/budget-templates/{budgetTemplateId}
export const updateBudgetTemplate = async (
  budgetTemplateId: number,
  request: UpdateBudgetTemplateRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.put(
    `/api/budget-templates/${budgetTemplateId}`,
    request,
  );
  return parse<BaseIdResponse>(data).id;
};

// DELETE /api/budget-templates/{budgetTemplateId}
export const deleteBudgetTemplate = async (
  budgetTemplateId: number,
): Promise<boolean> => {
  const { data } = await makesCentsAxios.delete(
    `/api/budget-templates/${budgetTemplateId}`,
  );
  return parse<BaseResponse>(data).httpStatus === 200;
};

// PUT /api/budget-templates/{budgetTemplateId}/envelopes
export const setBudgetTemplateEnvelopes = async (
  budgetTemplateId: number,
  request: SetBudgetTemplateEnvelopesRequest,
): Promise<GetBudgetTemplateDTOModel> => {
  const { data } = await makesCentsAxios.put(
    `/api/budget-templates/${budgetTemplateId}/envelopes`,
    request,
  );
  return parse<GetBudgetTemplateResponse>(data).template;
};

// POST /api/budget-templates/{budgetTemplateId}/apply/budget-month/{budgetMonthId}
export const applyBudgetTemplate = async (
  budgetTemplateId: number,
  budgetMonthId: number,
): Promise<GetEnvelopeFundingDTOModel[]> => {
  const { data } = await makesCentsAxios.post(
    `/api/budget-templates/${budgetTemplateId}/apply/budget-month/${budgetMonthId}`,
  );
  return parse<GetEnvelopeFundingQueueResponse>(data).fundingQueue;
};
