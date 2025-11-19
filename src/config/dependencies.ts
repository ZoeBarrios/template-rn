import AuthUserCases from "../domain/use-cases/auth";
import { AuthRepositoryImpl } from "../infrastructure/repositories/auth/auth.repository.impl";
import { api } from "./api";

// Repositorios
const authRepository = new AuthRepositoryImpl(api);
// Casos de uso
export const authUsesCases = new AuthUserCases(authRepository);
