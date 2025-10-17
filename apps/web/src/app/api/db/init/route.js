import sql, { hasDatabase } from "@/app/api/utils/sql";

export async function POST() {
  if (!hasDatabase) {
    return new Response(
      JSON.stringify({ error: "DATABASE_URL not set" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }

  try {
    // Create users table
    await sql`
      CREATE TABLE IF NOT EXISTS users (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        email TEXT UNIQUE NOT NULL,
        name TEXT,
        image TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

    // Create resumes table if not exists; add user_id column
    await sql`
      CREATE TABLE IF NOT EXISTS resumes (
        id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
        user_id UUID REFERENCES users(id) ON DELETE SET NULL,
        user_name TEXT,
        email TEXT,
        phone TEXT,
        location TEXT,
        summary TEXT,
        skills TEXT,
        experience JSONB,
        education JSONB,
        projects JSONB,
        template TEXT,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

    return new Response(
      JSON.stringify({ ok: true }),
      { headers: { "Content-Type": "application/json" } }
    );
  } catch (e) {
    console.error(e);
    return new Response(
      JSON.stringify({ error: "Init failed" }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}


