import { useContext } from "react";
import { AuthContext, UserType } from "../context/AuthContext"; // import UserType

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};

// Re-export UserType
export type { UserType };

