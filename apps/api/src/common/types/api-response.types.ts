export type ApiErrorItem = {
  field?: string;
  message: string;
};

export type ApiSuccessResponse<T> = {
  success: true;
  message: string;
  data: T;
};

export type ApiFailureResponse = {
  success: false;
  message: string;
  errors?: ApiErrorItem[];
};
