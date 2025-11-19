import { PropsWithChildren, useEffect } from "react";
import { useAuthStore } from "../store/useAuthStore";

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const { checkStatus } = useAuthStore();

  useEffect(() => {
    checkStatus();
  }, []);

  return <>{children}</>;
};
