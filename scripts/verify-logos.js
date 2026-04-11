const postgres = require('postgres');
const sql = postgres('postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres');

(async () => {
  await sql`UPDATE tools SET logo = '/logos/antigravity.svg' WHERE name = 'Antigravity'`;
  
  const all = await sql`SELECT name, logo FROM tools WHERE status = 'approved' ORDER BY github_stars DESC`;
  
  console.log(`Total: ${all.length}`);
  const withLogo = all.filter(t => t.logo);
  const missing = all.filter(t => !t.logo);
  
  console.log(`With logos: ${withLogo.length}`);
  console.log(`Missing: ${missing.length}`);
  missing.forEach(t => console.log(`  ❌ ${t.name}`));
  
  // List all logos
  console.log('\nAll logos:');
  all.forEach(t => {
    const icon = t.logo ? '✅' : '❌';
    console.log(`  ${icon} ${t.name.padEnd(35)} ${t.logo || 'NULL'}`);
  });
  
  await sql.end();
})();
