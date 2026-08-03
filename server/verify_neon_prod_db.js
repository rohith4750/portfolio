import pkg from 'pg';
const { Pool } = pkg;

const connectionString = "postgresql://neondb_owner:npg_Y6eLED4VRvpG@ep-snowy-poetry-ahipvo5m-pooler.c-3.us-east-1.aws.neon.tech/skc?sslmode=require";

const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false }
});

async function verifyProdDB() {
  const client = await pool.connect();
  try {
    console.log('Connecting to Neon Production Database (ep-snowy-poetry-ahipvo5m)...');
    
    // Check table existence
    const tableCheck = await client.query(`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_name = 'freelance_inquiries';
    `);

    if (tableCheck.rows.length > 0) {
      console.log('✅ Table "freelance_inquiries" EXISTS in Neon Production DB!');
    } else {
      console.error('❌ Table not found!');
      return;
    }

    // Count rows in table
    const countRes = await client.query('SELECT COUNT(*) FROM freelance_inquiries;');
    console.log(`✅ Current Total Inquiries in Neon Prod DB: ${countRes.rows[0].count}`);

    // Select recent records
    const recentRes = await client.query('SELECT id, name, email, service_type, created_at FROM freelance_inquiries ORDER BY created_at DESC LIMIT 5;');
    console.log('\nRecent Inquiries in Neon Prod DB:');
    recentRes.rows.forEach(row => {
      console.log(` - ID: ${row.id} | Name: ${row.name} | Email: ${row.email} | Service: ${row.service_type} | Time: ${row.created_at}`);
    });

  } catch (err) {
    console.error('❌ Verification failed:', err);
  } finally {
    client.release();
    await pool.end();
  }
}

verifyProdDB();
