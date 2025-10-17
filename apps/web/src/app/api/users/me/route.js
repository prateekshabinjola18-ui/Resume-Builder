import sql, { hasDatabase } from "@/app/api/utils/sql";
import { getToken } from '@auth/core/jwt';

export async function GET(request) {
  if (!hasDatabase) {
    return new Response(
      JSON.stringify({ error: "DATABASE_URL not set" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  const jwt = await getToken({ req: request, secret: process.env.AUTH_SECRET, secureCookie: process.env.AUTH_URL?.startsWith('https') });
  if (!jwt?.email) {
    return new Response(JSON.stringify({ user: null }), { headers: { 'Content-Type': 'application/json' } });
  }

  const [user] = await sql`
    INSERT INTO users (email, name, image)
    VALUES (${jwt.email}, ${jwt.name || null}, ${jwt.picture || null})
    ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, image = EXCLUDED.image
    RETURNING id, email, name, image, created_at;
  `;

  return new Response(JSON.stringify({ user }), { headers: { 'Content-Type': 'application/json' } });
}


