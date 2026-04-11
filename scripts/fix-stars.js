const postgres = require('postgres');
const url = 'postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres';
const sql = postgres(url);

async function fixStars() {
  try {
    // Fix obvious inflated star counts (multiply by 1000 errors)
    const tools = await sql`SELECT id, name, github_stars, source FROM tools WHERE github_stars > 500000`;
    console.log(`Found ${tools.length} tools with inflated stars`);

    for (const tool of tools) {
      const fixed = Math.round(tool.github_stars / 1000);
      if (fixed > 0 && fixed < 500000) {
        await sql`UPDATE tools SET github_stars = ${fixed} WHERE id = ${tool.id}`;
        console.log(`  Fixed: ${tool.name} ${tool.github_stars} → ${fixed}`);
      }
    }

    // Verify
    const result = await sql`SELECT name, github_stars FROM tools WHERE github_stars > 500000`;
    console.log(`\nRemaining inflated: ${result.length}`);

    await sql.end();
  } catch (e) {
    console.error('Error:', e.message);
    await sql.end();
  }
}

fixStars();
