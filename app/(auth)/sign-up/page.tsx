import { ChevronLeft } from 'lucide-react'
import Link from 'next/link'
import type { FC } from 'react'

import SignUp from '@/components/SignUp'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const page: FC = ({}) => {
  return (
    <div className="absolute inset-8">
      <div
        className={cn(
          'h-full max-w-2xl mx-auto',
          'flex flex-col justify-center items-center gap-20',
        )}
      >
        <Link href="/" className={cn(buttonVariants(), 'self-start -mt-20')}>
          <ChevronLeft className="mr-2 w-4 h-4" />
          Home
        </Link>
        <SignUp />
      </div>
    </div>
  )
}

export default page
