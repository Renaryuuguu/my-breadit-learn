import { PrismaAdapter } from '@auth/prisma-adapter'
import type { AuthOptions } from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'

import { prisma } from '@/lib/prisma'

const authOptions: AuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: 'jwt',
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async session({ token, session }) {
      if (token) {
        session.user.email = token.email
        session.user.image = token.picture
        session.user.name = token.name
        session.user.id = token.id
        session.user.username = token.username
      }

      return session
    },
    jwt({ user, token }) {
      const dbUser = prisma.user.findFirst({
        where: {
          email: user.email,
        },
      })

      if (!dbUser) {
        token.id = user.id
      }
    },
  },
}
