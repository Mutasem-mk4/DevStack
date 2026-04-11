const postgres = require('postgres');
const sql = postgres('postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres');

(async () => {
  // Fix specific logos
  await sql`UPDATE tools SET logo = '/logos/antigravity.svg' WHERE name = 'Antigravity'`;
  console.log('Fixed: Antigravity');

  await sql`UPDATE tools SET logo = '/logos/gemini-cli.svg' WHERE name = 'Gemini CLI'`;
  console.log('Fixed: Gemini CLI');

  await sql`UPDATE tools SET logo = '/logos/gemini.svg' WHERE name LIKE '%Gemini%' AND name != 'Gemini CLI'`;
  console.log('Fixed: Gemini variants');

  // Verify
  const all = await sql`SELECT name, logo FROM tools WHERE status='approved' ORDER BY github_stars DESC`;
  console.log(`\nTotal: ${all.length}`);
  all.forEach(t => {
    console.log(`  ${t.logo ? '✅' : '❌'} ${t.name.padEnd(38)} ${t.logo || 'NULL'}`);
  });

  await sql.end();
})();
