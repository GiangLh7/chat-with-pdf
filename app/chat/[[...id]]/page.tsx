import Providers from '@/components/client-provider';
import ChatSideBar from '@/components/ui/chat-sidebar';
import PdfViewer from '@/components/ui/pdf-viewer';
import { db } from '@/lib/db';
import { chats } from '@/lib/db/schema';
import { auth } from '@clerk/nextjs/server';
import { eq } from 'drizzle-orm';
import dynamic from 'next/dynamic';
import { redirect } from 'next/navigation';
import React from 'react'

type Props = {
  params: Promise<{ id: number[] }>;
}

const Chat = async ({ params }: Props) => {
  const { id } = await params;
  const chatId = +id[0];
  const { userId } = await auth();

  if (!userId) {
    return redirect('/sign-in')
  }

  const allChats = await db
    .select()
    .from(chats)
    .where(eq(chats.userId, userId));

  const chat = allChats.find(ch => ch.id == chatId);
  
  if (!chat) {
    redirect('/');
  }

  const ChatComponent = dynamic(() => import('@/components/ui/chat'), {
    loading: () => <p>Loading...</p>
  });

  return (
    <div className='flex max-h-screen overflow-scroll'>
      <div className='flex w-full h-full'>
        {/* sidebar */}
        <div className='w-full grow-0 max-w-xs'>
          <ChatSideBar chatId={chatId} chats={allChats} />
        </div>

        {/* pdf viewer */}
        <div className='flex-[5] p-4 overflow-scroll'>
          <PdfViewer pdfUrl={chat.pdfUrl} />
        </div>

        {/* chat component */}
        <div className='flex-[2] border-1 border-slate-200 relative'>
          <Providers>
            <ChatComponent chatId={chatId} />
          </Providers>
        </div>
      </div>
    </div>
  )
}

export default Chat