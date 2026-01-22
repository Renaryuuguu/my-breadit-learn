'use client'

import { signIn } from 'next-auth/react'
import type { FC, HTMLAttributes } from 'react'
import { useState } from 'react'
import { toast } from 'sonner'

import { Icons } from '@/components/Icon'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { cn } from '@/lib/utils'

const UserAuthForm: FC<HTMLAttributes<HTMLDivElement>> = ({
  className,
  ...props
}) => {
  const [isLoading, setIsLoading] = useState(false)

  const loginWithGoogle = async () => {
    setIsLoading(true)

    try {
      await signIn('google')
    } catch (e) {
      toast.error('Error', {
        description: 'There was an error logging in with Google',
      })
      console.log(e)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className={cn('flex justify-center', className)} {...props}>
      <Button onClick={loginWithGoogle} className="w-full" size="sm">
        {isLoading ? (
          <Spinner className="h-4 w-4 mr-2" />
        ) : (
          <Icons.google className="h-4 w-4 mr-2" />
        )}
        Google
      </Button>
    </div>
  )
}

export default UserAuthForm
