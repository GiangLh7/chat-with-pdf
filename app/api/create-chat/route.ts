import { db } from "@/lib/db";
import { chats } from "@/lib/db/schema";
import { loadPdfToVectorDatabase } from "@/lib/pinecone";
import { getS3Url } from "@/lib/s3";
import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { userId } = await auth();

  if (!userId) {
    return NextResponse.json({
      error: 'Anauthorized'
    }, {
      status: 401
    });
  }

  try {
    const { fileKey, fileName } = await req.json();
  
    // load the pdf into the pinecone database
    await loadPdfToVectorDatabase(fileKey);

    // create chat
    const [chat] = await db.insert(chats).values({
      fileKey,
      pdfName: fileName,
      pdfUrl: getS3Url(fileKey),
      userId,
    }).returning({
      id: chats.id
    });

    return NextResponse.json({
      chatId: chat.id
    }, {
      status: 200
    });
  } catch {
    return NextResponse.json({
      error: 'nternal server error'
    }, {
      status: 500
    });
  }
}