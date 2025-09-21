import NextAuth from "next-auth"
import { authOpetion } from "../../../../../auth"

const handler = NextAuth(authOpetion)

export { handler as GET, handler as POST }