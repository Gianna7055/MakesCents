import makesCentsAxios from "@/data/datasource";
import { CreateEnvelopeCategoryRequest } from "@/types/create-envelope-category-request";
import { parse } from "./helpers";
import { BaseIdResponse } from "@/types/base-id-response";
import { SummaryEnvelopeCategoryResponse } from "@/types/summary-envelope-category-response";
import { GetAllEnvelopeCategoriesResponse } from "@/types/get-all-envelope-categories-response";
import { GetEnvelopeCategoryDTOModel } from "@/types/get-envelope-category-dto-model";
import { GetEnvelopeCategoryResponse } from "@/types/get-envelope-category-response";
import { UpdateEnvelopeCategoryRequest } from "@/types/update-envelope-category-request";
import { BaseResponse } from "@/types/base-response";

// POST /api/envelope-categories
export const createEnvelopeCategory = async (
  request: CreateEnvelopeCategoryRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.post(
    `/api/envelope-categories`,
    request,
  );
  return parse<BaseIdResponse>(data).id;
};

// GET /api/envelope-categories/budget-month/{budgetMonthId}
export const getAllEnvelopeCategories = async (
  budgetMonthId: number,
): Promise<SummaryEnvelopeCategoryResponse[]> => {
  const { data } = await makesCentsAxios.get(
    `/api/envelope-categories/budget-month/${budgetMonthId}`,
  );
  return parse<GetAllEnvelopeCategoriesResponse>(data).envelopeCategories;
};

// GET /api/envelope-categories/{envelopeCategoryId}
export const getEnvelopeCategory = async (
  envelopeCategoryId: number,
): Promise<GetEnvelopeCategoryDTOModel> => {
  const { data } = await makesCentsAxios.get(
    `/api/envelope-categories/${envelopeCategoryId}`,
  );
  return parse<GetEnvelopeCategoryResponse>(data).envelopeCategory;
};

// PUT /api/envelope-categories/{envelopeCategoryId}
export const updateEnvelopeCategory = async (
  envelopeCategoryId: number,
  request: UpdateEnvelopeCategoryRequest,
): Promise<number> => {
  const { data } = await makesCentsAxios.put(
    `/api/envelope-categories/${envelopeCategoryId}`,
    request,
  );
  return parse<BaseIdResponse>(data).id;
};

// DELETE /api/envelope-categories/{envelopeCategoryId}
export const deleteEnvelopeCategory = async (
  envelopeCategoryId: number,
): Promise<boolean> => {
  const { data } = await makesCentsAxios.delete(
    `/api/envelope-categories/${envelopeCategoryId}`,
  );
  return parse<BaseResponse>(data).httpStatus === 200;
};
