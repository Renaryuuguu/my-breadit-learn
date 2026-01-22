import Link from 'next/link'

import { Icons } from '@/components/Icon'
import { buttonVariants } from '@/components/ui/button'
import UserAccountNav from '@/components/UserAccountNav'
import { getAuthSession } from '@/lib/auth'
import { cn } from '@/lib/utils'

const NavBar = async () => {
  const session = await getAuthSession()
  return (
    <div className="fixed inset-x-0 top-0 h-fit bg-sidebar">
      <div
        className={cn(
          'container max-w-7xl h-full mx-auto py-3',
          'flex items-center justify-between gap-2',
        )}
      >
        <Link href="/" className="flex gap-2 items-center">
          <Icons.logo className="h-8 w-8 sm:h-6 sm:w-6" />
          <p className="hidden md:block text-sm font-medium">Breadit</p>
        </Link>
        {session?.user ? (
          <UserAccountNav user={session.user} />
        ) : (
          <Link href="sign-in" className={buttonVariants({ size: 'sm' })}>
            Sign In
          </Link>
        )}
      </div>
    </div>
  )
}
export default NavBar
