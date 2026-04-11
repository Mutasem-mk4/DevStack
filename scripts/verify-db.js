const postgres = require('postgres');
const url = 'postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres';
const sql = postgres(url);

async function verify() {
  try {
    // Check approved tools
    const approved = await sql`SELECT name, category, status, github_stars FROM tools WHERE status = 'approved' ORDER BY created_at DESC`;
    console.log(`\n✅ Approved tools: ${approved.length}`);
    approved.forEach((t, i) => {
      console.log(`  ${i + 1}. ${t.name} | ${t.category} | ${t.status} | ★${t.github_stars}`);
    });

    // Check pending
    const pending = await sql`SELECT name, status FROM tools WHERE status = 'pending'`;
    console.log(`\n📋 Pending tools: ${pending.length}`);

    await sql.end();
  } catch (e) {
    console.error('Error:', e.message);
    await sql.end();
  }
}

verify();
