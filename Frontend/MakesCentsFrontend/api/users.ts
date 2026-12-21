import makesCentsAxios, { makesCentsPublicAxios } from "@/data/datasource";
import { RegisterRequest } from "@/types/register-request";
import { RegisterResponse } from "@/types/register-response";
import { parse } from "./helpers";
import { LoginRequest } from "@/types/login-request";
import { LoginResponse } from "@/types/login-response";
import { GetUserDTOModel } from "@/types/get-user-dto-model";
import { GetUserResponse } from "@/types/get-user-response";
import { BaseIdResponse } from "@/types/base-id-response";
import { BaseResponse } from "@/types/base-response";

// public POST /api/user/register
export const registerUser = async (
  request: RegisterRequest,
): Promise<number> => {
  const { data } = await makesCentsPublicAxios.post(
    `/api/user/register`,
    request,
  );
  return parse<RegisterResponse>(data).id;
};

// pubic POST /api/user/login
export const loginUser = async (request: LoginRequest): Promise<number> => {
  const { data } = await makesCentsPublicAxios.post(`/api/user/login`, request);
  return parse<LoginResponse>(data).id;
};

// GET /api/user
export const getUser = async (): Promise<GetUserDTOModel> => {
  const { data } = await makesCentsAxios.get(`/api/user`);
  return parse<GetUserResponse>(data).getUserDTO;
};

// PUT /api/user
export const updateUser = async (): Promise<number> => {
  const { data } = await makesCentsAxios.put(`/api/user`);
  return parse<BaseIdResponse>(data).id;
};

// DELETE /api/user
export const deleteUser = async (): Promise<boolean> => {
  const { data } = await makesCentsAxios.delete(`/api/delete`);
  return parse<BaseResponse>(data).httpStatus === 200;
};
