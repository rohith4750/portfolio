import pkg from 'pg';
const { Pool } = pkg;

const connectionString = "postgresql://neondb_owner:npg_Y6eLED4VRvpG@ep-snowy-poetry-ahipvo5m-pooler.c-3.us-east-1.aws.neon.tech/skc?sslmode=require";

const pool = new Pool({
  connectionString,
  ssl: {
    rejectUnauthorized: false
  }
});

async function initTable() {
  const client = await pool.connect();
  try {
    console.log('Connecting to SKC Neon Cloud PostgreSQL database...');
    
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS freelance_inquiries (
        id VARCHAR(255) PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        business_name VARCHAR(255),
        service_type VARCHAR(255) NOT NULL,
        message TEXT NOT NULL,
        ip_address VARCHAR(100),
        source VARCHAR(100) DEFAULT 'freelance-portfolio',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `;

    await client.query(createTableQuery);
    console.log('✅ Table "freelance_inquiries" successfully created or already exists in SKC database!');

    // Test query table structure
    const res = await client.query(`SELECT column_name, data_type FROM information_schema.columns WHERE table_name = 'freelance_inquiries';`);
    console.log('Columns in freelance_inquiries table:');
    res.rows.forEach(col => console.log(` - ${col.column_name}: ${col.data_type}`));

  } catch (err) {
    console.error('❌ Error creating table in SKC DB:', err);
  } finally {
    client.release();
    await pool.end();
  }
}

initTable();
