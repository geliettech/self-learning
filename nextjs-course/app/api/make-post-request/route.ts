import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const data = await req.json();
  const { name } = data;

  const res = await fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ name }),
  });

  const result = await res.json();
  return NextResponse.json({ data: result });
}