import Link from 'next/link'

import { Icons } from '@/components/Icon'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const NavBar = () => {
  return (
    <div className="fixed inset-x-0 top-0 h-fit bg-sidebar">
      <div
        className={cn(
          'container max-w-7xl h-full mx-auto',
          'flex items-center justify-between gap-2',
        )}
      >
        <Link href="/" className="flex gap-2 items-center">
          <Icons.logo className="h-8 w-8 sm:h-6 sm:w-6" />
          <p className="hidden md:block text-sm font-medium">Breadit</p>
        </Link>

        <Link href="sign-in" className={buttonVariants()}>
          Sign In
        </Link>
      </div>
    </div>
  )
}
export default NavBar
