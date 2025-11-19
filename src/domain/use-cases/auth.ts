import { StoreAdapter } from "@/src/adapters/storage-adapter";
import { Result } from "@/src/core/types/results";
import { handleError } from "@/src/core/utils/handle-error";
import { AuthRepositoryImpl } from "@/src/infrastructure/repositories/auth/auth.repository.impl";
import { User } from "../entities/user";

interface LoginData {
  user: any;
  token: string;
}

export class AuthUseCases {
  constructor(private readonly authRepo: AuthRepositoryImpl) {}

  async login(email: string, password: string): Promise<Result<LoginData>> {
    try {
      const resp = await this.authRepo.login(email.toLowerCase(), password);

      await StoreAdapter.setItem("token", resp.token);

      return {
        success: true,
        data: {
          user: resp.user,
          token: resp.token,
        },
      };
    } catch (error) {
      return handleError(error);
    }
  }

  async register(
    username: string,
    email: string,
    password: string
  ): Promise<Result<User>> {
    try {
      const resp = await this.authRepo.register(email, password, username);

      return {
        success: true,
        data: resp.user,
      };
    } catch (error) {
      return handleError(error);
    }
  }

  async logout() {
    await StoreAdapter.removeItem("token");
  }

  async checkStatus() {
    const token = await StoreAdapter.getItem("token");

    if (!token) return null;

    const resp = await this.authRepo.checkStatus();

    if (!resp) return null;

    await StoreAdapter.setItem("token", resp.token);

    return resp;
  }
}

export default AuthUseCases;
