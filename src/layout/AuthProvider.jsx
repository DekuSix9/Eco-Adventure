/* eslint-disable react-refresh/only-export-components */
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword } from "firebase/auth";
import { createContext, useEffect, useState } from "react";
import { auth } from "../Firebase/Firebase.init";

 export const AuthContext=createContext(null)


const AuthProvider = ({children}) => {
    const[user,setUser]=useState(null)
  
    const createUser=(email,password)=>{
      return  createUserWithEmailAndPassword(auth,email,password);
    }

    const signIn=(email,password)=>{
        return signInWithEmailAndPassword(auth,email,password);
    }

   useEffect(()=>{
         const unsubcribe=onAuthStateChanged(auth,(currentuser)=>{
            setUser(currentuser)

         })
         return()=>{
            unsubcribe();
         }
   },[])


const authInfo={
    createUser,signIn,user
}



    return (
        <AuthContext.Provider value={authInfo}>
            {children}
            
        </AuthContext.Provider>
    );
};

export default AuthProvider;