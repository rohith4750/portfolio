import pkg from 'pg';
const { Pool } = pkg;

const connectionString = "postgresql://neondb_owner:npg_Y6eLED4VRvpG@ep-snowy-poetry-ahipvo5m-pooler.c-3.us-east-1.aws.neon.tech/skc?sslmode=require";

const pool = new Pool({
  connectionString,
  ssl: { rejectUnauthorized: false }
});

async function testInsert() {
  const client = await pool.connect();
  try {
    const id = 'inq_test_' + Date.now().toString(36);
    const query = `
      INSERT INTO freelance_inquiries (id, name, email, business_name, service_type, message, ip_address, source)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
      RETURNING *;
    `;
    const res = await client.query(query, [
      id,
      'Rohith Telidevara',
      'rohithtelidevara@gmail.com',
      'Freelance Studio',
      'Custom Web Application',
      'Verification test inquiry stored directly in Neon Production Database.',
      '127.0.0.1',
      'freelance-portfolio'
    ]);

    console.log('✅ Successfully inserted test record into Neon Production DB!');
    console.log('Inserted Record:', res.rows[0]);

  } catch (err) {
    console.error('❌ Insert failed:', err);
  } finally {
    client.release();
    await pool.end();
  }
}

testInsert();
