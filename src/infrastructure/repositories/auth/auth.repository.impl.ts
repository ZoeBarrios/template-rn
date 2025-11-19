import { HttpAdapter } from "../../../adapters/http/http.adapter";
import { HttpError } from "../../../adapters/http/http.error";
import { User } from "../../../domain/entities/user";
import { AuthResponse } from "../../interfaces/auth.responses";
import { AuthRepository } from "./auth.repository";

const mapAuthResponseToUser = (data: AuthResponse) => {
  const user: User = {
    id: data.user.id,
    email: data.user.email,
    username: data.user.username,
  };

  return { user, token: data.token };
};

export class AuthRepositoryImpl implements AuthRepository {
  constructor(private readonly http: HttpAdapter) {}

  async login(email: string, password: string) {
    const data = await this.http.post<AuthResponse>("/auth/login", {
      email,
      password,
    });

    return mapAuthResponseToUser(data);
  }

  async register(
    email: string,
    password: string,
    username: string
  ): Promise<{ user: User; token: string }> {
    const data = await this.http.post<AuthResponse>("/auth/register", {
      email,
      password,
      username,
    });

    return mapAuthResponseToUser(data);
  }

  async checkStatus() {
    try {
      const data = await this.http.get<AuthResponse>("/auth/check-status");
      return mapAuthResponseToUser(data);
    } catch (error) {
      if (error instanceof HttpError) {
        console.error("Check status failed:", {
          statusCode: error.statusCode,
          messages: error.getMessages(),
          userMessage: error.getUserMessage(),
        });
      } else {
        console.error("Unexpected check status error:", error);
      }
      return null;
    }
  }
}
