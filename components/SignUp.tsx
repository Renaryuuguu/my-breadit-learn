import Link from 'next/link'

import { Icons } from '@/components/Icon'
import UserAuthForm from '@/components/UserAuthForm'
import { cn } from '@/lib/utils'

const SignUp = () => {
  return (
    <div
      className={cn(
        'container mx-auto w-full sm:w-[400px]',
        'flex flex-col justify-center space-y-6',
      )}
    >
      <div className="flex flex-col space-y-2 text-center">
        <Icons.logo className="mx-auto h-6 w-6" />
        <h1 className="text-2xl font-semibold tracking-tight">Sign Up</h1>
        <p className="text-sm max-w-xs mx-auto">
          By continuing, you are setting up a Breadit account and agree to our
          User Agreement and Privacy Policy.
        </p>

        <UserAuthForm />

        <p className="px-8 text-center text-sm">
          Already a Breadditor?{' '}
          <Link href="sign-in" className="text-sm underline underline-offset-4">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}

export default SignUp
