const postgres = require('postgres');
const url = 'postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres';
const sql = postgres(url);

async function listAll() {
  const tools = await sql`
    SELECT name, category, github_stars, source, created_at, status, featured, "new"
    FROM tools
    WHERE status = 'approved'
    ORDER BY created_at ASC
  `;
  console.log(`Total approved: ${tools.length}\n`);
  tools.forEach((t, i) => {
    const age = Math.round((Date.now() - new Date(t.created_at).getTime()) / 86400000);
    console.log(`  ${i+1}. ${t.name.padEnd(38)} | ${t.category.padEnd(15)} | ★${String(t.github_stars).padStart(8)} | ${age}d ago | ${t.source}`);
  });
  await sql.end();
}

listAll();
