import oracledb from 'oracledb';
import { env } from '../config/env.js';

// Credentials come from the .env file at the project root (never committed).
const { oracleUser: user, oraclePassword: password, oracleConnectionString: connectionString } = env;

if (!user || !password || !connectionString) {
  console.error('Set ORACLE_USER, ORACLE_PASSWORD and ORACLE_CONNECTION_STRING in .env');
  process.exit(1);
}

try {
  oracledb.initOracleClient();
  console.log('Oracle Thick mode initialized successfully.');
} catch (err) {
  console.error('Error initializing Oracle Client (Thick mode):', err);
}

try {
  const conn = await oracledb.getConnection({ user, password, connectionString });
  await conn.execute('SELECT 1 FROM dual');
  console.log(`SUCCESS: ${connectionString}`);
  await conn.close();
  process.exit(0);
} catch (err) {
  const e = err as { code?: string; message?: string };
  console.log(`FAIL [${connectionString}]: ${e.code} - ${e.message}`);
  process.exit(1);
}
