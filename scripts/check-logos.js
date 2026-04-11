const postgres = require('postgres');
const url = 'postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres';
const sql = postgres(url);

async function checkLogos() {
  const tools = await sql`
    SELECT name, logo, category, github_stars
    FROM tools
    WHERE status = 'approved'
    ORDER BY github_stars DESC
  `;
  console.log(`Tools with logos:\n`);
  tools.forEach((t, i) => {
    const hasLogo = t.logo ? '✅' : '❌';
    const isGen = t.logo && t.logo.includes('-gen.svg') ? ' [GENERATED]' : '';
    const isClearbit = t.logo && t.logo.includes('-clearbit.png') ? ' [Clearbit]' : '';
    const isGoogle = t.logo && t.logo.includes('-google.png') ? ' [Google]' : '';
    console.log(`  ${hasLogo} ${i+1}. ${t.name.padEnd(38)} | ${t.logo || 'null'}${isGen}${isClearbit}${isGoogle}`);
  });
  await sql.end();
}

checkLogos();
