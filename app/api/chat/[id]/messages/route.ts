import { db } from "@/lib/db";
import { messages } from "@/lib/db/schema";
import { auth } from "@clerk/nextjs/server";
import { and, eq } from "drizzle-orm";
import { NextRequest, NextResponse } from "next/server";

type Props = {
  params: Promise<{ id: number }>;
}

export async function GET(req: NextRequest, context: Props) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({
      error: 'Anauthorized'
    }, {
      status: 401
    });
  }

  try {
    const { id } = await context.params;
  
    const chatMessages = await db.select().from(messages).where(
      and(eq(messages.chatId, +id))
    );

    return NextResponse.json(chatMessages.map(message => ({
      ...message,
      parts: [{
        type: 'text',
        text: message.content
      }]
    })));
  } catch {
    return NextResponse.json({
      error: 'Internal server error'
    }, {
      status: 500
    });
  }
}