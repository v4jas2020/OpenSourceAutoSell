import pg from 'pg';
import { configSchema } from '../config/index.js';
const parsed=configSchema.safeParse(process.env);
if (!parsed.success) { console.error('FAIL configuration: check DATABASE_URL and LOG_LEVEL'); process.exitCode=1; }
else {
 console.log('PASS configuration');
 const pool=new pg.Pool({connectionString:parsed.data.DATABASE_URL,connectionTimeoutMillis:5000,query_timeout:5000});
 try { await pool.query('SELECT 1'); console.log('PASS PostgreSQL connectivity'); const result=await pool.query("SELECT to_regclass('public.schema_migrations') IS NOT NULL AS present"); console.log(result.rows[0]?.present ? 'PASS migration tracking table exists' : 'WARN migration tracking table missing; run migrations'); if(!result.rows[0]?.present) process.exitCode=1; }
 catch { console.error('FAIL PostgreSQL check; verify host, credentials and database availability'); process.exitCode=1; }
 finally { await pool.end(); }
}
for(const service of ['Discord','Minecraft','Market prices','Litecoin RPC','Solana RPC']) console.log('SKIP '+service+': integration not implemented');
