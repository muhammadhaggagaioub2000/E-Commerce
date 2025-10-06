import { AuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import { jwtDecode } from "jwt-decode";

export const authOpetion: AuthOptions = 
{ 
    pages: 
    {
        signIn: "/login"
    },
   
    providers :[
        
        CredentialsProvider(
            {
                name: "credentials",
                credentials: {
                    email: { label: "email", type: "email" },
                    password: { label: "password", type: "password" }
                },
                async authorize(credentials) {
                    const res = await fetch(`${process.env.API}/auth/signin`, {
                    
                        method: "POST",
                        body: JSON.stringify(
                            {
                                email: credentials?.email,
                                password: credentials?.password
                            } 
                        ),
                        headers: { "Content-Type": "application/json" }
                    })
                    const Payload = await res.json()
                    console.log(Payload);
                    if (Payload.message === "success") {
                        const { id } :{id:string}= jwtDecode (Payload.token)
                        return {
                            id: id ,
                            user: Payload.user,
                            token: Payload.token
                        }
                    }
                    throw new Error(Payload.message || "Failed to login")
                }
            }
        )
    ],
    callbacks: {
        async jwt({ token, user }) {
            if (user) 
            {
                token.user = user?.user     
                token.token = user?.token
            }
            return token
        },
        async session({ session, token }) 
        {
            if(token)
            {
            session.user   = token.user
            }
            return session
        }
    }
}