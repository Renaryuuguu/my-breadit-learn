import { PrismaAdapter } from '@auth/prisma-adapter'
import { nanoid } from 'nanoid'
import { getServerSession, type AuthOptions } from 'next-auth'
import GoogleProvider from 'next-auth/providers/google'

import { prisma } from '@/lib/prisma'

export const authOptions: AuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: 'jwt',
  },
  pages: {
    signIn: '/sign-in',
  },
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async session({ token, session }) {
      console.log('==========session running==========')
      console.log('token: ')
      console.log(token)
      console.log('session: ')
      console.log(session)
      if (token) {
        session.user.email = token.email
        session.user.image = token.picture
        session.user.name = token.name
        session.user.id = token.id
        session.user.username = token.username
      }

      return session
    },
    async jwt({ user, token }) {
      console.log('==========jwt running==========')
      console.log('user: ')
      console.log(user)
      console.log('token: ')
      console.log(token)

      const dbUser = await prisma.user.findFirst({
        where: {
          email: token.email,
        },
      })

      if (!dbUser) {
        token.id = user.id
        return token
      }

      if (!dbUser.username) {
        await prisma.user.update({
          where: {
            id: dbUser.id,
          },
          data: {
            username: nanoid(10),
          },
        })
      }

      return {
        id: dbUser.id,
        name: dbUser.name,
        username: dbUser.username,
        email: dbUser.email,
        picture: dbUser.image,
      }
    },
    redirect() {
      return '/'
    },
  },
}

export const getAuthSession = () => getServerSession(authOptions)
