"use client";
import * as commonService from "../../CommonService";

interface ErrorType {
  message: string;
  status: number;
  success: boolean;
}

export default function clientErrorHandler(error: ErrorType) {
  const message = error?.message ? error.message : "Seems like something went wrong!";
  switch (error.status) {
    case 400:
      commonService.forError(message);
      break;
    case 401:
      commonService.forError("Unauthorized. Please login again.");
      break;
    case 500:
      commonService.forError(message);
      break;
    case 504:
      commonService.forError(
        "Sorry, could not access the external resource. Please try again later!"
      );
      break;
    default:
      commonService.forError(message ? message : "Something went wrong");
      break;
  }
  return error;
}
