export type AnyType<T> = T | undefined | null | void | [];

export interface ApiSuccessResponse<T = unknown> {
  data: T;
  success: true;
}

export interface ApiErrorResponse {
  message: string;
  status: number;
  success: false;
}

export type ApiResponse<T = unknown> = ApiSuccessResponse<T> | ApiErrorResponse;
