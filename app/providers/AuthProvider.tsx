'use client'
import {createContext, ReactNode} from 'react';
import type { User } from "@supabase/supabase-js";
export type AuthContextType = {
  user: User | null
  count:Number
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
export function AuthProvider({user, count, children}:{user:User | null, count:number, children:ReactNode}){
  return <AuthContext.Provider value={{user, count}}>{children}</AuthContext.Provider>;
}

