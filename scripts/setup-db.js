const postgres = require('postgres');
const fs = require('fs');

const url = 'postgresql://postgres.nhpzfdpyqogyschrihyc:Eng.mutasem.7@aws-0-eu-west-1.pooler.supabase.com:5432/postgres';
const sql = postgres(url);

async function setup() {
  try {
    // 1. Verify connection
    const test = await sql`SELECT 1 as ok`;
    console.log('✓ Connected to Supabase');

    // 2. Read and run schema
    const schema = fs.readFileSync('supabase/schema.sql', 'utf8');
    await sql.unsafe(schema);
    console.log('✓ Schema created (table + indexes + RLS + seed data)');

    // 3. Verify
    const tables = await sql`
      SELECT table_name FROM information_schema.tables
      WHERE table_schema = 'public' AND table_name = 'tools'
    `;
    console.log(`✓ Table 'tools' exists: ${tables.length > 0 ? 'YES' : 'NO'}`);

    const count = await sql`SELECT COUNT(*) FROM tools`;
    console.log(`✓ Seed tools count: ${count[0].count}`);

    // 4. Get the Supabase project URL and keys
    const projectInfo = await sql`
      SELECT
        current_database() as db_name,
        current_user as db_user,
        version() as pg_version
    `;
    console.log(`✓ Database: ${projectInfo[0].db_name}`);
    console.log(`✓ User: ${projectInfo[0].db_user}`);
    console.log(`✓ PostgreSQL: ${projectInfo[0].pg_version.split(' ')[0]} ${projectInfo[0].pg_version.split(' ')[1]}`);

    await sql.end();
    console.log('\n✅ Database setup complete!');
  } catch (e) {
    console.error('❌ Error:', e.message);
    await sql.end();
    process.exit(1);
  }
}

setup();
