import { Chat } from '@/lib/db/schema'
import Link from 'next/link'
import React from 'react'
import { Button } from './button'
import { MessageCircle, PlusCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ModeToggle } from './darkmode-toggle'

type Props = {
  chats: Chat[],
  chatId: number
}

const ChatSideBar = ({ chats, chatId }: Props) => {
  return (
    <div className='relative w-full p-2 flex flex-col justify-start items-start h-screen overflow-scroll bg-gray-50 dark:bg-gray-900'>
      <Link href='/' className='flex w-full border-dashed border-1 p-2 rounded-md'>
        <Button className='cursor-pointer m-auto'>
          <PlusCircle className='mr-2 w-4 h-4' />
          New Chat
        </Button>
      </Link>

      <div className='flex flex-col gap-2 mt-4 w-full'>
        {chats.map(chat => (
          <Link href={`/chat/${chat.id}`} key={chat.id} className='w-full'>
            <div className={
              cn(`flex items-center ${chat.id == chatId ? 'bg-blue-700' : 'bg-blue-400'} rounded-md p-2 text-sm w-full`)
            }>
              <MessageCircle className='mr-2 w-6 h-6' />
              <p className='p-0 m-0 overflow-ellipsis'>{chat.pdfName}</p>
            </div>
          </Link>
        ))}
      </div>

      <div className='absolute left-0 bottom-4 flex items-center w-full px-4'>
        <div className='flex items-center justify-center gap-3 text-sm w-full'>
          <Link href='/'>Home</Link>
          <Link href='/'>Source</Link>
        </div>

        <ModeToggle />
      </div>
    </div>
  )
}

export default ChatSideBar