import type { AvatarProps } from '@radix-ui/react-avatar'
import Image from 'next/image'
import type { User } from 'next-auth'
import type { FC } from 'react'

import { Icons } from '@/components/Icon'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'

interface UserAvatarProps extends AvatarProps {
  user: Pick<User, 'name' | 'image'>
}

const UserAvatar: FC<UserAvatarProps> = ({ user, ...props }) => {
  return (
    <Avatar {...props}>
      {user.image ? (
        <div className="relative aspect-square h-full w-full">
          <Image
            fill
            src={user.image}
            alt="profile picture"
            referrerPolicy="no-referrer"
            unoptimized
          />
        </div>
      ) : (
        <AvatarFallback>
          <span className="sr-only">{user?.name}</span>
          <Icons.user className="w-4 h-4" />
        </AvatarFallback>
      )}
    </Avatar>
  )
}

export default UserAvatar
