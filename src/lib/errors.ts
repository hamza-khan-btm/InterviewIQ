// A small error type that carries the HTTP status and a message that is safe to show users.
export class AppError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}
