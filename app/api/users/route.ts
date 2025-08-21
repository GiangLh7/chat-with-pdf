import { NextRequest, NextResponse } from "next/server";

const users = ['Gary', 'Lucas', 'John'];

export async function GET(req: NextRequest) {
  const name = req.nextUrl.searchParams.get('name');
  const filteredUsers = users.filter(user => !name || user.includes(name.toString()));
  return NextResponse.json(filteredUsers);
}