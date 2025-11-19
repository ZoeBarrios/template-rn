import { User } from "@/src/domain/entities/user";

export interface AuthResponse {
  user: User;
  token: string;
}
