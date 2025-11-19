export interface Success<T> {
  success: true;
  data: T;
}

export interface Failure {
  success: false;
  error: {
    message: string;
    messages: string[];
    statusCode: number;
  };
}

export type Result<T> = Success<T> | Failure;
