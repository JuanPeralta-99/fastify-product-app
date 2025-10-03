const fs = require('fs');
const path = require('path');
require('dotenv').config();
const db = require('./db');

async function run() {
  const dir = path.join(__dirname, 'migrations');
  if (!fs.existsSync(dir)) {
    console.log('No migrations directory found.');
    return;
  }
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.sql')).sort();
  for (const f of files) {
    const sql = fs.readFileSync(path.join(dir, f), 'utf8');
    console.log('Running', f);
    await db.query(sql);
  }
  console.log('Migrations applied.');
  process.exit(0);
}

run().catch(err => {
  console.error(err);
  process.exit(1);
});
