import sql from "@/app/api/utils/sql";

export async function GET(request) {
  try {
    const resumes = await sql`
      SELECT * FROM resumes 
      ORDER BY updated_at DESC 
      LIMIT 1
    `;
    
    return Response.json(resumes);
  } catch (error) {
    console.error('Error fetching resumes:', error);
    return Response.json({ error: 'Failed to fetch resumes' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      user_name,
      email,
      phone,
      location,
      summary,
      skills,
      experience,
      education,
      projects,
      template
    } = body;

    // Try to associate with current user if available
    let userId = null;
    try {
      const { getToken } = await import('@auth/core/jwt');
      const jwt = await getToken({ req: request, secret: process.env.AUTH_SECRET, secureCookie: process.env.AUTH_URL?.startsWith('https') });
      if (jwt?.email) {
        const { default: sqlUtil } = await import('../utils/sql');
        const [u] = await sqlUtil`
          INSERT INTO users (email, name, image)
          VALUES (${jwt.email}, ${jwt.name || null}, ${jwt.picture || null})
          ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, image = EXCLUDED.image
          RETURNING id;
        `;
        userId = u?.id || null;
      }
    } catch {}

    // Check if resume exists and update, otherwise create
    const existingResume = await sql`
      SELECT id FROM resumes WHERE (user_id = ${userId}) OR (${userId} IS NULL) LIMIT 1
    `;

    let result;
    if (existingResume.length > 0) {
      // Update existing resume
      result = await sql`
        UPDATE resumes 
        SET 
          user_name = ${user_name},
          email = ${email},
          phone = ${phone},
          location = ${location},
          summary = ${summary},
          skills = ${skills},
          experience = ${JSON.stringify(experience)},
          education = ${JSON.stringify(education)},
          projects = ${JSON.stringify(projects)},
          template = ${template},
          updated_at = CURRENT_TIMESTAMP
        WHERE id = ${existingResume[0].id}
        RETURNING *
      `;
    } else {
      // Create new resume
      result = await sql`
        INSERT INTO resumes (
          user_id, user_name, email, phone, location, summary, skills, 
          experience, education, projects, template
        ) VALUES (
          ${userId}, ${user_name}, ${email}, ${phone}, ${location}, ${summary}, ${skills},
          ${JSON.stringify(experience)}, ${JSON.stringify(education)}, 
          ${JSON.stringify(projects)}, ${template}
        )
        RETURNING *
      `;
    }

    return Response.json(result[0]);
  } catch (error) {
    console.error('Error saving resume:', error);
    return Response.json({ error: 'Failed to save resume' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    await sql`DELETE FROM resumes`;
    return Response.json({ message: 'All resumes deleted' });
  } catch (error) {
    console.error('Error deleting resumes:', error);
    return Response.json({ error: 'Failed to delete resumes' }, { status: 500 });
  }
}