import { HttpError } from "@/src/adapters/http/http.error";
import { Result } from "../types/results";

export function handleError(error: unknown): Result<never> {
  if (error instanceof HttpError) {
    return {
      success: false,
      error: {
        message: error.getUserMessage(),
        messages: error.getMessages(),
        statusCode: error.statusCode,
      },
    };
  }

  const message = error instanceof Error ? error.message : "Unknown error";

  return {
    success: false,
    error: {
      message,
      messages: [message],
      statusCode: 0,
    },
  };
}
