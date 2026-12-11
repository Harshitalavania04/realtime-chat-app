import 'dotenv/config';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import mysql from 'mysql2/promise';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const migrationsDir = path.join(__dirname, '..', 'migrations');

const conn = await mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  allowPublicKeyRetrieval: true,
});

try {
  // 1. Diary table: yaad rakhti hai kaun si files chal chuki hain
  await conn.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      filename VARCHAR(255) PRIMARY KEY,
      applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // 2. Kaun si files pehle chal chuki hain
  const [rows] = await conn.query('SELECT filename FROM schema_migrations');
  const applied = new Set(rows.map((r) => r.filename));

  // 3. Folder ki saari .sql files, naam ke order mein
  const files = (await fs.readdir(migrationsDir))
    .filter((f) => f.endsWith('.sql'))
    .sort();

  let count = 0;

  for (const file of files) {
    if (applied.has(file)) continue;      // pehle chal chuki hai, skip

    const sql = await fs.readFile(path.join(migrationsDir, file), 'utf8');
    console.log('applying:', file);

    await conn.query(sql);
    await conn.query('INSERT INTO schema_migrations (filename) VALUES (?)', [file]);
    count++;
  }

  console.log(count === 0 ? 'nothing to do, sab up to date' : `${count} migration(s) applied`);
} catch (err) {
  console.error('MIGRATION FAILED:', err.message);
  process.exitCode = 1;
} finally {
  await conn.end();
}