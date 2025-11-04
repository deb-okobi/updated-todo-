import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "../firebase";

// 1️⃣ Define the shape of the context
interface AuthContextType {
  user: User | null;
}

// 2️⃣ Create the context with a proper default value
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// 3️⃣ Define the AuthProvider props type
interface AuthProviderProps {
  children: ReactNode;
}

// 4️⃣ Build the AuthProvider
export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider value={{ user }}>
      {children}
    </AuthContext.Provider>
  );
};

// 5️⃣ Custom hook to access the context safely
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};
