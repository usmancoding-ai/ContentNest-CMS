export async function POST(req) {
  const { email } = await req.json();

  const response = await fetch(`${process.env.NEXT_PUBLIC_API}/subscribe`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  return Response.json({ success: true });
}