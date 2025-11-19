import { User } from "../../../domain/entities/user";

export abstract class AuthRepository {
  abstract login(
    email: string,
    password: string
  ): Promise<{ user: User; token: string }>;

  abstract checkStatus(): Promise<{ user: User; token: string } | null>;
}
