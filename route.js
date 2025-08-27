
export async function POST(req, { params }) {
  return new Response(JSON.stringify({ restored: params.id }), { status: 200 });
}
