import { getUploadUrl } from "@/lib/s3";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { fileName, fileType } = await req.json();

  const result = await getUploadUrl(fileName, fileType);

  return NextResponse.json(result, {
    status: 200
  });
}