const postgres = require('postgres');
const url = 'postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres';
const sql = postgres(url);

async function check() {
  const featured = await sql`
    SELECT name, category, github_stars, featured, "new" 
    FROM tools 
    WHERE featured = true 
    ORDER BY github_stars DESC
  `;
  console.log(`Featured tools: ${featured.length}`);
  featured.forEach((t, i) => {
    console.log(`  ${i+1}. ${t.name.padEnd(30)} | ${t.category.padEnd(12)} | ★${t.github_stars.toLocaleString().padStart(8)} | new: ${t.new}`);
  });
  
  const all = await sql`SELECT COUNT(*) as total FROM tools WHERE status = 'approved'`;
  console.log(`\nTotal approved: ${all[0].total}`);
  await sql.end();
}

check();
