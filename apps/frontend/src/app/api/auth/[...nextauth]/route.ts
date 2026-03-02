import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

const handler = NextAuth({
  session: { strategy: "jwt" },
  providers: [
    Credentials({
      name: "Credentials",
      credentials: { email: {}, password: {} },
      async authorize(credentials) {
        // TODO: call your FastAPI /api/auth/login here and return a user object
        if (!credentials?.email) return null;
        return { id: "dev", email: credentials.email };
      }
    })
  ]
});

export { handler as GET, handler as POST };