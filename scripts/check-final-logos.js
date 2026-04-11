const postgres = require('postgres');
const sql = postgres('postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres');

(async () => {
  const all = await sql`SELECT name, logo FROM tools WHERE status='approved' ORDER BY github_stars DESC`;
  const missing = all.filter(t => !t.logo);
  console.log(`${all.length - missing.length}/${all.length} tools have logos\n`);
  all.forEach(t => console.log(`  ${t.logo ? '✅' : '❌'} ${t.name.padEnd(35)} ${t.logo || 'NULL'}`));
  await sql.end();
})();
