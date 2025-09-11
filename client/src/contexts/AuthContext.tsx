import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { User } from "../types";
import { getCurrentUser, login as apiLogin, register as apiRegister, logout as apiLogout, loginWithSocial } from "../lib/api";


interface SocialUser {
  id: string;
  name: string;
  email: string;
  avatar_url: string;
  provider: 'google' | 'facebook';
}

interface AuthValue {
user: User | null;
login: (email: string, password: string, captcha: string) => Promise<void>;
register: (name: string, email: string, password: string, captcha: string) => Promise<void>;
loginWithGoogle: (socialUser: SocialUser) => Promise<void>;
loginWithFacebook: (socialUser: SocialUser) => Promise<void>;
logout: () => void;
}


const AuthCtx = createContext<AuthValue | undefined>(undefined);


export function AuthProvider({ children }: { children: React.ReactNode }) {
const [user, setUser] = useState<User | null>(null);


useEffect(() => {
setUser(getCurrentUser());
}, []);


const value = useMemo<AuthValue>(() => ({
user,
login: async (email, password, captcha) => {
const u = await apiLogin(email, password, captcha);
setUser(u);
},
register: async (name, email, password, captcha) => {
const u = await apiRegister(name, email, password, captcha);
setUser(u);
},
loginWithGoogle: async (socialUser) => {
const u = await loginWithSocial(socialUser);
setUser(u);
},
loginWithFacebook: async (socialUser) => {
const u = await loginWithSocial(socialUser);
setUser(u);
},
logout: () => {
apiLogout();
setUser(null);
},
}), [user]);


return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}


export function useAuth() {
const ctx = useContext(AuthCtx);
if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
return ctx;
}