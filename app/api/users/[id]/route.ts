import { NextRequest, NextResponse } from "next/server";

const users = [
  { id: 1, name: 'Gary'},
  { id: 2, name: 'Lucas'}
];

export async function GET(req: NextRequest, { params }: { params: { id: string } } ) {
  const { id } = await params;
  const user = users.find(u => u.id === +id);
  return NextResponse.json(user);
}